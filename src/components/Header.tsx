"use client";

import { useEffect, useState } from "react";

type NavItem = { href: string; label: string };

export default function Header({ items }: { items: NavItem[] }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="header">
      <div className="container header-inner">
        <a className="brand" href="#inicio" onClick={() => setOpen(false)} aria-label="Andreazza Ocultum, início">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/zz-nav.png" alt="" width={43} height={62} className="brand-mark" />
          <span className="brand-name">Andreazza Ocultum</span>
        </a>

        <nav className="nav-desktop" aria-label="Seções do site">
          {items.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="menu-mobile"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">{open ? "Fechar menu" : "Abrir menu"}</span>
          <span className={`menu-icon${open ? " is-open" : ""}`} aria-hidden="true" />
        </button>
      </div>

      <nav id="menu-mobile" className={`nav-mobile${open ? " is-open" : ""}`} aria-label="Seções do site">
        {items.map((item) => (
          <a key={item.href} href={item.href} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
