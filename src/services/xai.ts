import { ENV } from "../config/env";

const API_URL = "https://api.x.ai/v1/chat/completions";

async function callXAI(messages: { role: string; content: string }[]) {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${ENV.xaiApiKey}`,
    },
    body: JSON.stringify({
      model: "grok-2-1212",
      messages,
      temperature: 0.7,
      max_tokens: 500,
    }),
  });
  if (!res.ok) throw new Error(`xAI error: ${res.status}`);
  const json = await res.json();
  return json.choices?.[0]?.message?.content ?? "";
}

export async function getProjectAdvice(title: string): Promise<string> {
  return callXAI([
    {
      role: "system",
      content:
        "You are a senior computer science project advisor. Given a project title, provide:\n- Key strengths\n- Potential weaknesses\n- 3 specific improvement suggestions\n- Recommended tech stack\nReply concisely with bullet points.",
    },
    { role: "user", content: `Analyze this project title: "${title}"` },
  ]);
}

export async function checkSimilarity(
  title: string,
  existingTitles: string[]
): Promise<{ title: string; similarity: number; reason: string }[]> {
  const res = await callXAI([
    {
      role: "system",
      content:
        "You are a plagiarism detection system. Compare the given project title against a list of existing titles. For each existing title, return a JSON array of objects with keys: title (the existing title), similarity (a number 0-1), reason (why they are similar). Only include titles with similarity > 0.2. Return ONLY valid JSON, no markdown.",
    },
    {
      role: "user",
      content: `New title: "${title}"\nExisting titles: ${JSON.stringify(existingTitles)}`,
    },
  ]);

  try {
    const cleaned = res.replace(/```json\s*/i, "").replace(/```\s*$/, "").trim();
    return JSON.parse(cleaned);
  } catch {
    return [];
  }
}
