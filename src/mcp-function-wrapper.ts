// import { DynamicStructuredTool } from "@langchain/core/tools";
// import { z } from "zod";

// interface MCPServerConfig {
//   server_label: string;
//   server_description: string;
//   server_url: string;
//   auth_token?: string;
// }

// let requestIdCounter = 0;

// /**
//  * Parse SSE (Server-Sent Events) response from MCP server
//  */
// async function parseSSEResponse(response: Response): Promise<any> {
//   const text = await response.text();

//   // Parse SSE format - extract JSON from event data
//   const lines = text.split("\n");
//   let jsonData = "";

//   for (const line of lines) {
//     if (line.startsWith("data: ")) {
//       jsonData += line.substring(6);
//     }
//   }

//   if (jsonData) {
//     return JSON.parse(jsonData);
//   }

//   throw new Error("No valid JSON data found in SSE response");
// }

// /**
//  * Initialize MCP session and fetch available tools
//  */
// async function fetchMCPTools(serverUrl: string, authToken?: string) {
//   try {
//     // Initialize session
//     const initResponse = await fetch(serverUrl, {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//         Accept: "application/json, text/event-stream",
//         ...(authToken && { "mcp-authentication": authToken }),
//       },
//       body: JSON.stringify({
//         jsonrpc: "2.0",
//         method: "initialize",
//         params: {
//           protocolVersion: "2024-11-05",
//           capabilities: {},
//           clientInfo: {
//             name: "langchain-mcp-client",
//             version: "1.0.0",
//           },
//         },
//         id: ++requestIdCounter,
//       }),
//     });

//     if (!initResponse.ok) {
//       throw new Error(`MCP init failed with status: ${initResponse.status}`);
//     }

//     const initData = await parseSSEResponse(initResponse);

//     if (initData.error) {
//       throw new Error(`MCP init error: ${initData.error.message}`);
//     }

//     // Get session ID from response headers or body
//     const sessionId =
//       initResponse.headers.get("mcp-session-id") || initData.result?.sessionId;

//     // Now fetch tools list
//     const toolsResponse = await fetch(serverUrl, {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//         Accept: "application/json, text/event-stream",
//         ...(authToken && { "mcp-authentication": authToken }),
//         ...(sessionId && { "mcp-session-id": sessionId }),
//       },
//       body: JSON.stringify({
//         jsonrpc: "2.0",
//         method: "tools/list",
//         params: {},
//         id: ++requestIdCounter,
//       }),
//     });

//     if (!toolsResponse.ok) {
//       throw new Error(
//         `MCP tools/list failed with status: ${toolsResponse.status}`
//       );
//     }

//     const toolsData = await parseSSEResponse(toolsResponse);

//     if (toolsData.error) {
//       throw new Error(`MCP tools/list error: ${toolsData.error.message}`);
//     }

//     return {
//       tools: toolsData.result?.tools || [],
//       sessionId,
//     };
//   } catch (error) {
//     console.error("Error fetching MCP tools:", error);
//     return { tools: [], sessionId: null };
//   }
// }

// /**
//  * Calls an MCP tool
//  */
// async function callMCPTool(
//   serverUrl: string,
//   toolName: string,
//   args: any,
//   sessionId: string | null,
//   authToken?: string
// ) {
//   try {
//     const response = await fetch(serverUrl, {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//         Accept: "application/json, text/event-stream",
//         ...(authToken && { "mcp-authentication": authToken }),
//         ...(sessionId && { "mcp-session-id": sessionId }),
//       },
//       body: JSON.stringify({
//         jsonrpc: "2.0",
//         method: "tools/call",
//         params: {
//           name: toolName,
//           arguments: args,
//         },
//         id: ++requestIdCounter,
//       }),
//     });

//     if (!response.ok) {
//       throw new Error(`MCP tool call failed with status: ${response.status}`);
//     }

//     const data = await parseSSEResponse(response);

//     if (data.error) {
//       throw new Error(`MCP tool call error: ${data.error.message}`);
//     }

//     return data.result?.content?.[0]?.text || JSON.stringify(data.result);
//   } catch (error) {
//     console.error("Error calling MCP tool:", error);
//     throw error;
//   }
// }

// /**
//  * Converts MCP tools to LangChain function calling tools
//  */
// export async function createMCPFunctionTools(config: MCPServerConfig) {
//   const { tools: mcpTools, sessionId } = await fetchMCPTools(
//     config.server_url,
//     config.auth_token
//   );
//   console.log(sessionId, "sessionId");
//   const langchainTools = mcpTools.map((tool: any) => {
//     // Convert MCP input schema to Zod schema
//     const zodSchema: any = {};

//     if (tool.inputSchema?.properties) {
//       for (const [key, value] of Object.entries(tool.inputSchema.properties)) {
//         const prop: any = value;

//         // Basic type mapping
//         if (prop.type === "string") {
//           zodSchema[key] = z.string().describe(prop.description || "");
//         } else if (prop.type === "number") {
//           zodSchema[key] = z.number().describe(prop.description || "");
//         } else if (prop.type === "boolean") {
//           zodSchema[key] = z.boolean().describe(prop.description || "");
//         } else {
//           zodSchema[key] = z.any().describe(prop.description || "");
//         }

//         // Handle optional fields
//         if (!tool.inputSchema.required?.includes(key)) {
//           zodSchema[key] = zodSchema[key].optional();
//         }
//       }
//     }

//     return new DynamicStructuredTool({
//       name: tool.name,
//       description: tool.description || config.server_description,
//       schema: z.object(zodSchema),
//       func: async (args) => {
//         return await callMCPTool(
//           config.server_url,
//           tool.name,
//           args,
//           sessionId,
//           config.auth_token
//         );
//       },
//     });
//   });

//   return langchainTools;
// }
import { DynamicStructuredTool } from "@langchain/core/tools";
import { z } from "zod";

interface MCPServerConfig {
  server_url: string;
  auth_token?: string;
  enabledTools?: string[]; // If specified, only these tools will be enabled
  disabledTools?: string[]; // If specified, these tools will be disabled
}

export interface MCPToolInfo {
  name: string;
  description: string;
  inputSchema?: {
    type?: string;
    properties?: Record<
      string,
      {
        type: string;
        description?: string;
      }
    >;
    required?: string[];
  };
}

let requestIdCounter = 0;

/**
 * Check if a tool should be included based on filter configuration
 */
function shouldIncludeTool(
  toolName: string,
  enabledTools?: string[],
  disabledTools?: string[]
): boolean {
  // If enabledTools is specified, only include tools in that list
  if (enabledTools && enabledTools.length > 0) {
    return enabledTools.includes(toolName);
  }

  // If disabledTools is specified, exclude tools in that list
  if (disabledTools && disabledTools.length > 0) {
    return !disabledTools.includes(toolName);
  }

  // By default, include all tools
  return true;
}

/**
 * Parse SSE (Server-Sent Events) response from MCP server
 */
async function parseSSEResponse(response: Response): Promise<any> {
  const text = await response.text();

  // Parse SSE format - extract JSON from event data
  const lines = text.split("\n");
  let jsonData = "";

  for (const line of lines) {
    if (line.startsWith("data: ")) {
      jsonData += line.substring(6);
    }
  }

  if (jsonData) {
    return JSON.parse(jsonData);
  }

  throw new Error("No valid JSON data found in SSE response");
}

/**
 * Initialize MCP session and fetch available tools
 */
async function fetchMCPTools(serverUrl: string, authToken?: string) {
  try {
    // Initialize session
    const initResponse = await fetch(serverUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json, text/event-stream",
        ...(authToken && { "mcp-authentication": authToken }),
      },
      body: JSON.stringify({
        jsonrpc: "2.0",
        method: "initialize",
        params: {
          protocolVersion: "2024-11-05",
          capabilities: {},
          clientInfo: {
            name: "langchain-mcp-client",
            version: "1.0.0",
          },
        },
        id: ++requestIdCounter,
      }),
    });

    if (!initResponse.ok) {
      throw new Error(`MCP init failed with status: ${initResponse.status}`);
    }

    const initData = await parseSSEResponse(initResponse);

    if (initData.error) {
      throw new Error(`MCP init error: ${initData.error.message}`);
    }

    // Get session ID from response headers or body
    const sessionId =
      initResponse.headers.get("mcp-session-id") || initData.result?.sessionId;

    // Now fetch tools list
    const toolsResponse = await fetch(serverUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json, text/event-stream",
        ...(authToken && { "mcp-authentication": authToken }),
        ...(sessionId && { "mcp-session-id": sessionId }),
      },
      body: JSON.stringify({
        jsonrpc: "2.0",
        method: "tools/list",
        params: {},
        id: ++requestIdCounter,
      }),
    });

    if (!toolsResponse.ok) {
      throw new Error(
        `MCP tools/list failed with status: ${toolsResponse.status}`
      );
    }

    const toolsData = await parseSSEResponse(toolsResponse);

    if (toolsData.error) {
      throw new Error(`MCP tools/list error: ${toolsData.error.message}`);
    }

    return {
      tools: toolsData.result?.tools || [],
      sessionId,
    };
  } catch (error) {
    console.error("Error fetching MCP tools:", error);
    return { tools: [], sessionId: null };
  }
}

/**
 * Calls an MCP tool
 */
async function callMCPTool(
  serverUrl: string,
  toolName: string,
  args: any,
  sessionId: string | null,
  authToken?: string
) {
  try {
    const response = await fetch(serverUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json, text/event-stream",
        ...(authToken && { "mcp-authentication": authToken }),
        ...(sessionId && { "mcp-session-id": sessionId }),
      },
      body: JSON.stringify({
        jsonrpc: "2.0",
        method: "tools/call",
        params: {
          name: toolName,
          arguments: args,
        },
        id: ++requestIdCounter,
      }),
    });

    if (!response.ok) {
      throw new Error(`MCP tool call failed with status: ${response.status}`);
    }

    const data = await parseSSEResponse(response);

    if (data.error) {
      throw new Error(`MCP tool call error: ${data.error.message}`);
    }

    return data.result?.content?.[0]?.text || JSON.stringify(data.result);
  } catch (error) {
    console.error("Error calling MCP tool:", error);
    throw error;
  }
}

/**
 * Converts MCP tools to LangChain function calling tools
 */
export async function createMCPFunctionTools(config: MCPServerConfig) {
  const { tools: mcpTools, sessionId } = await fetchMCPTools(
    config.server_url,
    config.auth_token
  );

  // Filter out internal/meta tools and apply user-defined filters
  const filteredTools = mcpTools.filter((tool: any) => {
    // Filter internal tools
    const internalToolPatterns = [
      "list_tools",
      "wrapper",
      "internal_",
      "meta_",
    ];
    const isInternal = internalToolPatterns.some((pattern) =>
      tool.name.toLowerCase().includes(pattern)
    );
    if (isInternal) return false;

    // Apply user-defined enable/disable filters
    return shouldIncludeTool(
      tool.name,
      config.enabledTools,
      config.disabledTools
    );
  });

  const langchainTools = filteredTools.map((tool: any) => {
    // Convert MCP input schema to Zod schema
    const zodSchema: any = {};

    if (tool.inputSchema?.properties) {
      for (const [key, value] of Object.entries(tool.inputSchema.properties)) {
        const prop: any = value;

        // Basic type mapping
        if (prop.type === "string") {
          zodSchema[key] = z.string().describe(prop.description || "");
        } else if (prop.type === "number") {
          zodSchema[key] = z.number().describe(prop.description || "");
        } else if (prop.type === "boolean") {
          zodSchema[key] = z.boolean().describe(prop.description || "");
        } else {
          zodSchema[key] = z.any().describe(prop.description || "");
        }

        // Handle optional fields
        if (!tool.inputSchema.required?.includes(key)) {
          zodSchema[key] = zodSchema[key].optional();
        }
      }
    }

    // Add note to description if tool has no parameters
    const hasParameters =
      tool.inputSchema?.properties &&
      Object.keys(tool.inputSchema.properties).length > 0;
    const enhancedDescription = hasParameters
      ? tool.description
      : `${tool.description} [Note: This tool takes NO parameters - call with empty object {}]`;

    return new DynamicStructuredTool({
      name: tool.name,
      description: enhancedDescription,
      schema: z.object(zodSchema),
      func: async (args) => {
        return await callMCPTool(
          config.server_url,
          tool.name,
          args,
          sessionId,
          config.auth_token
        );
      },
    });
  });

  return langchainTools;
}

/**
 * Lists all available tools from the MCP server
 * @param config MCP server configuration
 * @returns Array of tool information objects
 */
export async function listMCPTools(
  config: MCPServerConfig
): Promise<MCPToolInfo[]> {
  const { tools: mcpTools } = await fetchMCPTools(
    config.server_url,
    config.auth_token
  );

  return mcpTools
    .filter((tool: any) => {
      // Filter out internal/meta tools
      const internalToolPatterns = [
        "list_tools",
        "wrapper",
        "internal_",
        "meta_",
      ];
      const isInternal = internalToolPatterns.some((pattern) =>
        tool.name.toLowerCase().includes(pattern)
      );
      if (isInternal) return false;

      // Apply user-defined enable/disable filters
      return shouldIncludeTool(
        tool.name,
        config.enabledTools,
        config.disabledTools
      );
    })
    .map((tool: any) => ({
      name: tool.name,
      description: tool.description || "No description provided",
      inputSchema: tool.inputSchema,
    }));
}
