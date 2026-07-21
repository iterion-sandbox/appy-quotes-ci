// Render the single HTML page. The quote is server-rendered so the page is
// useful without JavaScript; the "New quote" button then fetches /api/quote
// and swaps the text in without a full page reload.
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function renderPage({ quote, author }) {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Random Quote</title>
  <style>
    :root { color-scheme: light dark; }
    body {
      margin: 0; min-height: 100vh; display: flex; align-items: center;
      justify-content: center; font-family: system-ui, sans-serif;
      background: #0f172a; color: #e2e8f0;
    }
    main {
      max-width: 40rem; padding: 2rem; text-align: center;
    }
    blockquote {
      font-size: 1.6rem; line-height: 1.4; margin: 0 0 1rem;
    }
    cite { display: block; font-size: 1rem; opacity: 0.7; font-style: normal; }
    cite::before { content: "— "; }
    button {
      margin-top: 2rem; padding: 0.6rem 1.4rem; font-size: 1rem;
      border: 0; border-radius: 0.5rem; cursor: pointer;
      background: #38bdf8; color: #0f172a; font-weight: 600;
    }
    button:hover { background: #0ea5e9; }
    button:disabled { opacity: 0.6; cursor: progress; }
  </style>
</head>
<body>
  <main>
    <blockquote id="quote">${escapeHtml(quote)}</blockquote>
    <cite id="author">${escapeHtml(author)}</cite>
    <div><button id="new" type="button">New quote</button></div>
  </main>
  <script>
    const btn = document.getElementById("new");
    const q = document.getElementById("quote");
    const a = document.getElementById("author");
    btn.addEventListener("click", async () => {
      btn.disabled = true;
      try {
        const res = await fetch("/api/quote", { headers: { accept: "application/json" } });
        if (!res.ok) throw new Error("bad status " + res.status);
        const data = await res.json();
        q.textContent = data.quote;
        a.textContent = data.author;
      } catch (err) {
        console.error(err);
      } finally {
        btn.disabled = false;
      }
    });
  </script>
</body>
</html>
`;
}
