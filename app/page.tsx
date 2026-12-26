"use client";

import { useEffect, useRef, useState } from "react";

type Exercise = { name: string; duration: string; description: string; level: string };
type Program = { date: string; place: string; exercises: Exercise[] };

export default function Home() {
  const [tab, setTab] = useState("Accueil");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [photo, setPhoto] = useState("");
  const [program, setProgram] = useState<Program | null>(null);
  const [history, setHistory] = useState<Program[]>([]);
  const [firstName, setFirstName] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    try {
      setHistory(JSON.parse(localStorage.getItem("sprintr-history") || "[]"));
      setFirstName(localStorage.getItem("sprintr-firstname") || "");
    } catch {}
  }, []);

  function saveProgram(p: Program) {
    setProgram(p);
    setHistory(old => {
      const next = [p, ...old].slice(0, 30);
      localStorage.setItem("sprintr-history", JSON.stringify(next));
      return next;
    });
  }

  async function analyse(file?: File) {
    if (!file) return;
    setError(""); setProgram(null); setBusy(true);
    const reader = new FileReader();
    reader.onload = async () => {
      const image = String(reader.result || "");
      setPhoto(image);
      try {
        const res = await fetch("/api/analyser", {
          method: "POST", headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ image })
        });
        if (!res.ok) {
          const payload = await res.json().catch(() => ({}));
          throw new Error(payload.error || "Pas de connexion. Réessaie dans un instant.");
        }
        const data = await res.json();
        if (data.status === "blurry") setError("Cette photo est floue ou trop sombre. Reprends-la avec plus de lumière.");
        else if (data.status !== "ok" || !Array.isArray(data.exercises) || data.exercises.length !== 3) setError("Sprintr ne reconnaît pas ce lieu. Essaie une autre photo.");
        else saveProgram({ date: new Date().toISOString(), place: data.lieu || "Lieu sportif", exercises: data.exercises });
      } catch (e) {
        setError(e instanceof Error ? e.message : "Pas de connexion. Réessaie dans un instant.");
      } finally { setBusy(false); }
    };
    reader.onerror = () => { setBusy(false); setError("Impossible de lire cette photo. Réessaie."); };
    reader.readAsDataURL(file);
  }

  async function regenerate() {
    if (!photo) return;
    await analyse(dataUrlToFile(photo, "photo.jpg"));
  }

  function signOut() {
    localStorage.removeItem("sprintr-firstname");
    setFirstName("");
    setTab("Accueil");
  }

  return <main className="shell">
    <div className="brand">SPRIN<span>TR</span></div>

    {tab === "Accueil" && <>
      {!program && !busy && <>
        <h1>Ton coach sport gratuit, dans ta poche</h1>
        <p className="sub">Prends en photo ton équipement ou ton terrain.</p>
        <input ref={inputRef} className="file-input" type="file" accept="image/*" capture="environment" onChange={e => analyse(e.target.files?.[0])} />
        <button className="primary" onClick={() => inputRef.current?.click()}>Prendre une photo</button>
      </>}
      {busy && <div className="loading"><span className="spinner" />Sprintr analyse ton lieu...</div>}
      {error && !busy && <div className="notice">{error}<button className="secondary" style={{display:"block",marginTop:14}} onClick={() => {setError("");inputRef.current?.click();}}>{error.startsWith("Cette photo") ? "Reprendre la photo" : "Réessayer"}</button></div>}
      {program && !busy && <>
        <h2 className="section-title">Ton programme de la semaine</h2>
        <p className="muted" style={{marginTop:-10,marginBottom:18}}>Lieu analysé : {program.place}</p>
        {program.exercises.map((ex,i)=><article className="exercise" key={i}>
          <div className="exercise-top"><h3>{ex.name}</h3><span className="duration">{ex.duration}</span></div>
          <p>{ex.description}</p><span className="level">{ex.level}</span>
        </article>)}
        <button className="primary" onClick={regenerate}>Générer un nouveau programme</button>
        <button className="secondary" style={{width:"100%",marginTop:12}} onClick={() => {setProgram(null);setPhoto("");}}>Analyser une autre photo</button>
      </>}
    </>}

    {tab === "Historique" && <>
      <h1>Historique</h1><p className="sub">Retrouve tes programmes précédents.</p>
      {history.length === 0 ? <p className="muted">Aucun programme enregistré pour le moment.</p> : history.map((p,i)=><button className="history-item" style={{width:"100%",textAlign:"left",color:"white"}} key={i} onClick={()=>{setProgram(p);setTab("Accueil");}}>
        <small>{new Date(p.date).toLocaleDateString("fr-FR",{day:"numeric",month:"long",year:"numeric"})}</small><strong>{p.place}</strong><span className="muted">{p.exercises.map(x=>x.name).join(" · ")}</span>
      </button>)}
    </>}

    {tab === "Profil" && <>
      <h1>Profil</h1><p className="sub">Tes informations personnelles.</p>
      <div className="profile-card">
        <label htmlFor="firstname">Ton prénom</label>
        <input id="firstname" className="field" value={firstName} placeholder="Entre ton prénom" onChange={e=>{setFirstName(e.target.value);localStorage.setItem("sprintr-firstname",e.target.value);}} />
        <button className="secondary" onClick={signOut}>Se déconnecter</button>
      </div>
      <p className="muted" style={{fontSize:12}}>Version de démarrage : ton profil et ton historique sont enregistrés sur cet appareil.</p>
    </>}

    <nav className="tabs"><div className="tabs-inner">
      {(["Accueil","Historique","Profil"] as const).map((name,i)=><button key={name} className={`tab ${tab===name?"active":""}`} onClick={()=>setTab(name)}><span className="tab-icon">{["⌂","◷","○"][i]}</span>{name}</button>)}
    </div></nav>
  </main>;
}

function dataUrlToFile(dataUrl: string, filename: string) {
  const [meta, content] = dataUrl.split(",");
  const mime = meta.match(/:(.*?);/)?.[1] || "image/jpeg";
  const binary = atob(content);
  const bytes = new Uint8Array(binary.length);
  for (let i=0;i<binary.length;i++) bytes[i] = binary.charCodeAt(i);
  return new File([bytes], filename, { type: mime });
}
