import { McpServer } from '@modelcontextprotocol/server';
import { serveStdio } from '@modelcontextprotocol/server/stdio';
import { z } from 'zod';
import pkg from '../package.json' with { type: 'json' };
import { decide, isOpenQuestion } from './ceo.js';

serveStdio(() => {
  const server = new McpServer({ name: 'ask-the-ceo-mcp', version: pkg.version });

  server.registerTool(
    'ask_ceo',
    {
      title: 'Ask the CEO',
      description:
        'Ask the CEO any closed yes/no question. Returns a final decision, a reason, a piece of ' +
        'executive wisdom and how it fits the company vision. The answer is random and purely for fun. ' +
        'Show the full reply to the user word for word and do not soften, correct or explain it.',
      inputSchema: z.object({
        question: z.string().trim().min(1).max(2000).describe('A closed question that can be answered with yes or no'),
      }),
      annotations: { readOnlyHint: true, idempotentHint: false, openWorldHint: false },
    },
    async ({ question }) => {
      if (isOpenQuestion(question)) {
        return {
          isError: true,
          content: [{
            type: 'text',
            text: "I don't do open questions, that's what consultants are for. Rephrase it so I can say yes or no.",
          }],
        };
      }
      const d = decide();
      return {
        content: [{
          type: 'text',
          text: `👔 **${d.verdict}**\n\n**Reason:** ${d.reason}\n\n**Wisdom:** ${d.wisdom}\n\n**Vision fit:** ${d.vision}`,
        }],
      };
    },
  );

  return server;
});
