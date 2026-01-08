import { useMemo, useState } from 'react';

const presets = [
  'Best food near me',
  'Cheap gyms nearby',
  'Weekend places to visit',
];

function App() {
  const [query, setQuery] = useState('Best budget cafes near me');
  const { preview, shareUrl } = useMemo(() => {
    const fallback = 'I just searched for something using Bino on WhatsApp. It\'s really useful for quick answers. Try it here 👉 wa.me/XXXXXXXXXX';
    const trimmed = query.trim();
    const message = trimmed
      ? `I just searched for \"${trimmed}\" using Bino on WhatsApp. It\'s really useful for quick answers. Try it here 👉 wa.me/XXXXXXXXXX`
      : fallback;

    const url = `https://wa.me/?text=${encodeURIComponent(message)}`;
    return { preview: message, shareUrl: url };
  }, [query]);

  const handlePreset = (value) => {
    setQuery(value);
  };

  return (
    <div className="min-h-screen bg-black text-slate-100">
      <div className="mx-auto flex min-h-screen max-w-4xl flex-col px-6 py-10 lg:px-10">
        <header className="flex flex-col gap-2 pb-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-slate-800 text-sm font-semibold text-slate-100">B</div>
              <div className="leading-tight">
                <p className="text-base font-semibold text-white">Bino Buzz</p>
                <p className="text-xs text-slate-400">Turn searches into shares</p>
              </div>
            </div>
            <span className="rounded-full border border-slate-800 bg-slate-900 px-3 py-1 text-xs text-slate-300">React · Tailwind</span>
          </div>
          <p className="text-sm text-slate-400">Keep it simple: type the search, preview the copy, and send it to WhatsApp.</p>
        </header>

        <main className="flex-1">
          <div className="rounded-3xl border border-slate-800 bg-slate-900/90 shadow-lg shadow-black/40">
            <div className="space-y-8 p-7 lg:p-8">
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">Compose</p>
                  <h1 className="text-2xl font-semibold text-white">What did you search?</h1>
                </div>
                <span className="rounded-full border border-slate-800 bg-slate-900 px-3 py-1 text-[11px] font-semibold text-slate-200">WhatsApp safe</span>
              </div>

              <div className="space-y-3">
                <label className="text-sm font-medium text-slate-200">Search query</label>
                <div className="flex items-center gap-3 rounded-2xl bg-slate-950 p-3 ring-1 ring-inset ring-slate-800 focus-within:ring-slate-600">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-900 text-slate-200">🔍</div>
                  <input
                    className="h-11 w-full bg-transparent text-base text-white placeholder:text-slate-500 focus:outline-none"
                    placeholder="Type what you searched for..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                  />
                </div>
                <div className="flex flex-wrap gap-2 text-sm text-slate-300">
                  {presets.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => handlePreset(item)}
                      className="rounded-full border border-slate-800 bg-slate-900 px-3 py-1 text-xs font-semibold text-slate-200 transition hover:border-slate-600 hover:bg-slate-800"
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid gap-4 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
                <div className="space-y-3 rounded-2xl border border-slate-800 bg-slate-950 p-5">
                  <div className="flex items-center justify-between text-sm font-semibold text-slate-300">
                    <span>Preview</span>
                    <span className="text-xs text-slate-400">Updates as you type</span>
                  </div>
                  <p className="text-base leading-relaxed text-slate-100">{preview}</p>
                </div>

                <div className="space-y-3 rounded-2xl border border-slate-800 bg-slate-950 p-5">
                  <div className="flex items-center justify-between text-sm font-semibold text-slate-300">
                    <span>Send</span>
                    <span className="text-xs text-slate-400">Opens WhatsApp</span>
                  </div>

                  <a
                    href={shareUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex h-12 w-full items-center justify-center gap-3 rounded-xl border border-emerald-300/30 bg-emerald-500 px-5 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-[1px] hover:bg-emerald-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-200"
                  >
                    <span className="text-lg">🟢</span>
                    <span>Share on WhatsApp</span>
                    <span className="text-xs font-medium text-emerald-50/90 transition group-hover:translate-x-0.5">↗</span>
                  </a>

                  <p className="text-xs text-slate-400">encodeURIComponent keeps quotes, emojis, and symbols intact.</p>
                </div>
              </div>
            </div>
          </div>
        </main>

        <footer className="mt-8 flex flex-wrap items-center justify-end gap-3 text-xs text-slate-500">
          <span className="rounded-full border border-slate-800 bg-slate-900 px-3 py-1 text-[11px] font-semibold text-slate-300">Simple black UI</span>
        </footer>
      </div>
    </div>
  );
}

export default App;
