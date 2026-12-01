(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [2714],
  {
    2014: (e) => {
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
    5465: (e, t, a) => {
      (window.__NEXT_P = window.__NEXT_P || []).push([
        "/regal",
        function () {
          return a(9674);
        },
      ]);
    },
    9674: (e, t, a) => {
      "use strict";
      (a.r(t), a.d(t, { default: () => w }));
      var o = a(5640),
        r = a(193),
        i = a.n(r),
        n = a(9366),
        s = a(7019),
        l = a(8162),
        d = a(7156),
        c = a(5825),
        b = a(9791),
        p = a(4962),
        g = a(3239),
        f = a(2014),
        x = a.n(f),
        u = a(5727),
        h = a.n(u),
        m = a(148);
      let k = (e, t, a) => Math.min(a, Math.max(t, e)),
        j =
          "Sense cinta no hi ha etiqueta: l’etiqueta penja de la cinta. Tria una cinta per escriure-la.",
        v = [
          [0.76, 0.31],
          [0.22, 0.1],
          [0.8, 0.93],
          [0.15, 0.6],
          [0.73, 0.08],
          [0.14, 0.37],
          [0.87, 0.69],
          [0.63, 0.9],
          [0.3, 0.97],
          [0.86, 0.45],
        ];
      function y(e) {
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
      function w() {
        let e = (0, m.useRef)(null),
          t = (0, m.useRef)(null),
          a = (0, m.useRef)(0),
          r = (e) => ({
            ...(0, d.hB)(e),
            uid: a.current++,
            cover: null,
            own: null,
            link: "",
            find: { state: "idle" },
            byHand: !1,
          }),
          [f, u] = (0, m.useState)(() => ({ to: "", from: "", gifts: [r(0)] })),
          [w, N] = (0, m.useState)(0),
          [C, z] = (0, m.useState)(!1),
          M = (0, m.useRef)(0),
          [S, T] = (0, m.useState)({
            ready: !1,
            tied: !1,
            torn: !1,
            open: !1,
            pulling: !1,
          }),
          [_, L] = (0, m.useState)(!1),
          [A, R] = (0, m.useState)(!1),
          [O, B] = (0, m.useState)({ state: "idle" }),
          [I, W] = (0, m.useState)(!1),
          [F, E] = (0, m.useState)(!1),
          { sound: P, setSound: q, onRip: D, onLet: H, onMend: J } = (0, g.W)(),
          U = (0, m.useRef)(null),
          Y = (0, m.useRef)(null);
        (0, m.useEffect)(() => E(!0), []);
        let G = Math.min(w, f.gifts.length - 1),
          V = f.gifts[G],
          X = { ...V, to: f.to, from: f.from },
          { cover: Z, own: Q, link: $, find: K, byHand: ee } = V,
          et = (e, t) =>
            u((a) => {
              let o = a.gifts.findIndex((t) => t.uid === e);
              if (o < 0) return a;
              let r = { ...a.gifts[o], to: a.to, from: a.from },
                {
                  to: i,
                  from: n,
                  ...s
                } = "function" == typeof t ? t(r) : { ...r, ...t },
                l = a.gifts.slice();
              return ((l[o] = s), { to: i, from: n, gifts: l });
            }),
          ea = (e) => et(V.uid, e),
          eo = (e) => ea((t) => ({ ...t, ...e })),
          er = (e) => ea((t) => ({ ...t, book: { ...t.book, ...e } })),
          ei = (e) => eo({ link: e }),
          en = (e) => (e.paper === d.s2.key && e.own ? e.own : null),
          es = !!en(V),
          el = (0, m.useMemo)(
            () =>
              (0, d.uQ)(
                f,
                f.gifts.map((e) => ({ cover: !!e.cover, own: !!en(e) })),
              ),
            [f],
          ),
          ed = (0, d.sE)(el, G),
          ec = !!ed.book.title,
          eb = "none" === ed.tie,
          ep = f.gifts.length > 1,
          eg = el.gifts.findIndex((e) => !e.book.title),
          ef = (e) => {
            var t, a;
            return ""
              .concat(JSON.stringify((0, d.sE)(el, e)), "|")
              .concat(
                (null == (t = f.gifts[e].cover) ? void 0 : t.id) || 0,
                "|",
              )
              .concat((null == (a = en(f.gifts[e])) ? void 0 : a.id) || 0);
          },
          ex = (0, m.useRef)({}),
          eu = (0, m.useRef)(new Map()),
          eh = (0, m.useRef)(0),
          em = (0, m.useRef)(!1);
        (0, m.useEffect)(() => {
          let t = { ...ed, stickers: V.stickers },
            a = {
              held: !C,
              uid: V.uid,
              size: "".concat(V.uid, "|").concat(ed.book.aspect),
              under: Z
                ? "cover ".concat(Z.id)
                : "cloth ".concat(ed.book.title, "|").concat(ed.book.author),
              art: JSON.stringify([
                ed.paper,
                ed.fit,
                es ? Q.id : 0,
                t.stickers,
                ed.tie,
                ed.ribbon,
              ]),
              ribbon: JSON.stringify([ed.ribbon, ed.tie, ed.to, ed.from]),
            },
            o = ex.current,
            r = ++eh.current,
            i = x().style.fontFamily;
          (async () => {
            try {
              var n, s, c, b, p, g, x;
              if (C) !1 !== o.held && (null == (s = e.current) || s.away());
              else if (!o.held || a.size !== o.size || em.current) {
                let a = em.current,
                  n = await (0, l.v7)(t, null == Z ? void 0 : Z.img, i, Q);
                if (r !== eh.current) return;
                ((em.current = !1),
                  null == (c = e.current) ||
                    c.replace(n, {
                      wrap: a && o.held && o.uid === V.uid,
                      key: ef(G),
                      slot: V.uid,
                      label: "Un regal embolicat amb paper i lligat amb una cinta.",
                    }));
              } else {
                let [n, s] = (0, l.$d)(ed);
                if (
                  (a.under !== o.under &&
                    (null == (b = e.current) ||
                      b.book((0, l.OB)(t, null == Z ? void 0 : Z.img, n, s))),
                  a.art !== o.art)
                ) {
                  if ((await (0, l.n5)(t), r !== eh.current)) return;
                  null == (p = e.current) ||
                    p.paper((0, l.gZ)(t, i, n, s, Q), (0, d.a_)(ed.paper).back);
                }
                if (a.ribbon !== o.ribbon) {
                  if (
                    (await document.fonts
                      .load(
                        "40px ".concat(i.split(",")[0]),
                        "per a ".concat(ed.to, " de d’").concat(ed.from),
                      )
                      .catch(() => {}),
                    r !== eh.current)
                  )
                    return;
                  null == (g = e.current) || g.ribbon((0, l.Qp)(t, i, n, s));
                }
              }
              ex.current = a;
              let u = [];
              for (let [e, t] of f.gifts.entries()) {
                if (!C && t.uid === V.uid) continue;
                let a = ef(e),
                  o = eu.current.get(t.uid);
                if (!o || o.key !== a) {
                  if (
                    ((o = {
                      key: a,
                      gift: await (0, l.v7)(
                        (0, d.sE)(el, e),
                        null == (x = t.cover) ? void 0 : x.img,
                        i,
                        t.own,
                      ),
                    }),
                    r !== eh.current)
                  )
                    return;
                  eu.current.set(t.uid, o);
                }
                u.push({ key: a, gift: o.gift, slot: t.uid });
              }
              for (let e of eu.current.keys())
                f.gifts.some((t) => t.uid === e) || eu.current.delete(e);
              null == (n = e.current) || n.pile(u);
            } catch (e) {
              console.error(e);
            }
          })();
        }, [f, el, G, C]);
        let ek = (e) => {
            (R(!1), z(!1), N(e));
          },
          ej = () => {
            f.gifts.length >= d.Z ||
              (R(!1),
              z(!1),
              N(f.gifts.length),
              u((e) => ({ ...e, gifts: [...e.gifts, r(e.gifts.length)] })));
          },
          ev = () => {
            ep &&
              (R(!1),
              N(Math.min(G, f.gifts.length - 2)),
              u((e) => ({
                ...e,
                gifts: e.gifts.filter((e) => e.uid !== V.uid),
              })));
          },
          ey = (e, t, a) => {
            let o = a ? (0, l._u)(a) : d.Rm.usual;
            (e === V.uid && (em.current = !0),
              R(!1),
              et(e, (e) => ({
                ...e,
                cover: a
                  ? { img: a, thumb: (0, l.W4)(a, o), id: ++M.current }
                  : null,
                book: { ...e.book, ...t, aspect: o },
              })));
          },
          ew = (0, m.useRef)(new Map()),
          eN = async function () {
            let e =
                arguments.length > 0 && void 0 !== arguments[0]
                  ? arguments[0]
                  : $,
              t = e.trim();
            if (!t) return;
            let a = V.uid,
              o = (ew.current.get(a) || 0) + 1;
            ew.current.set(a, o);
            let r = () => ew.current.get(a) === o;
            et(a, { find: { state: "looking" } });
            try {
              let u0 = /^https?:\/\//i.test(t) ? t : "https://".concat(t),
                h0 = "";
              try {
                let U = new URL(u0);
                h0 = /\./.test(U.hostname) && !/\s/.test(t) ? U.hostname : "";
              } catch (e) {}
              let e = { ok: !!h0 },
                o = h0
                  ? {
                      title: V.book.title || "Un regal",
                      author: V.book.author || "",
                      url: u0,
                    }
                  : {};
              if (h0)
                try {
                  let rr = await fetch("https://kqzvazfvxybtegzkixki.supabase.co/functions/v1/llegeix-enllac?u=".concat(encodeURIComponent(u0)));
                  if (rr.ok) {
                    let j = await rr.json();
                    (!V.book.title && j.titol && (o.title = j.titol),
                      !V.book.author && j.lloc && (o.author = j.lloc),
                      j.imatge && (o.cover = j.imatge));
                  }
                } catch (e) {}
              if (!r()) return;
              if (!e.ok)
                throw Error(
                  o.error ||
                    "Això no sembla un enllaç. Comprova’l, o afegeix el regal a mà.",
                );
              let i = null,
                t0 = V.book.title,
                a0 = V.book.author,
                c0 = V.cover ? V.cover.id : 0;
              if (
                (o.cover && (i = await (0, l.yt)(o.cover).catch(() => null)),
                !r())
              )
                return;
              // només s'omple el que no s'ha tocat mentre es llegia l'enllaç
              (a === V.uid && (em.current = !0),
                R(!1),
                et(a, (cur) => {
                  let b = { ...cur.book, url: o.url },
                    cov = cur.cover;
                  (cur.book.title === t0 && (b.title = o.title), cur.book.author === a0 && (b.author = o.author));
                  if (i && (cur.cover ? cur.cover.id : 0) === c0) {
                    let asp = (0, l._u)(i);
                    ((cov = { img: i, thumb: (0, l.W4)(i, asp), id: ++M.current }), (b.aspect = asp));
                  }
                  return { ...cur, cover: cov, book: b, find: { state: "found", cover: !!cov } };
                }));
            } catch (e) {
              if (!r()) return;
              et(a, (a) => ({
                ...a,
                find: {
                  state: "failed",
                  message: e.message || "Encara no sé llegir enllaços.",
                },
                byHand: !0,
                book: {
                  ...a.book,
                  url: /^https?:\/\//i.test(t) ? t : a.book.url,
                },
              }));
            }
          },
          // Treu el fons llis del voltant d'una imatge pujada (blanc o transparent) i la retalla a l'objecte,
          // perquè es vegi la cosa sola i no un rectangle amb marges.
          retallaVores = (img) => {
            try {
              let w0 = img.naturalWidth || img.width,
                h0 = img.naturalHeight || img.height,
                k = Math.min(1, 1600 / Math.max(w0, h0)),
                w = Math.round(w0 * k),
                h = Math.round(h0 * k),
                c = document.createElement("canvas");
              ((c.width = w), (c.height = h));
              let x = c.getContext("2d", { willReadFrequently: !0 });
              ((x.imageSmoothingQuality = "high"), x.drawImage(img, 0, 0, w, h));
              let d = x.getImageData(0, 0, w, h),
                p = d.data,
                bg = [p[0], p[1], p[2], p[3]],
                igual = (i) =>
                  (bg[3] < 16 && p[i + 3] < 16) ||
                  (p[i + 3] > 200 &&
                    bg[3] > 200 &&
                    Math.abs(p[i] - bg[0]) + Math.abs(p[i + 1] - bg[1]) + Math.abs(p[i + 2] - bg[2]) < 36),
                cantonades = [0, (w - 1) * 4, (h - 1) * w * 4, (h * w - 1) * 4];
              if (!cantonades.every(igual)) return img;
              let vist = new Uint8Array(w * h),
                pila = [];
              for (let i = 0; i < w; i++) pila.push(i, (h - 1) * w + i);
              for (let j = 0; j < h; j++) pila.push(j * w, j * w + w - 1);
              let x0 = w, y0 = h, x1 = -1, y1 = -1;
              for (; pila.length; ) {
                let n = pila.pop();
                if (vist[n] || !igual(4 * n)) continue;
                ((vist[n] = 1), (p[4 * n + 3] = 0));
                let cx = n % w;
                (cx > 0 && pila.push(n - 1),
                  cx < w - 1 && pila.push(n + 1),
                  n >= w && pila.push(n - w),
                  n < w * (h - 1) && pila.push(n + w));
              }
              for (let j = 0; j < h; j++)
                for (let i = 0; i < w; i++)
                  vist[j * w + i] ||
                    (i < x0 && (x0 = i), i > x1 && (x1 = i), j < y0 && (y0 = j), j > y1 && (y1 = j));
              let cw = x1 - x0 + 1,
                chh = y1 - y0 + 1;
              if (cw < 0.3 * w || chh < 0.3 * h) return img;
              x.putImageData(d, 0, 0);
              let o = document.createElement("canvas");
              ((o.width = cw), (o.height = chh));
              o.getContext("2d").drawImage(c, x0, y0, cw, chh, 0, 0, cw, chh);
              return o;
            } catch (e) {
              return img;
            }
          },
          _full = (0, m.useEffect)(() => {
            // al mòbil, el menú de baix és un full que es pot estirar amunt i avall
            let arrel = document.querySelector(".bg");
            if (!arrel) return;
            let nansa = document.createElement("div"),
              punts = [0.24, 0.56, 0.8],
              frac = 0.56;
            ((nansa.className = "bg-nansa"), nansa.setAttribute("role", "separator"), nansa.setAttribute("aria-orientation", "horizontal"), nansa.setAttribute("aria-label", "Mida del menú. Arrossega o fes servir les fletxes amunt i avall"), nansa.setAttribute("aria-valuemin", "24"), nansa.setAttribute("aria-valuemax", "80"), nansa.setAttribute("aria-valuenow", "56"), (nansa.tabIndex = 0), arrel.appendChild(nansa));
            let y0 = 0, h0 = 0, agafat = !1,
              H = () => window.innerHeight,
              posa = (f, anim) => {
                ((frac = Math.max(0.2, Math.min(0.82, f))), anim ? arrel.setAttribute("data-encaixa", "") : arrel.removeAttribute("data-encaixa"), arrel.style.setProperty("--escena", Math.round(frac * H()) + "px"), nansa.setAttribute("aria-valuenow", String(Math.round(100 * frac))));
              },
              prop = (v) => punts.reduce((a, b) => (Math.abs(b - v) < Math.abs(a - v) ? b : a)),
              avall = (e) => { ((agafat = !0), (y0 = e.clientY), (h0 = nansa.getBoundingClientRect().top + 12), nansa.setPointerCapture(e.pointerId), e.preventDefault()); },
              mou = (e) => { agafat && posa((h0 + e.clientY - y0) / H()); },
              amunt = (e) => { agafat && ((agafat = !1), posa(prop((h0 + e.clientY - y0) / H()), !0)); },
              tecla = (e) => {
                let d = "ArrowUp" === e.key ? -1 : "ArrowDown" === e.key ? 1 : 0;
                if (!d) return;
                (e.preventDefault(), e.stopPropagation());
                let k = punts.indexOf(prop(frac));
                posa(punts[Math.max(0, Math.min(punts.length - 1, k + d))], !0);
              },
              // en girar el mòbil o canviar la mida, el full es torna a posar a la mateixa proporció
              mida = () => { arrel.style.getPropertyValue("--escena") && posa(frac); };
            (nansa.addEventListener("pointerdown", avall), nansa.addEventListener("pointermove", mou), nansa.addEventListener("pointerup", amunt), nansa.addEventListener("pointercancel", amunt), nansa.addEventListener("keydown", tecla), window.addEventListener("resize", mida));
            return () => {
              (window.removeEventListener("resize", mida), nansa.remove(), clearTimeout(window.__bgCopia), window.__bgNeteja && window.__bgNeteja());
            };
          }, []),
          _obre = (0, m.useEffect)(() => {
            let h = () => R(!0);
            return (window.addEventListener("regal-obre", h), () => window.removeEventListener("regal-obre", h));
          }, []),
          eC = async (e) => {
            if (!e || !e.type.startsWith("image/")) return;
            let t = V.uid;
            try {
              let a = retallaVores(await (0, l.AD)(e));
              ey(t, {}, a);
            } catch (e) {
              et(t, {
                find: {
                  state: "failed",
                  message: "Aquest fitxer no és una imatge.",
                },
              });
            }
          },
          [ez, eM] = (0, m.useState)(""),
          eS = async (e) => {
            if (!e) return;
            if (!e.type.startsWith("image/"))
              return eM("Aquest fitxer no és una imatge.");
            let t = V.uid;
            try {
              let a = await (0, l.AD)(e),
                o = 420 >= Math.max(a.naturalWidth, a.naturalHeight);
              (et(t, (e) => ({
                ...e,
                own: { img: a, thumb: (0, l.fO)(a), id: ++M.current },
                paper: d.s2.key,
                fit:
                  e.paper === d.s2.key && e.own ? e.fit : o ? "tile" : "fill",
              })),
                eM(""));
            } catch (e) {
              eM("Aquest fitxer no és una imatge.");
            }
          },
          eT = (0, m.useRef)(X);
        eT.current = X;
        let e_ = (0, m.useRef)(null),
          eL = "".concat(JSON.stringify(el), "|").concat(
            f.gifts
              .map((e) => {
                var t, a;
                return ""
                  .concat((null == (t = e.cover) ? void 0 : t.id) || 0, ",")
                  .concat((null == (a = en(e)) ? void 0 : a.id) || 0);
              })
              .join("|"),
          ),
          eA = "done" === O.state && O.stamp !== eL,
          eR = async () => {
            B({ state: "saving" });
            try {
              // Les imatges pujades (la del regal i el paper propi) es desen al magatzem i al regal només hi viatja el nom del fitxer.
              let puja = async (blob) => {
                  let ext = "image/png" === blob.type ? "png" : "image/jpeg" === blob.type ? "jpg" : "webp",
                    id = crypto.randomUUID
                      ? crypto.randomUUID()
                      : "10000000-1000-4000-8000-100000000000".replace(/[018]/g, (c) =>
                          (+c ^ (crypto.getRandomValues(new Uint8Array(1))[0] & (15 >> (+c / 4)))).toString(16),
                        ),
                    nom = "".concat(id, ".").concat(ext),
                    r = await fetch("https://kqzvazfvxybtegzkixki.supabase.co/storage/v1/object/regals/".concat(nom), {
                      method: "POST",
                      headers: { apikey: "sb_publishable_rgNqfpZShWLKvAATpX9LFw_6Jk4XCnx", Authorization: "Bearer sb_publishable_rgNqfpZShWLKvAATpX9LFw_6Jk4XCnx", "Content-Type": blob.type },
                      body: blob,
                    });
                  if (!r.ok) throw Error("No s’ha pogut desar la imatge del regal");
                  return nom;
                },
                prepara = async (img) => {
                  let w0 = img.naturalWidth || img.width,
                    h0 = img.naturalHeight || img.height,
                    blob = null;
                  for (let mida of [1100, 800, 560]) {
                    let k = Math.min(1, mida / Math.max(w0, h0)),
                      c = document.createElement("canvas");
                    ((c.width = Math.round(w0 * k)), (c.height = Math.round(h0 * k)));
                    let x = c.getContext("2d");
                    ((x.imageSmoothingQuality = "high"), x.drawImage(img, 0, 0, c.width, c.height));
                    blob = await new Promise((r) => c.toBlob(r, "image/webp", 0.86));
                    (blob && "image/webp" === blob.type) || (blob = await new Promise((r) => c.toBlob(r, "image/png")));
                    if (blob && blob.size <= 1e6) return blob;
                  }
                  throw Error("Aquesta imatge és massa gran per embolicar");
                },
                regals = [];
              if (f.gifts.reduce((n, o) => n + (o.cover ? 1 : 0) + (en(o) ? 1 : 0), 0) > 5)
                throw Error("Com a màxim 5 imatges per enllaç. Treu-ne alguna o fes servir un paper de la llista.");
              for (let [a, o] of f.gifts.entries()) {
                let r = el.gifts[a],
                  g = { ...r };
                (o.cover && (g.ci = await puja(await prepara(o.cover.img))),
                  en(o) && (g.pi = await puja(await (0, l.hB)(o.own.img, r.fit, r.book.aspect))),
                  regals.push(g));
              }
              let o = { id: btoa(unescape(encodeURIComponent(JSON.stringify({ ...el, gifts: regals })))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "") };
              B({
                state: "done",
                url: ""
                  .concat(window.location.origin, "/regal/obre/#r=")
                  .concat(o.id),
                stamp: eL,
                copied: !1,
              });
            } catch (e) {
              B({
                state: "error",
                error: e.message || "No s’ha pogut desar el regal",
              });
            }
          },
          eO = async () => {
            let fet = !1;
            try {
              (await navigator.clipboard.writeText(O.url), (fet = !0));
            } catch (e) {}
            if (!fet)
              try {
                // sense permís de porta-retalls (p. ex. fora d'https): es copia seleccionant el text
                let t = document.createElement("textarea");
                ((t.value = O.url), t.setAttribute("readonly", ""), (t.style.cssText = "position:fixed;left:0;top:0;width:1px;height:1px;opacity:0;font-size:16px"), document.body.appendChild(t));
                (t.focus(), t.select(), t.setSelectionRange(0, t.value.length));
                fet = document.execCommand("copy");
                t.remove();
              } catch (e) {}
            let camp = document.querySelector(".bg-url input");
            if (fet) (B((e) => ({ ...e, copied: !0 })), clearTimeout(window.__bgCopia), (window.__bgCopia = setTimeout(() => B((e) => ("done" === e.state ? { ...e, copied: !1 } : e)), 2600)));
            else camp && (camp.focus(), camp.select(), camp.setSelectionRange(0, camp.value.length));
          },
          eB = C
            ? "així és com arribaran. toca’n un per canviar-lo"
            : A
              ? S.pulling
                ? "segueix estirant"
                : S.open
                  ? "i aquí tens el regal"
                  : S.tied
                    ? "estripa el paper per obrir-lo"
                    : S.torn
                      ? "segueix, estripa’l tot"
                      : "ara estripa el paper"
              : ec
                ? "així és com arribarà"
                : "enganxa un enllaç i queda embolicat",
          eI = (0, d.a_)(ed.paper),
          eW = (0, d.YR)(ed.ribbon),
          eF = (0, d.w4)(ed.book.url);
        return (0, o.jsxs)("main", {
          "data-ready": S.ready || void 0,
          "data-collapsed": I || void 0,
          style: { "--aspect": ed.book.aspect },
          className: "jsx-61edb0e759f427e8 " + "bg ".concat(x().variable),
          children: [
            (0, o.jsx)(n.A, {
              title: "embolica un regal · la paradeta",
              description:
                "Enganxa un enllaç i queda embolicat: tria el paper, la cinta i els adhesius, escriu l’etiqueta i envia l’enllaç. Qui el rep desfà el llaç i estripa el paper per trobar-lo.",
              url: "https://ivetanoro.github.io/regal/",
              image: "",
            }),
            null,
            (0, o.jsxs)("section", {
              className: "jsx-61edb0e759f427e8 bg-stage",
              children: [
                (0, o.jsxs)("div", {
                  className: "jsx-61edb0e759f427e8 bg-scene",
                  children: [
                    (0, o.jsx)("div", {
                      ref: t,
                      className: "jsx-61edb0e759f427e8 bg-card",
                    }),
                    (0, o.jsxs)("div", {
                      className: "jsx-61edb0e759f427e8 bg-under",
                      children: [
                        (0, o.jsx)(
                          "p",
                          {
                            "aria-live": "polite",
                            className: "jsx-61edb0e759f427e8 bg-hint",
                            children: eB,
                          },
                          eB,
                        ),
                        (0, o.jsxs)("div", {
                          className: "jsx-61edb0e759f427e8 bg-row",
                          children: [
                            !A &&
                              !C &&
                              (0, o.jsx)("button", {
                                type: "button",
                                onClick: () => R(!0),
                                className: "jsx-61edb0e759f427e8 bg-quiet",
                                children: "prova d’obrir-lo",
                              }),
                            !A &&
                              !C &&
                              ep &&
                              (0, o.jsx)("button", {
                                type: "button",
                                onClick: () => {
                                  (R(!1), z(!0));
                                },
                                className: "jsx-61edb0e759f427e8 bg-quiet",
                                children: "mira la pila",
                              }),
                            C &&
                              (0, o.jsxs)("button", {
                                type: "button",
                                onClick: () => ek(G),
                                className: "jsx-61edb0e759f427e8 bg-quiet",
                                children: ["torna al regal ", G + 1],
                              }),
                            A &&
                              S.tied &&
                              (0, o.jsx)("button", {
                                type: "button",
                                onClick: () => {
                                  var t;
                                  return null == (t = e.current)
                                    ? void 0
                                    : t.untie();
                                },
                                className: "jsx-61edb0e759f427e8 bg-quiet",
                                children: "deslliga’l per mi",
                              }),
                            A &&
                              !S.tied &&
                              !S.open &&
                              (0, o.jsx)("button", {
                                type: "button",
                                onClick: () => {
                                  var t;
                                  return null == (t = e.current)
                                    ? void 0
                                    : t.tear();
                                },
                                className: "jsx-61edb0e759f427e8 bg-quiet",
                                children: "estripa’l per mi",
                              }),
                            A &&
                              (0, o.jsx)("button", {
                                type: "button",
                                onClick: () => {
                                  var t;
                                  (null == (t = e.current) || t.fresh(), R(!1));
                                },
                                className: "jsx-61edb0e759f427e8 bg-quiet",
                                children: "torna’l a embolicar",
                              }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
                (0, o.jsx)(s.A, {
                  ref: e,
                  boxRef: t,
                  mode: A ? "open" : "arrange",
                  onPick: (e) => {
                    let t = f.gifts.findIndex((t) => t.uid === e);
                    t >= 0 && ek(t);
                  },
                  onState: T,
                  onRip: D,
                  onLet: H,
                  onMend: J,
                  onArrange: (e, t) => {
                    let a = eT.current,
                      o = 1 / a.book.aspect,
                      r = () => {
                        for (let e = a.stickers.length - 1; e >= 0; e--) {
                          let r = a.stickers[e];
                          if (
                            Math.hypot(t.u - r.x, (t.v - r.y) * o) <
                            0.95 * (0, p.xw)(r.k)
                          )
                            return e;
                        }
                        return -1;
                      };
                    if ("over" === e) return r() >= 0;
                    if ("down" === e) {
                      let e = r();
                      if (e < 0) return !1;
                      let o = a.stickers[e];
                      return (
                        (e_.current = {
                          dx: t.u - o.x,
                          dy: t.v - o.y,
                          u: t.u,
                          v: t.v,
                          moved: !1,
                        }),
                        ea((t) => ({
                          ...t,
                          stickers: [
                            ...t.stickers.filter((t, a) => a !== e),
                            t.stickers[e],
                          ],
                        })),
                        !0
                      );
                    }
                    let i = e_.current;
                    return (
                      !!i &&
                      ("move" === e
                        ? (Math.hypot(t.u - i.u, (t.v - i.v) * o) > 0.012 &&
                            (i.moved = !0),
                          !i.moved ||
                            (ea((e) => {
                              let a = e.stickers.slice(),
                                o = a.length - 1;
                              return (
                                (a[o] = {
                                  ...a[o],
                                  x: t.u - i.dx,
                                  y: t.v - i.dy,
                                }),
                                { ...e, stickers: a }
                              );
                            }),
                            !0))
                        : ((e_.current = null),
                          ea((t) => {
                            let a = t.stickers.slice(),
                              o = a.length - 1,
                              r = a[o];
                            return r
                              ? (i.moved || "up" !== e
                                  ? r.x < -0.02 ||
                                    r.x > 1.02 ||
                                    r.y < -0.02 ||
                                    r.y > 1.02
                                    ? a.pop()
                                    : (a[o] = {
                                        ...r,
                                        x: k(r.x, 0, 1),
                                        y: k(r.y, 0, 1),
                                      })
                                  : (a[o] = {
                                      ...r,
                                      r: ((r.r + 180 + 15) % 360) - 180,
                                    }),
                                { ...t, stickers: a })
                              : t;
                          }),
                          !0))
                    );
                  },
                  onFail: () => L(!0),
                }),
                _ &&
                  (0, o.jsx)("p", {
                    className: "jsx-61edb0e759f427e8 bg-fail",
                    children:
                      "Aquesta pàgina necessita WebGL2, i el teu navegador no l’ha pogut engegar.",
                  }),
                (0, o.jsxs)("div", {
                  className: "jsx-61edb0e759f427e8 bg-corner",
                  children: [
                    
                  ],
                }),
                (0, o.jsx)("button", {
                  type: "button",
                  onClick: () => q((e) => !e),
                  "aria-pressed": P,
                  "aria-label": P ? "So activat" : "So apagat",
                  title: P ? "So activat" : "So apagat",
                  className: "jsx-61edb0e759f427e8 bg-sound",
                  children: (0, o.jsx)(y, { on: P }),
                }),
                (0, o.jsx)("button", {
                  type: "button",
                  onClick: () => W((e) => !e),
                  "aria-expanded": !I,
                  "aria-controls": "bg-panel",
                  "aria-label": I ? "Mostra el menú" : "Amaga el menú",
                  className: "jsx-61edb0e759f427e8 bg-fold",
                  children: (0, o.jsx)("svg", {
                    viewBox: "0 0 24 24",
                    width: "20",
                    height: "20",
                    "aria-hidden": "true",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: "1.8",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    className: "jsx-61edb0e759f427e8",
                    children: (0, o.jsx)("path", {
                      d: "M6 9l6 6 6-6",
                      className: "jsx-61edb0e759f427e8",
                    }),
                  }),
                }),
              ],
            }),
            (0, o.jsxs)("aside", {
              id: "bg-panel",
              className: "jsx-61edb0e759f427e8 bg-panel",
              children: [
                (0, o.jsxs)("header", {
                  className: "jsx-61edb0e759f427e8 bg-head",
                  children: [
                    (0, o.jsx)("h1", {
                      className: "jsx-61edb0e759f427e8",
                      children: "Embolica un regal",
                    }),
                    (0, o.jsx)("p", {
                      className: "jsx-61edb0e759f427e8",
                      children:
                        "Enganxa un enllaç, embolica’l i envia’l. Qui el rep desfà el llaç i estripa el paper per trobar-lo.",
                    }),
                  ],
                }),
                ep &&
                  (0, o.jsxs)("section", {
                    className: "jsx-61edb0e759f427e8 bg-section bg-stack",
                    children: [
                      (0, o.jsxs)("h2", {
                        className: "jsx-61edb0e759f427e8",
                        children: [
                          "Els teus regals",
                          (0, o.jsxs)("span", {
                            className: "jsx-61edb0e759f427e8 bg-pick",
                            children: [f.gifts.length, " a la pila"],
                          }),
                        ],
                      }),
                      (0, o.jsx)("div", {
                        role: "tablist",
                        "aria-label": "Els regals de la pila",
                        className: "jsx-61edb0e759f427e8 bg-books",
                        children: f.gifts.map((e, t) =>
                          (0, o.jsxs)(
                            "div",
                            {
                              "data-on": (t === G && !C) || void 0,
                              className: "jsx-61edb0e759f427e8 bg-book",
                              children: [
                                (0, o.jsxs)("button", {
                                  type: "button",
                                  role: "tab",
                                  "aria-selected": t === G && !C,
                                  onClick: () => ek(t),
                                  className:
                                    "jsx-61edb0e759f427e8 bg-book-pick",
                                  children: [
                                    (0, o.jsx)("span", {
                                      style: e.cover
                                        ? {
                                            backgroundImage: "url(".concat(
                                              e.cover.thumb,
                                              ")",
                                            ),
                                          }
                                        : void 0,
                                      className:
                                        "jsx-61edb0e759f427e8 bg-book-cover",
                                      children: !e.cover && t + 1,
                                    }),
                                    (0, o.jsx)("span", {
                                      className:
                                        "jsx-61edb0e759f427e8 bg-book-name",
                                      children:
                                        e.book.title ||
                                        "Regal ".concat(t + 1, ": encara buit"),
                                    }),
                                  ],
                                }),
                                t === G &&
                                  !C &&
                                  (0, o.jsx)("button", {
                                    type: "button",
                                    onClick: ev,
                                    "aria-label": "Treu ".concat(
                                      e.book.title || "el regal ".concat(t + 1),
                                      " de la pila",
                                    ),
                                    className: "jsx-61edb0e759f427e8 bg-link",
                                    children: "remove",
                                  }),
                              ],
                            },
                            e.uid,
                          ),
                        ),
                      }),
                      f.gifts.length < d.Z &&
                        (0, o.jsxs)("button", {
                          type: "button",
                          onClick: ej,
                          className: "jsx-61edb0e759f427e8 bg-add",
                          children: [
                            (0, o.jsx)("svg", {
                              viewBox: "0 0 24 24",
                              width: "16",
                              height: "16",
                              "aria-hidden": "true",
                              fill: "none",
                              stroke: "currentColor",
                              strokeWidth: "1.8",
                              strokeLinecap: "round",
                              className: "jsx-61edb0e759f427e8",
                              children: (0, o.jsx)("path", {
                                d: "M12 5v14M5 12h14",
                                className: "jsx-61edb0e759f427e8",
                              }),
                            }),
                            "Afegeix un altre regal",
                          ],
                        }),
                    ],
                  }),
                (0, o.jsxs)("section", {
                  className: "jsx-61edb0e759f427e8 bg-section",
                  children: [
                    (0, o.jsxs)("h2", {
                      className: "jsx-61edb0e759f427e8",
                      children: [
                        (0, o.jsx)("span", {
                          className: "jsx-61edb0e759f427e8 bg-n",
                          children: "1",
                        }),
                        "El regal",
                        ec &&
                          (0, o.jsx)("span", {
                            className: "jsx-61edb0e759f427e8 bg-pick",
                            children: eF || "afegit a mà",
                          }),
                      ],
                    }),
                    (0, o.jsxs)("form", {
                      onSubmit: (e) => {
                        (e.preventDefault(), eN());
                      },
                      className: "jsx-61edb0e759f427e8 bg-find",
                      children: [
                        (0, o.jsx)("input", {
                          type: "text",
                          inputMode: "url",
                          autoComplete: "off",
                          autoCapitalize: "none",
                          spellCheck: !1,
                          value: $,
                          maxLength: d.b1.url,
                          placeholder: "Enganxa un enllaç",
                          "aria-label": "L’enllaç del regal",
                          onChange: (e) => ei(e.target.value),
                          onPaste: (e) => {
                            var t;
                            let a =
                              (null == (t = e.clipboardData)
                                ? void 0
                                : t.getData("text")) || "";
                            /^\s*https?:\/\/\S+\s*$/i.test(a) &&
                              (e.preventDefault(), ei(a.trim()), eN(a));
                          },
                          className: "jsx-61edb0e759f427e8",
                        }),
                        (0, o.jsx)("button", {
                          type: "submit",
                          disabled: !$.trim() || "looking" === K.state,
                          className: "jsx-61edb0e759f427e8 bg-button",
                          children:
                            "looking" === K.state ? "Un moment…" : "Afegeix",
                        }),
                      ],
                    }),
                    "failed" === K.state
                      ? (0, o.jsx)("p", {
                          role: "alert",
                          className: "jsx-61edb0e759f427e8 bg-error",
                          children: K.message,
                        })
                      : "found" === K.state
                        ? (0, o.jsxs)("p", {
                            className: "jsx-61edb0e759f427e8 bg-note",
                            children: [
                              "Enllaç desat",
                              eF ? " (".concat(eF, ")") : "",
                              ". ",
                              K.cover
                                ? "Canvia-li el nom si vols: és el que veurà qui l’obri."
                                : "Posa-li el nom que vulguis: és el que veurà qui l’obri.",
                            ],
                          })
                        : (0, o.jsx)("p", {
                            className: "jsx-61edb0e759f427e8 bg-note",
                            children:
                              "L’enllaç del que regales: un llibre, una cançó, unes entrades, un vídeo.",
                          }),
                    (ec || ee) &&
                      (0, o.jsxs)("div", {
                        className: "jsx-61edb0e759f427e8 bg-book",
                        children: [
                          (0, o.jsx)("button", {
                            type: "button",
                            onClick: () => {
                              var e;
                              return null == (e = U.current)
                                ? void 0
                                : e.click();
                            },
                            title: Z ? "Canvia la imatge" : "Afegeix una imatge",
                            "aria-label": Z
                              ? "Canvia la imatge"
                              : "Afegeix una imatge",
                            style: { aspectRatio: ed.book.aspect },
                            className: "jsx-61edb0e759f427e8 bg-cover",
                            children: Z
                              ? (0, o.jsx)("img", {
                                  src: Z.thumb,
                                  alt: "",
                                  className: "jsx-61edb0e759f427e8",
                                })
                              : (0, o.jsxs)("span", {
                                  className: "jsx-61edb0e759f427e8",
                                  children: [
                                    (0, o.jsx)("svg", {
                                      viewBox: "0 0 24 24",
                                      width: "18",
                                      height: "18",
                                      "aria-hidden": "true",
                                      fill: "none",
                                      stroke: "currentColor",
                                      strokeWidth: "1.7",
                                      strokeLinecap: "round",
                                      strokeLinejoin: "round",
                                      className: "jsx-61edb0e759f427e8",
                                      children: (0, o.jsx)("path", {
                                        d: "M12 16V5M7.5 9.5 12 5l4.5 4.5M5 19h14",
                                        className: "jsx-61edb0e759f427e8",
                                      }),
                                    }),
                                    "Imatge",
                                  ],
                                }),
                          }),
                          (0, o.jsxs)("div", {
                            className: "jsx-61edb0e759f427e8 bg-fields",
                            children: [
                              (0, o.jsx)("input", {
                                type: "text",
                                value: X.book.title,
                                maxLength: d.b1.title,
                                placeholder: "Nom",
                                "aria-label": "El nom del regal",
                                onChange: (e) => er({ title: e.target.value }),
                                className: "jsx-61edb0e759f427e8",
                              }),
                              (0, o.jsx)("input", {
                                type: "text",
                                value: X.book.author,
                                maxLength: d.b1.author,
                                placeholder: "Autor o detall",
                                "aria-label": "Autor o detall",
                                onChange: (e) => er({ author: e.target.value }),
                                className: "jsx-61edb0e759f427e8",
                              }),
                              Z
                                ? (0, o.jsx)("button", {
                                    type: "button",
                                    onClick: () => {
                                      ((em.current = !0), eo({ cover: null }));
                                    },
                                    className: "jsx-61edb0e759f427e8 bg-link",
                                    children: "Fes servir una tapa llisa",
                                  })
                                : (0, o.jsx)("span", {
                                    className: "jsx-61edb0e759f427e8 bg-note",
                                    children:
                                      "Encara no té imatge: va amb una tapa llisa. Toca-la per afegir-n’hi una.",
                                  }),
                            ],
                          }),
                        ],
                      }),
                    !ec &&
                      !ee &&
                      (0, o.jsx)("button", {
                        type: "button",
                        onClick: () => eo({ byHand: !0 }),
                        className: "jsx-61edb0e759f427e8 bg-link bg-own",
                        children: "Afegeix un regal a mà",
                      }),
                    (0, o.jsx)("input", {
                      ref: U,
                      type: "file",
                      accept: "image/*",
                      hidden: !0,
                      onChange: (e) => {
                        var t;
                        (eC(null == (t = e.target.files) ? void 0 : t[0]),
                          (e.target.value = ""));
                      },
                      className: "jsx-61edb0e759f427e8",
                    }),
                    !ep &&
                      (0, o.jsxs)("div", {
                        className: "jsx-61edb0e759f427e8 bg-more",
                        children: [
                          (0, o.jsxs)("button", {
                            type: "button",
                            onClick: ej,
                            className: "jsx-61edb0e759f427e8 bg-add",
                            children: [
                              (0, o.jsx)("svg", {
                                viewBox: "0 0 24 24",
                                width: "16",
                                height: "16",
                                "aria-hidden": "true",
                                fill: "none",
                                stroke: "currentColor",
                                strokeWidth: "1.8",
                                strokeLinecap: "round",
                                className: "jsx-61edb0e759f427e8",
                                children: (0, o.jsx)("path", {
                                  d: "M12 5v14M5 12h14",
                                  className: "jsx-61edb0e759f427e8",
                                }),
                              }),
                              "Afegeix un altre regal",
                            ],
                          }),
                          (0, o.jsx)("p", {
                            className: "jsx-61edb0e759f427e8 bg-note",
                            children:
                              "Cada regal s’embolica per separat, i s’envien junts en una pila.",
                          }),
                        ],
                      }),
                  ],
                }),
                (0, o.jsxs)("section", {
                  className: "jsx-61edb0e759f427e8 bg-section",
                  children: [
                    (0, o.jsxs)("h2", {
                      className: "jsx-61edb0e759f427e8",
                      children: [
                        (0, o.jsx)("span", {
                          className: "jsx-61edb0e759f427e8 bg-n",
                          children: "2",
                        }),
                        "El paper",
                        (0, o.jsx)("span", {
                          className: "jsx-61edb0e759f427e8 bg-pick",
                          children: eI.name,
                        }),
                      ],
                    }),
                    (0, o.jsxs)("div", {
                      role: "radiogroup",
                      "aria-label": "El paper",
                      className: "jsx-61edb0e759f427e8 bg-papers",
                      children: [
                        d.s0.map((e) =>
                          (0, o.jsx)(
                            "button",
                            {
                              type: "button",
                              role: "radio",
                              "aria-checked": ed.paper === e.key,
                              "aria-label": e.name,
                              title: e.name,
                              "data-on": ed.paper === e.key || void 0,
                              onClick: () => eo({ paper: e.key }),
                              style: {
                                backgroundColor: "rgb(".concat(e.base, ")"),
                                backgroundImage: "url(".concat(
                                  (0, c.zD)(e.key),
                                  ")",
                                ),
                              },
                              className: "jsx-61edb0e759f427e8 bg-paper",
                            },
                            e.key,
                          ),
                        ),
                        (0, o.jsx)("button", {
                          type: "button",
                          role: "radio",
                          "aria-checked": es,
                          "aria-label": Q
                            ? "La teva imatge"
                            : "Puja una imatge per embolicar-lo",
                          title: Q
                            ? "La teva imatge"
                            : "Puja una imatge per embolicar-lo",
                          "data-on": es || void 0,
                          "data-has": !!Q || void 0,
                          onClick: () => {
                            var e;
                            return Q
                              ? eo({ paper: d.s2.key })
                              : null == (e = Y.current)
                                ? void 0
                                : e.click();
                          },
                          style: Q
                            ? { backgroundImage: "url(".concat(Q.thumb, ")") }
                            : void 0,
                          className: "jsx-61edb0e759f427e8 bg-paper bg-upload",
                          children:
                            !Q &&
                            (0, o.jsxs)("span", {
                              className: "jsx-61edb0e759f427e8",
                              children: [
                                (0, o.jsx)("svg", {
                                  viewBox: "0 0 24 24",
                                  width: "17",
                                  height: "17",
                                  "aria-hidden": "true",
                                  fill: "none",
                                  stroke: "currentColor",
                                  strokeWidth: "1.7",
                                  strokeLinecap: "round",
                                  strokeLinejoin: "round",
                                  className: "jsx-61edb0e759f427e8",
                                  children: (0, o.jsx)("path", {
                                    d: "M12 16V5M7.5 9.5 12 5l4.5 4.5M5 19h14",
                                    className: "jsx-61edb0e759f427e8",
                                  }),
                                }),
                                "Teva",
                              ],
                            }),
                        }),
                      ],
                    }),
                    es
                      ? (0, o.jsxs)("div", {
                          className: "jsx-61edb0e759f427e8 bg-own-paper",
                          children: [
                            (0, o.jsx)("div", {
                              role: "radiogroup",
                              "aria-label": "Com es col·loca la teva imatge",
                              className: "jsx-61edb0e759f427e8 bg-chips",
                              children: d.pu.map((e) =>
                                (0, o.jsx)(
                                  "button",
                                  {
                                    type: "button",
                                    role: "radio",
                                    "aria-checked": ed.fit === e.key,
                                    "data-on": ed.fit === e.key || void 0,
                                    onClick: () => eo({ fit: e.key }),
                                    className: "jsx-61edb0e759f427e8 bg-chip",
                                    children: e.name,
                                  },
                                  e.key,
                                ),
                              ),
                            }),
                            (0, o.jsx)("button", {
                              type: "button",
                              onClick: () => {
                                var e;
                                return null == (e = Y.current)
                                  ? void 0
                                  : e.click();
                              },
                              className: "jsx-61edb0e759f427e8 bg-link",
                              children: "Canvia la imatge",
                            }),
                          ],
                        })
                      : !Q &&
                        (0, o.jsx)("p", {
                          className: "jsx-61edb0e759f427e8 bg-note",
                          children:
                            "O embolica’l amb una imatge teva: una foto, un estampat, un dibuix.",
                        }),
                    ez &&
                      (0, o.jsx)("p", {
                        role: "alert",
                        className: "jsx-61edb0e759f427e8 bg-error",
                        children: ez,
                      }),
                    (0, o.jsx)("input", {
                      ref: Y,
                      type: "file",
                      accept: "image/*",
                      hidden: !0,
                      onChange: (e) => {
                        var t;
                        (eS(null == (t = e.target.files) ? void 0 : t[0]),
                          (e.target.value = ""));
                      },
                      className: "jsx-61edb0e759f427e8",
                    }),
                  ],
                }),
                (0, o.jsxs)("section", {
                  className: "jsx-61edb0e759f427e8 bg-section",
                  children: [
                    (0, o.jsxs)("h2", {
                      className: "jsx-61edb0e759f427e8",
                      children: [
                        (0, o.jsx)("span", {
                          className: "jsx-61edb0e759f427e8 bg-n",
                          children: "3",
                        }),
                        "La cinta",
                        (0, o.jsx)("span", {
                          className: "jsx-61edb0e759f427e8 bg-pick",
                          children: "none" === ed.tie ? "Cap" : eW.name,
                        }),
                      ],
                    }),
                    (0, o.jsx)("div", {
                      role: "radiogroup",
                      "aria-label": "Com es lliga",
                      className: "jsx-61edb0e759f427e8 bg-chips",
                      children: d._T.map((e) =>
                        (0, o.jsx)(
                          "button",
                          {
                            type: "button",
                            role: "radio",
                            "aria-checked": ed.tie === e.key,
                            "data-on": ed.tie === e.key || void 0,
                            onClick: () => eo({ tie: e.key }),
                            className: "jsx-61edb0e759f427e8 bg-chip",
                            children: e.name,
                          },
                          e.key,
                        ),
                      ),
                    }),
                    (0, o.jsx)("div", {
                      role: "radiogroup",
                      "aria-label": "La cinta",
                      "data-off": "none" === ed.tie || void 0,
                      className: "jsx-61edb0e759f427e8 bg-ribbons",
                      children: d.os.map((e) =>
                        (0, o.jsx)(
                          "button",
                          {
                            type: "button",
                            role: "radio",
                            "aria-checked": ed.ribbon === e.key,
                            "aria-label": e.name,
                            title: e.name,
                            "data-on": ed.ribbon === e.key || void 0,
                            disabled: "none" === ed.tie,
                            onClick: () => eo({ ribbon: e.key }),
                            style: {
                              backgroundImage: F
                                ? "url(".concat((0, b.PD)(e.key), ")")
                                : void 0,
                            },
                            className: "jsx-61edb0e759f427e8 bg-ribbon",
                          },
                          e.key,
                        ),
                      ),
                    }),
                  ],
                }),
                (0, o.jsxs)("section", {
                  className: "jsx-61edb0e759f427e8 bg-section",
                  children: [
                    (0, o.jsxs)("h2", {
                      className: "jsx-61edb0e759f427e8",
                      children: [
                        (0, o.jsx)("span", {
                          className: "jsx-61edb0e759f427e8 bg-n",
                          children: "4",
                        }),
                        "Adhesius",
                        (0, o.jsx)("span", {
                          className: "jsx-61edb0e759f427e8 bg-pick",
                          children: ed.stickers.length
                            ? "".concat(ed.stickers.length, " posats")
                            : "Cap",
                        }),
                        ed.stickers.length > 0 &&
                          (0, o.jsx)("button", {
                            type: "button",
                            onClick: () => eo({ stickers: [] }),
                            className: "jsx-61edb0e759f427e8 bg-link bg-clear",
                            children: "Treu-los",
                          }),
                      ],
                    }),
                    (0, o.jsx)("div", {
                      className: "jsx-61edb0e759f427e8 bg-stickers",
                      children: d.D3.filter((t) => !t.ocult).map((t) =>
                        (0, o.jsx)(
                          "button",
                          {
                            type: "button",
                            "aria-label": "Enganxa: ".concat(t.name),
                            title: t.name,
                            disabled: ed.stickers.length >= d.b1.stickers,
                            onPointerDown: (pe) => {
                              if (pe.button > 0) return;
                              let btn = pe.currentTarget,
                                x0 = pe.clientX,
                                y0 = pe.clientY,
                                g = null,
                                img = btn.querySelector("img"),
                                capsa = () => { let c = document.querySelector(".bg-card"); return c ? c.getBoundingClientRect() : null; },
                                mou = (e) => {
                                  if (!g) {
                                    if (Math.hypot(e.clientX - x0, e.clientY - y0) < 8) return;
                                    let r = capsa();
                                    ((g = document.createElement("img")), (g.alt = ""), (g.className = "bg-fantasma"), (g.src = img ? img.src.replace("-thumb", "") : ""), (g.style.width = Math.round(t.size * (r ? r.width : 300)) + "px"), document.body.appendChild(g));
                                  }
                                  g.style.transform = "translate(" + e.clientX + "px," + e.clientY + "px) translate(-50%,-50%) rotate(-5deg)";
                                },
                                treu = () => {
                                  (window.removeEventListener("pointermove", mou), window.removeEventListener("pointerup", fi), window.removeEventListener("pointercancel", fi), g && g.remove(), window.__bgNeteja === treu && (window.__bgNeteja = null));
                                },
                                fi = (e) => {
                                  let hi = !!g;
                                  treu();
                                  if (!hi) return;
                                  let r = capsa();
                                  ("pointerup" === e.type && r && e.clientX > r.left && e.clientX < r.right && e.clientY > r.top && e.clientY < r.bottom && ((window.__bgSalta = !1), (window.__bgPos = [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]), btn.click()),
                                    // el clic que el navegador pugui enviar després d'arrossegar no ha d'enganxar-ne un altre
                                    (window.__bgSalta = !0),
                                    clearTimeout(window.__bgSaltaT),
                                    (window.__bgSaltaT = setTimeout(() => (window.__bgSalta = !1), 400)));
                                };
                              (window.__bgNeteja && window.__bgNeteja(), (window.__bgNeteja = treu));
                              (window.addEventListener("pointermove", mou), window.addEventListener("pointerup", fi), window.addEventListener("pointercancel", fi));
                            },
                            onClick: () => {
                              var a, o;
                              if (window.__bgSalta) return void ((window.__bgSalta = !1), clearTimeout(window.__bgSaltaT));
                              let pos = window.__bgPos || null;
                              window.__bgPos = null;
                              return (
                                (a = t.key),
                                void (
                                  A && (null == (o = e.current) || o.fresh()),
                                  R(!1),
                                  ea((e) => {
                                    if (e.stickers.length >= d.b1.stickers)
                                      return e;
                                    let t = 1 / e.book.aspect,
                                      o = e.stickers.length,
                                      [r, i] = pos || v.find((a) => {
                                        let [o, r] = a;
                                        return e.stickers.every(
                                          (e) =>
                                            Math.hypot(e.x - o, (e.y - r) * t) >
                                            0.17,
                                        );
                                      }) || [
                                        0.2 + ((0.37 * o) % 0.6),
                                        0.15 + ((0.53 * o) % 0.7),
                                      ],
                                      n = Math.round(
                                        (((47 * o + 13 * a.length) % 37) - 18) *
                                          1.1,
                                      );
                                    return {
                                      ...e,
                                      stickers: [
                                        ...e.stickers,
                                        { k: a, x: r, y: i, r: n },
                                      ],
                                    };
                                  })
                                )
                              );
                            },
                            className: "jsx-61edb0e759f427e8 bg-sticker",
                            children:
                              (F || (0, d.jf)(t.key).piece) &&
                              (0, o.jsx)("img", {
                                src: (0, p.e)(t.key),
                                alt: "",
                                draggable: !1,
                                className: "jsx-61edb0e759f427e8",
                              }),
                          },
                          t.key,
                        ),
                      ),
                    }),
                    (0, o.jsx)("p", {
                      className: "jsx-61edb0e759f427e8 bg-note",
                      children:
                        "Arrossega’n un fins al regal, o toca’l i s’hi enganxa sol. Sobre el regal: arrossega’l per moure’l, toca’l per girar-lo, arrossega’l fora per treure’l.",
                    }),
                  ],
                }),
                (0, o.jsxs)("section", {
                  className: "jsx-61edb0e759f427e8 bg-section",
                  children: [
                    (0, o.jsxs)("h2", {
                      className: "jsx-61edb0e759f427e8",
                      children: [
                        (0, o.jsx)("span", {
                          className: "jsx-61edb0e759f427e8 bg-n",
                          children: "5",
                        }),
                        "L’etiqueta i una nota",
                      ],
                    }),
                    (0, o.jsxs)("div", {
                      "data-off": eb || void 0,
                      title: eb ? j : void 0,
                      className: "jsx-61edb0e759f427e8 bg-two",
                      children: [
                        (0, o.jsxs)("label", {
                          className: "jsx-61edb0e759f427e8 bg-field",
                          children: [
                            (0, o.jsx)("span", {
                              className: "jsx-61edb0e759f427e8",
                              children: "Per a",
                            }),
                            (0, o.jsx)("input", {
                              type: "text",
                              value: X.to,
                              maxLength: d.b1.to,
                              placeholder: "el seu nom",
                              disabled: eb,
                              "aria-describedby": eb ? "bg-no-tag" : void 0,
                              onChange: (e) => eo({ to: e.target.value }),
                              className: "jsx-61edb0e759f427e8",
                            }),
                          ],
                        }),
                        (0, o.jsxs)("label", {
                          className: "jsx-61edb0e759f427e8 bg-field",
                          children: [
                            (0, o.jsx)("span", {
                              className: "jsx-61edb0e759f427e8",
                              children: "De",
                            }),
                            (0, o.jsx)("input", {
                              type: "text",
                              value: X.from,
                              maxLength: d.b1.from,
                              placeholder: "el teu nom",
                              disabled: eb,
                              "aria-describedby": eb ? "bg-no-tag" : void 0,
                              onChange: (e) => eo({ from: e.target.value }),
                              className: "jsx-61edb0e759f427e8",
                            }),
                          ],
                        }),
                      ],
                    }),
                    eb &&
                      (0, o.jsx)("p", {
                        id: "bg-no-tag",
                        className: "jsx-61edb0e759f427e8 bg-note bg-no-tag",
                        children: j,
                      }),
                    (0, o.jsxs)("label", {
                      className: "jsx-61edb0e759f427e8 bg-field",
                      children: [
                        (0, o.jsxs)("span", {
                          className: "jsx-61edb0e759f427e8",
                          children: [
                            ep
                              ? "Una nota, que es troba amb el regal ".concat(G + 1)
                              : "Una nota, que es troba amb el regal",
                            (0, o.jsxs)("i", {
                              className: "jsx-61edb0e759f427e8",
                              children: [X.note.length, "/", d.b1.note],
                            }),
                          ],
                        }),
                        (0, o.jsx)("textarea", {
                          rows: 3,
                          value: X.note,
                          maxLength: d.b1.note,
                          placeholder: "He vist això i he pensat en tu.",
                          onChange: (e) => eo({ note: e.target.value }),
                          className: "jsx-61edb0e759f427e8",
                        }),
                      ],
                    }),
                  ],
                }),
                (0, o.jsx)("footer", {
                  className: "jsx-61edb0e759f427e8 bg-share",
                  children:
                    "done" !== O.state || eA
                      ? (0, o.jsxs)(o.Fragment, {
                          children: [
                            "error" === O.state &&
                              (0, o.jsx)("p", {
                                role: "alert",
                                className: "jsx-61edb0e759f427e8 bg-error",
                                children: O.error,
                              }),
                            (0, o.jsx)("button", {
                              type: "button",
                              onClick: eR,
                              disabled:
                                !S.ready || eg >= 0 || "saving" === O.state,
                              className:
                                "jsx-61edb0e759f427e8 bg-button bg-make",
                              children:
                                "saving" === O.state
                                  ? "Fent l’enllaç…"
                                  : eg >= 0
                                    ? ep
                                      ? "Afegeix el regal ".concat(
                                          eg + 1,
                                          " per fer l’enllaç",
                                        )
                                      : "Afegeix un regal per fer l’enllaç"
                                    : eA
                                      ? "Fes un enllaç nou"
                                      : "Fes l’enllaç per enviar",
                            }),
                          ],
                        })
                      : (0, o.jsxs)("div", {
                          className: "jsx-61edb0e759f427e8 bg-done",
                          children: [
                            (0, o.jsxs)("div", {
                              className: "jsx-61edb0e759f427e8 bg-url",
                              children: [
                                (0, o.jsx)("input", {
                                  readOnly: !0,
                                  value: O.url,
                                  "aria-label": "L’enllaç del teu regal",
                                  onFocus: (e) => e.target.select(),
                                  className: "jsx-61edb0e759f427e8",
                                }),
                                (0, o.jsx)("button", {
                                  type: "button",
                                  onClick: eO,
                                  "data-copiat": O.copied || void 0,
                                  "aria-live": "polite",
                                  className: "jsx-61edb0e759f427e8 bg-button",
                                  children: O.copied ? "Copiat" : "Copia",
                                }),
                              ],
                            }),
                            (0, o.jsxs)("div", {
                              className: "jsx-61edb0e759f427e8 bg-actions",
                              children: [
                                "undefined" != typeof navigator &&
                                  navigator.share &&
                                  (0, o.jsx)("button", {
                                    type: "button",
                                    onClick: () => {
                                      var e, t, a;
                                      return null ==
                                        (t = (a = navigator).share) ||
                                        null ==
                                          (e = t.call(a, {
                                            title: ep
                                              ? "Regals per a tu"
                                              : "Un regal per a tu",
                                            text: ep
                                              ? "T’he embolicat uns regals. Deslliga’ls i estripa’n el paper."
                                              : "T’he embolicat un regal. Deslliga’l i estripa’n el paper.",
                                            url: O.url,
                                          }))
                                        ? void 0
                                        : e.catch(() => {});
                                    },
                                    className: "jsx-61edb0e759f427e8 bg-link",
                                    children: "Envia’l",
                                  }),
                                (0, o.jsx)("a", {
                                  href: O.url,
                                  target: "_blank",
                                  rel: "noopener noreferrer",
                                  className: "jsx-61edb0e759f427e8 bg-link",
                                  children: "Obre’l",
                                }),
                              ],
                            }),
                          ],
                        }),
                }),
              ],
            }),
            (0, o.jsx)(i(), {
              id: "61edb0e759f427e8",
              children:
                'html,body{background:#fff}.bg{--ink:#111114;--soft:rgba(17, 17, 20, 0.55);--faint:rgba(17, 17, 20, 0.08);--line:rgba(17, 17, 20, 0.12);--top:56px;--foot:12px;--under:104px;position:fixed;inset:0;display:grid;grid-template-columns:minmax(0,1fr)400px;background:#fff;color:var(--ink);font:13px/1.45 "Helvetica Neue",Helvetica,Arial,sans-serif;-webkit-tap-highlight-color:transparent}.bg-stage{position:relative;min-width:0;min-height:0;overflow:hidden;container-type:size;-webkit-user-select:none;user-select:none;touch-action:none}.bg-scene{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:var(--top)16px var(--foot);pointer-events:none}.bg-card{flex:none;width:min(100% - 56px,400px,calc((100cqh - var(--top) - var(--foot) - var(--under) - 36px)*var(--aspect)));aspect-ratio:var(--aspect);margin:18px 0}.bg .gift-stage{position:absolute;inset:0;z-index:1;touch-action:none}.bg .gift-stage[data-over]{cursor:grab}.bg .gift-stage[data-pulling]{cursor:grabbing}.bg .gift-canvas{position:absolute;inset:0;width:100%;height:100%;display:block;opacity:0;transition:opacity.6s ease}.bg[data-ready] .gift-canvas{opacity:1}.bg-under{position:relative;z-index:2;flex:none;display:flex;flex-direction:column;align-items:center;gap:2px;height:var(--under);padding-top:22px;box-sizing:border-box;max-width:100%;font-family:var(--bg-hand),cursive;transition:opacity.6s ease.2s}.bg:not([data-ready]) .bg-under{opacity:0}.bg-hint{margin:0;font-size:20px;line-height:1.2;text-align:center;text-wrap:balance;color:rgba(23,23,27,.62);animation:bg-in.5s ease both}.bg-row{display:flex;flex-wrap:wrap;justify-content:center;gap:0 16px;pointer-events:auto}.bg-quiet{margin:0;padding:6px 2px;border:0;background:none;color:rgba(23,23,27,.62);font:inherit;font-size:18px;line-height:1.25;text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:4px;cursor:pointer;transition:color.2s ease}.bg-quiet:hover{color:var(--ink)}@keyframes bg-in{from{opacity:0;transform:translatey(4px)}}.bg-fail{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);margin:0;max-width:80%;text-align:center;color:var(--soft)}.bg-corner{position:absolute;top:max(18px,env(safe-area-inset-top));left:max(18px,env(safe-area-inset-left));z-index:3;display:flex;flex-direction:column;align-items:flex-start;gap:6px}.bg-corner a{color:var(--ink);text-decoration:none;transition:opacity.25s ease}.bg-corner a:hover{opacity:.7}.bg-badge{display:flex;align-items:center;gap:7px;font-size:19px;font-weight:700;line-height:1;letter-spacing:-.02em}.bg-badge img{width:20px;height:20px;border-radius:5px}.bg-typing{color:#0d1526}.bg-mind{color:#3b82f6}.bg-corner .bg-credit{font-size:12px;color:rgba(17,17,20,.5)}.bg-credit strong{font-weight:400}.bg-sound{position:absolute;top:max(12px,env(safe-area-inset-top));right:14px;z-index:3;display:grid;place-items:center;width:40px;height:40px;padding:0;border:0;border-radius:50%;background:transparent;color:var(--ink);cursor:pointer;transition:background.2s ease}.bg-sound:hover{background:rgba(17,17,20,.05)}.bg-fold{display:none}.bg-panel{min-height:0;overflow-y:auto;overscroll-behavior:contain;border-left:1px solid var(--faint);background:#fcfcfb;display:flex;flex-direction:column}.bg-head{padding:26px 24px 6px}.bg-head h1{margin:0;font-family:"NeueBit","Helvetica Neue",sans-serif;font-size:34px;line-height:1;font-weight:700;letter-spacing:0}.bg-head p{margin:4px 0 0;color:var(--soft)}.bg-section{padding:18px 24px;border-bottom:1px solid var(--faint)}.bg-stack{padding-top:16px;padding-bottom:16px}.bg-books{display:grid;gap:4px;margin-bottom:10px}.bg-book{display:flex;align-items:center;gap:10px;padding-right:10px;border-radius:10px;box-shadow:inset 0 0 0 1px rgba(17,17,20,.08);background:#fff}.bg-book[data-on]{box-shadow:inset 0 0 0 2px var(--ink)}.bg-book-pick{flex:1;min-width:0;display:flex;align-items:center;gap:10px;padding:6px 4px 6px 8px;border:0;border-radius:10px;background:none;color:var(--ink);font:inherit;font-size:13.5px;text-align:left;cursor:pointer}.bg-book-cover{flex:none;display:grid;place-items:center;width:26px;height:36px;border-radius:3px;background:#ecebe7 center/cover;color:var(--soft);font-size:12px;font-weight:600;box-shadow:inset 0 0 0 1px rgba(17,17,20,.1)}.bg-book-name{min-width:0;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}.bg-book:not([data-on]) .bg-book-name{color:var(--soft)}.bg-book .bg-link{flex:none;font-size:12.5px}.bg-add{display:flex;align-items:center;justify-content:center;gap:7px;width:100%;min-height:42px;padding:0 14px;border:1px dashed rgba(17,17,20,.3);border-radius:10px;background:none;color:var(--ink);font:inherit;font-size:13.5px;font-weight:500;cursor:pointer;transition:border-color.2s ease,background.2s ease}.bg-add:hover{border-color:rgba(17,17,20,.55);background:rgba(17,17,20,.03)}.bg-more{margin-top:16px}.bg-more .bg-note{margin-top:8px}.bg-two[data-off]{opacity:.5}.bg-two[data-off] input{cursor:not-allowed}.bg-no-tag{margin:-4px 0 12px}.bg-section h2{display:flex;align-items:center;gap:8px;margin:0 0 12px;font-size:13px;font-weight:600}.bg-n{display:grid;place-items:center;flex:none;width:18px;height:18px;border-radius:50%;background:var(--ink);color:#fff;font-size:11px;font-weight:600}.bg-pick{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:400;color:var(--soft)}.bg-note,.bg-error{margin:8px 0 0;color:var(--soft);font-size:12.5px}.bg-error{color:#b3261e}.bg input[type="text"],.bg textarea{width:100%;min-width:0;box-sizing:border-box;padding:9px 12px;border:1px solid var(--line);border-radius:10px;background:#fff;color:var(--ink);font:inherit;font-size:14px;transition:border-color.2s ease,box-shadow.2s ease}.bg textarea{display:block;resize:vertical;min-height:76px;line-height:1.45}.bg input[type="text"]::placeholder,.bg textarea::placeholder{color:rgba(17,17,20,.34)}.bg input[type="text"]:focus,.bg textarea:focus{outline:none;border-color:rgba(17,17,20,.5);box-shadow:0 0 0 3px rgba(17,17,20,.06)}.bg-button{flex:none;height:38px;padding:0 16px;border:0;border-radius:10px;background:var(--ink);color:#fff;font:inherit;font-weight:600;cursor:pointer;transition:background.2s ease,opacity.2s ease,transform.15s ease}.bg-button:hover{background:#000}.bg-button:active{transform:scale(.985)}.bg-button:disabled{opacity:.35;cursor:default}.bg-link{padding:0;border:0;background:none;color:var(--ink);font:inherit;font-weight:500;text-decoration:underline;text-decoration-color:rgba(17,17,20,.3);text-underline-offset:3px;cursor:pointer}.bg-link:hover{text-decoration-color:var(--ink)}.bg-find{display:flex;gap:6px}.bg-find input{flex:1}.bg-own{display:inline-block;margin-top:10px}.bg-book{display:flex;gap:12px;margin-top:14px;animation:bg-in.4s ease both}.bg-cover{flex:none;align-self:flex-start;height:116px;padding:0;overflow:hidden;border:1px dashed rgba(17,17,20,.28);border-radius:5px;background:#f4f3f0;color:var(--soft);font:inherit;font-size:11.5px;cursor:pointer;transition:transform.25s cubic-bezier(.2,.8,.2,1),box-shadow.25s ease}.bg-cover:has(img){border:0;box-shadow:0 1px 2px rgba(17,17,20,.2),0 8px 16px -8px rgba(17,17,20,.4)}.bg-cover:hover{transform:translatey(-1px)rotate(-1deg)}.bg-cover img{display:block;width:100%;height:100%;object-fit:cover}.bg-cover span{display:grid;place-items:center;gap:4px}.bg-fields{flex:1;min-width:0;display:flex;flex-direction:column;align-items:flex-start;gap:6px}.bg-fields .bg-note{margin:2px 0 0}.bg-fields .bg-link{margin-top:2px;font-size:12.5px}.bg-papers{display:grid;grid-template-columns:repeat(6,1fr);gap:8px}.bg-paper{aspect-ratio:1;padding:0;border:0;border-radius:12px;background-size:cover;background-position:center;box-shadow:inset 0 0 0 1px rgba(17,17,20,.1);cursor:pointer;transition:transform.25s cubic-bezier(.2,.8,.2,1),box-shadow.2s ease}.bg-paper:hover{transform:translatey(-1px)}.bg-upload{display:grid;place-items:center;background-color:#f4f3f0;color:var(--soft);font:inherit;font-size:11px;box-shadow:inset 0 0 0 1px rgba(17,17,20,.28);outline:0}.bg-upload:not([data-has]){box-shadow:none;border:1px dashed rgba(17,17,20,.3)}.bg-upload span{display:grid;place-items:center;gap:2px}.bg-own-paper{display:flex;flex-wrap:wrap;align-items:center;gap:8px 14px;margin-top:12px}.bg-own-paper .bg-chips{margin:0}.bg-own-paper .bg-link{font-size:12.5px}.bg-paper[data-on],.bg-ribbon[data-on]{box-shadow:0 0 0 2px#fcfcfb,0 0 0 4px var(--ink)}.bg-chips{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px}.bg-chip{height:32px;padding:0 14px;border:1px solid var(--line);border-radius:999px;background:#fff;color:var(--ink);font:inherit;font-weight:500;cursor:pointer;transition:background.2s ease,color.2s ease,border-color.2s ease}.bg-chip:hover{border-color:rgba(17,17,20,.3)}.bg-chip[data-on]{border-color:var(--ink);background:var(--ink);color:#fff}.bg-ribbons{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;transition:opacity.25s ease}.bg-ribbons[data-off]{opacity:.35}.bg-ribbon{height:40px;padding:0;border:0;border-radius:10px;background-color:#f1efea;background-size:100%100%;box-shadow:inset 0 0 0 1px rgba(17,17,20,.06);cursor:pointer;transition:box-shadow.2s ease}.bg-ribbon:disabled{cursor:default}.bg-clear{margin-left:auto;font-size:12.5px;font-weight:400;color:var(--soft)}.bg-stickers{display:grid;grid-template-columns:repeat(auto-fill,minmax(58px,1fr));gap:6px}.bg-sticker{display:grid;place-items:center;aspect-ratio:1;padding:7px;border:0;border-radius:14px;background:#f1efea;cursor:pointer;transition:background.2s ease}.bg-sticker:hover{background:#e9e6df}.bg-sticker:disabled{opacity:.4;cursor:default}.bg-sticker img{display:block;max-width:100%;max-height:100%;min-width:0;min-height:0;object-fit:contain;filter:drop-shadow(0 1px 1.5px rgba(40,24,10,.3));transition:transform.35s cubic-bezier(.34,1.56,.64,1)}.bg-sticker:not(:disabled):hover img{transform:scale(1.1)rotate(-5deg)}.bg-sticker:not(:disabled):active img{transform:scale(.94)}.bg-two{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:10px}.bg-field{display:block}.bg-field>span{display:flex;justify-content:space-between;margin-bottom:5px;color:var(--soft);font-size:12.5px}.bg-field i{font-style:normal;font-variant-numeric:tabular-nums;color:rgba(17,17,20,.36)}.bg-share{position:sticky;bottom:0;margin-top:auto;display:flex;flex-direction:column;gap:8px;padding:14px 24px max(16px,env(safe-area-inset-bottom));background:rgba(252,252,251,.9);border-top:1px solid var(--faint);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px)}.bg-share .bg-error{margin:0}.bg-make{width:100%;height:42px}.bg-done{display:flex;flex-direction:column;gap:10px}.bg-url{display:flex;gap:6px}.bg-url input{flex:1;height:38px;padding:0 12px;font-size:12.5px}.bg-actions{display:flex;gap:16px}.bg-book-pick:focus-visible,.bg-add:focus-visible,.bg-paper:focus-visible,.bg-ribbon:focus-visible,.bg-chip:focus-visible,.bg-sticker:focus-visible,.bg-cover:focus-visible,.bg-button:focus-visible,.bg-link:focus-visible,.bg-quiet:focus-visible,.bg-sound:focus-visible,.bg-fold:focus-visible{outline:2px solid#3b82f6;outline-offset:2px}@media(max-width:860px){.bg{--top:46px;--foot:4px;--under:86px;grid-template-columns:minmax(0,1fr);grid-template-rows:54svh minmax(0,1fr)}.bg-card{margin:10px 0;width:min(100% - 56px,400px,calc((100cqh - var(--top) - var(--foot) - var(--under) - 20px)*var(--aspect)))}.bg-under{padding-top:14px}.bg-hint{font-size:18px}.bg-quiet{font-size:16px}.bg-panel{border-left:0;border-top:1px solid var(--faint);border-radius:20px 20px 0 0;box-shadow:0 -12px 30px -18px rgba(17,17,20,.25);position:relative;z-index:2}.bg-head{padding:20px 18px 2px}.bg-head h1{font-size:30px}.bg-section{padding:16px 18px}.bg-share{padding-left:18px;padding-right:18px}.bg-corner{top:12px;left:14px}.bg-badge{font-size:16px}.bg-sound{top:6px;right:8px}.bg input[type="text"],.bg textarea{font-size:16px}.bg-fold{position:absolute;right:12px;bottom:max(10px,env(safe-area-inset-bottom));z-index:3;display:grid;place-items:center;width:40px;height:40px;padding:0;border:1px solid var(--line);border-radius:50%;background:#fff;color:var(--ink);box-shadow:0 1px 2px rgba(17,17,20,.08);cursor:pointer}.bg-fold svg{transition:transform.3s ease}.bg[data-collapsed]{grid-template-rows:minmax(0,1fr)0}.bg[data-collapsed] .bg-panel{display:none}.bg[data-collapsed] .bg-fold svg{transform:rotate(180deg)}}@media(prefers-reduced-motion:reduce){.bg-hint,.bg-book{animation:none!important}}html,body{background:#FBF6D1}.bg{--ink:#2F1B11;--soft:rgba(47,27,17,.68);--faint:rgba(47,27,17,.16);--line:rgba(47,27,17,.38);--butter:#FBF6D1;--paper:#FFFDF2;--blue:#ACCAE6;--ox:#4C050C;--bit:"NeueBit","Helvetica Neue",Helvetica,sans-serif;grid-template-columns:minmax(0,1fr)420px;background:var(--butter);font-size:14px;line-height:1.4}.bg-corner::before{content:"la paradeta";font-family:var(--bit);font-weight:700;font-size:24px;line-height:1;color:var(--ink)}.bg-sound{border-radius:6px}.bg-sound:hover{background:rgba(47,27,17,.08)}.bg-hint{font-size:26px;line-height:1;color:var(--ink);text-transform:lowercase}.bg-quiet{font-size:22px;line-height:1.1;color:var(--soft);text-transform:lowercase;text-decoration-thickness:1.5px;text-underline-offset:3px;min-height:36px}.bg-fail{font-family:var(--bit);font-size:22px;color:var(--ink)}.bg-panel{background:var(--paper);border-left:1.5px solid var(--ink)}.bg-head{padding:30px 26px 14px}.bg-head h1{font-family:"Helvetica Neue",Helvetica,Arial,sans-serif;font-weight:700;font-size:46px;line-height:.9;letter-spacing:-.055em;text-transform:lowercase}.bg-head p{margin-top:12px;font-size:14px;line-height:1.4;max-width:34ch;color:var(--soft)}.bg-section{padding:18px 26px 20px;border-bottom:0;border-top:1.5px solid var(--ink)}.bg-section h2{gap:10px;margin-bottom:12px;font-family:var(--bit);font-weight:400;font-size:24px;line-height:1;text-transform:lowercase}.bg-n{display:inline-flex;width:auto;height:auto;min-width:22px;padding:1px 5px 0;border-radius:0;background:var(--blue);color:var(--ink);font-size:22px;font-weight:700}.bg-n::before{content:"0"}.bg-pick{font-size:22px;color:var(--soft)}.bg-note,.bg-error{font-size:13px;line-height:1.4}.bg-error{color:var(--ox)}.bg input[type="text"],.bg textarea{padding:11px 12px;border:1.5px solid var(--ink);border-radius:6px;background:var(--paper);font-size:15px}.bg input[type="text"]::placeholder,.bg textarea::placeholder{color:rgba(47,27,17,.42)}.bg input[type="text"]:focus,.bg textarea:focus{border-color:var(--ink);box-shadow:0 0 0 3px var(--blue)}.bg-button{height:44px;padding:1px 16px 0;border-radius:6px;background:var(--ink);color:var(--butter);font-family:var(--bit);font-weight:400;font-size:22px;line-height:1;text-transform:lowercase}.bg-button:hover{background:#1f110a}.bg-button:active{transform:scale(.98)}.bg-button:disabled{opacity:1;background:transparent;color:var(--soft);box-shadow:inset 0 0 0 1.5px var(--line)}.bg-link{font-weight:400;text-decoration-color:var(--line);text-decoration-thickness:1.5px;min-height:28px}.bg-find{gap:8px}.bg-own{margin-top:12px}.bg-add{min-height:46px;border:1.5px dashed var(--line);border-radius:6px;font-family:var(--bit);font-weight:400;font-size:21px;text-transform:lowercase}.bg-add:hover{border-color:var(--ink);background:rgba(172,202,230,.3)}.bg-book{border-radius:6px;background:var(--paper);box-shadow:inset 0 0 0 1.5px var(--line)}.bg-book[data-on]{box-shadow:inset 0 0 0 1.5px var(--ink),0 0 0 3px var(--blue)}.bg-book-pick{border-radius:6px;font-size:14px}.bg-book-cover{background-color:var(--butter);box-shadow:inset 0 0 0 1px var(--line)}.bg-cover{border:1.5px dashed var(--line);border-radius:4px;background:var(--butter);font-family:var(--bit);font-size:17px;text-transform:lowercase}.bg-cover:has(img){box-shadow:0 0 0 1.5px var(--ink)}.bg-papers{grid-template-columns:repeat(5,1fr);gap:10px}.bg-paper{border-radius:6px;box-shadow:inset 0 0 0 1.5px rgba(47,27,17,.5)}.bg-upload{background-color:var(--butter);font-family:var(--bit);font-size:17px;text-transform:lowercase;box-shadow:inset 0 0 0 1.5px var(--ink)}.bg-upload:not([data-has]){border:1.5px dashed var(--line)}.bg-paper[data-on],.bg-ribbon[data-on]{box-shadow:inset 0 0 0 1.5px var(--ink),0 0 0 2px var(--paper),0 0 0 5px var(--blue)}.bg-chips{gap:8px}.bg-chip{height:38px;padding:1px 14px 0;border:1.5px solid var(--ink);border-radius:6px;background:var(--paper);font-family:var(--bit);font-weight:400;font-size:21px;line-height:1;text-transform:lowercase}.bg-chip:hover{border-color:var(--ink);background:rgba(172,202,230,.4)}.bg-chip[data-on]{background:var(--ink);color:var(--butter)}.bg-ribbons{gap:10px}.bg-ribbon{height:44px;border-radius:6px;background-color:var(--butter);box-shadow:inset 0 0 0 1.5px rgba(47,27,17,.28)}.bg-clear{font-size:13px}.bg-stickers{grid-template-columns:repeat(auto-fill,minmax(64px,1fr));gap:8px}.bg-sticker{border-radius:6px;background:var(--butter);box-shadow:inset 0 0 0 1.5px var(--faint)}.bg-sticker:hover{background:rgba(172,202,230,.45)}.bg-two{gap:10px}.bg-field>span{font-family:var(--bit);font-size:20px;line-height:1;text-transform:lowercase;color:var(--ink)}.bg-field i{font-family:"Helvetica Neue",Helvetica,Arial,sans-serif;font-size:12px;color:var(--soft);align-self:flex-end}.bg-share{padding:14px 26px max(16px,env(safe-area-inset-bottom));background:var(--paper);border-top:1.5px solid var(--ink);-webkit-backdrop-filter:none;backdrop-filter:none}.bg-make{height:52px;font-size:25px}.bg-url input{height:44px;font-size:13px}.bg-actions{gap:18px}.bg-book-pick:focus-visible,.bg-add:focus-visible,.bg-paper:focus-visible,.bg-ribbon:focus-visible,.bg-chip:focus-visible,.bg-sticker:focus-visible,.bg-cover:focus-visible,.bg-button:focus-visible,.bg-link:focus-visible,.bg-quiet:focus-visible,.bg-sound:focus-visible,.bg-fold:focus-visible{outline:2px solid var(--ox);outline-offset:3px}@media(max-width:860px){.bg{grid-template-columns:minmax(0,1fr);grid-template-rows:56svh minmax(0,1fr)}.bg-corner::before{font-size:21px}.bg-hint{font-size:23px}.bg-quiet{font-size:20px}.bg-panel{border-left:0;border-top:1.5px solid var(--ink);border-radius:14px 14px 0 0;box-shadow:none}.bg-head{padding:22px 18px 12px}.bg-head h1{font-size:40px}.bg-section{padding:16px 18px 18px}.bg-share{padding-left:18px;padding-right:18px}.bg input[type="text"],.bg textarea{font-size:16px}.bg-fold{border:1.5px solid var(--ink);border-radius:6px;background:var(--paper);box-shadow:none;width:44px;height:44px}}.bg-sticker{touch-action:none;cursor:grab}.bg-sticker:active{cursor:grabbing}.bg-fantasma{position:fixed;left:0;top:0;z-index:60;height:auto;pointer-events:none;filter:drop-shadow(0 8px 10px rgba(47,27,17,.35));will-change:transform}.bg-section:has(.bg-stickers:empty){display:none}.bg-panel{counter-reset:pas}.bg-section:not(:has(.bg-stickers:empty)) .bg-n{counter-increment:pas;font-size:0}.bg-n::before{content:"0" counter(pas);font-size:22px}.bg-nansa{display:none}@media(max-width:860px){.bg{grid-template-rows:var(--escena,56svh) minmax(0,1fr)}.bg[data-encaixa]{transition:grid-template-rows.32s cubic-bezier(.2,.8,.2,1)}.bg-nansa{display:block;position:absolute;left:0;right:0;top:calc(var(--escena,56svh) - 12px);height:40px;z-index:4;touch-action:none;cursor:ns-resize}.bg[data-encaixa] .bg-nansa{transition:top.32s cubic-bezier(.2,.8,.2,1)}.bg-nansa:focus-visible{outline:2px solid var(--ox);outline-offset:-6px;border-radius:8px}.bg-nansa::before{content:"";position:absolute;left:50%;top:19px;width:46px;height:5px;margin-left:-23px;border-radius:3px;background:rgba(47,27,17,.38)}.bg[data-collapsed] .bg-nansa{display:none}.bg-panel{padding-top:14px}}@container (max-height:330px){.bg-under{display:none}.bg-scene{--under:0px;--top:38px;--foot:0px}.bg-card{margin:4px 0}}.bg-url .bg-button{min-width:92px;transition:background.15s ease,color.15s ease,transform.12s ease,box-shadow.15s ease}.bg-url .bg-button[data-copiat]{background:var(--blue);color:var(--ink);box-shadow:inset 0 0 0 1.5px var(--ink),inset 0 3px 0 rgba(47,27,17,.18);transform:translateY(1px)}.bg-actions .bg-link{font-family:var(--bit);font-size:22px;line-height:1;text-transform:lowercase;min-height:36px;display:inline-flex;align-items:center}',
            }),
          ],
        });
      }
    },
  },
  (e) => {
    (e.O(0, [1322, 6852, 636, 6593, 8792], () => e((e.s = 5465))),
      (_N_E = e.O()));
  },
]);
