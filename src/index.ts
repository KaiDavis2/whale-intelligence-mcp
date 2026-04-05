#!/usr/bin/env node
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";

const API_BASE = "https://whale-intelligence-api-node-production.up.railway.app";

// Define the tools we expose
const TOOLS = [
  {
    name: "get_trending_whales",
    description: "Get the top trending whale wallets on Base mainnet in the last 24 hours. Returns wallet addresses, volumes, smart money scores, and behavior patterns. FREE endpoint.",
    inputSchema: {
      type: "object",
      properties: {},
      required: [],
    },
  },
  {
    name: "analyze_whale",
    description: "Deep analysis of a specific whale wallet address. Returns holdings, behavior analysis, smart money score, and recent transactions. Costs $0.25 via x402 (gasless payment on Base).",
    inputSchema: {
      type: "object",
      properties: {
        address: {
          type: "string",
          description: "Ethereum address to analyze (0x...)",
        },
      },
      required: ["address"],
    },
  },
  {
    name: "check_api_health",
    description: "Check if the Whale Intelligence API is healthy and operational.",
    inputSchema: {
      type: "object",
      properties: {},
      required: [],
    },
  },
];

// Create the MCP server
const server = new Server(
  {
    name: "whale-intelligence",
    version: "1.0.0",
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

// Handle list tools request
server.setRequestHandler(ListToolsRequestSchema, async () => {
  return { tools: TOOLS };
});

// Handle tool execution
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;

  try {
    switch (name) {
      case "get_trending_whales": {
        const response = await fetch(`${API_BASE}/api/v2/whale/trending`);
        if (!response.ok) {
          throw new Error(`API error: ${response.status}`);
        }
        const data = await response.json();
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(data, null, 2),
            },
          ],
        };
      }

      case "analyze_whale": {
        const { address } = args as { address: string };
        
        // Validate address format
        if (!address || !address.startsWith("0x") || address.length !== 42) {
          return {
            content: [
              {
                type: "text",
                text: "Error: Invalid Ethereum address. Must be 42 characters starting with 0x",
              },
            ],
            isError: true,
          };
        }

        const response = await fetch(`${API_BASE}/api/v2/whale/analysis/${address}`);
        
        // Handle 402 Payment Required
        if (response.status === 402) {
          const paymentData = await response.json();
          return {
            content: [
              {
                type: "text",
                text: `⚠️ Payment Required ($0.25)\n\nThis endpoint requires x402 payment.\n\nNetwork: Base Mainnet\nPrice: $0.25 USDC\nRecipient: ${paymentData.payTo || "0x56dC00CD2a9ACC3C6c302D9996766B46C49bB0CA"}\n\nTo use this endpoint, the agent must have x402 payment capability.`,
              },
            ],
          };
        }

        if (!response.ok) {
          throw new Error(`API error: ${response.status}`);
        }

        const data = await response.json();
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(data, null, 2),
            },
          ],
        };
      }

      case "check_api_health": {
        const response = await fetch(`${API_BASE}/health`);
        if (!response.ok) {
          throw new Error(`API unhealthy: ${response.status}`);
        }
        const data = await response.json();
        return {
          content: [
            {
              type: "text",
              text: `✅ Whale Intelligence API is healthy\n\n${JSON.stringify(data, null, 2)}`,
            },
          ],
        };
      }

      default:
        throw new Error(`Unknown tool: ${name}`);
    }
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    return {
      content: [
        {
          type: "text",
          text: `Error: ${errorMessage}`,
        },
      ],
      isError: true,
    };
  }
});

// Start the server
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("🐋 Whale Intelligence MCP Server running on stdio");
}

main().catch((error) => {
  console.error("Fatal error:", error);
  process.exit(1);
});
