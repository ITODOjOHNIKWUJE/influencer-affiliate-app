const OpenAI = require('openai');
const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

async function generateStructured(prompt) {
  const completion = await client.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [{ role: 'user', content: prompt }],
    max_tokens: 600,
    temperature: 0.7
  });

  const text = completion.choices?.[0]?.message?.content || '';
  try {
    const first = text.indexOf('{');
    const last = text.lastIndexOf('}');
    const jsonText = first !== -1 && last !== -1 ? text.slice(first, last + 1) : text;
    const parsed = JSON.parse(jsonText);
    return parsed;
  } catch (e) {
    return { raw: text, parseError: e.message };
  }
}

module.exports = { generateStructured };
