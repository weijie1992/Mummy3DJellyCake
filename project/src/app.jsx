// Root app — routing, cart state, tweaks bridge

function App() {
  const [route, setRouteState] = React.useState(() => localStorage.getItem("bloome:route") || "/");
  const [productId, setProductId] = React.useState(() => localStorage.getItem("bloome:product") || "garden-bouquet");
  const [cart, setCart] = React.useState(() => {
    try { return JSON.parse(localStorage.getItem("bloome:cart") || "[]"); } catch { return []; }
  });
  const [cartOpen, setCartOpen] = React.useState(false);
  const [orderId, setOrderId] = React.useState("BL-04718");

  const [tweaksOpen, setTweaksOpen] = React.useState(false);
  const [tweaks, setTweaks] = React.useState(window.TWEAK_DEFAULTS);

  // Apply tweak defaults once on mount
  React.useEffect(() => {
    window.applyTweaks(tweaks);
  }, []);

  // Edit-mode bridge
  React.useEffect(() => {
    const handler = (e) => {
      if (!e.data) return;
      if (e.data.type === "__activate_edit_mode") setTweaksOpen(true);
      if (e.data.type === "__deactivate_edit_mode") setTweaksOpen(false);
    };
    window.addEventListener("message", handler);
    window.parent.postMessage({ type: "__edit_mode_available" }, "*");
    return () => window.removeEventListener("message", handler);
  }, []);

  const setRoute = (r) => {
    setRouteState(r);
    localStorage.setItem("bloome:route", r);
    window.scrollTo({ top: 0, behavior: "instant" });
  };
  const openProduct = (id) => {
    setProductId(id);
    localStorage.setItem("bloome:product", id);
    setRoute("/product");
  };

  const addToCart = (id) => {
    setCart(prev => {
      const existing = prev.find(x => x.id === id);
      const next = existing
        ? prev.map(x => x.id === id ? { ...x, qty: x.qty + 1 } : x)
        : [...prev, { id, qty: 1 }];
      localStorage.setItem("bloome:cart", JSON.stringify(next));
      return next;
    });
    // subtle feedback — open drawer briefly if closed?
    setCartOpen(true);
    setTimeout(() => setCartOpen(false), 2400);
  };
  const updateQty = (id, qty) => {
    setCart(prev => {
      const next = qty <= 0
        ? prev.filter(x => x.id !== id)
        : prev.map(x => x.id === id ? { ...x, qty } : x);
      localStorage.setItem("bloome:cart", JSON.stringify(next));
      return next;
    });
  };
  const removeItem = (id) => updateQty(id, 0);

  const placeOrder = () => {
    const newId = "BL-0" + Math.floor(4000 + Math.random() * 6000);
    setOrderId(newId);
    setCart([]);
    localStorage.setItem("bloome:cart", "[]");
    setRoute("/confirmation");
  };

  const cartCount = cart.reduce((s, x) => s + x.qty, 0);

  let view;
  if (route === "/" || route === "/home") {
    view = <Landing setRoute={setRoute} openProduct={openProduct} />;
  } else if (route === "/shop") {
    view = <Shop openProduct={openProduct} addToCart={addToCart} />;
  } else if (route === "/product") {
    view = <Product cakeId={productId} openProduct={openProduct} addToCart={addToCart} setRoute={setRoute} />;
  } else if (route === "/checkout") {
    view = <Checkout items={cart} setRoute={setRoute} onPlaceOrder={placeOrder} />;
  } else if (route === "/confirmation") {
    view = <Confirmation setRoute={setRoute} orderId={orderId} />;
  } else if (route === "/about") {
    view = <AboutStub setRoute={setRoute} />;
  } else if (route === "/journal") {
    view = <JournalStub setRoute={setRoute} />;
  } else {
    view = <Landing setRoute={setRoute} openProduct={openProduct} />;
  }

  return (
    <div data-screen-label={routeLabel(route)}>
      <Nav route={route} setRoute={setRoute} cartCount={cartCount} openCart={() => setCartOpen(true)} />
      {view}
      {route !== "/checkout" && route !== "/confirmation" && <Footer setRoute={setRoute} />}
      <Cart
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        updateQty={updateQty}
        removeItem={removeItem}
        onCheckout={() => { setCartOpen(false); setRoute("/checkout"); }}
      />
      {tweaksOpen && <TweaksPanel tweaks={tweaks} setTweaks={setTweaks} onClose={() => { setTweaksOpen(false); window.parent.postMessage({ type:"__deactivate_edit_mode" }, "*"); }} />}
    </div>
  );
}

function routeLabel(r) {
  const map = {
    "/": "01 Home",
    "/shop": "02 Shop",
    "/product": "03 Product",
    "/checkout": "04 Checkout",
    "/confirmation": "05 Confirmation",
    "/about": "06 About",
    "/journal": "07 Journal"
  };
  return map[r] || "Home";
}

function AboutStub({ setRoute }) {
  return (
    <main style={{ padding: "100px 40px", maxWidth: 880, margin: "0 auto" }}>
      <div className="mono" style={{ color: "var(--ink-mute)", marginBottom: 24 }}>Our Story</div>
      <h1 className="serif" style={{ fontSize: 88, lineHeight: 1, fontWeight: 300, marginBottom: 40 }}>
        A small studio,<br /><em style={{ fontStyle: "italic", color: "var(--rose)" }}>slow cakes.</em>
      </h1>
      <div style={{ columnCount: 2, columnGap: 40, fontSize: 16, lineHeight: 1.7, color: "var(--ink-soft)" }}>
        <p style={{ marginBottom: 20 }}>Bloomé started as a home kitchen experiment — one cake, one bloom, for a friend's birthday. A photograph travelled. The inbox filled.</p>
        <p style={{ marginBottom: 20 }}>Today we work out of a single studio in Williamsburg, Brooklyn. Everything is piped by hand, the morning of your pickup, from agar and sweet bean paste tinted with real fruit and vegetables.</p>
        <p style={{ marginBottom: 20 }}>We make no more than a dozen cakes each day. When the book is full for the week, it's full.</p>
        <p>Thank you for ordering something slow.</p>
      </div>
    </main>
  );
}

function JournalStub({ setRoute }) {
  const posts = [
    { tag: "Technique", title: "On piping a peony through a 0.6mm needle", read: "7 min" },
    { tag: "Studio", title: "The jelly fridge, at 4°C exactly", read: "3 min" },
    { tag: "Seasonal", title: "Why we don't make cakes in August", read: "5 min" }
  ];
  return (
    <main style={{ padding: "80px 40px", maxWidth: 1080, margin: "0 auto" }}>
      <div className="mono" style={{ color: "var(--ink-mute)", marginBottom: 20 }}>Journal</div>
      <h1 className="serif" style={{ fontSize: 80, lineHeight: 1, fontWeight: 300, marginBottom: 60 }}>
        Notes from<br /><em style={{ fontStyle: "italic" }}>the studio.</em>
      </h1>
      <div style={{ display: "flex", flexDirection: "column" }}>
        {posts.map((p, i) => (
          <div key={i} style={{
            display: "grid", gridTemplateColumns: "120px 1fr auto", gap: 40,
            padding: "32px 0", borderTop: "1px solid var(--line-soft)", alignItems: "baseline"
          }}>
            <span className="mono" style={{ color: "var(--rose)" }}>{p.tag}</span>
            <h3 className="serif" style={{ fontSize: 32, fontWeight: 400, lineHeight: 1.2 }}>{p.title}</h3>
            <span className="mono" style={{ color: "var(--ink-mute)" }}>{p.read}</span>
          </div>
        ))}
      </div>
    </main>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
