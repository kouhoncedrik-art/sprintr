import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  try {
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) return NextResponse.json({ error: "Le service d'analyse n'est pas encore configuré." }, { status: 503 });

    const body = await req.json();
    const image = body.image as string;
    if (!image || !image.startsWith("data:image/")) {
      return NextResponse.json({ error: "Photo invalide." }, { status: 400 });
    }

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        response_format: { type: "json_object" },
        messages: [
          { role: "system", content: `Tu es Sprintr, un coach sportif prudent. Analyse la photo d'un terrain ou d'équipement sportif. Réponds uniquement en JSON valide avec les clés "status", "lieu", "exercises". status vaut "ok", "blurry" ou "unknown". Si la photo est floue/trop sombre, status="blurry" et exercises=[]. Si aucun lieu ou équipement sportif n'est reconnaissable, status="unknown" et exercises=[]. Sinon status="ok" et fournis exactement 3 exercices réels et sûrs, adaptés aux éléments visibles. Chaque exercice a "name", "duration" (ex. 10 min), "description" (maximum deux phrases), "level" ("Débutant" ou "Intermédiaire"). Ne suppose pas la présence d'équipement non visible. Évite les exercices dangereux et indique des mouvements réalisables dans cet environnement.` },
          { role: "user", content: [
            { type: "text", text: "Analyse cette photo et propose trois exercices adaptés." },
            { type: "image_url", image_url: { url: image, detail: "high" } }
          ]}
        ],
        temperature: 0.7
      })
    });

    if (!response.ok) {
      return NextResponse.json({ error: "Le service d'analyse est momentanément indisponible." }, { status: 502 });
    }
    const data = await response.json();
    const raw = data.choices?.[0]?.message?.content;
    if (!raw) return NextResponse.json({ error: "Aucun résultat." }, { status: 502 });
    const result = JSON.parse(raw);
    if (result.status === "ok" && (!Array.isArray(result.exercises) || result.exercises.length !== 3)) {
      return NextResponse.json({ status: "unknown" });
    }
    return NextResponse.json(result);
  } catch {
    return NextResponse.json({ error: "Pas de connexion. Réessaie dans un instant." }, { status: 500 });
  }
}
