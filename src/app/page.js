"use client";
import { useState } from "react";

const TRIN = [
  "Søger efter virksomheden som en kunde ville...",
  "Henter hvad hjemmesiden kommunikerer...",
  "Analyserer synlighedshuller...",
];

export default function AISpejlet() {
  const [url, setUrl] = useState("");
  const [navn, setNavn] = useState("");
  const [fase, setFase] = useState("input");
  const [trin, setTrin] = useState(0);
  const [resultat, setResultat] = useState(null);
  const [fejlBesked, setFejlBesked] = useState("");

  const analyser = async () => {
    if (!url || !navn) return;
    setFase("analyserer");
    setTrin(0);
    setResultat(null);

    const t1 = setTimeout(() => setTrin(1), 10000);
    const t2 = setTimeout(() => setTrin(2), 22000);

    try {
      const res = await fetch("/api/analyser", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url, virksomhedsnavn: navn }),
      });
      clearTimeout(t1); clearTimeout(t2);
      if (!res.ok) throw new Error(await res.text());
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      setResultat(data);
      setFase("resultat");
    } catch (e) {
      clearTimeout(t1); clearTimeout(t2);
      setFejlBesked(e.message);
      setFase("fejl");
    }
  };

  const reset = (bevar = false) => {
    setFase("input");
    if (!bevar) { setUrl(""); setNavn(""); }
    setTrin(0);
    setResultat(null);
    setFejlBesked("");
  };

  const alvorFarve = (a) =>
    a === "høj" ? "#c0392b" : a === "mellem" ? "#e67e22" : "#7f8c8d";

  const synlighedsFarve = (n) =>
    n === "høj" ? "#27ae60" : n === "mellem" ? "#e67e22" : "#c0392b";

  const synlighedsTekst = (n) =>
    n === "høj" ? "✓ God synlighed" : n === "mellem" ? "△ Delvis synlig" : "✗ Svær at finde";

  return (
    <div style={{ minHeight: "100vh", background: "#f5f0eb", margin: 0, padding: 0 }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=Source+Sans+3:wght@400;600&display=swap');
        * { box-sizing: border-box; }
        .fi { animation: fi .5s ease forwards; }
        @keyframes fi { from { opacity:0; transform:translateY(10px); } to { opacity:1; transform:translateY(0); } }
        .pu { animation: pu 1.8s ease-in-out infinite; }
        @keyframes pu { 0%,100%{opacity:.4} 50%{opacity:1} }
        input:focus { outline:none; border-color:#8b6f47 !important; }
        button:not(:disabled):hover { opacity:.85; }
        .tag { display:inline-block; padding:3px 10px; border-radius:20px; font-size:12px; font-family:'Source Sans 3',sans-serif; font-weight:600; }
      `}</style>

      <div style={{ background:"#2c1810", color:"#f5f0eb", padding:"22px 36px", display:"flex", alignItems:"baseline", gap:"14px" }}>
        <span style={{ fontFamily:"'Playfair Display',serif", fontSize:"20px", fontWeight:700 }}>AI-spejlet</span>
        <span style={{ fontFamily:"'Source Sans 3',sans-serif", fontSize:"12px", opacity:.5, letterSpacing:".07em", textTransform:"uppercase" }}>Hvordan finder AI din virksomhed?</span>
      </div>

      <div style={{ maxWidth:"680px", margin:"0 auto", padding:"44px 20px 80px" }}>

        {fase === "input" && (
          <div className="fi">
            <h1 style={{ fontFamily:"'Playfair Display',serif", fontSize:"30px", color:"#2c1810", margin:"0 0 10px" }}>Bliv fundet af AI</h1>
            <p style={{ fontFamily:"'Source Sans 3',sans-serif", fontSize:"15px", color:"#6b5744", lineHeight:1.7, margin:"0 0 36px" }}>
              Agenten søger efter jer som en potentiel kunde ville — og sammenligner hvad AI finder med hvad I selv kommunikerer.
            </p>
            <div style={{ background:"white", borderRadius:"4px", padding:"32px", boxShadow:"0 2px 20px rgba(44,24,16,.08)" }}>
              <div style={{ marginBottom:"18px" }}>
                <label style={{ fontFamily:"'Source Sans 3',sans-serif", fontSize:"11px", fontWeight:600, letterSpacing:".09em", textTransform:"uppercase", color:"#8b6f47", display:"block", marginBottom:"8px" }}>Virksomhedsnavn</label>
                <input
                  value={navn} onChange={e => setNavn(e.target.value)}
                  placeholder="f.eks. Minna.dk"
                  style={{ width:"100%", padding:"11px 14px", border:"1.5px solid #e0d8cf", borderRadius:"3px", fontFamily:"'Source Sans 3',sans-serif", fontSize:"15px", color:"#2c1810", background:"#faf8f5" }}
                />
              </div>
              <div style={{ marginBottom:"26px" }}>
                <label style={{ fontFamily:"'Source Sans 3',sans-serif", fontSize:"11px", fontWeight:600, letterSpacing:".09em", textTransform:"uppercase", color:"#8b6f47", display:"block", marginBottom:"8px" }}>Hjemmeside URL</label>
                <input
                  value={url} onChange={e => setUrl(e.target.value)}
                  placeholder="https://www.jeres-side.dk"
                  style={{ width:"100%", padding:"11px 14px", border:"1.5px solid #e0d8cf", borderRadius:"3px", fontFamily:"'Source Sans 3',sans-serif", fontSize:"15px", color:"#2c1810", background:"#faf8f5" }}
                />
              </div>
              <button
                onClick={analyser} disabled={!url || !navn}
                style={{ width:"100%", padding:"13px", background: url&&navn ? "#2c1810" : "#c5bdb5", color:"white", border:"none", borderRadius:"3px", cursor: url&&navn ? "pointer" : "not-allowed", fontFamily:"'Source Sans 3',sans-serif", fontSize:"15px", fontWeight:600, letterSpacing:".04em", transition:"opacity .2s" }}
              >
                Start analyse →
              </button>
            </div>
            <p style={{ fontFamily:"'Source Sans 3',sans-serif", fontSize:"12px", color:"#9b8577", textAlign:"center", marginTop:"14px" }}>
              Ca. 30–60 sekunder · Ingen data gemmes
            </p>
          </div>
        )}

        {fase === "analyserer" && (
          <div className="fi" style={{ textAlign:"center", padding:"60px 0" }}>
            <div style={{ fontFamily:"'Playfair Display',serif", fontSize:"24px", color:"#2c1810", marginBottom:"40px" }}>Analysen er i gang…</div>
            <div style={{ display:"flex", flexDirection:"column", gap:"18px", maxWidth:"400px", margin:"0 auto", textAlign:"left" }}>
              {TRIN.map((t, i) => {
                const done = trin > i;
                const active = trin === i;
                return (
                  <div key={i} style={{ display:"flex", alignItems:"center", gap:"14px", opacity: done||active ? 1 : .25 }}>
                    <div className={active ? "pu" : ""} style={{ width:"28px", height:"28px", borderRadius:"50%", flexShrink:0, background: done ? "#2c1810" : active ? "#8b6f47" : "#ddd", display:"flex", alignItems:"center", justifyContent:"center", color:"white", fontSize:"13px", fontWeight:600 }}>
                      {done ? "✓" : i + 1}
                    </div>
                    <span style={{ fontFamily:"'Source Sans 3',sans-serif", fontSize:"15px", color:"#2c1810" }}>{t}</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {fase === "resultat" && resultat && (
          <div className="fi">
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"baseline", marginBottom:"28px" }}>
              <div style={{ fontFamily:"'Playfair Display',serif", fontSize:"26px", color:"#2c1810" }}>Analyseresultat</div>
              <button onClick={() => reset()} style={{ fontFamily:"'Source Sans 3',sans-serif", fontSize:"13px", color:"#8b6f47", background:"none", border:"none", cursor:"pointer", textDecoration:"underline" }}>Ny analyse</button>
            </div>

            <div style={{ background:"white", borderRadius:"4px", padding:"22px", marginBottom:"12px", boxShadow:"0 1px 12px rgba(44,24,16,.07)", borderLeft:`4px solid ${synlighedsFarve(resultat.synlighedsniveau)}` }}>
              <div style={{ fontFamily:"'Source Sans 3',sans-serif", fontSize:"11px", fontWeight:600, letterSpacing:".09em", textTransform:"uppercase", color:"#8b6f47", marginBottom:"10px" }}>AI-søgningssynlighed</div>
              <span className="tag" style={{ background: resultat.synlighedsniveau === "høj" ? "#eafaf1" : resultat.synlighedsniveau === "mellem" ? "#fef9f0" : "#fdf2f0", color: synlighedsFarve(resultat.synlighedsniveau), marginBottom:"10px", display:"inline-block" }}>
                {synlighedsTekst(resultat.synlighedsniveau)}
              </span>
              <div style={{ fontFamily:"'Source Sans 3',sans-serif", fontSize:"14px", color:"#4a3728", lineHeight:1.6, marginTop:"8px" }}><strong>AI finder:</strong> {resultat.hvadAIFinderKort}</div>
              <div style={{ fontFamily:"'Source Sans 3',sans-serif", fontSize:"14px", color:"#4a3728", lineHeight:1.6, marginTop:"6px" }}><strong>Hjemmesiden siger:</strong> {resultat.hvadHjemmesidenSigerKort}</div>
            </div>

            {resultat.sammenfald?.length > 0 && (
              <div style={{ background:"white", borderRadius:"4px", padding:"22px", marginBottom:"12px", boxShadow:"0 1px 12px rgba(44,24,16,.07)" }}>
                <div style={{ fontFamily:"'Source Sans 3',sans-serif", fontSize:"11px", fontWeight:600, letterSpacing:".09em", textTransform:"uppercase", color:"#8b6f47", marginBottom:"12px" }}>Det stemmer overens</div>
                {resultat.sammenfald.map((s, i) => (
                  <div key={i} style={{ display:"flex", gap:"10px", marginBottom:"7px", fontFamily:"'Source Sans 3',sans-serif", fontSize:"14px", color:"#4a3728" }}>
                    <span style={{ color:"#27ae60", flexShrink:0 }}>✓</span>{s}
                  </div>
                ))}
              </div>
            )}

            {resultat.huller?.length > 0 && (
              <div style={{ background:"white", borderRadius:"4px", padding:"22px", marginBottom:"12px", boxShadow:"0 1px 12px rgba(44,24,16,.07)" }}>
                <div style={{ fontFamily:"'Source Sans 3',sans-serif", fontSize:"11px", fontWeight:600, letterSpacing:".09em", textTransform:"uppercase", color:"#8b6f47", marginBottom:"12px" }}>Huller i AI-synlighed</div>
                {resultat.huller.map((u, i) => (
                  <div key={i} style={{ display:"flex", gap:"10px", marginBottom:"7px", fontFamily:"'Source Sans 3',sans-serif", fontSize:"14px", color:"#4a3728" }}>
                    <span style={{ color:"#e67e22", flexShrink:0 }}>△</span>{u}
                  </div>
                ))}
              </div>
            )}

            {resultat.flaskehalse?.length > 0 && (
              <div style={{ background:"white", borderRadius:"4px", padding:"22px", marginBottom:"12px", boxShadow:"0 1px 12px rgba(44,24,16,.07)" }}>
                <div style={{ fontFamily:"'Source Sans 3',sans-serif", fontSize:"11px", fontWeight:600, letterSpacing:".09em", textTransform:"uppercase", color:"#8b6f47", marginBottom:"12px" }}>Flaskehalse</div>
                {resultat.flaskehalse.map((f, i) => (
                  <div key={i} style={{ marginBottom:"12px", paddingBottom:"12px", borderBottom: i < resultat.flaskehalse.length - 1 ? "1px solid #f0ebe5" : "none" }}>
                    <div style={{ display:"flex", alignItems:"center", gap:"8px", marginBottom:"4px" }}>
                      <span style={{ fontFamily:"'Source Sans 3',sans-serif", fontSize:"14px", fontWeight:600, color:"#2c1810" }}>{f.punkt}</span>
                      <span className="tag" style={{ background:"#fdf2f0", color: alvorFarve(f.alvor) }}>{f.alvor}</span>
                    </div>
                    <div style={{ fontFamily:"'Source Sans 3',sans-serif", fontSize:"14px", color:"#6b5744", lineHeight:1.6 }}>{f.forklaring}</div>
                  </div>
                ))}
              </div>
            )}

            {resultat.topAnbefaling && (
              <div style={{ background:"#2c1810", borderRadius:"4px", padding:"24px", color:"#f5f0eb" }}>
                <div style={{ fontFamily:"'Source Sans 3',sans-serif", fontSize:"11px", fontWeight:600, letterSpacing:".09em", textTransform:"uppercase", opacity:.6, marginBottom:"10px" }}>Vigtigste anbefaling</div>
                <div style={{ fontFamily:"'Playfair Display',serif", fontSize:"18px", lineHeight:1.5 }}>{resultat.topAnbefaling}</div>
              </div>
            )}

            <p style={{ marginTop:"24px", textAlign:"center", fontFamily:"'Source Sans 3',sans-serif", fontSize:"12px", color:"#9b8577" }}>Lavet med AI-spejlet · minna.dk</p>
          </div>
        )}

        {fase === "fejl" && (
          <div className="fi" style={{ textAlign:"center", padding:"60px 0" }}>
            <div style={{ fontFamily:"'Playfair Display',serif", fontSize:"24px", color:"#2c1810", marginBottom:"14px" }}>Noget gik galt</div>
            <p style={{ fontFamily:"'Source Sans 3',sans-serif", fontSize:"15px", color:"#6b5744", marginBottom:"26px" }}>
              {fejlBesked || "Tjek at URL'en starter med https:// og prøv igen."}
            </p>
            <button onClick={() => reset(true)} style={{ padding:"12px 28px", background:"#2c1810", color:"white", border:"none", borderRadius:"3px", cursor:"pointer", fontFamily:"'Source Sans 3',sans-serif", fontSize:"14px" }}>
              Prøv igen
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
