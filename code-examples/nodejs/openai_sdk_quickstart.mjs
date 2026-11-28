/**
 * OpenAI Node.js SDK Quickstart (Streaming) for Free LLM APIs.
 *
 * Install:
 *   npm install openai
 *
 * Run:
 *   GROQ_API_KEY="gsk_..." node openai_sdk_quickstart.mjs
 *
 * More providers & live limits: https://llms.free/apis
 */
import OpenAI from 'openai';

const client = new OpenAI({
  baseURL: process.env.OPENAI_BASE_URL || 'https://api.groq.com/openai/v1',
  apiKey: process.env.GROQ_API_KEY || process.env.OPENAI_API_KEY || '',
});

const model = process.env.LLM_MODEL || 'openai/gpt-oss-20b';

const stream = await client.chat.completions.create({
  model,
  stream: true,
  temperature: 0.3,
  messages: [
    { role: 'user', content: 'List 3 ways to avoid hitting free-tier LLM rate limits.' },
  ],
});

for await (const chunk of stream) {
  const delta = chunk.choices[0]?.delta?.content;
  if (delta) process.stdout.write(delta);
}
process.stdout.write('\n');
