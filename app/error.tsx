"use client";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main className="status-page container">
      <h1 className="section-heading">Vi kunde inte hämta sidan.</h1>
      <p>Försök igen om en stund eller kontakta oss så hjälper vi dig.</p>
      <button className="btn btn-navy" onClick={reset}>
        Försök igen
      </button>{" "}
      <a href="/kontakt" className="simple-link">
        Kontakta oss
      </a>
    </main>
  );
}
