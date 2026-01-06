// import { ChatOpenAI } from "@langchain/openai";
// import { createMCPFunctionTools } from "./mcp-function-wrapper.js";
// import {
//   HumanMessage,
//   ToolMessage,
//   BaseMessage,
//   AIMessage,
// } from "@langchain/core/messages";

// const chatModel = "llama3.1:latest"; //"gpt-4.1"; //
// const access_token =
//   "base64-eyJhY2Nlc3NfdG9rZW4iOiJleUpoYkdjaU9pSklVekkxTmlJc0luUjVjQ0k2SWtwWFZDSjkuZXlKcGMzTWlPaUpvZEhSd09pOHZNVEkzTGpBdU1DNHhPalUwTXpJeEwyRjFkR2d2ZGpFaUxDSnpkV0lpT2lKa05ETTBOakl5TnkxaFl6QTJMVFEzTkdFdFlqSXpZUzFpWmpBM01XVXdORGd3TkRNaUxDSmhkV1FpT2lKaGRYUm9aVzUwYVdOaGRHVmtJaXdpWlhod0lqb3hOelkzTmpBM01EZ3pMQ0pwWVhRaU9qRTNOamMyTURNME9ETXNJbVZ0WVdsc0lqb2lZV3RoYzJndWMzVnVZWEpBY25WdGMyRnVMbTVsZENJc0luQm9iMjVsSWpvaUlpd2lZWEJ3WDIxbGRHRmtZWFJoSWpwN0luQnliM1pwWkdWeUlqb2laVzFoYVd3aUxDSndjbTkyYVdSbGNuTWlPbHNpWlcxaGFXd2lYWDBzSW5WelpYSmZiV1YwWVdSaGRHRWlPbnNpWlcxaGFXd2lPaUpoYTJGemFDNXpkVzVoY2tCeWRXMXpZVzR1Ym1WMElpd2laVzFoYVd4ZmRtVnlhV1pwWldRaU9uUnlkV1VzSW1aMWJHeGZibUZ0WlNJNklrRnJZWE5vSUZOMWJtRnlJaXdpY0dodmJtVmZkbVZ5YVdacFpXUWlPbVpoYkhObExDSnpkV0lpT2lKa05ETTBOakl5TnkxaFl6QTJMVFEzTkdFdFlqSXpZUzFpWmpBM01XVXdORGd3TkRNaWZTd2ljbTlzWlNJNkltRjFkR2hsYm5ScFkyRjBaV1FpTENKaFlXd2lPaUpoWVd3eElpd2lZVzF5SWpwYmV5SnRaWFJvYjJRaU9pSnZkSEFpTENKMGFXMWxjM1JoYlhBaU9qRTNOamMxT0RnMU56TjlYU3dpYzJWemMybHZibDlwWkNJNklqZzJaRFkzT0ROaExURXpNekF0TkdZek55MDVOVEJsTFdJM05qZGpOREEyT0dWak9TSXNJbWx6WDJGdWIyNTViVzkxY3lJNlptRnNjMlY5LlRBemZ2N05kaGI5TVpuUUZZN3BPMngzYUJEU05zOGRBb0c2S0FudkFkdmMiLCJ0b2tlbl90eXBlIjoiYmVhcmVyIiwiZXhwaXJlc19pbiI6MzYwMCwiZXhwaXJlc19hdCI6MTc2NzYwNzA4MywicmVmcmVzaF90b2tlbiI6Iml4Z216bzJqaDVidiIsInVzZXIiOnsiaWQiOiJkNDM0NjIyNy1hYzA2LTQ3NGEtYjIzYS1iZjA3MWUwNDgwNDMiLCJhdWQiOiJhdXRoZW50aWNhdGVkIiwicm9sZSI6ImF1dGhlbnRpY2F0ZWQiLCJlbWFpbCI6ImFrYXNoLnN1bmFyQHJ1bXNhbi5uZXQiLCJlbWFpbF9jb25maXJtZWRfYXQiOiIyMDI1LTEyLTE5VDEwOjI2OjM3LjkyOTI1MloiLCJwaG9uZSI6IiIsImNvbmZpcm1lZF9hdCI6IjIwMjUtMTItMTlUMTA6MjY6MzcuOTI5MjUyWiIsInJlY292ZXJ5X3NlbnRfYXQiOiIyMDI2LTAxLTA1VDA0OjQ5OjAxLjcxNjg3OFoiLCJsYXN0X3NpZ25faW5fYXQiOiIyMDI2LTAxLTA1VDA0OjQ5OjMzLjkzMDE2OVoiLCJhcHBfbWV0YWRhdGEiOnsicHJvdmlkZXIiOiJlbWFpbCIsInByb3ZpZGVycyI6WyJlbWFpbCJdfSwidXNlcl9tZXRhZGF0YSI6eyJlbWFpbCI6ImFrYXNoLnN1bmFyQHJ1bXNhbi5uZXQiLCJlbWFpbF92ZXJpZmllZCI6dHJ1ZSwiZnVsbF9uYW1lIjoiQWthc2ggU3VuYXIiLCJwaG9uZV92ZXJpZmllZCI6ZmFsc2UsInN1YiI6ImQ0MzQ2MjI3LWFjMDYtNDc0YS1iMjNhLWJmMDcxZTA0ODA0MyJ9LCJpZGVudGl0aWVzIjpbeyJpZGVudGl0eV9pZCI6ImZkMmM2MDA1LTUzOTMtNGIwMi05ZjQzLTVjYjE2YmI2NGNkZSIsImlkIjoiZDQzNDYyMjctYWMwNi00NzRhLWIyM2EtYmYwNzFlMDQ4MDQzIiwidXNlcl9pZCI6ImQ0MzQ2MjI3LWFjMDYtNDc0YS1iMjNhLWJmMDcxZTA0ODA0MyIsImlkZW50aXR5X2RhdGEiOnsiZW1haWwiOiJha2FzaC5zdW5hckBydW1zYW4ubmV0IiwiZW1haWxfdmVyaWZpZWQiOmZhbHNlLCJmdWxsX25hbWUiOiJBa2FzaCBTdW5hciIsInBob25lX3ZlcmlmaWVkIjpmYWxzZSwic3ViIjoiZDQzNDYyMjctYWMwNi00NzRhLWIyM2EtYmYwNzFlMDQ4MDQzIn0sInByb3ZpZGVyIjoiZW1haWwiLCJsYXN0X3NpZ25faW5fYXQiOiIyMDI1LTEyLTE5VDEwOjI2OjM3LjkyMjMxMloiLCJjcmVhdGVkX2F0IjoiMjAyNS0xMi0xOVQxMDoyNjozNy45MjI0NDFaIiwidXBkYXRlZF9hdCI6IjIwMjUtMTItMTlUMTA6MjY6MzcuOTIyNDQxWiIsImVtYWlsIjoiYWthc2guc3VuYXJAcnVtc2FuLm5ldCJ9XSwiY3JlYXRlZF9hdCI6IjIwMjUtMTItMTlUMTA6MjY6MzcuOTE1ODMzWiIsInVwZGF0ZWRfYXQiOiIyMDI2LTAxLTA1VDA4OjMxOjI1LjExMjU1M1oiLCJpc19hbm9ueW1vdXMiOmZhbHNlfX0";

// async function main() {
//   try {
//     const model = new ChatOpenAI({
//       apiKey: "ollama",
//       model: chatModel,
//       temperature: 0.7,
//       configuration: {
//         baseURL: "https://jo3m4y06rnnwhaz.askbhunte.com/v1",
//       },
//     });

//     async function getMcpServer(sectorName: string) {
//       const response = await fetch(
//         `http://localhost:5588/api/v1/mcp-servers/sector/${sectorName}`,
//         {
//           method: "GET",
//           headers: {
//             "Content-Type": "application/json",
//             access_token: access_token,
//           },
//         }
//       );
//       if (!response.ok) {
//         throw new Error(`Failed to fetch MCP server for sector ${sectorName}`);
//       }
//       const json = await response.json();
//       return json.data; // Should be the MCP server object without authentication if you used select
//     }
//     // Create MCP function tools for local LLM
//     const mcpTools = await createMCPFunctionTools({
//       server_label: "currency-converter",
//       server_description: "Convert an amount from one currency to another",
//       server_url: await getMcpServer("banking").then((server) => server.url),
//       auth_token: await getMcpServer("banking").then(
//         (server) => server.authentication["mcp-authentication"]
//       ),
//     });

//     console.log(`Found ${mcpTools.length} MCP tools`);

//     if (mcpTools.length === 0) {
//       console.error(
//         "No MCP tools found. Please check if your MCP server is running and accessible."
//       );
//       return;
//     }

//     const modelWithTools = model.bindTools(mcpTools, { tool_choice: "auto" });

//     console.log(
//       `${
//         chatModel.includes("gpt") ? "Open AI " : "Local "
//       }Model bonded with tools...`
//     );

//     const messages: BaseMessage[] = [
//       new HumanMessage(
//         "I have 50 USD. How much can i get for 50 USD in exchange for NPR?"
//       ),
//       new HumanMessage(
//         "I have 1 EUR. How much can i get for 1 EUR in exchange for NPR?"
//       ),
//       new HumanMessage("What is today's gold price?"),
//       new HumanMessage("What is today's INR price?"),
//       new HumanMessage("What is the capital of Nepal?"),
//       new HumanMessage("What is the birth place of Lord Buddha?"),
//     ];

//     let response = await modelWithTools.invoke(messages);
//     messages.push(response);

//     // If there are tool calls, execute them
//     if (response.tool_calls && response.tool_calls.length > 0) {
//       console.log(`\nExecuting ${response.tool_calls.length} tool call(s)...`);

//       for (const toolCall of response.tool_calls) {
//         console.log(
//           `\nCalling tool: ${toolCall.name} with args:`,
//           toolCall.args
//         );

//         const tool = mcpTools.find((t: any) => t.name === toolCall.name);
//         if (tool) {
//           const toolResult = await tool.invoke(toolCall.args);
//           console.log(`Tool result:`, toolResult);

//           messages.push(
//             new ToolMessage({
//               tool_call_id: toolCall.id!,
//               content: toolResult,
//             })
//           );
//         }
//       }

//       // Get final response from model after tool execution
//       const finalResponse = await modelWithTools.invoke(messages);
//       console.log("\nFinal response:", finalResponse.content);
//     } else {
//       console.log("\nResponse:", response.content);
//     }
//   } catch (e) {
//     console.error("Error:", e);
//   }
// }

// main();
import { ChatOpenAI } from "@langchain/openai";
import {
  createMCPFunctionTools,
  listMCPTools,
  MCPToolInfo,
} from "./mcp-function-wrapper.js";
import {
  HumanMessage,
  ToolMessage,
  BaseMessage,
} from "@langchain/core/messages";

const chatModel = "llama3.1:latest"; //"gpt-4.1"; //

async function main() {
  try {
    const model = new ChatOpenAI({
      apiKey: "ollama",
      model: chatModel,
      temperature: 0.1,
      configuration: {
        baseURL: "https://jo3m4y06rnnwhaz.askbhunte.com/v1",
      },
    });

    // List all available MCP tools
    console.log("\n=== Listing MCP Tools ===");
    const availableTools = await listMCPTools({
      server_url: "http://localhost:8000/mcp",
      auth_token: "mysecretpassword",
      // Uncomment one of these to filter tools:
      // enabledTools: ["get_bullion_prices"], // Only enable specific tools
      disabledTools: ["get_forex_rates"], // Disable specific tools
    });

    console.log(`\nFound ${availableTools.length} available tools:`);
    availableTools.forEach((tool: MCPToolInfo, index: number) => {
      console.log(`\n${index + 1}. ${tool.name}`);
      console.log(`   Description: ${tool.description}`);
      if (tool.inputSchema?.properties) {
        const params = Object.entries(tool.inputSchema.properties).map(
          ([key, value]) => {
            const isRequired = tool.inputSchema?.required?.includes(key);
            return `${key}${isRequired ? " (required)" : " (optional)"}`;
          }
        );
        console.log(`   Parameters:`, params.join(", "));
      }
    });
    console.log("\n=========================\n");

    // Create MCP function tools for local LLM
    const mcpTools = await createMCPFunctionTools({
      server_url: "http://localhost:8000/mcp",
      auth_token: "mysecretpassword",
      // Uncomment one of these to filter tools:
      // enabledTools: ["get_forex_rates"], // Only enable specific tools
      // disabledTools: ["get_bullion_prices"], // Disable specific tools
    });

    console.log(`Found ${mcpTools.length} MCP tools`);

    if (mcpTools.length === 0) {
      console.error(
        "No MCP tools found. Please check if your MCP server is running and accessible."
      );
      return;
    }

    const modelWithTools = model.bindTools(mcpTools, {
      tool_choice: "auto",
      strict: true,
    });

    console.log(
      `${
        chatModel.includes("gpt") ? "Open AI " : "Local "
      }Model bonded with tools...`
    );

    const questions = [
      "I have 50 USD. How much can i get for 50 USD in exchange for NPR?",
      "What is today's gold price?",
      "What is the capital of Nepal?",
    ];

    // Process each question separately
    for (const question of questions) {
      console.log(`\n${"=".repeat(60)}`);
      console.log(`Question: ${question}`);
      console.log("=".repeat(60));

      const messages: BaseMessage[] = [
        new HumanMessage(
          `You are a helpful assistant. Use the provided tools ONLY when necessary and ONLY with the exact parameters they define. ` +
            `If a tool has no parameters, call it without any arguments. ` +
            `For general knowledge questions that don't require tools, answer directly without suggesting non-existent tools.\n\n` +
            `Question: ${question}`
        ),
      ];
      let response = await modelWithTools.invoke(messages);
      messages.push(response);

      // If there are tool calls, execute them
      if (response.tool_calls && response.tool_calls.length > 0) {
        console.log(
          `\nExecuting ${response.tool_calls.length} tool call(s)...`
        );

        for (const toolCall of response.tool_calls) {
          console.log(
            `\nCalling tool: ${toolCall.name} with args:`,
            JSON.stringify(toolCall.args)
          );

          const tool = mcpTools.find((t: any) => t.name === toolCall.name);
          if (tool) {
            const toolResult = await tool.invoke(toolCall.args);
            console.log(`Tool result:`, toolResult);

            messages.push(
              new ToolMessage({
                tool_call_id: toolCall.id!,
                content: toolResult,
              })
            );
          }
        }

        // Get final response from model after tool execution
        const finalResponse = await modelWithTools.invoke(messages);
        console.log("\nFinal response:", finalResponse.content);
      } else {
        console.log("\nResponse:", response.content);
      }
    }
  } catch (e) {
    console.error("Error:", e);
  }
}

main();
