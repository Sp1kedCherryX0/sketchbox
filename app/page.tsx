'use client';
import { useState } from 'react';
import { UploadDropzone } from './uploadthing';
import '@uploadthing/react/styles.css';

export default function Home() {
  const [url, setUrl] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  async function copyLink() {
    try { await navigator.clipboard.writeText(url); setMessage('Link kopiert.'); }
    catch { setMessage('Bitte den Link im Feld markieren und manuell kopieren.'); }
  }
  return <main className="shell">
    <header><span className="brand"><span className="logo">S</span> SketchBox</span><span className="tag">M346 · Cloud Demo</span></header>
    <section className="hero"><p className="eyebrow">CLOUD SHARE / 01</p><h1>Deine Ideen.<br/><span>Überall verfügbar.</span></h1><p className="sub">Lade eine Skizze hoch und teile sie mit einem einzigen Link. Ohne Anhänge, ohne eigenen Dateiserver.</p></section>
    <section className="workspace" aria-label="Bild hochladen und teilen">
      <article className="panel"><p className="eyebrow">01 / UPLOAD</p><h2>Skizze hochladen</h2><p className="muted">Ziehe ein Bild in das Feld oder wähle eine Datei aus. Maximal 4 MB pro Bild.</p>
      <UploadDropzone endpoint="imageUploader" className="upload-widget"
        onUploadBegin={() => { setError(''); setMessage('Upload läuft …'); }}
        onClientUploadComplete={(files) => { const link = files[0]?.ufsUrl; if (link) { setUrl(link); setError(''); setMessage('Bild erfolgreich hochgeladen.'); } else { setMessage(''); setError('Keine Bild-URL erhalten.'); } }}
        onUploadError={(err) => { setMessage(''); setError(err.message); }}/>
      <p className="note">Nur öffentliche Testbilder verwenden. Jeder mit dem Link kann das Bild öffnen.</p>
      {error && <p className="status error" role="alert">Upload fehlgeschlagen: {error}</p>}
      </article>
      <article className="panel"><p className="eyebrow">02 / SHARE</p><h2>Dein Bild teilen</h2><div className="preview">{url ? <img src={url} alt="Hochgeladene Skizze"/> : <span>Hier erscheint deine hochgeladene Skizze.</span>}</div>
      {url && <><div className="linkrow"><input aria-label="Öffentlicher Bildlink" readOnly value={url} onFocus={(e) => e.currentTarget.select()}/><button className="action" onClick={copyLink}>Link kopieren</button></div><a className="external" href={url} target="_blank" rel="noopener noreferrer">Bild in neuem Tab öffnen ↗</a></>}
      <p className="status" role="status">{message}</p></article>
    </section>
    <footer><span>SketchBox · Modul 346 / PaaS</span><span>Next.js · Vercel · UploadThing</span></footer>
  </main>;
}
