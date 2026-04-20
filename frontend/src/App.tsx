import { useEffect, useState } from "react";

type Health = { status: string };

export default function App() {
  const [health, setHealth] = useState<Health | null>(null);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/health")
      .then(r => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then(setHealth)
      .catch(e => setErr(String(e)));
  }, []);

  return (
    <main className="shell">
      <header>
        <p className="kicker">CE Starter · Assignment 09</p>
        <h1>Reading List</h1>
        <p className="pitch">A personal tracker for books: want-to-read, reading, finished; with a rating and a short note per book, and a pages-per-week report.</p>
      </header>
      <section className="status">
        <h2>Backend health</h2>
        {err && <p className="err">Error: {err}</p>}
        {!err && !health && <p>Checking…</p>}
        {health && <p className="ok">{health.status}</p>}
      </section>
      <section className="next">
        <h2>Next</h2>
        <p>
          This is the scaffold. Follow the starter workflow, phase by phase. Open <code>index.html</code> at the repo root for the assignment brief with copyable prompts.
        </p>
      </section>
    </main>
  );
}
