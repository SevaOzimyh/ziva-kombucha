import { useState } from "react";
import { MenuIcon } from "../icons/Icons";

const links = [
  { href: "#benefits", label: "Польза" },
  { href: "#process", label: "Процесс" },
  { href: "#flavors", label: "Вкусы" },
  { href: "#faq", label: "Вопросы" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <a href="#top" className="logo">
          ЖИВ<span>А</span>
        </a>

        <nav className="nav">
          <div className="nav__links" style={open ? { display: "flex", position: "absolute", top: 64, right: 16, background: "var(--color-surface)", flexDirection: "column", padding: "1rem", borderRadius: "var(--radius-md)", boxShadow: "var(--shadow-card)" } : undefined}>
            {links.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
                {link.label}
              </a>
            ))}
          </div>
          <a href="#preorder" className="btn btn--primary">
            Записаться
          </a>
          <button
            type="button"
            className="nav__toggle"
            aria-label="Открыть меню"
            onClick={() => setOpen((v) => !v)}
          >
            <MenuIcon width={22} height={22} />
          </button>
        </nav>
      </div>
    </header>
  );
}
