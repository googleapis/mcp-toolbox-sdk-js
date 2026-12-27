// Copyright 2025 Google LLC
//
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//     http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.

import {ToolboxTool} from '../src/toolbox_core/tool.js';
import {z, ZodObject, ZodRawShape} from 'zod';
import {ITransport} from '../src/toolbox_core/transport.types.js';
import {Protocol} from '../src/toolbox_core/protocol.js';
import * as utils from '../src/toolbox_core/utils.js';
import {ClientHeadersConfig} from '../src/toolbox_core/client.js';

// --- Mock Transport Implementation ---
class MockTransport implements ITransport {
  readonly baseUrl: string;
  protocolVersion = Protocol.MCP;
  toolGet: jest.MockedFunction<ITransport['toolGet']>;
  toolsList: jest.MockedFunction<ITransport['toolsList']>;
  toolInvoke: jest.MockedFunction<ITransport['toolInvoke']>;

  constructor(baseUrl: string = 'https://api.example.com') {
    this.baseUrl = baseUrl;
    this.toolGet = jest.fn();
    this.toolsList = jest.fn();
    this.toolInvoke = jest.fn();
  }
}

// Mock the utils module
jest.mock('../src/toolbox_core/utils', () => ({
  ...jest.requireActual('../src/toolbox_core/utils'),
  resolveValue: jest.fn(async (v: unknown) =>
    typeof v === 'function' ? await v() : v,
  ),
  identifyAuthRequirements: jest.fn(),
}));

describe('ToolboxTool', () => {
  const toolName = 'myTestTool';
  const toolDescription = 'This is a description for the test tool.';

  let basicParamSchema: ZodObject<ZodRawShape>;
  let consoleWarnSpy: jest.SpyInstance;
  let mockTransport: MockTransport;
  let tool: ReturnType<typeof ToolboxTool>;

  beforeEach(() => {
    mockTransport = new MockTransport();
    (utils.resolveValue as jest.Mock).mockClear();
    (utils.identifyAuthRequirements as jest.Mock).mockClear();

    basicParamSchema = z.object({
      query: z.string().min(1, 'Query cannot be empty'),
      limit: z.number().optional(),
    });

    consoleWarnSpy = jest.spyOn(console, 'warn').mockImplementation(() => {});
  });

  afterEach(() => {
    consoleWarnSpy.mockRestore();
    jest.clearAllMocks();
  });

  describe('Factory Properties and Getters', () => {
    beforeEach(() => {
      tool = ToolboxTool(
        mockTransport,
        toolName,
        toolDescription,
        basicParamSchema,
        {},
      );
    });

    it('should correctly assign toolName, description, and params to the callable function', () => {
      expect(tool.toolName).toBe(toolName);
      expect(tool.description).toBe(toolDescription);
      expect(tool.params).toBe(basicParamSchema);
      expect(tool.boundParams).toEqual({});
      expect(tool.authTokenGetters).toEqual({});
      expect(tool.requiredAuthnParams).toEqual({});
      expect(tool.requiredAuthzTokens).toEqual([]);
    });

    it('getName() should return the tool name', () => {
      expect(tool.getName()).toBe(toolName);
    });

    it('getDescription() should return the tool description', () => {
      expect(tool.getDescription()).toBe(toolDescription);
    });

    it('getParamSchema() should return the parameter schema', () => {
      expect(tool.getParamSchema()).toBe(basicParamSchema);
    });
  });

  describe('Callable Function - Argument Validation', () => {
    it('should call paramSchema.parse with the provided arguments', async () => {
      const omitSpy = jest
        .spyOn(basicParamSchema, 'omit')
        .mockImplementation(() => basicParamSchema);
      const currentTool = ToolboxTool(
        mockTransport,
        toolName,
        toolDescription,
        basicParamSchema,
      );
      const parseSpy = jest.spyOn(basicParamSchema, 'parse');
      const callArgs = {query: 'test query'};
      mockTransport.toolInvoke.mockResolvedValueOnce('success');

      await currentTool(callArgs);

      expect(parseSpy).toHaveBeenCalledWith(callArgs);
      parseSpy.mockRestore();
      omitSpy.mockRestore();
    });

    it('should throw a formatted ZodError if argument validation fails', async () => {
      const currentTool = ToolboxTool(
        mockTransport,
        toolName,
        toolDescription,
        basicParamSchema,
      );
      const invalidArgs = {query: ''}; // Fails because of empty string

      await expect(currentTool(invalidArgs)).rejects.toThrow(
        `Argument validation failed for tool "${toolName}":\n - query: Query cannot be empty`,
      );
      expect(mockTransport.toolInvoke).not.toHaveBeenCalled();
    });

    it('should handle multiple ZodError issues in the validation error message', async () => {
      const complexSchema = z.object({
        name: z.string().min(1, 'Name is required'),
        age: z.number().positive('Age must be positive'),
      });
      const currentTool = ToolboxTool(
        mockTransport,
        toolName,
        toolDescription,
        complexSchema,
      );
      const invalidArgs = {name: '', age: -5};

      await expect(currentTool(invalidArgs)).rejects.toThrow(
        new RegExp(
          `Argument validation failed for tool "${toolName}":\\s*-\\s*name: Name is required\\s*-\\s*age: Age must be positive`,
        ),
      );
      expect(mockTransport.toolInvoke).not.toHaveBeenCalled();
    });

    it('should throw a generic error if paramSchema.parse throws a non-ZodError', async () => {
      const customError = new Error('A non-Zod parsing error occurred!');
      const failingSchema = {
        shape: {},
        parse: jest.fn().mockImplementation(() => {
          throw customError;
        }),
        omit: jest.fn().mockReturnThis(),
      } as unknown as ZodObject<ZodRawShape>;
      const currentTool = ToolboxTool(
        mockTransport,
        toolName,
        toolDescription,
        failingSchema,
      );
      const callArgs = {query: 'some query'};

      await expect(currentTool(callArgs)).rejects.toThrow(
        `Argument validation failed: ${String(customError)}`,
      );
      expect(mockTransport.toolInvoke).not.toHaveBeenCalled();
    });

    it('should use an empty object as default if no arguments are provided and schema allows it', async () => {
      const emptySchema = z.object({});

      const omitSpy = jest
        .spyOn(emptySchema, 'omit')
        .mockImplementation(() => emptySchema);
      const parseSpy = jest.spyOn(emptySchema, 'parse');
      const currentTool = ToolboxTool(
        mockTransport,
        toolName,
        toolDescription,
        emptySchema,
      );
      mockTransport.toolInvoke.mockResolvedValueOnce('success');

      await currentTool();

      expect(parseSpy).toHaveBeenCalledWith({});
      expect(mockTransport.toolInvoke).toHaveBeenCalled();
      parseSpy.mockRestore();
      omitSpy.mockRestore();
    });

    it('should fail validation if no arguments are given and schema requires them', async () => {
      const currentTool = ToolboxTool(
        mockTransport,
        toolName,
        toolDescription,
        basicParamSchema,
      );
      // Asserts our wrapper text and the offending param, not zod's own
      // message wording, which differs between zod v3 and v4.
      await expect(currentTool()).rejects.toThrow(
        /^Argument validation failed for tool "myTestTool":\n - query: /,
      );
      expect(mockTransport.toolInvoke).not.toHaveBeenCalled();
    });
  });

  describe('Callable Function - API Call Execution', () => {
    const validArgs = {query: 'search term', limit: 10};
    const mockApiResponseData = {result: 'Data from API'};

    beforeEach(() => {
      tool = ToolboxTool(
        mockTransport,
        toolName,
        toolDescription,
        basicParamSchema,
      );
    });

    it('should call toolInvoke with the validated payload', async () => {
      mockTransport.toolInvoke.mockResolvedValueOnce(
        mockApiResponseData['result'],
      );

      const result = await tool(validArgs);

      expect(mockTransport.toolInvoke).toHaveBeenCalledTimes(1);
      expect(mockTransport.toolInvoke).toHaveBeenCalledWith(
        toolName,
        validArgs,
        {},
      );
      expect(result).toEqual(mockApiResponseData['result']);
    });

    it('should warn when using an HTTP URL with clientHeaders', async () => {
      const httpTransport = new MockTransport('http://api.insecure.com');
      const currentTool = ToolboxTool(
        httpTransport,
        toolName,
        toolDescription,
        basicParamSchema,
        {}, // authTokenGetters
        {}, // requiredAuthnParams
        [], // requiredAuthzTokens
        {}, // boundParams
        {'x-api-key': 'key'}, // clientHeaders
      );
      httpTransport.toolInvoke.mockResolvedValueOnce('success');
      await currentTool({query: 'test'});
      expect(consoleWarnSpy).toHaveBeenCalledWith(
        'This connection is using HTTP. To prevent credential exposure, please ensure all communication is sent over HTTPS.',
      );
    });

    it('should warn when using an HTTP URL with authTokenGetters', async () => {
      const httpTransport = new MockTransport('http://api.insecure.com');
      const currentTool = ToolboxTool(
        httpTransport,
        toolName,
        toolDescription,
        basicParamSchema,
        {service1: () => 'token'}, // authTokenGetters
      );
      httpTransport.toolInvoke.mockResolvedValueOnce('success');
      await currentTool({query: 'test'});
      expect(consoleWarnSpy).toHaveBeenCalledWith(
        'This connection is using HTTP. To prevent credential exposure, please ensure all communication is sent over HTTPS.',
      );
    });

    it('should re-throw the error if toolInvoke fails', async () => {
      const apiError = new Error('API request failed');
      mockTransport.toolInvoke.mockRejectedValueOnce(apiError);

      await expect(tool(validArgs)).rejects.toThrow(apiError);
      expect(mockTransport.toolInvoke).toHaveBeenCalledWith(
        toolName,
        validArgs,
        {},
      );
    });

    it('should omit null and undefined values from the final payload', async () => {
      const paramSchemaWithOptional = z.object({
        required_param: z.string(),
        optional_param1: z.string().nullish(),
        optional_param2: z.string().nullish(),
      });

      const toolWithOptionalParams = ToolboxTool(
        mockTransport,
        toolName,
        toolDescription,
        paramSchemaWithOptional,
      );

      mockTransport.toolInvoke.mockResolvedValueOnce('success');

      const callArgs = {
        required_param: 'value',
        optional_param1: null,
        optional_param2: undefined,
      };

      await toolWithOptionalParams(callArgs);

      expect(mockTransport.toolInvoke).toHaveBeenCalledWith(
        toolName,
        {required_param: 'value'},
        {},
      );
    });
  });

  describe('Bound Parameters Functionality', () => {
    beforeEach(() => {
      tool = ToolboxTool(
        mockTransport,
        toolName,
        toolDescription,
        basicParamSchema,
      );
    });

    it('should create a new tool with bound parameters using bindParams', () => {
      const boundTool = tool.bindParams({limit: 10});
      expect(boundTool).not.toBe(tool);
      expect(boundTool.boundParams).toEqual({limit: 10});
      expect(tool.boundParams).toEqual({});
    });

    it('should remove bound parameters from the parameter schema', () => {
      const boundTool = tool.bindParam('limit', 10);
      expect(Object.keys(boundTool.getParamSchema().shape)).toEqual(['query']);
      expect(Object.keys(tool.getParamSchema().shape)).toEqual([
        'query',
        'limit',
      ]);

      const fullyBoundTool = boundTool.bindParam('query', 'a query');
      expect(fullyBoundTool.getParamSchema().shape).toEqual({});
      expect(fullyBoundTool.boundParams).toEqual({limit: 10, query: 'a query'});
    });

    it('should create a new tool with a single bound parameter using bindParam and use it in the call', async () => {
      const boundTool = tool.bindParam('limit', 20);
      expect(boundTool.boundParams).toEqual({limit: 20});

      // Also test execution
      mockTransport.toolInvoke.mockResolvedValueOnce('success');

      await boundTool({query: 'single bind test'});
      expect(mockTransport.toolInvoke).toHaveBeenCalledWith(
        toolName,
        {query: 'single bind test', limit: 20},
        {},
      );
    });

    it('should merge bound parameters with call arguments in the final payload', async () => {
      const boundTool = tool.bindParams({limit: 5});
      mockTransport.toolInvoke.mockResolvedValueOnce('success');

      await boundTool({query: 'specific query'});
      expect(mockTransport.toolInvoke).toHaveBeenCalledWith(
        toolName,
        {
          query: 'specific query',
          limit: 5,
        },
        {},
      );
    });

    it('should not require bound parameters to be provided at call time', async () => {
      const boundTool = tool.bindParams({query: 'default query'});
      mockTransport.toolInvoke.mockResolvedValueOnce('success');

      await boundTool({limit: 15});
      expect(mockTransport.toolInvoke).toHaveBeenCalledWith(
        toolName,
        {
          query: 'default query',
          limit: 15,
        },
        {},
      );
    });

    it('should validate only the user-provided arguments, not the bound ones', async () => {
      const boundTool = tool.bindParams({query: 'a valid query'});
      mockTransport.toolInvoke.mockResolvedValueOnce('success');
      // This call is valid because 'query' is bound, and no invalid args are passed
      await expect(boundTool()).resolves.toBe('success');
    });

    it('should throw an error when trying to re-bind an already bound parameter', () => {
      const boundTool = tool.bindParams({limit: 10});
      const expectedError = `Cannot re-bind parameter: parameter 'limit' is already bound in tool '${toolName}'.`;
      expect(() => boundTool.bindParams({limit: 20})).toThrow(expectedError);
    });

    it('should throw an error when trying to bind a parameter that does not exist', () => {
      const expectedError = `Unable to bind parameter: no parameter named 'nonExistent' in tool '${toolName}'.`;
      expect(() => tool.bindParams({nonExistent: 'value'})).toThrow(
        expectedError,
      );
    });

    it('should resolve function values in bound parameters before making the API call', async () => {
      const dynamicQuery = async () => 'resolved-query';
      const boundTool = tool.bindParams({query: dynamicQuery});
      mockTransport.toolInvoke.mockResolvedValueOnce('success');

      await boundTool({limit: 5});
      expect(utils.resolveValue).toHaveBeenCalledWith(dynamicQuery);
      expect(mockTransport.toolInvoke).toHaveBeenCalledWith(
        toolName,
        {
          query: 'resolved-query',
          limit: 5,
        },
        {},
      );
    });

    it('should throw an error with unexpected parameter message if user provides a parameter that is already bound', async () => {
      const boundTool = tool.bindParams({limit: 5});
      await expect(
        boundTool({query: 'some string', limit: 10}), // user tries to pass down limit
      ).rejects.toThrow("unexpected parameter 'limit' provided");
    });
  });

  describe('Authentication Functionality', () => {
    const initialRequiredAuthn = {paramA: ['service1', 'service2']};
    const initialRequiredAuthz = ['service3'];

    beforeEach(() => {
      tool = ToolboxTool(
        mockTransport,
        toolName,
        toolDescription,
        basicParamSchema,
        {}, // authTokenGetters
        initialRequiredAuthn,
        initialRequiredAuthz,
        {}, // boundParams
        {}, // clientHeaders
      );
    });

    it('should throw an error if called with unmet authentication requirements', async () => {
      await expect(tool({query: 'test'})).rejects.toThrow(
        'One or more of the following authn services are required to invoke this tool: service1,service2,service3',
      );
    });

    it('should add a single auth token getter and create a new tool', () => {
      (utils.identifyAuthRequirements as jest.Mock).mockReturnValue([
        {paramA: ['service2']},
        ['service3'],
        new Set(['service1']),
      ]);
      const newTool = tool.addAuthTokenGetter('service1', () => 'token1');

      expect(newTool).not.toBe(tool);
      expect(Object.keys(newTool.authTokenGetters)).toContain('service1');
      expect(newTool.requiredAuthnParams).toEqual({paramA: ['service2']});
      expect(newTool.requiredAuthzTokens).toEqual(['service3']);
    });

    it('should add multiple auth token getters', () => {
      (utils.identifyAuthRequirements as jest.Mock).mockReturnValue([
        {},
        [],
        new Set(['service1', 'service2', 'service3']),
      ]);
      const newTool = tool.addAuthTokenGetters({
        service1: () => 'token1',
        service2: () => 'token2',
        service3: () => 'token3',
      });

      expect(Object.keys(newTool.authTokenGetters)).toEqual([
        'service1',
        'service2',
        'service3',
      ]);
      expect(newTool.requiredAuthnParams).toEqual({});
      expect(newTool.requiredAuthzTokens).toEqual([]);
    });

    it('should call the API with the correct auth headers', async () => {
      const readyTool = ToolboxTool(
        mockTransport,
        toolName,
        toolDescription,
        basicParamSchema,
      );
      (utils.identifyAuthRequirements as jest.Mock).mockReturnValue([
        {},
        [],
        new Set(['service1', 'service3']),
      ]);
      const authedTool = readyTool.addAuthTokenGetters({
        service1: () => 'token-one',
        service3: async () => 'token-three',
      });
      mockTransport.toolInvoke.mockResolvedValue('success');
      await authedTool({query: 'a query'});
      expect(mockTransport.toolInvoke).toHaveBeenCalledWith(
        toolName,
        {query: 'a query'},
        {
          service1_token: 'token-one',
          service3_token: 'token-three',
        },
      );
    });

    it('should throw an error if an auth token getter does not return a string', async () => {
      (utils.identifyAuthRequirements as jest.Mock).mockReturnValue([
        {},
        [],
        new Set(['service1']),
      ]);
      const badTokenGetter = () => 12345;
      const authedTool = tool.addAuthTokenGetter(
        'service1',
        badTokenGetter as unknown as () => string,
      );
      // Manually clear requirements to bypass the initial check
      authedTool.requiredAuthnParams = {};
      authedTool.requiredAuthzTokens = [];

      await expect(authedTool({query: 'a query'})).rejects.toThrow(
        "Auth token getter for 'service1' did not return a string.",
      );
    });

    it('should throw an error when registering a duplicate auth source', () => {
      (utils.identifyAuthRequirements as jest.Mock).mockReturnValue([
        {},
        [],
        new Set(['service1']),
      ]);
      const newTool = tool.addAuthTokenGetter('service1', () => 'token1');
      expect(() =>
        newTool.addAuthTokenGetter('service1', () => 'token1-new'),
      ).toThrow(
        `Authentication source(s) \`service1\` already registered in tool \`${toolName}\`.`,
      );
    });

    it('should throw an error if an unused auth source is provided', () => {
      (utils.identifyAuthRequirements as jest.Mock).mockReturnValue([
        initialRequiredAuthn,
        initialRequiredAuthz,
        new Set(), // No services from the getter were used
      ]);

      expect(() =>
        tool.addAuthTokenGetter('unusedService', () => 'token'),
      ).toThrow(
        `Authentication source(s) \`unusedService\` unused by tool \`${toolName}\`.`,
      );
    });

    it('should throw an error if adding an auth token conflicts with a client header', () => {
      const toolWithClientHeader = ToolboxTool(
        mockTransport,
        toolName,
        toolDescription,
        basicParamSchema,
        {},
        {},
        [],
        {},
        {service1_token: 'api-key'}, // This will conflict
      );

      expect(() =>
        toolWithClientHeader.addAuthTokenGetter('service1', () => 'token'),
      ).toThrow(
        'Client header(s) `service1_token` already registered in client. Cannot register the same headers in the client as well as tool.',
      );
    });
    it('should override client headers with auth token getters during API call', async () => {
      const clientHeaders = {
        service1_token: 'value-from-client',
        'x-another-header': 'client-value',
      };

      const authTokenGetters = {
        service1: () => 'value-from-auth',
      };

      const toolWithConflict = ToolboxTool(
        mockTransport,
        toolName,
        toolDescription,
        basicParamSchema,
        authTokenGetters, // Contains 'service1'
        {},
        [],
        {},
        clientHeaders, // Contains the conflicting 'service1_token'
      );

      mockTransport.toolInvoke.mockResolvedValueOnce('success');

      await toolWithConflict({query: 'test'});

      // Assert that the final headers sent to the API used the value from the auth token
      expect(mockTransport.toolInvoke).toHaveBeenCalledWith(
        toolName,
        {query: 'test'},
        {
          service1_token: 'value-from-auth',
          'x-another-header': 'client-value',
        },
      );
    });

    it('should throw an error if client header does not resolve to a string', async () => {
      const clientHeaders: ClientHeadersConfig = {
        'X-Valid-Header': 'valid-string',
        'X-Invalid-Header': (() => 123) as unknown as () => string,
      };

      const toolWithBadHeader = ToolboxTool(
        mockTransport,
        toolName,
        toolDescription,
        basicParamSchema,
        {},
        {},
        [],
        {},
        clientHeaders,
      );

      await expect(toolWithBadHeader({query: 'test'})).rejects.toThrow(
        "Client header 'X-Invalid-Header' did not resolve to a string.",
      );
    });
  });

  describe('Secure Parameters', () => {
    const sampleSecureParams: import('../src/toolbox_core/protocol.js').ParameterSchema[] =
      [
        {
          name: 'apiKey',
          type: 'string',
          description: 'Secret API Key',
          required: true,
        },
        {
          name: 'dbPassword',
          type: 'string',
          description: 'Database Password',
          required: false,
        },
      ];

    let secureTool: ReturnType<typeof ToolboxTool>;

    beforeEach(() => {
      secureTool = ToolboxTool(
        mockTransport,
        toolName,
        toolDescription,
        basicParamSchema,
        {},
        {},
        [],
        {},
        {},
        sampleSecureParams,
      );
    });

    it('should assign secureParams and getSecureParams()', () => {
      expect(secureTool.secureParams).toEqual(sampleSecureParams);
      expect(secureTool.getSecureParams()).toEqual(sampleSecureParams);
      expect(secureTool.boundSecureParams).toEqual({});
      expect(secureTool.getBoundSecureParams()).toEqual({});
    });

    it('should return frozen boundSecureParams to prevent tool state mutation', () => {
      const boundTool = secureTool.bindSecureParam('apiKey', 'secret-123');
      const boundObj = boundTool.getBoundSecureParams();

      expect(Object.isFrozen(boundObj)).toBe(true);
      expect(Object.isFrozen(boundTool.boundSecureParams)).toBe(true);

      // Attempting mutation on getBoundSecureParams() should throw in strict mode
      expect(() => {
        (boundObj as Record<string, unknown>).apiKey = 'tampered-key';
      }).toThrow(TypeError);

      expect(() => {
        (boundObj as Record<string, unknown>).newKey = 'injected';
      }).toThrow(TypeError);

      // Verify internal tool state was not mutated
      expect(boundTool.getBoundSecureParams()).toEqual({apiKey: 'secret-123'});
      expect(boundTool.boundSecureParams).toEqual({apiKey: 'secret-123'});
    });

    it('should return deep-cloned secureParams from getSecureParams() to prevent tool state mutation', () => {
      const schemas = secureTool.getSecureParams();
      expect(schemas).toEqual(sampleSecureParams);
      expect(schemas).not.toBe(secureTool.secureParams);

      // Mutating the returned array should not affect tool state
      schemas.pop();
      expect(schemas).toHaveLength(1);
      expect(secureTool.getSecureParams()).toHaveLength(2);
      expect(secureTool.secureParams).toHaveLength(2);

      // Mutating an element inside the returned array should not affect tool state
      const schemas2 = secureTool.getSecureParams();
      schemas2[0].name = 'tampered-name';
      expect(secureTool.getSecureParams()[0].name).toBe('apiKey');
      expect(secureTool.secureParams[0].name).toBe('apiKey');
    });

    it('should preserve schema isolation (secure params not in public params)', () => {
      const publicShape = secureTool.params.shape;
      expect(publicShape).toHaveProperty('query');
      expect(publicShape).toHaveProperty('limit');
      expect(publicShape).not.toHaveProperty('apiKey');
      expect(publicShape).not.toHaveProperty('dbPassword');
    });

    it('should successfully bind a single secure parameter with a static value', async () => {
      const boundTool = secureTool.bindSecureParam('apiKey', 'secret-123');

      expect(boundTool).not.toBe(secureTool);
      expect(boundTool.secureParams).toHaveLength(1);
      expect(boundTool.secureParams[0].name).toBe('dbPassword');
      expect(boundTool.boundSecureParams).toEqual({apiKey: 'secret-123'});
      // Original tool unchanged
      expect(secureTool.secureParams).toHaveLength(2);
      expect(secureTool.boundSecureParams).toEqual({});

      mockTransport.toolInvoke.mockResolvedValueOnce('Success');
      await boundTool({query: 'hello'});

      expect(mockTransport.toolInvoke).toHaveBeenCalledWith(
        toolName,
        {query: 'hello'},
        {},
        {apiKey: 'secret-123'},
      );
    });

    it('should bind secure parameters with sync and async callables', async () => {
      const boundTool = secureTool.bindSecureParams({
        apiKey: () => 'dynamic-api-key',
        dbPassword: async () => 'async-db-pass',
      });

      mockTransport.toolInvoke.mockResolvedValueOnce('Success');
      await boundTool({query: 'hello'});

      expect(mockTransport.toolInvoke).toHaveBeenCalledWith(
        toolName,
        {query: 'hello'},
        {},
        {
          apiKey: 'dynamic-api-key',
          dbPassword: 'async-db-pass',
        },
      );
    });

    it('should support secure parameter chaining', () => {
      const boundTool = secureTool
        .bindSecureParam('apiKey', 'key1')
        .bindSecureParam('dbPassword', 'pass1');

      expect(boundTool.secureParams).toHaveLength(0);
      expect(boundTool.boundSecureParams).toEqual({
        apiKey: 'key1',
        dbPassword: 'pass1',
      });
    });

    it('should throw when re-binding an already bound secure parameter', () => {
      const boundTool = secureTool.bindSecureParam('apiKey', 'secret1');
      expect(() => boundTool.bindSecureParam('apiKey', 'secret2')).toThrow(
        "Cannot re-bind secure parameter: parameter 'apiKey' is already bound in tool 'myTestTool'.",
      );
    });

    it('should throw when calling bindParam on a secure parameter', () => {
      expect(() => secureTool.bindParam('apiKey', 'val')).toThrow(
        "parameter 'apiKey' is a secure parameter; use bindSecureParam/bindSecureParams instead",
      );
    });

    it('should throw when calling bindSecureParam on a regular parameter', () => {
      expect(() => secureTool.bindSecureParam('query', 'val')).toThrow(
        "parameter 'query' is a regular parameter; use bindParam/bindParams instead",
      );
    });

    it('should throw when calling bindSecureParam on an unknown parameter', () => {
      expect(() => secureTool.bindSecureParam('unknownParam', 'val')).toThrow(
        "unable to bind secure parameters: no secure parameter named 'unknownParam' in tool 'myTestTool'.",
      );
    });

    it('should fast-fail when missing required secure parameter before transport call', async () => {
      // apiKey is required and unbound
      await expect(secureTool({query: 'hello'})).rejects.toThrow(
        "Missing required secure parameter(s) ['apiKey'] for tool 'myTestTool'",
      );
      expect(mockTransport.toolInvoke).not.toHaveBeenCalled();
    });

    it('should fast-fail when missing secure parameter that omits required field (defaults to required)', async () => {
      const toolWithOmittedRequired = ToolboxTool(
        mockTransport,
        toolName,
        toolDescription,
        basicParamSchema,
        {},
        {},
        [],
        {},
        {},
        [
          {
            name: 'secretToken',
            type: 'string',
            description: 'Secret Token without explicit required field',
          },
        ],
      );

      await expect(toolWithOmittedRequired({query: 'hello'})).rejects.toThrow(
        "Missing required secure parameter(s) ['secretToken'] for tool 'myTestTool'",
      );
      expect(mockTransport.toolInvoke).not.toHaveBeenCalled();

      // Should succeed when bound
      const boundTool = toolWithOmittedRequired.bindSecureParam(
        'secretToken',
        'my-secret',
      );
      mockTransport.toolInvoke.mockResolvedValueOnce('Success');
      await boundTool({query: 'hello'});
      expect(mockTransport.toolInvoke).toHaveBeenCalledWith(
        toolName,
        {query: 'hello'},
        {},
        {secretToken: 'my-secret'},
      );
    });

    it('should throw prompt-injection error if secure parameter name is provided in callArguments', async () => {
      const boundTool = secureTool.bindSecureParam('apiKey', 'secret-123');

      await expect(
        boundTool({query: 'hello', apiKey: 'injected'}),
      ).rejects.toThrow("unexpected parameter 'apiKey' provided");

      expect(mockTransport.toolInvoke).not.toHaveBeenCalled();
    });

    it('should throw prompt-injection error if unbound secure parameter name is provided in callArguments', async () => {
      const boundTool = secureTool.bindSecureParam('apiKey', 'secret-123');

      await expect(
        boundTool({query: 'hello', dbPassword: 'injected'}),
      ).rejects.toThrow("unexpected parameter 'dbPassword' provided");

      expect(mockTransport.toolInvoke).not.toHaveBeenCalled();
    });
  });
});
