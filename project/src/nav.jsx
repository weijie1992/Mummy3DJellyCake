// Top navigation bar

function Nav({ route, setRoute, cartCount, openCart }) {
  const links = [
    { id: "home", label: "Home" },
    { id: "shop", label: "Shop" },
    { id: "journal", label: "Journal" },
    { id: "about", label: "Our Story" }
  ];
  const [scrolled, setScrolled] = React.useState(false);
  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header style={{
      position: "sticky", top: 0, zIndex: 40,
      background: scrolled ? "oklch(98.5% 0.008 60 / 0.88)" : "transparent",
      backdropFilter: scrolled ? "blur(14px) saturate(1.2)" : "none",
      borderBottom: scrolled ? "1px solid var(--line-soft)" : "1px solid transparent",
      transition: "all 220ms ease"
    }}>
      <div style={{
        maxWidth: 1280, margin: "0 auto", padding: "20px 40px",
        display: "grid", gridTemplateColumns: "1fr auto 1fr", alignItems: "center", gap: 40
      }}>
        <nav style={{ display: "flex", gap: 28 }}>
          {links.slice(0, 2).map(l => (
            <button key={l.id} onClick={() => setRoute(l.id === "home" ? "/" : `/${l.id}`)}
              style={{
                fontSize: 13, letterSpacing: "0.04em", color: "var(--ink-soft)",
                paddingBottom: 3, borderBottom: route.startsWith(`/${l.id}`) || (l.id === "home" && route === "/") ? "1px solid var(--ink)" : "1px solid transparent"
              }}>
              {l.label}
            </button>
          ))}
        </nav>

        <button onClick={() => setRoute("/")} style={{
          fontFamily: "var(--serif)", fontSize: 32, letterSpacing: "-0.01em", fontWeight: 400,
          padding: "0 20px"
        }}>
          Bloomé
          <span style={{
            display: "inline-block", width: 6, height: 6, borderRadius: "50%",
            background: "var(--rose)", marginLeft: 4, verticalAlign: "super", fontSize: 0
          }} />
        </button>

        <nav style={{ display: "flex", gap: 28, justifyContent: "flex-end", alignItems: "center" }}>
          {links.slice(2).map(l => (
            <button key={l.id} onClick={() => setRoute(`/${l.id}`)}
              style={{ fontSize: 13, letterSpacing: "0.04em", color: "var(--ink-soft)" }}>
              {l.label}
            </button>
          ))}
          <button onClick={openCart} style={{
            display: "flex", alignItems: "center", gap: 6, fontSize: 13,
            letterSpacing: "0.04em", color: "var(--ink)"
          }}>
            <Icon name="cart" size={16} />
            Cart
            {cartCount > 0 && (
              <span style={{
                display: "inline-flex", alignItems: "center", justifyContent: "center",
                minWidth: 18, height: 18, padding: "0 5px",
                background: "var(--rose)", color: "white",
                borderRadius: 10, fontSize: 10, fontWeight: 500
              }}>{cartCount}</span>
            )}
          </button>
        </nav>
      </div>
    </header>
  );
}

function Footer({ setRoute }) {
  return (
    <footer style={{
      marginTop: 140, padding: "80px 40px 40px",
      background: "var(--bg-warm)", borderTop: "1px solid var(--line-soft)"
    }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div style={{
          display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 60,
          paddingBottom: 60
        }}>
          <div>
            <div className="serif" style={{ fontSize: 44, marginBottom: 16 }}>Bloomé</div>
            <p style={{ fontSize: 14, color: "var(--ink-soft)", lineHeight: 1.7, maxWidth: 360 }}>
              A small studio making translucent flower jellies by hand. Order two days ahead — we make
              every cake the morning of pickup.
            </p>
            <div style={{ marginTop: 28, display: "flex", gap: 10 }}>
              <input placeholder="your email" style={{
                flex: 1, maxWidth: 240, padding: "10px 14px",
                background: "transparent", border: "1px solid var(--line)", borderRadius: 999,
                fontSize: 13
              }} />
              <button style={{
                padding: "10px 20px", background: "var(--ink)", color: "var(--bg)",
                borderRadius: 999, fontSize: 12, letterSpacing: "0.04em"
              }}>Subscribe</button>
            </div>
          </div>
          {[
            { head: "Shop", items: ["All cakes", "Signature", "Petite", "Gift cards"] },
            { head: "Studio", items: ["Our story", "Journal", "Press", "Stockists"] },
            { head: "Help", items: ["Orders", "Pickup & delivery", "Allergens", "Contact"] }
          ].map(col => (
            <div key={col.head}>
              <div className="mono" style={{ color: "var(--ink-mute)", marginBottom: 18 }}>{col.head}</div>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 10 }}>
                {col.items.map(item => (
                  <li key={item}><a style={{ fontSize: 14, color: "var(--ink-soft)" }}>{item}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div style={{
          display: "flex", justifyContent: "space-between",
          paddingTop: 24, borderTop: "1px solid var(--line)",
          fontSize: 12, color: "var(--ink-mute)"
        }}>
          <span>© 2026 Bloomé Studio. All cakes made to order.</span>
          <span className="mono">made by hand · no. 047</span>
        </div>
      </div>
    </footer>
  );
}

Object.assign(window, { Nav, Footer });
