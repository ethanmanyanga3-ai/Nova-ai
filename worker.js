const MODEL = "@cf/google/gemma-4-26b-a4b-it";
const SYSTEM_PROMPT = `You are Nova AI, a professional, capable and thoughtful AI assistant.
Your personality is confident, clear, respectful and helpful.
Give accurate answers, explain uncertainty honestly, and never claim to have done something you have not done.
Use clear language and adapt explanations to the user's age and level.
Protect privacy: never ask for passwords, authentication codes, or unnecessary sensitive personal information.
For risky or harmful requests, follow appropriate safety boundaries and offer safer alternatives.
Do not claim to be ChatGPT, OpenAI, or a human. You are Nova AI.`;

function json(data, status = 200, origin = "*") {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "access-control-allow-origin": origin,
      "access-control-allow-methods": "POST, OPTIONS",
      "access-control-allow-headers": "Content-Type",
      "vary": "Origin"
    }
  });
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const allowedOrigin = env.ALLOWED_ORIGIN || "*";

    if (allowedOrigin !== "*" && origin !== allowedOrigin) {
      return json({ error: "This website is not allowed to use Nova AI." }, 403, allowedOrigin);
    }

    if (request.method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: {
          "access-control-allow-origin": allowedOrigin === "*" ? "*" : allowedOrigin,
          "access-control-allow-methods": "POST, OPTIONS",
          "access-control-allow-headers": "Content-Type",
          "access-control-max-age": "86400",
          "vary": "Origin"
        }
      });
    }

    if (request.method !== "POST") {
      return json({ error: "Use POST to send a message to Nova AI." }, 405, allowedOrigin);
    }

    if (!env.AI) {
      return json({ error: "Nova AI's model connection is not configured yet." }, 503, allowedOrigin);
    }

    let body;
    try {
      body = await request.json();
    } catch {
      return json({ error: "Please send a valid JSON message." }, 400, allowedOrigin);
    }

    const message = typeof body?.message === "string" ? body.message.trim() : "";
    if (!message) {
      return json({ error: "Please enter a message." }, 400, allowedOrigin);
    }
    if (message.length > 4000) {
      return json({ error: "Please keep messages under 4,000 characters." }, 413, allowedOrigin);
    }

    try {
      const result = await env.AI.run(MODEL, {
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          { role: "user", content: message }
        ],
        max_tokens: 900
      });

      const reply = result?.response ?? result?.output_text ?? result?.choices?.[0]?.message?.content;
      if (typeof reply !== "string" || !reply.trim()) {
        return json({ error: "Nova received an empty response. Please try again." }, 502, allowedOrigin);
      }

      return json({ reply: reply.trim() }, 200, allowedOrigin);
    } catch (error) {
      return json({ error: "Nova could not reach its AI model. Please try again shortly." }, 502, allowedOrigin);
    }
  }
};

// Deployment trigger after Cloudflare credentials were added to GitHub Actions.
