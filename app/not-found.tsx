import Link from "next/link";
export default function NotFound() {
  return (
    <main className="status-page container">
      <h1 className="section-heading">Sidan hittades inte.</h1>
      <p>Bostaden kan ha avpublicerats eller länken kan vara inaktuell.</p>
      <Link href="/bostader" className="btn btn-navy">
        Se aktuella bostäder
      </Link>
    </main>
  );
}
