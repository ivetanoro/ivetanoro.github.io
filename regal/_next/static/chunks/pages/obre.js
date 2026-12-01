(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [7672],
  {
    1068: (e) => {
      e.exports = {
        style: { fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontWeight: 500 },
        className: "__className_303542",
        variable: "__variable_303542",
      };
    },
    4430: (e, t, n) => {
      (window.__NEXT_P = window.__NEXT_P || []).push([
        "/regal/obre",
        function () {
          return n(9409);
        },
      ]);
    },
    4460: (e) => {
      e.exports = {
        style: {
          fontFamily: "'NeueBit', 'Helvetica Neue', Helvetica, sans-serif",
          fontWeight: 400,
          fontStyle: "normal",
        },
        className: "__className_7889ff",
        variable: "__variable_7889ff",
      };
    },
    9409: (e, t, n) => {
      "use strict";
      (n.r(t), n.d(t, { __N_SSG: () => k, default: () => y }));
      var o = n(5640),
        a = n(193),
        r = n.n(a),
        i = n(9366),
        s = n(7019),
        l = n(8162),
        c = n(7156),
        d = n(3239),
        p = n(4460),
        b = n.n(p),
        f = n(1068),
        x = n.n(f),
        u = n(1216),
        v = n.n(u),
        h = n(5727),
        g = n.n(h),
        m = n(148);
      function w(e) {
        let { on: t } = e;
        return (0, o.jsxs)("svg", {
          viewBox: "0 0 24 24",
          width: "18",
          height: "18",
          "aria-hidden": "true",
          children: [
            (0, o.jsx)("path", {
              d: "M4 9.5h3.2L12 5.6v12.8l-4.8-3.9H4z",
              fill: "currentColor",
            }),
            t
              ? (0, o.jsx)("path", {
                  d: "M15.2 9.2a4 4 0 0 1 0 5.6M17.6 6.8a7.4 7.4 0 0 1 0 10.4",
                  fill: "none",
                  stroke: "currentColor",
                  strokeWidth: "1.6",
                  strokeLinecap: "round",
                })
              : (0, o.jsx)("path", {
                  d: "M15.6 9.6l4.8 4.8M20.4 9.6l-4.8 4.8",
                  fill: "none",
                  stroke: "currentColor",
                  strokeWidth: "1.6",
                  strokeLinecap: "round",
                }),
          ],
        });
      }
      var k = !0;
      function y(e) {
        let t = "enllac",
          n = (0, m.useMemo)(() => {
            let d = {};
            try {
              let h = (window.location.hash.match(/r=([\w-]+)/) || [])[1] || "";
              d = JSON.parse(decodeURIComponent(escape(atob(h.replace(/-/g, "+").replace(/_/g, "/")))));
            } catch (e) {}
            (d && "object" == typeof d && !Array.isArray(d)) || (d = {});
            let bo = (v) => "string" == typeof v && /^[a-f0-9-]{36}\.(webp|jpg|png)$/.test(v),
              gs = (Array.isArray(d.gifts) ? d.gifts.slice(0, 5) : []).filter((g) => g && "object" == typeof g && !Array.isArray(g)).map((g) => ({ ...g, book: g.book && "object" == typeof g.book && !Array.isArray(g.book) ? g.book : {}, stickers: Array.isArray(g.stickers) ? g.stickers.filter((x) => x && "object" == typeof x) : [] })),
              noms = gs.map((g) => ({ c: bo(g && g.ci) ? g.ci : "", p: bo(g && g.pi) ? g.pi : "", b: bo(g && g.bi) ? g.bi : "", l: bo(g && g.li) ? g.li : "" })),
              D;
            d = { ...d, gifts: gs.length ? gs : void 0 };
            try {
              D = (0, c.uQ)(d, noms.map((x) => ({ cover: !!x.c, own: !!x.p })));
            } catch (e) {
              ((gs = []), (noms = []), (D = (0, c.uQ)({}, [])));
            }
            // imatges i gruix sempre amb un lloc per cada regal que es mostra
            D.gruix = D.gifts.map((_, i) => { let v = Number(gs[i] && gs[i].d3); return v > 0 ? Math.min(0.4, Math.max(0.02, v)) : 0; });
            return ((D.imatges = D.gifts.map((_, i) => noms[i] || { c: "", p: "", b: "", l: "" })), D);
          }, []),
          a = (0, m.useRef)(null),
          p = (0, m.useRef)(null),
          [f, u] = (0, m.useState)({
            ready: !1,
            tied: !1,
            torn: !1,
            open: !1,
            pulling: !1,
          }),
          [h, k] = (0, m.useState)(""),
          { sound: y, setSound: j, onRip: N, onLet: _, onMend: z } = (0, d.W)(),
          { from: S, to: C } = n,
          L = n.gifts.length,
          q = L > 1,
          [E, F] = (0, m.useState)(q ? null : 0),
          [R, M] = (0, m.useState)(() => n.gifts.map(() => !1)),
          T = null !== E,
          [A, G] = (0, m.useState)(null),
          { book: I, note: P } = (0, c.sE)(n, T ? E : 0),
          W = (0, m.useRef)(null),
          B = (e) =>
            ""
              .concat(
                q ? "Regal ".concat(e + 1, " de ").concat(L, ": un") : "Un",
                " regal embolicat amb paper",
              )
              .concat(
                "none" === n.gifts[e].tie ? "" : " i lligat amb una cinta",
              )
              .concat(C ? ", per a ".concat(C) : "")
              .concat(
                S ? ", de part de ".concat(S) : "",
                ". Deslliga’l i estripa el paper per veure què és.",
              ),
          U = (e, t) =>
            W.current
              .map((e, n) => ({
                key: "gift ".concat(n),
                gift: e,
                slot: n,
                opened: t[n],
              }))
              .filter((t) => t.slot !== e);
        ((0, m.useEffect)(() => {
          let e = !1;
          return (
            (async () => {
              try {
                var o, r, i;
                let s = await Promise.all(
                  n.gifts.map(async (e, o) => {
                    let [a, r] = await Promise.all([
                      e.book.cover
                        ? (0, l.yt)(
                            "https://kqzvazfvxybtegzkixki.supabase.co/storage/v1/object/public/regals/".concat(n.imatges[o].c),
                          ).catch(() => null)
                        : null,
                      "own" === e.paper
                        ? (0, l.yt)(
                            "https://kqzvazfvxybtegzkixki.supabase.co/storage/v1/object/public/regals/".concat(n.imatges[o].p),
                          ).catch(() => null)
                        : null,
                    ]);
                    return (0, l.v7)(
                      (0, c.sE)(n, o),
                      a,
                      b().style.fontFamily,
                      r && { img: r, id: o + 1 },
                    );
                  }),
                );
                if (e) return;
                ((W.current = s),
                  1 === s.length
                    ? null == (o = a.current) ||
                      o.replace(s[0], { key: "gift 0", slot: 0, label: B(0) })
                    : (null == (r = a.current) || r.away(),
                      null == (i = a.current) ||
                        i.pile(
                          U(
                            null,
                            s.map(() => !1),
                          ),
                        )));
              } catch (t) {
                (console.error(t),
                  e ||
                    k(
                      "Aquest regal no s’ha pogut muntar. Torna a obrir l’enllaç.",
                    ));
              }
            })(),
            () => {
              e = !0;
            }
          );
        }, [t, n]),
          (0, m.useEffect)(() => {
            f.ready &&
              null !== E &&
              M((e) =>
                e[E] === f.open ? e : e.map((e, t) => (t === E ? f.open : e)),
              );
          }, [f.open, f.ready, E]));
        let K = (e) => {
            var t, n;
            if (!W.current || e < 0 || e >= L || e === E) return;
            let o = R.map((e, t) => (t === E ? f.open : e));
            (null == (t = a.current) ||
              t.replace(W.current[e], {
                key: "gift ".concat(e),
                slot: e,
                opened: o[e],
                label: B(e),
              }),
              null == (n = a.current) || n.pile(U(e, o)),
              M(o),
              F(e));
          },
          O = () => {
            var e, t;
            if (!W.current || null === E || !q) return;
            let n = R.map((e, t) => (t === E ? f.open : e));
            (null == (e = a.current) || e.away(),
              null == (t = a.current) || t.pile(U(null, n)),
              M(n),
              F(null));
          },
          D = R.findIndex((e, t) => !e && t !== E),
          J = (0, m.useRef)(() => {});
        ((J.current = () => {
          var e, t;
          return null === E
            ? K(D >= 0 ? D : 0)
            : f.open
              ? O()
              : void (f.tied
                  ? null == (e = a.current) || e.untie()
                  : null == (t = a.current) || t.tear());
        }),
          (0, m.useEffect)(() => {
            let e = (e) => {
              var t, n;
              !e.metaKey &&
                !e.ctrlKey &&
                !e.altKey &&
                ((null != (t = (n = e.target).closest) &&
                  t.call(n, "a, button")) ||
                  (" " === e.key || "Enter" === e.key
                    ? (e.preventDefault(), J.current())
                    : "Escape" === e.key && X.current()));
            };
            return (
              window.addEventListener("keydown", e),
              () => window.removeEventListener("keydown", e)
            );
          }, []));
        let X = (0, m.useRef)(() => {});
        X.current = O;
        (0, m.useEffect)(() => {
          // si en aquesta mateixa pestanya s'obre un altre regal, només canvia el final de l'adreça: cal tornar a carregar
          let h = () => window.location.reload();
          return (window.addEventListener("hashchange", h), () => window.removeEventListener("hashchange", h));
        }, []);
        let obert3d = !!(T && f.open && W.current && W.current[E]);
        (0, m.useEffect)(() => {
          let card = p.current;
          if (!obert3d || !card) return;
          let arrel = card.closest(".bv"),
            capsa = n.gruix[E] > 0 && !!n.imatges[E].c,
            gruix = capsa ? n.gruix[E] : 0.028,
            llibre = n.gifts[E].book,
            quiet = window.matchMedia("(prefers-reduced-motion: reduce)").matches,
            el = document.createElement("div"),
            cos = document.createElement("div"),
            ombra = document.createElement("div"),
            cara = (c) => { let d = document.createElement("div"); return ((d.className = "bv-3d-cara bv-3d-" + c), cos.appendChild(d), d); };
          ((el.className = "bv-3d"), (cos.className = "bv-3d-cos"), (ombra.className = "bv-3d-ombra"));
          el.style.setProperty("--g", gruix);
          el.setAttribute("role", "img");
          el.setAttribute("aria-label", (llibre.title || "El regal") + " en tres dimensions. Arrossega per girar-lo.");
          let davant = cara("davant");
          let cara0 = "";
          if (!0)
            try {
              let sota = W.current[E].under,
                tela = sota && (sota.canvas || sota);
              cara0 = "url(" + tela.toDataURL("image/webp", 0.92) + ")";
            } catch (e) {}
          // la capsa porta la seva imatge; a sota hi queda la portada del motor per si aquella ja no hi és
          let remota = capsa ? "url(https://kqzvazfvxybtegzkixki.supabase.co/storage/v1/object/public/regals/" + n.imatges[E].c + ")" : "";
          davant.style.backgroundImage = [remota, cara0].filter(Boolean).join(", ");
          capsa || el.setAttribute("data-cartolina", "");
          let darrere = cara("darrere"),
            t1 = document.createElement("strong"),
            t2 = document.createElement("span"),
            t3 = document.createElement("em");
          ((t1.textContent = llibre.title || "un regal"), (t2.textContent = llibre.author || ""), (t3.textContent = "la paradeta"));
          let magatzem = "url(https://kqzvazfvxybtegzkixki.supabase.co/storage/v1/object/public/regals/",
            im = n.imatges[E];
          im.b ? (darrere.setAttribute("data-img", ""), (darrere.style.backgroundImage = magatzem + im.b + ")")) : (darrere.appendChild(t1), darrere.appendChild(t2), darrere.appendChild(t3));
          let esq = cara("esq"), dre = cara("dre");
          im.l && ((esq.style.backgroundImage = magatzem + im.l + ")"), esq.setAttribute("data-img", ""), el.setAttribute("data-capsa", ""));
          cara("dalt");
          let baix = cara("baix");
          
          for (let c of [davant, darrere, esq, dre]) { let l = document.createElement("b"); ((l.className = "bv-3d-llum"), c.appendChild(l)); }
          let pista = document.createElement("span");
          ((pista.className = "bv-3d-pista"), (pista.textContent = "gira’l amb el dit"), pista.setAttribute("aria-hidden", "true"));
          (el.appendChild(ombra), el.appendChild(cos), el.appendChild(pista), card.appendChild(el));
          let mida = () => el.style.setProperty("--w", card.clientWidth + "px"),
            ro = new ResizeObserver(mida);
          (mida(), ro.observe(card));
          let gir = 0, inclina = 0, vg = 0, vi = 0, agafat = !1, tocat = !1, px = 0, py = 0, t0 = performance.now(), fi = !1, raf = 0, entra = 0,
            ara = setTimeout(() => { (el.setAttribute("data-on", ""), arrel && arrel.setAttribute("data-tres", ""), (t0 = performance.now()), (entra = 1)); }, 250),
            pinta = (t) => {
              if (fi) return;
              raf = requestAnimationFrame(pinta);
              if (!entra) return;
              let s = (t - t0) / 1e3;
              if (!tocat) {
                if (quiet) ((gir = 0), (inclina = 0));
                else if (s < 0.7) ((gir = 0), (inclina = 0));
                else if (s < 2.6) { let k = (s - 0.7) / 1.9, e = k * k * (3 - 2 * k); ((gir = -30 * Math.sin(Math.PI * e) * (1 - 0.35 * e) + 14 * Math.sin(Math.PI * 2 * e) * e), (inclina = -5 * Math.sin(Math.PI * e))); }
                else ((gir = 12 * Math.sin((s - 2.6) * 0.9)), (inclina = -3 * Math.sin((s - 2.6) * 0.6)));
              } else if (!agafat) {
                ((gir += vg), (inclina += vi), (vg *= 0.94), (vi *= 0.9));
                inclina = Math.max(-32, Math.min(32, inclina));
              }
              let z = quiet ? 1 : Math.min(1, s / 1.1), zoom = 1 + 0.055 * (1 - Math.pow(1 - z, 3));
              cos.style.transform = "scale(" + zoom.toFixed(4) + ") rotateX(" + inclina.toFixed(2) + "deg) rotateY(" + gir.toFixed(2) + "deg)";
              !pista.hasAttribute("data-on") && !tocat && s > 2.2 && pista.setAttribute("data-on", "");
              let rad = (gir * Math.PI) / 180, c = Math.abs(Math.cos(rad));
              (cos.style.setProperty("--pla", (0.42 * (1 - c)).toFixed(3)), cos.style.setProperty("--cant", (0.5 * c).toFixed(3)), cos.style.setProperty("--raig", (50 + 130 * Math.sin(rad) + 2 * inclina).toFixed(1) + "%"));
              ombra.style.transform = "scaleX(" + (gruix + (1 - gruix) * c).toFixed(3) + ")";
            },
            avall = (e) => { ((agafat = !0), (tocat = !0), (px = e.clientX), (py = e.clientY), (vg = 0), (vi = 0), el.setPointerCapture(e.pointerId), el.setAttribute("data-agafat", ""), pista.setAttribute("data-fora", ""), e.preventDefault()); },
            mou = (e) => {
              if (!agafat) return;
              let dx = e.clientX - px, dy = e.clientY - py;
              ((px = e.clientX), (py = e.clientY), (vg = 0.5 * dx), (vi = -0.22 * dy), (gir += vg), (inclina = Math.max(-32, Math.min(32, inclina + vi))));
            },
            amunt = () => { ((agafat = !1), el.removeAttribute("data-agafat")); },
            tecla = (e) => {
              let d = "ArrowLeft" === e.key ? -1 : "ArrowRight" === e.key ? 1 : 0;
              d && ((tocat = !0), (vg = 6 * d), e.preventDefault());
            };
          (el.addEventListener("pointerdown", avall), el.addEventListener("pointermove", mou), el.addEventListener("pointerup", amunt), el.addEventListener("pointercancel", amunt), window.addEventListener("keydown", tecla));
          raf = requestAnimationFrame(pinta);
          return () => {
            ((fi = !0), cancelAnimationFrame(raf), clearTimeout(ara), ro.disconnect(), window.removeEventListener("keydown", tecla), arrel && arrel.removeAttribute("data-tres"), el.remove());
          };
        }, [obert3d, E]);
        let H = S
            ? ""
                .concat(S, " t’ha embolicat ")
                .concat(q ? "uns regals" : "un regal", "")
            : q
              ? "Regals embolicats per a tu"
              : "Un regal embolicat per a tu",
          Q = R.filter((e) => !e).length,
          V = T
            ? f.pulling
              ? "segueix estirant"
              : f.tied
                ? "".concat(
                    !q && S ? "de part de ".concat(S, ". ") : "",
                    "estripa el paper per obrir-lo",
                  )
                : f.torn
                  ? "segueix, estripa’l tot"
                  : "ara estripa el paper"
            : null !== A && n.gifts[A]
              ? "".concat(
                  n.gifts[A].book.title || "un regal",
                  ". agafa’l per veure’l",
                )
              : Q === L
                ? ""
                    .concat(L, " regals")
                    .concat(S ? " de part de ".concat(S) : "", ". tria’n un per obrir")
                : Q
                  ? "".concat(Q, " per obrir. tria’n un")
                  : "ja els has obert tots. agafa’n un per veure’l";
        return (0, o.jsxs)("main", {
          "data-ready": f.ready || void 0,
          "data-open": (T && f.open) || void 0,
          "data-note": (T && f.open && !!P) || void 0,
          style: { "--aspect": I.aspect },
          className:
            "jsx-32f56b848d4e685c " +
            "bv ".concat(b().variable, " ").concat(x().variable),
          children: [
            (0, o.jsx)(i.A, {
              title: H,
              description: q
                ? "Una pila de regals, cadascun embolicat amb paper i lligat amb una cinta. Deslliga’ls i estripa el paper per veure què són."
                : "Un regal, embolicat amb paper i lligat amb una cinta. Deslliga’l i estripa el paper per veure què és.",
              url: "https://ivetanoro.github.io/regal/obre/",
              image: "",
            }),
            null,
            (0, o.jsx)("h1", {
              className: "jsx-32f56b848d4e685c bv-sr",
              children: H,
            }),
            (0, o.jsxs)("div", {
              className: "jsx-32f56b848d4e685c bv-scene",
              children: [
                (0, o.jsx)("div", {
                  ref: p,
                  className: "jsx-32f56b848d4e685c bv-card",
                }),
                (0, o.jsx)("div", {
                  className: "jsx-32f56b848d4e685c bv-under",
                  children:
                    T && f.open
                      ? (0, o.jsxs)("div", {
                          className: "jsx-32f56b848d4e685c bv-book",
                          children: [
                            (0, o.jsx)("h2", {
                              className: "jsx-32f56b848d4e685c bv-title",
                              children: I.url
                                ? (0, o.jsx)("a", {
                                    href: I.url,
                                    target: "_blank",
                                    rel: "noopener noreferrer nofollow",
                                    title: "Obre el regal",
                                    className: "jsx-32f56b848d4e685c",
                                    children: I.title,
                                  })
                                : I.title,
                            }),
                            I.author &&
                              (0, o.jsx)("p", {
                                className: "jsx-32f56b848d4e685c bv-by",
                                children: I.author,
                              }),
                            P &&
                              (0, o.jsxs)("p", {
                                className: "jsx-32f56b848d4e685c bv-note",
                                children: [
                                  P,
                                  S &&
                                    (0, o.jsx)("span", {
                                      className: "jsx-32f56b848d4e685c bv-from",
                                      children: S,
                                    }),
                                ],
                              }),
                            q &&
                              (0, o.jsx)("div", {
                                className: "jsx-32f56b848d4e685c bv-row",
                                children: (0, o.jsxs)("button", {
                                  type: "button",
                                  onClick: O,
                                  className: "jsx-32f56b848d4e685c bv-next",
                                  children: [
                                    Q ? "Obre’n un altre" : "Desa’l",
                                    (0, o.jsx)("svg", {
                                      viewBox: "0 0 24 24",
                                      width: "15",
                                      height: "15",
                                      "aria-hidden": "true",
                                      fill: "none",
                                      stroke: "currentColor",
                                      strokeWidth: "2",
                                      strokeLinecap: "round",
                                      strokeLinejoin: "round",
                                      className: "jsx-32f56b848d4e685c",
                                      children: (0, o.jsx)("path", {
                                        d: "M5 12h14M13 6l6 6-6 6",
                                        className: "jsx-32f56b848d4e685c",
                                      }),
                                    }),
                                  ],
                                }),
                              }),
                            (0, o.jsxs)("p", {
                              className: "jsx-32f56b848d4e685c bv-more",
                              children: [
                                (0, o.jsx)("button", {
                                  type: "button",
                                  onClick: () => {
                                    var e;
                                    return null == (e = a.current)
                                      ? void 0
                                      : e.fresh();
                                  },
                                  className: "jsx-32f56b848d4e685c bv-quiet",
                                  children: "torna’l a embolicar",
                                }),
                                (0, o.jsx)(v(), {
                                  className: "bv-quiet",
                                  href: "/regal/",
                                  children: "embolica’n un per a algú",
                                }),
                              ],
                            }),
                          ],
                        })
                      : (0, o.jsxs)(o.Fragment, {
                          children: [
                            (0, o.jsx)(
                              "p",
                              {
                                "aria-live": "polite",
                                className: "jsx-32f56b848d4e685c bv-hint",
                                children: V,
                              },
                              V,
                            ),
                            T
                              ? (0, o.jsxs)("div", {
                                  className: "jsx-32f56b848d4e685c bv-row",
                                  children: [
                                    (0, o.jsx)("button", {
                                      type: "button",
                                      onClick: () => J.current(),
                                      className:
                                        "jsx-32f56b848d4e685c bv-quiet",
                                      children: f.tied
                                        ? "deslliga’l per mi"
                                        : "estripa’l per mi",
                                    }),
                                    (0, o.jsx)("button", {
                                      type: "button",
                                      onClick: () => {
                                        var e;
                                        return null == (e = a.current)
                                          ? void 0
                                          : e.unwrap();
                                      },
                                      className:
                                        "jsx-32f56b848d4e685c bv-quiet",
                                      children: "obre’l del tot",
                                    }),
                                    q &&
                                      (0, o.jsx)("button", {
                                        type: "button",
                                        onClick: O,
                                        className:
                                          "jsx-32f56b848d4e685c bv-quiet",
                                        children: "torna’l a lloc",
                                      }),
                                  ],
                                })
                              : Q
                                ? (0, o.jsx)("div", {
                                    className: "jsx-32f56b848d4e685c bv-row",
                                    children: (0, o.jsx)("button", {
                                      type: "button",
                                      onClick: () => J.current(),
                                      className:
                                        "jsx-32f56b848d4e685c bv-quiet",
                                      children:
                                        Q === L
                                          ? "agafa el de dalt"
                                          : "agafa el següent",
                                    }),
                                  })
                                : (0, o.jsx)("ul", {
                                    className: "jsx-32f56b848d4e685c bv-shelf",
                                    children: n.gifts.map((e, t) =>
                                      (0, o.jsx)(
                                        "li",
                                        {
                                          className: "jsx-32f56b848d4e685c",
                                          children: (0, o.jsx)("button", {
                                            type: "button",
                                            onClick: () => K(t),
                                            className:
                                              "jsx-32f56b848d4e685c bv-quiet",
                                            children:
                                              e.book.title ||
                                              "Regal ".concat(t + 1),
                                          }),
                                        },
                                        t,
                                      ),
                                    ),
                                  }),
                          ],
                        }),
                }),
              ],
            }),
            (0, o.jsx)(s.A, {
              ref: a,
              boxRef: p,
              mode: "open",
              onPick: K,
              onLook: G,
              onState: u,
              onRip: N,
              onLet: _,
              onMend: z,
              onFail: () =>
                k(
                  "Aquesta pàgina necessita WebGL2, i el teu navegador no l’ha pogut engegar.",
                ),
            }),
            h &&
              (0, o.jsxs)("div", {
                className: "jsx-32f56b848d4e685c bv-fail",
                children: [
                  (0, o.jsx)("p", {
                    className: "jsx-32f56b848d4e685c",
                    children: h,
                  }),
                  n.gifts
                    .filter((e) => e.book.url)
                    .map((e, t) =>
                      (0, o.jsxs)(
                        "a",
                        {
                          href: e.book.url,
                          target: "_blank",
                          rel: "noopener noreferrer nofollow",
                          className: "jsx-32f56b848d4e685c",
                          children: [
                            e.book.title,
                            e.book.author ? ", ".concat(e.book.author) : "",
                          ],
                        },
                        t,
                      ),
                    ),
                ],
              }),
            (0, o.jsxs)("div", {
              className: "jsx-32f56b848d4e685c bv-corner",
              children: [
                
              ],
            }),
            (0, o.jsx)("button", {
              type: "button",
              onClick: () => j((e) => !e),
              "aria-pressed": y,
              "aria-label": y ? "So activat" : "So apagat",
              title: y ? "So activat" : "So apagat",
              className: "jsx-32f56b848d4e685c bv-sound",
              children: (0, o.jsx)(w, { on: y }),
            }),
            (0, o.jsx)(r(), {
              id: "32f56b848d4e685c",
              children:
                'html,body{background:#fff}.bv{--ink:#17171b;--top:60px;--foot:18px;--under:112px;position:fixed;inset:0;overflow:hidden;color:var(--ink);background:#fff;font:13px/1.45 "Helvetica Neue",Helvetica,Arial,sans-serif;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent}.bv[data-open]{--under:206px}.bv[data-note]{--under:316px}.bv-sr{position:absolute;width:1px;height:1px;margin:-1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}.bv-scene{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:var(--top)16px var(--foot);pointer-events:none}.bv-card{flex:none;width:min(100% - 64px,420px,calc((100dvh - var(--top) - var(--foot) - var(--under) - 40px)*var(--aspect)));aspect-ratio:var(--aspect);margin:20px 0;transition:width.7s cubic-bezier(.2,.8,.2,1)}.bv .gift-stage{position:absolute;inset:0;z-index:1;touch-action:none}.bv .gift-stage[data-over]{cursor:grab}.bv .gift-stage[data-pulling]{cursor:grabbing}.bv .gift-canvas{position:absolute;inset:0;width:100%;height:100%;display:block;opacity:0;transition:opacity.7s ease}.bv[data-ready] .gift-canvas{opacity:1}.bv-fail{position:absolute;top:50%;left:50%;z-index:3;transform:translate(-50%,-50%);max-width:80vw;text-align:center;color:rgba(23,23,27,.6)}.bv-fail a{display:block;margin-top:6px;color:var(--ink);text-underline-offset:3px}.bv-under{position:relative;z-index:2;flex:none;display:flex;flex-direction:column;align-items:center;gap:2px;width:min(100%,460px);height:var(--under);padding-top:22px;box-sizing:border-box;font-family:var(--bv-hand),cursive;transition:opacity.6s ease.2s,height.7s cubic-bezier(.2,.8,.2,1)}.bv:not([data-ready]) .bv-under{opacity:0}.bv-hint{margin:0;font-size:21px;line-height:1.2;text-align:center;text-wrap:balance;color:rgba(23,23,27,.62);animation:bv-in.5s ease both}.bv-row{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:0 18px;pointer-events:auto}.bv-quiet{margin:0;padding:6px 2px;border:0;background:none;color:rgba(23,23,27,.62);font:inherit;font-size:19px;line-height:1.25;text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:4px;cursor:pointer;transition:color.2s ease}.bv-quiet:hover{color:var(--ink)}.bv-shelf{display:flex;flex-wrap:wrap;justify-content:center;gap:0 14px;margin:0;padding:0;list-style:none;pointer-events:auto}.bv-shelf .bv-quiet{display:block;max-width:15ch;padding:4px 2px;overflow:hidden;font-size:16px;white-space:nowrap;text-overflow:ellipsis}.bv-book{display:flex;flex-direction:column;align-items:center;width:100%;text-align:center;pointer-events:auto;-webkit-user-select:text;user-select:text}.bv-book>*{animation:bv-in.6s cubic-bezier(.2,.8,.2,1)both}.bv-book>:nth-child(1){animation-delay:.35s}.bv-book>:nth-child(2){animation-delay:.45s}.bv-book>:nth-child(3){animation-delay:.6s}.bv-book>:nth-child(4){animation-delay:.75s}.bv-book>:nth-child(5){animation-delay:.85s}.bv-book>:nth-child(n+6){animation-delay:.95s}.bv-title a{color:inherit;text-decoration:underline;text-decoration-thickness:1px;text-decoration-color:rgba(23,23,27,.28);text-underline-offset:4px;pointer-events:auto;transition:text-decoration-color.2s ease}.bv-title a:hover{text-decoration-color:currentColor}.bv-title{margin:0;max-width:100%;font-family:var(--bv-serif),Georgia,"Times New Roman",serif;font-size:25px;font-weight:500;line-height:1.16;letter-spacing:-.012em;text-wrap:balance;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.bv-by{margin:4px 0 0;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-family:var(--bv-serif),Georgia,"Times New Roman",serif;font-style:italic;font-size:15px;color:rgba(23,23,27,.62)}.bv-note{margin:12px 0 0;max-width:100%;max-height:104px;overflow-y:auto;overscroll-behavior:contain;font-size:19px;line-height:1.3;white-space:pre-line;overflow-wrap:anywhere;text-wrap:pretty;color:rgba(23,23,27,.82);touch-action:pan-y}.bv-from{display:block;margin-top:2px;color:rgba(23,23,27,.55)}.bv-from::before{content:"— "}.bv-book .bv-row{margin-top:14px}.bv-book .bv-row{gap:10px}.bv-next{display:inline-flex;align-items:center;gap:7px;height:44px;padding:0 18px 0 20px;border:1.5px solid var(--ink);border-radius:999px;background:#fff;color:var(--ink);font:600 14.5px/1 "Helvetica Neue",Helvetica,Arial,sans-serif;cursor:pointer;transition:transform.35s cubic-bezier(.2,.8,.2,1),background.2s ease,color.2s ease}.bv-next:hover{background:var(--ink);color:#fdfdfb;transform:translatey(-1px)}.bv-next:active{transform:translatey(1px)scale(.98)}.bv-next svg{transition:transform.3s cubic-bezier(.2,.8,.2,1)}.bv-next:hover svg{transform:translatex(3px)}.bv-more{display:flex;flex-wrap:wrap;align-items:baseline;justify-content:center;gap:0 18px;margin:2px 0 0;font-size:17px;color:rgba(23,23,27,.5)}.bv-more .bv-quiet{padding:4px 2px;font-size:17px;color:rgba(23,23,27,.5)}.bv-more .bv-quiet:hover{color:var(--ink)}@keyframes bv-in{from{opacity:0;transform:translatey(6px)}}.bv-corner{position:absolute;top:max(18px,env(safe-area-inset-top));left:max(18px,env(safe-area-inset-left));z-index:3;display:flex;flex-direction:column;align-items:flex-start;gap:6px;transition:opacity.6s ease.2s}.bv:not([data-ready]) .bv-corner{opacity:0}.bv-corner a{color:var(--ink);text-decoration:none;transition:opacity.25s ease}.bv-corner a:hover{opacity:.7}.bv-badge{display:flex;align-items:center;gap:7px;font-size:18px;font-weight:700;line-height:1;letter-spacing:-.02em}.bv-badge img{width:20px;height:20px;border-radius:5px}.bv-typing{color:#0d1526}.bv-mind{color:#3b82f6}.bv-corner .bv-credit{font-size:12px;color:rgba(23,23,27,.5)}.bv-credit strong{font-weight:400}.bv-sound{position:absolute;top:max(12px,env(safe-area-inset-top));right:14px;z-index:3;display:grid;place-items:center;width:40px;height:40px;padding:0;border:0;border-radius:50%;background:transparent;color:var(--ink);cursor:pointer;transition:background.2s ease}.bv-sound:hover{background:rgba(23,23,27,.05)}.bv-quiet:focus-visible,.bv-next:focus-visible,.bv-read:focus-visible,.bv-sound:focus-visible,.bv-corner a:focus-visible{outline:2px solid#3b82f6;outline-offset:3px;border-radius:4px}.bv-read:focus-visible,.bv-next:focus-visible{border-radius:999px}@media(max-width:720px){.bv{--top:62px;--foot:12px;--under:104px}.bv[data-open]{--under:204px}.bv[data-note]{--under:306px}.bv-card{margin:14px 0;width:min(100% - 64px,420px,calc((100dvh - var(--top) - var(--foot) - var(--under) - 28px)*var(--aspect)))}.bv-under{padding-top:16px}.bv-hint{font-size:19px}.bv-quiet{font-size:18px}.bv-title{font-size:22px}.bv-badge{font-size:16px}.bv-corner{top:12px;left:14px}.bv-sound{top:6px;right:8px}}@media(prefers-reduced-motion:reduce){.bv-hint,.bv-book>*{animation:none!important}.bv-card,.bv-under{transition:none!important}}html,body{background:#FBF6D1}.bv{--ink:#2F1B11;--soft:rgba(47,27,17,.68);--butter:#FBF6D1;--paper:#FFFDF2;--blue:#ACCAE6;--ox:#4C050C;--bit:"NeueBit","Helvetica Neue",Helvetica,sans-serif;background:var(--butter)}.bv[data-open]{--under:226px}.bv[data-note]{--under:336px}.bv-corner::before{content:"la paradeta";font-family:var(--bit);font-weight:700;font-size:24px;line-height:1;color:var(--ink)}.bv-sound{border-radius:6px}.bv-sound:hover{background:rgba(47,27,17,.08)}.bv-fail{font-family:var(--bit);font-size:22px;color:var(--ink)}.bv-hint{font-size:28px;line-height:1;color:var(--ink);text-transform:lowercase}.bv-quiet{font-size:22px;line-height:1.1;color:var(--soft);text-transform:lowercase;text-decoration-thickness:1.5px;text-underline-offset:3px;min-height:36px}.bv-shelf .bv-quiet{font-size:20px}.bv-title{font-family:"Helvetica Neue",Helvetica,Arial,sans-serif;font-weight:700;font-size:38px;line-height:.92;letter-spacing:-.055em;text-transform:lowercase;padding-bottom:.08em}.bv-title a{text-decoration-thickness:3px;text-decoration-color:var(--blue);text-underline-offset:5px}.bv-title a:hover{text-decoration-color:var(--ink)}.bv-by{margin-top:8px;font-family:var(--bit);font-style:normal;font-size:22px;line-height:1;text-transform:lowercase;color:var(--soft)}.bv-note{margin-top:14px;font-family:"Helvetica Neue",Helvetica,Arial,sans-serif;font-size:17px;line-height:1.4;color:var(--ink)}.bv-from{margin-top:6px;font-family:var(--bit);font-size:21px;line-height:1;text-transform:lowercase;color:var(--soft)}.bv-next{height:48px;padding:1px 18px 0;border:0;border-radius:6px;background:var(--ink);color:var(--butter);font:400 23px/1 "NeueBit","Helvetica Neue",sans-serif;text-transform:lowercase}.bv-next:hover{background:#1f110a;color:var(--butter);transform:none}.bv-more{font-size:20px;color:var(--soft)}.bv-more .bv-quiet{font-size:20px;color:var(--soft)}.bv-quiet:focus-visible,.bv-next:focus-visible,.bv-read:focus-visible,.bv-sound:focus-visible,.bv-corner a:focus-visible{outline:2px solid var(--ox);outline-offset:3px;border-radius:4px}.bv-read:focus-visible,.bv-next:focus-visible{border-radius:6px}@media(max-width:720px){.bv[data-open]{--under:224px}.bv[data-note]{--under:326px}.bv-corner::before{font-size:21px}.bv-hint{font-size:25px}.bv-quiet{font-size:21px}.bv-title{font-size:32px}}.bv-card{position:relative}.bv-3d{position:absolute;inset:0;z-index:2;pointer-events:auto;touch-action:none;cursor:grab;perspective:calc(var(--w)*5);opacity:0;transition:opacity.35s ease;--t:calc(var(--w)*var(--g));--r:calc(var(--w)*.008)}.bv-3d[data-on]{opacity:1}.bv-3d[data-agafat]{cursor:grabbing}.bv[data-tres] .gift-canvas{opacity:0;transition:opacity.5s ease.15s}.bv-3d-cos{position:absolute;inset:0;transform-style:preserve-3d;will-change:transform}.bv-3d-cara{position:absolute;-webkit-backface-visibility:hidden;backface-visibility:hidden;background:#17140f}.bv-3d-davant{inset:0;background:transparent center/100% 100% no-repeat;transform:translateZ(calc(var(--t)/2))}.bv-3d-darrere{inset:0;border-radius:var(--r);transform:rotateY(180deg)translateZ(calc(var(--t)/2));display:flex;flex-direction:column;justify-content:flex-end;gap:calc(var(--w)*.02);padding:calc(var(--w)*.09);box-sizing:border-box;background:linear-gradient(160deg,#241d16,#120f0b);color:#FBF6D1;box-shadow:inset 0 0 0 calc(var(--w)*.012)#0c0a08}.bv-3d-darrere strong{font:700 calc(var(--w)*.15)/.9 "Helvetica Neue",Helvetica,Arial,sans-serif;letter-spacing:-.055em;text-transform:lowercase}.bv-3d-darrere span{font:400 calc(var(--w)*.075)/1 "NeueBit","Helvetica Neue",sans-serif;text-transform:lowercase;color:#ACCAE6}.bv-3d-darrere em{position:absolute;top:calc(var(--w)*.09);left:calc(var(--w)*.09);font:700 calc(var(--w)*.075)/1 "NeueBit","Helvetica Neue",sans-serif;font-style:normal;opacity:.7}.bv-3d-esq,.bv-3d-dre{top:var(--r);bottom:var(--r);left:50%;width:var(--t);margin-left:calc(var(--t)/-2);background:linear-gradient(90deg,#0d0b09,#2a241d 45%,#15120e)}.bv-3d-esq{transform:rotateY(-90deg)translateZ(calc(var(--w)/2))}.bv-3d-dre{transform:rotateY(90deg)translateZ(calc(var(--w)/2))}.bv-3d-dalt,.bv-3d-baix{left:var(--r);right:var(--r);top:50%;height:var(--t);margin-top:calc(var(--t)/-2);background:linear-gradient(#0d0b09,#262019 50%,#15120e)}.bv-3d-dalt{transform:rotateX(90deg)translateZ(calc(var(--w)/var(--aspect)/2))}.bv-3d-baix{transform:rotateX(-90deg)translateZ(calc(var(--w)/var(--aspect)/2))}.bv-3d-ombra{position:absolute;left:4%;right:4%;bottom:calc(var(--w)*-.075);height:calc(var(--w)*.07);border-radius:50%;background:radial-gradient(closest-side,rgba(47,27,17,.34),rgba(47,27,17,0));pointer-events:none}.bv-3d{--r:0px}.bv-3d-darrere[data-img],.bv-3d-esq[data-img],.bv-3d-dre[data-img]{background:#190606 center/100% 100% no-repeat;box-shadow:none;border-radius:0;padding:0}.bv-3d-dalt{background:linear-gradient(#120404,#1d0707)}.bv-3d-baix[data-cinta]{background:#050404;box-shadow:inset 0 0 0 calc(var(--w)*.006)#cdbfae,inset 0 0 calc(var(--w)*.04)calc(var(--w)*.012)#000}.bv-3d-baix[data-cinta] i{position:absolute;inset:14% 3%;border-radius:calc(var(--w)*.006);background:linear-gradient(#2a2a2c,#111113 30%,#19191b 70%,#0a0a0b);box-shadow:inset 0 0 0 1px rgba(255,255,255,.08)}.bv-3d-baix[data-cinta] i::after{content:"";position:absolute;left:28%;right:28%;top:22%;bottom:22%;border-radius:2px;background:#f1ece0}.bv-3d-llum{position:absolute;inset:0;pointer-events:none}.bv-3d-davant .bv-3d-llum,.bv-3d-darrere .bv-3d-llum{background:linear-gradient(100deg,rgba(255,255,255,0)30%,rgba(255,255,255,.2)47%,rgba(255,255,255,.05)54%,rgba(255,255,255,0)70%)var(--raig,50%)0/260% 100% no-repeat,linear-gradient(rgba(0,0,0,var(--pla,0)),rgba(0,0,0,var(--pla,0)))}.bv-3d-esq .bv-3d-llum,.bv-3d-dre .bv-3d-llum{background:linear-gradient(rgba(0,0,0,var(--cant,0)),rgba(0,0,0,var(--cant,0)))}.bv-3d-davant,.bv-3d-darrere[data-img]{box-shadow:inset 0 0 0 1px rgba(255,255,255,.07)}.bv-3d[data-capsa]{--r:calc(var(--w)*.012)}.bv-3d[data-capsa] .bv-3d-dalt,.bv-3d[data-capsa] .bv-3d-baix{background:linear-gradient(#1c1c1e 0 47%,#050505 47% 53%,#1a1a1c 53%)}.bv-3d[data-capsa] .bv-3d-dre{background:linear-gradient(90deg,#1c1c1e 0 47%,#050505 47% 53%,#1a1a1c 53%)}.bv-3d[data-capsa] .bv-3d-dre::before,.bv-3d[data-capsa] .bv-3d-dre::after{content:"";position:absolute;left:30%;right:30%;height:9%;top:14%;border-radius:calc(var(--w)*.008);background:#0b0b0c;box-shadow:inset 0 1px 0 rgba(255,255,255,.12)}.bv-3d[data-capsa] .bv-3d-dre::after{top:auto;bottom:14%}.bv-3d[data-capsa] .bv-3d-esq[data-img]{background-color:#1a1a1c}.bv-3d[data-capsa] .bv-3d-darrere[data-img]{background-color:transparent}.bv-3d[data-capsa] .bv-3d-davant,.bv-3d[data-capsa] .bv-3d-darrere[data-img]{box-shadow:none}.bv-3d[data-capsa] .bv-3d-llum{border-radius:var(--r)}.bv-3d{transition:opacity.5s ease}.bv[data-tres] .gift-canvas{transition:opacity.9s ease.1s}.bv-3d-pista{position:absolute;left:0;right:0;top:calc(var(--w)*-.16);text-align:center;font:400 22px/1 "NeueBit","Helvetica Neue",sans-serif;text-transform:lowercase;color:rgba(47,27,17,.68);opacity:0;transform:translateY(4px);transition:opacity.5s ease,transform.5s ease;pointer-events:none}.bv-3d-pista[data-on]{opacity:1;transform:none}.bv-3d-pista[data-fora]{opacity:0}.bv-3d[data-cartolina]{--r:calc(var(--w)*.016)}.bv-3d[data-cartolina] .bv-3d-davant{border-radius:var(--r);box-shadow:none}.bv-3d[data-cartolina] .bv-3d-darrere{background:#FFFDF2;color:#2F1B11;box-shadow:inset 0 0 0 calc(var(--w)*.006) rgba(47,27,17,.12)}.bv-3d[data-cartolina] .bv-3d-darrere span{color:rgba(47,27,17,.68)}.bv-3d[data-cartolina] .bv-3d-darrere em{color:#2F1B11}.bv-3d[data-cartolina] .bv-3d-esq,.bv-3d[data-cartolina] .bv-3d-dre{background:linear-gradient(90deg,#d9cfb2,#f3ecd6 50%,#d9cfb2)}.bv-3d[data-cartolina] .bv-3d-dalt,.bv-3d[data-cartolina] .bv-3d-baix{background:linear-gradient(#d9cfb2,#f3ecd6 50%,#d9cfb2)}.bv-3d[data-cartolina] .bv-3d-llum{border-radius:var(--r)}',
            }),
          ],
        });
      }
    },
  },
  (e) => {
    (e.O(0, [1216, 1322, 6852, 636, 6593, 8792], () => e((e.s = 4430))),
      (_N_E = e.O()));
  },
]);
