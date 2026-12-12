export default function Home() {
  const pdfPath = "/OT%20SLEEPTIME%20%26SCREEN%20TIME.pdf";

  return (
    <main style={{ fontFamily: "system-ui, sans-serif", padding: "2rem" }}>
      <h1>PDF Public Link</h1>
      <p>
        <a href={pdfPath} target="_blank" rel="noopener noreferrer">
          Open OT SLEEPTIME &amp;SCREEN TIME.pdf
        </a>
      </p>
    </main>
  );
}
