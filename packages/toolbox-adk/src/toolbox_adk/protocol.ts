// Copyright 2025 Google LLC
//
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//      http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.

import type {FunctionDeclaration, Schema} from '@google/genai';
import {Type} from '@google/genai';
import {z, ZodObject, ZodRawShape, ZodTypeAny} from 'zod';

/**
 * Detects an integer constraint on a Zod number.
 *
 * Reads both check shapes: zod v3 tags them `{kind: 'int'}`, v4 uses
 * `{format: 'safeint'}`. Missing the v4 shape degrades `.int()` to a plain
 * number rather than throwing, so this must stay tolerant of both.
 */
function hasIntegerCheck(zodType: ZodTypeAny): boolean {
  const checks = (zodType as {_def?: {checks?: unknown[]}})._def?.checks ?? [];
  return checks.some(check => {
    const c = check as {kind?: string; format?: string};
    return c?.kind === 'int' || c?.format === 'safeint';
  });
}

/**
 * Safely determines the JSON Schema type enum from an unwrapped Zod type object.
 *
 * @param zodType The Zod type instance to inspect.
 * @returns A value from the `Type` enum.
 */
function getJsonSchemaTypeFromZod(zodType: ZodTypeAny): Type {
  // Handle specific base types
  if (zodType instanceof z.ZodNull) {
    return Type.NULL;
  }

  if (zodType instanceof z.ZodString || zodType instanceof z.ZodEnum) {
    return Type.STRING;
  }

  if (zodType instanceof z.ZodNumber) {
    return hasIntegerCheck(zodType) ? Type.INTEGER : Type.NUMBER;
  }

  if (zodType instanceof z.ZodBoolean) {
    return Type.BOOLEAN;
  }
  if (zodType instanceof z.ZodArray) {
    return Type.ARRAY;
  }
  if (zodType instanceof z.ZodObject || zodType instanceof z.ZodRecord) {
    return Type.OBJECT;
  }
  // Fallback for unhandled types
  return Type.TYPE_UNSPECIFIED;
}

/**
 * Converts a Zod type into a Schema, including the item schema of arrays.
 *
 * @param zodType The Zod type instance to convert.
 * @returns A Schema object for the Google Genai API.
 */
function getSchemaFromZod(zodType: ZodTypeAny): Schema {
  // Handle optional, nullable and default types by recursively unwrapping them
  if (zodType instanceof z.ZodOptional || zodType instanceof z.ZodNullable) {
    return getSchemaFromZod(zodType.unwrap() as ZodTypeAny);
  }
  if (zodType instanceof z.ZodDefault) {
    return getSchemaFromZod(zodType.removeDefault() as ZodTypeAny);
  }

  const schema: Schema = {type: getJsonSchemaTypeFromZod(zodType)};
  if (zodType instanceof z.ZodArray) {
    schema.items = getSchemaFromZod(zodType.element as ZodTypeAny);
  }
  return schema;
}

/**
 * Converts a ZodObject schema into a FunctionDeclaration for the Google ADK.
 *
 * @param name The name of the function/tool.
 * @param description The description of the function/tool.
 * @param zodSchema The Zod schema for the tool's parameters.
 * @returns A FunctionDeclaration object for the Google Genai API.
 */
export function ConvertZodToFunctionDeclaration(
  name: string,
  description: string,
  zodSchema: ZodObject<ZodRawShape>,
): FunctionDeclaration {
  const properties: Record<string, Schema> = {};
  const required: string[] = [];

  if (!zodSchema?.shape) {
    return {
      name,
      description,
      parameters: {type: Type.OBJECT, properties, required},
    };
  }

  // zod v4 types ZodObject.shape as a map of the internal $ZodType, which does
  // not expose the classic instance methods; the runtime values are the same.
  const shapeEntries = Object.entries(zodSchema.shape) as [
    string,
    ZodTypeAny,
  ][];

  for (const [key, zodType] of shapeEntries) {
    properties[key] = {
      ...getSchemaFromZod(zodType),
      description: zodType.description || '',
    };

    if (!zodType.isOptional()) {
      required.push(key);
    }
  }

  return {
    name,
    description,
    parameters: {
      type: Type.OBJECT,
      properties,
      required,
    },
  };
}
