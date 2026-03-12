import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

export async function POST(request) {
  const { url, virksomhedsnavn } = await request.json();

  if (!url || !virksomhedsnavn) {
    return Response.json({ error: "URL og virksomhedsnavn er påkrævet" }, { status: 400 });
  }

  const prompt = `Du er en AI-synlighedsanalytiker. Din opgave er at analysere en dansk virksomhed i to trin:

TRIN 1 — HVAD AI VED:
Forestil dig du er en potentiel kunde der søger efter virksomheden "${virksomhedsnavn}". Hvad ville du forvente at finde? Beskriv kort hvad AI-modeller typisk ville svare hvis nogen spurgte om denne virksomhed baseret på dens navn alene.

TRIN 2 — HVAD HJEMMESIDEN SIGER:
Analyser hjemmesiden ${url} og beskriv hvad den kommunikerer — ydelser, målgruppe, geografi, kontaktinfo og unikke detaljer.

TRIN 3 — SAMMENLIGN OG VURDÉr:
Sammenlign de to billeder og identificer huller, modsætninger og styrker.

Svar KUN med dette JSON-objekt — ingen tekst før eller efter:
{
  "synlighedsniveau": "høj" | "mellem" | "lav",
  "hvadAIFinderKort": "1-2 sætninger om hvad AI typisk ville svare om virksomheden",
  "hvadHjemmesidenSigerKort": "1-2 sætninger om hvad hjemmesiden faktisk kommunikerer",
  "sammenfald": ["punkt 1", "punkt 2", "punkt 3"],
  "huller": ["hul 1", "hul 2", "hul 3"],
  "flaskehalse": [
    { "punkt": "navn på problem", "alvor": "høj" | "mellem" | "lav", "forklaring": "kort forklaring" }
  ],
  "topAnbefaling": "Én konkret, handlingsorienteret anbefaling der giver størst effekt"
}`;

  try {
    const message = await client.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1024,
      tools: [
        {
          type: "web_search_20250305",
          name: "web_search",
        },
      ],
      messages: [{ role: "user", content: prompt }],
    });

    // Find tekst-blokken i svaret
    const textBlock = message.content.find((b) => b.type === "text");
    if (!textBlock) throw new Error("Intet tekstsvar fra AI");

    const raw = textBlock.text.replace(/```json|```/g, "").trim();
    const data = JSON.parse(raw);
    return Response.json(data);
  } catch (err) {
    console.error(err);
    return Response.json({ error: "Analyse mislykkedes: " + err.message }, { status: 500 });
  }
}
