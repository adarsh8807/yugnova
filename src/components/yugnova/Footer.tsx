import { useState } from "react";
import { toast } from "sonner";

export function Footer() {
  const [email, setEmail] = useState("");
  const socials = ["TW", "LI", "GH", "IG", "DR"];

  const cols = [
    { title: "Services", items: ["AI Solutions", "Web Development", "Mobile Apps", "UI/UX Design", "Cybersecurity", "Cloud & DevOps"] },
    { title: "Company", items: ["About", "Work", "Process", "Careers", "Contact"] },
    { title: "Resources", items: ["Blog", "Case Studies", "Newsletter", "Privacy", "Terms"] },
  ];

  return (
    <footer className="relative bg-[color:var(--background)] border-t border-[color:var(--border-soft)] pt-20 pb-10 overflow-hidden">
      <span aria-hidden className="pointer-events-none absolute left-1/2 -translate-x-1/2 -bottom-12 font-display font-extrabold tracking-[-0.05em] whitespace-nowrap select-none"
        style={{ fontSize: "clamp(120px, 18vw, 220px)", color: "var(--foreground)", opacity: 0.025 }}>
        YUGNOVA
      </span>

      <div className="relative mx-auto max-w-[1280px] px-6 md:px-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr] gap-10 lg:gap-12 mb-16">
          <div className="sm:col-span-2 lg:col-span-1">
            <a href="#home" className="font-display text-[28px] font-extrabold tracking-[-0.03em]">
              YUG<span className="gradient-text">NOVA</span>
            </a>
            <p className="mt-4 max-w-[320px] text-[15px] leading-[1.7] text-[color:var(--text-soft)]">
              A premium technology studio engineering category-defining software for ambitious teams worldwide.
            </p>
            <div className="mt-7 flex gap-3">
              {socials.map((s) => (
                <a key={s} href="#"
                  className="h-10 w-10 grid place-items-center rounded-[10px] bg-[color:var(--surface-2)] border border-[color:var(--border-soft)] font-mono text-[11px] font-bold text-[color:var(--text-soft)] hover:bg-[color:var(--primary)] hover:text-white hover:border-[color:var(--primary)] hover:-translate-y-0.5 transition-all">
                  {s}
                </a>
              ))}
            </div>
          </div>

          {cols.map((c) => (
            <div key={c.title}>
              <h5 className="font-display text-sm font-bold tracking-[-0.01em]">{c.title}</h5>
              <ul className="mt-5 space-y-3">
                {c.items.map((i) => (
                  <li key={i}>
                    <a href="#" className="text-sm text-[color:var(--text-dim)] hover:text-[color:var(--primary)] transition-colors">{i}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 border-t border-[color:var(--border-soft)] flex flex-wrap items-center justify-between gap-6">
          <p className="font-mono text-[11px] tracking-[0.08em] text-[color:var(--text-dim)]">
            © {new Date().getFullYear()} YUGNOVA. All rights reserved.
          </p>
          <form
            onSubmit={(e) => { e.preventDefault(); if (!email) return; toast.success("Subscribed."); setEmail(""); }}
            className="flex w-full sm:w-auto"
          >
            <input
              value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="you@email.com"
              className="min-w-0 flex-1 sm:flex-initial bg-[color:var(--surface)] border border-[color:var(--border-strong)] border-r-0 rounded-l-full px-5 py-2.5 text-[13px] sm:w-[220px] outline-none focus:border-[color:var(--primary)] placeholder:text-[color:var(--text-dim)]"
            />
            <button className="shrink-0 bg-[color:var(--primary)] hover:bg-[color:var(--accent)] text-white font-mono text-[10px] tracking-[0.1em] uppercase px-5 rounded-r-full transition-colors">
              Subscribe
            </button>
          </form>
        </div>
      </div>
    </footer>
  );
}
