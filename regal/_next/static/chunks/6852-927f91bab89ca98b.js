"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [6852],
  {
    4962: (e, t, n) => {
      n.d(t, {
        Gc: () => v,
        e: () => x,
        tZ: () => g,
        xw: () => w,
        yt: () => u,
      });
      var a = n(7156),
        o = n(5825);
      let r = 2 * Math.PI,
        l = function (e) {
          let t =
            arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
          return "/regal/pieces/".concat(e).concat(t, ".png");
        },
        i = new Map();
      function u(e) {
        return (
          i.has(e) ||
            i.set(
              e,
              new Promise((t, n) => {
                let a = new Image();
                /^https?:/.test(e) && (a.crossOrigin = "anonymous");
                ((a.onload = () => t(a)),
                  (a.onerror = () => {
                    (i.delete(e), n(Error("couldn’t load ".concat(e))));
                  }),
                  (a.src = e));
              }),
            ),
          i.get(e)
        );
      }
      function s(e, t) {
        (e.beginPath(),
          e.moveTo(0, 0.86 * t),
          e.bezierCurveTo(
            -0.3 * t,
            0.6 * t,
            -0.98 * t,
            0.22 * t,
            -0.94 * t,
            -0.34 * t,
          ),
          e.bezierCurveTo(
            -0.9 * t,
            -0.86 * t,
            -0.24 * t,
            -0.94 * t,
            0,
            -0.44 * t,
          ),
          e.bezierCurveTo(
            0.24 * t,
            -0.94 * t,
            0.9 * t,
            -0.86 * t,
            0.94 * t,
            -0.34 * t,
          ),
          e.bezierCurveTo(0.98 * t, 0.22 * t, 0.3 * t, 0.6 * t, 0, 0.86 * t),
          e.closePath());
      }
      let f = {
          star(e, t) {
            let n = () => {
                e.beginPath();
                for (let n = 0; n < 10; n++) {
                  let a = (n / 10) * r - Math.PI / 2,
                    o = (n % 2 ? 0.46 : 0.9) * t;
                  e.lineTo(Math.cos(a) * o, Math.sin(a) * o);
                }
                e.closePath();
              },
              a = e.createLinearGradient(-t, -t, t, t);
            (a.addColorStop(0, "#fbeeb4"),
              a.addColorStop(0.38, "#ecc75e"),
              a.addColorStop(0.62, "#d6a436"),
              a.addColorStop(1, "#f1d684"),
              (e.fillStyle = a),
              (e.strokeStyle = a),
              (e.lineJoin = "round"),
              (e.lineWidth = 0.16 * t),
              n(),
              e.fill(),
              e.stroke(),
              e.save(),
              n(),
              e.clip());
            for (let n = 0; n < 5; n++) {
              let a = (n / 5) * r - Math.PI / 2;
              ((e.fillStyle =
                n % 2
                  ? "rgba(255, 255, 255, 0.2)"
                  : "rgba(150, 100, 20, 0.12)"),
                e.beginPath(),
                e.moveTo(0, 0),
                e.lineTo(Math.cos(a) * t, Math.sin(a) * t),
                e.lineTo(
                  Math.cos(a + r / 10) * t * 0.5,
                  Math.sin(a + r / 10) * t * 0.5,
                ),
                e.closePath(),
                e.fill());
            }
            e.restore();
          },
          heart(e, t) {
            let n = e.createRadialGradient(
              -0.3 * t,
              -0.4 * t,
              0.05 * t,
              0,
              0,
              1.2 * t,
            );
            (n.addColorStop(0, "#ff7c8b"),
              n.addColorStop(0.5, "#ee3d55"),
              n.addColorStop(1, "#c41f3e"),
              s(e, t),
              (e.fillStyle = n),
              e.fill(),
              (e.fillStyle = "rgba(255, 255, 255, 0.5)"),
              e.beginPath(),
              e.ellipse(-0.46 * t, -0.38 * t, 0.13 * t, 0.22 * t, 0.7, 0, r),
              e.fill());
          },
          toast(e, t) {
            let n = (t) => {
              (e.beginPath(),
                e.moveTo(-0.66 * t, 0.84 * t),
                e.lineTo(0.66 * t, 0.84 * t),
                e.quadraticCurveTo(0.8 * t, 0.84 * t, 0.8 * t, 0.7 * t),
                e.lineTo(0.8 * t, -0.16 * t),
                e.bezierCurveTo(
                  1.02 * t,
                  -0.26 * t,
                  +t,
                  -0.8 * t,
                  0.52 * t,
                  -0.86 * t,
                ),
                e.bezierCurveTo(
                  0.3 * t,
                  -0.9 * t,
                  0.12 * t,
                  -0.84 * t,
                  0,
                  -0.76 * t,
                ),
                e.bezierCurveTo(
                  -0.12 * t,
                  -0.84 * t,
                  -0.3 * t,
                  -0.9 * t,
                  -0.52 * t,
                  -0.86 * t,
                ),
                e.bezierCurveTo(
                  -1 * t,
                  -0.8 * t,
                  -1.02 * t,
                  -0.26 * t,
                  -0.8 * t,
                  -0.16 * t,
                ),
                e.lineTo(-0.8 * t, 0.7 * t),
                e.quadraticCurveTo(-0.8 * t, 0.84 * t, -0.66 * t, 0.84 * t),
                e.closePath());
            };
            (n(t),
              (e.fillStyle = "#c4843f"),
              e.fill(),
              e.save(),
              e.translate(0, 0.01 * t),
              n(0.89 * t));
            let a = e.createLinearGradient(0, -t, 0, t);
            for (let n of (a.addColorStop(0, "#fbe6b6"),
            a.addColorStop(1, "#f2cf90"),
            (e.fillStyle = a),
            e.fill(),
            e.clip(),
            (e.fillStyle = "#c98f4f"),
            [-1, 1]))
              (e.beginPath(),
                e.arc(0.36 * n * t, -0.3 * t, 0.17 * t, 0, r),
                e.fill());
            for (let n of (e.beginPath(),
            e.ellipse(0, 0.08 * t, 0.5 * t, 0.44 * t, 0, 0, r),
            e.fill(),
            (e.fillStyle = "#f7dca6"),
            [-1, 1]))
              (e.beginPath(),
                e.arc(0.36 * n * t, -0.3 * t, 0.08 * t, 0, r),
                e.fill());
            for (let n of (e.beginPath(),
            e.ellipse(0, 0.22 * t, 0.2 * t, 0.15 * t, 0, 0, r),
            e.fill(),
            (e.fillStyle = "#6a3f1c"),
            [-1, 1]))
              (e.beginPath(),
                e.arc(0.22 * n * t, 0.03 * t, 0.045 * t, 0, r),
                e.fill());
            (e.beginPath(),
              e.ellipse(0, 0.17 * t, 0.055 * t, 0.04 * t, 0, 0, r),
              e.fill(),
              (e.strokeStyle = "#6a3f1c"),
              (e.lineWidth = 0.028 * t),
              (e.lineCap = "round"),
              e.beginPath(),
              e.moveTo(0, 0.2 * t),
              e.lineTo(0, 0.26 * t),
              e.moveTo(-0.07 * t, 0.27 * t),
              e.quadraticCurveTo(-0.035 * t, 0.31 * t, 0, 0.26 * t),
              e.quadraticCurveTo(0.035 * t, 0.31 * t, 0.07 * t, 0.27 * t),
              e.stroke(),
              e.restore());
          },
          pancakes(e, t) {
            let n = (n, a) => {
              ((e.fillStyle = "#d6944a"),
                e.beginPath(),
                e.ellipse(0, n + 0.13 * t, a, 0.3 * t, 0, 0, r),
                e.fill());
              let o = e.createLinearGradient(0, n - 0.3 * t, 0, n + 0.3 * t);
              (o.addColorStop(0, "#f8d894"),
                o.addColorStop(1, "#eebb6c"),
                (e.fillStyle = o),
                e.beginPath(),
                e.ellipse(0, n, a, 0.3 * t, 0, 0, r),
                e.fill(),
                (e.strokeStyle = "rgba(190, 120, 50, 0.55)"),
                (e.lineWidth = 0.03 * t),
                e.beginPath(),
                e.ellipse(0, n, 0.96 * a, 0.27 * t, 0, 0, r),
                e.stroke());
            };
            for (let [a, o] of (n(0.5 * t, 0.9 * t),
            n(0.22 * t, 0.86 * t),
            n(-0.06 * t, 0.9 * t),
            (e.fillStyle = "rgba(176, 92, 26, 0.85)"),
            e.beginPath(),
            e.ellipse(0.02 * t, -0.08 * t, 0.56 * t, 0.17 * t, 0, 0, r),
            e.fill(),
            [
              [-0.5, 0.34],
              [0.3, 0.44],
              [0.62, 0.24],
            ]))
              (e.beginPath(),
                e.roundRect(
                  (a - 0.065) * t,
                  0.02 * t,
                  0.13 * t,
                  o * t,
                  0.065 * t,
                ),
                e.fill());
            for (let n of (e.save(),
            e.translate(0.04 * t, -0.2 * t),
            e.rotate(-0.12),
            (e.fillStyle = "#e9c24e"),
            e.beginPath(),
            e.roundRect(-0.24 * t, -0.1 * t, 0.48 * t, 0.3 * t, 0.05 * t),
            e.fill(),
            (e.fillStyle = "#fbe58e"),
            e.beginPath(),
            e.roundRect(-0.24 * t, -0.17 * t, 0.48 * t, 0.26 * t, 0.05 * t),
            e.fill(),
            e.restore(),
            (e.fillStyle = "#6a3f1c"),
            [-1, 1]))
              (e.beginPath(),
                e.arc(0.2 * n * t + 0.02 * t, 0.25 * t, 0.04 * t, 0, r),
                e.fill());
            ((e.strokeStyle = "#6a3f1c"),
              (e.lineWidth = 0.028 * t),
              (e.lineCap = "round"),
              e.beginPath(),
              e.moveTo(-0.05 * t, 0.31 * t),
              e.quadraticCurveTo(-0.015 * t, 0.36 * t, 0.02 * t, 0.31 * t),
              e.quadraticCurveTo(0.055 * t, 0.36 * t, 0.09 * t, 0.31 * t),
              e.stroke());
          },
          strawberry(e, t) {
            (e.translate(0, -0.04 * t),
              (function (e, t) {
                let { seeds: n = !0 } =
                    arguments.length > 2 && void 0 !== arguments[2]
                      ? arguments[2]
                      : {},
                  a = () => {
                    (e.beginPath(),
                      e.moveTo(0, -0.62 * t),
                      e.bezierCurveTo(
                        0.5 * t,
                        -0.86 * t,
                        0.98 * t,
                        -0.5 * t,
                        0.82 * t,
                        0.08 * t,
                      ),
                      e.bezierCurveTo(
                        0.68 * t,
                        0.6 * t,
                        0.24 * t,
                        0.98 * t,
                        0,
                        1.02 * t,
                      ),
                      e.bezierCurveTo(
                        -0.24 * t,
                        0.98 * t,
                        -0.68 * t,
                        0.6 * t,
                        -0.82 * t,
                        0.08 * t,
                      ),
                      e.bezierCurveTo(
                        -0.98 * t,
                        -0.5 * t,
                        -0.5 * t,
                        -0.86 * t,
                        0,
                        -0.62 * t,
                      ),
                      e.closePath());
                  },
                  o = e.createRadialGradient(
                    -0.3 * t,
                    -0.3 * t,
                    0.05 * t,
                    0,
                    0.1 * t,
                    1.1 * t,
                  );
                if (
                  (o.addColorStop(0, "#f4504e"),
                  o.addColorStop(0.55, "#de2a35"),
                  o.addColorStop(1, "#b81a2b"),
                  a(),
                  (e.fillStyle = o),
                  e.fill(),
                  n)
                ) {
                  (e.save(), a(), e.clip());
                  for (let n = 0; n < 5; n++) {
                    let a = 4 - Math.floor(n / 2) + (n % 2);
                    for (let o = 0; o < a; o++) {
                      let l = ((o + 0.5) / a - 0.5) * (1.3 - 0.2 * n) * t,
                        i = (-0.3 + 0.26 * n) * t + -0.12 * Math.abs(l);
                      ((e.fillStyle = "rgba(120, 12, 24, 0.5)"),
                        e.beginPath(),
                        e.ellipse(
                          l,
                          i + 0.012 * t,
                          0.045 * t,
                          0.07 * t,
                          0,
                          0,
                          r,
                        ),
                        e.fill(),
                        (e.fillStyle = "#ffe9a8"),
                        e.beginPath(),
                        e.ellipse(l, i, 0.032 * t, 0.055 * t, 0, 0, r),
                        e.fill());
                    }
                  }
                  ((e.fillStyle = "rgba(255, 255, 255, 0.2)"),
                    e.beginPath(),
                    e.ellipse(
                      -0.42 * t,
                      -0.28 * t,
                      0.14 * t,
                      0.26 * t,
                      0.5,
                      0,
                      r,
                    ),
                    e.fill(),
                    e.restore());
                }
                e.fillStyle = "#4c9a48";
                for (let n = 0; n < 5; n++) {
                  let a = -Math.PI / 2 + (n - 2) * 0.62;
                  (e.save(),
                    e.translate(0, -0.6 * t),
                    e.rotate(a + Math.PI / 2),
                    e.beginPath(),
                    e.moveTo(-0.12 * t, 0),
                    e.quadraticCurveTo(-0.1 * t, -0.34 * t, 0, -0.5 * t),
                    e.quadraticCurveTo(0.1 * t, -0.34 * t, 0.12 * t, 0),
                    e.closePath(),
                    e.restore(),
                    e.fill());
                }
                (e.save(),
                  e.translate(0, -0.6 * t),
                  e.scale(1, -1),
                  (e.fillStyle = "#3d8640"));
                for (let n = 0; n < 5; n++) {
                  let a = (n - 2) * 0.62;
                  (e.save(),
                    e.rotate(a),
                    e.beginPath(),
                    e.moveTo(-0.1 * t, 0.02 * t),
                    e.quadraticCurveTo(-0.07 * t, -0.26 * t, 0, -0.4 * t),
                    e.quadraticCurveTo(0.07 * t, -0.26 * t, 0.1 * t, 0.02 * t),
                    e.closePath(),
                    e.fill(),
                    e.restore());
                }
                (e.restore(),
                  (e.strokeStyle = "#5a8a3a"),
                  (e.lineWidth = 0.07 * t),
                  (e.lineCap = "round"),
                  e.beginPath(),
                  e.moveTo(0, -0.62 * t),
                  e.quadraticCurveTo(0.03 * t, -0.86 * t, 0.14 * t, -0.96 * t),
                  e.stroke());
              })(e, 0.92 * t));
          },
          cherries(e, t) {
            for (let [n, a, o] of ((e.strokeStyle = "#6b8f3a"),
            (e.lineWidth = 0.065 * t),
            (e.lineCap = "round"),
            e.beginPath(),
            e.moveTo(-0.42 * t, 0.14 * t),
            e.quadraticCurveTo(-0.3 * t, -0.5 * t, 0.1 * t, -0.84 * t),
            e.moveTo(0.46 * t, 0.2 * t),
            e.quadraticCurveTo(0.4 * t, -0.4 * t, 0.1 * t, -0.84 * t),
            e.stroke(),
            e.save(),
            e.translate(0.1 * t, -0.82 * t),
            e.rotate(-0.5),
            (e.fillStyle = "#5fa347"),
            e.beginPath(),
            e.moveTo(0, 0),
            e.quadraticCurveTo(0.3 * t, -0.3 * t, 0.66 * t, -0.04 * t),
            e.quadraticCurveTo(0.32 * t, 0.2 * t, 0, 0),
            e.fill(),
            (e.strokeStyle = "rgba(40, 90, 40, 0.5)"),
            (e.lineWidth = 0.02 * t),
            e.beginPath(),
            e.moveTo(0.04 * t, 0),
            e.quadraticCurveTo(0.3 * t, -0.06 * t, 0.6 * t, -0.04 * t),
            e.stroke(),
            e.restore(),
            [
              [-0.42, 0.46, 0.4],
              [0.46, 0.52, 0.4],
            ])) {
              let l = e.createRadialGradient(
                (n - 0.14) * t,
                (a - 0.16) * t,
                0.03 * t,
                n * t,
                a * t,
                1.15 * o * t,
              );
              (l.addColorStop(0, "#ff5a62"),
                l.addColorStop(0.5, "#d81f33"),
                l.addColorStop(1, "#93102a"),
                (e.fillStyle = l),
                e.beginPath(),
                e.arc(n * t, a * t, o * t, 0, r),
                e.fill(),
                (e.fillStyle = "rgba(110, 10, 30, 0.45)"),
                e.beginPath(),
                e.ellipse(
                  n * t,
                  (a - 0.82 * o) * t,
                  0.3 * o * t,
                  0.1 * o * t,
                  0,
                  0,
                  r,
                ),
                e.fill(),
                (e.fillStyle = "rgba(255, 255, 255, 0.6)"),
                e.beginPath(),
                e.ellipse(
                  (n - 0.42 * o) * t,
                  (a - 0.3 * o) * t,
                  0.13 * o * t,
                  0.24 * o * t,
                  0.6,
                  0,
                  r,
                ),
                e.fill());
            }
          },
          seal(e, t) {
            ((e.fillStyle = "#fffdf8"),
              e.beginPath(),
              e.arc(0, 0, 0.94 * t, 0, r),
              e.fill(),
              (e.strokeStyle = "#eec3c9"),
              (e.lineWidth = 0.03 * t),
              e.beginPath(),
              e.arc(0, 0, 0.8 * t, 0, r),
              e.stroke());
            let n = (n, a, o, r, l) => {
              (e.save(),
                e.translate(n * t, a * t),
                e.rotate(o),
                (e.fillStyle = l),
                e.beginPath(),
                e.moveTo(0, 0),
                e.quadraticCurveTo(0.5 * r * t, -(0.36 * r) * t, r * t, 0),
                e.quadraticCurveTo(0.5 * r * t, 0.36 * r * t, 0, 0),
                e.fill(),
                e.restore());
            };
            (n(-0.1, 0.1, 2.5, 0.52, "#7c9f78"),
              n(0.12, 0.12, 0.5, 0.5, "#8fb089"),
              n(-0.06, -0.08, -2.3, 0.46, "#93b48c"),
              n(0.1, -0.1, -0.8, 0.44, "#7c9f78"),
              n(0, 0.16, 1.5, 0.44, "#6c9270"));
            let a = (n, a, o, l, i) => {
              ((e.fillStyle = l),
                e.beginPath(),
                e.arc(n * t, a * t, o * t, 0, r),
                e.fill(),
                (e.strokeStyle = i),
                (e.lineWidth = 0.16 * o * t),
                (e.lineCap = "round"));
              for (let r = 0; r < 3; r++) {
                let l = o * (0.76 - 0.24 * r) * t;
                (e.beginPath(),
                  e.arc(n * t, a * t, l, 2.1 * r, 2.1 * r + 4.1),
                  e.stroke());
              }
            };
            for (let [n, o] of (a(-0.2, -0.06, 0.27, "#f6b3bf", "#e58a9c"),
            a(0.22, -0.02, 0.23, "#fbd0c8", "#eea597"),
            a(0.02, 0.22, 0.2, "#f29fb0", "#dc7890"),
            [
              [-0.5, 0.3],
              [0.52, 0.28],
              [0.02, -0.46],
            ]))
              ((e.fillStyle = "#f3c65a"),
                e.beginPath(),
                e.arc(n * t, o * t, 0.05 * t, 0, r),
                e.fill());
          },
          stamp(e, t) {
            let n = 0.8 * t;
            ((e.fillStyle = "#fbf6ea"),
              e.fillRect(-n, -t, 2 * n, 2 * t),
              e.save(),
              (e.globalCompositeOperation = "destination-out"));
            let a = 0.062 * t,
              o = Math.round((2 * n) / (2.9 * a)),
              l = Math.round((2 * t) / (2.9 * a));
            for (let l = 0; l <= o; l++)
              for (let i of [-t, t])
                (e.beginPath(),
                  e.arc(-n + (l / o) * n * 2, i, a, 0, r),
                  e.fill());
            for (let o = 0; o <= l; o++)
              for (let i of [-n, n])
                (e.beginPath(),
                  e.arc(i, -t + (o / l) * t * 2, a, 0, r),
                  e.fill());
            e.restore();
            let i = "#3d6a8c";
            for (let a of ((e.fillStyle = "#dbe8f1"),
            e.fillRect(-(0.76 * n), -(0.8 * t), 1.52 * n, 1.6 * t),
            (e.strokeStyle = i),
            (e.lineWidth = 0.03 * t),
            e.strokeRect(-(0.76 * n), -(0.8 * t), 1.52 * n, 1.6 * t),
            (e.lineJoin = "round"),
            (e.lineCap = "round"),
            (e.lineWidth = 0.045 * t),
            [-1, 1])) {
              for (let n of (e.beginPath(),
              e.moveTo(0, -0.02 * t),
              e.quadraticCurveTo(
                0.24 * a * t,
                -0.2 * t,
                0.5 * a * t,
                -0.08 * t,
              ),
              e.lineTo(0.5 * a * t, 0.34 * t),
              e.quadraticCurveTo(0.24 * a * t, 0.22 * t, 0, 0.4 * t),
              e.closePath(),
              (e.fillStyle = "#fbf6ea"),
              e.fill(),
              e.stroke(),
              (e.lineWidth = 0.025 * t),
              [0.08, 0.18]))
                (e.beginPath(),
                  e.moveTo(0.12 * a * t, (n - 0.02) * t),
                  e.quadraticCurveTo(
                    0.26 * a * t,
                    (n - 0.1) * t,
                    0.4 * a * t,
                    (n - 0.04) * t,
                  ),
                  e.stroke());
              e.lineWidth = 0.045 * t;
            }
            (e.save(),
              e.translate(0, -0.42 * t),
              s(e, 0.15 * t),
              (e.fillStyle = "#d95a6a"),
              e.fill(),
              e.restore(),
              (e.fillStyle = i),
              (e.textAlign = "center"),
              (e.textBaseline = "middle"),
              (e.font = "700 ".concat(
                0.15 * t,
                "px Georgia, 'Times New Roman', serif",
              )),
              e.fillText("BOOK POST", 0, 0.62 * t),
              (e.textAlign = "left"),
              (e.font = "700 ".concat(
                0.2 * t,
                "px Georgia, 'Times New Roman', serif",
              )),
              e.fillText("10", -(0.66 * n), -(0.63 * t)));
          },
          label(e, t) {
            let n = 0.36 * t,
              a = "#d3352f";
            for (let o of ((e.fillStyle = "#fffdf6"),
            e.beginPath(),
            e.roundRect(-t, -n, 2 * t, 2 * n, 0.05 * t),
            e.fill(),
            (e.strokeStyle = a),
            (e.lineWidth = 0.035 * t),
            e.beginPath(),
            e.roundRect(-(0.93 * t), -(0.8 * n), 1.86 * t, 1.6 * n, 0.03 * t),
            e.stroke(),
            (e.fillStyle = a),
            (e.textAlign = "center"),
            (e.textBaseline = "middle"),
            (e.font = "900 ".concat(
              0.33 * t,
              "px 'Arial Black', 'Helvetica Neue', Helvetica, Arial, sans-serif",
            )),
            e.fillText("READ ME", 0, 0.02 * t, 1.36 * t),
            [-1, 1])) {
              (e.save(), e.translate(0.8 * o * t, 0), e.beginPath());
              for (let n = 0; n < 8; n++) {
                let a = (n / 8) * r - Math.PI / 2,
                  o = (n % 2 ? 0.03 : 0.085) * t;
                e.lineTo(Math.cos(a) * o, Math.sin(a) * o);
              }
              (e.closePath(), e.fill(), e.restore());
            }
          },
        },
        h = {
          star: { tall: 1, cut: !1 },
          heart: { tall: 0.96, cut: !0 },
          toast: { tall: 0.96, cut: !0 },
          pancakes: { tall: 0.92, cut: !0 },
          strawberry: { tall: 1.1, cut: !0 },
          cherries: { tall: 1, cut: !0, back: !0 },
          seal: { tall: 1, cut: !1 },
          stamp: { tall: 1.25, cut: !1 },
          label: { tall: 0.36, cut: !1 },
        };
      function c(e, t, n) {
        let { canvas: a, ctx: l } = (0, o.yi)(
            e.width + 2 * t,
            e.height + 2 * t,
          ),
          i = (0, o.yi)(e.width, e.height);
        for (let n of (i.ctx.drawImage(e, 0, 0),
        (i.ctx.globalCompositeOperation = "source-in"),
        (i.ctx.fillStyle = "#fffefb"),
        i.ctx.fillRect(0, 0, e.width, e.height),
        [1, 0.5])) {
          let e = 1 === n ? 28 : 12;
          for (let a = 0; a < e; a++) {
            let o = (a / e) * r;
            l.drawImage(
              i.canvas,
              t + Math.cos(o) * t * n,
              t + Math.sin(o) * t * n,
            );
          }
        }
        if (n) {
          let e = a.width,
            t = a.height,
            n = l.getImageData(0, 0, e, t),
            o = new Uint8Array(e * t),
            r = [],
            i = (e) => {
              !o[e] && n.data[4 * e + 3] < 128 && ((o[e] = 1), r.push(e));
            };
          for (let n = 0; n < e; n++) (i(n), i((t - 1) * e + n));
          for (let n = 0; n < t; n++) (i(n * e), i(n * e + e - 1));
          for (; r.length;) {
            let n = r.pop(),
              a = n % e;
            (a > 0 && i(n - 1),
              a < e - 1 && i(n + 1),
              n >= e && i(n - e),
              n < e * (t - 1) && i(n + e));
          }
          for (let e = 0; e < o.length; e++)
            !o[e] &&
              n.data[4 * e + 3] < 250 &&
              ((n.data[4 * e] = 255),
              (n.data[4 * e + 1] = 254),
              (n.data[4 * e + 2] = 251),
              (n.data[4 * e + 3] = 255));
          l.putImageData(n, 0, 0);
        }
        return (l.drawImage(e, t, t), a);
      }
      let d = new Map();
      function p(e, t) {
        let n,
          r = "".concat(e, "@").concat(Math.round(t));
        if (d.has(r)) return d.get(r);
        let l = (0, a.jf)(e);
        if (!l) return null;
        let i = Math.round(l.size * t * 1.3);
        let net0 = !!l.net;
        if (l.piece) {
          let t = m.get(e);
          if (!t) return null;
          let a = Math.max(3, Math.round(0.045 * i)),
            r = i - 2 * a,
            l = (0, o.yi)(r, (r * t.naturalHeight) / t.naturalWidth);
          ((l.ctx.imageSmoothingQuality = "high"),
            l.ctx.drawImage(t, 0, 0, l.canvas.width, l.canvas.height),
            (n = net0 ? l.canvas : c(l.canvas, a, !0)));
        } else {
          let t = h[e],
            a = t.cut ? Math.max(3, Math.round(0.055 * i)) : 0,
            r = i - 2 * a,
            l = (0, o.yi)(r, r * t.tall);
          (l.ctx.translate(l.canvas.width / 2, l.canvas.height / 2),
            f[e](l.ctx, r / 2),
            (n = t.cut ? c(l.canvas, a, !!t.back) : l.canvas));
        }
        return (d.set(r, n), n);
      }
      let m = new Map();
      async function v(e) {
        await Promise.all(
          [...new Set(e)].map(async (e) => {
            var t;
            if (!(!(null == (t = (0, a.jf)(e)) ? void 0 : t.piece) || m.has(e)))
              try {
                m.set(e, await u(l(e)));
              } catch (e) {}
          }),
        );
      }
      function g(e, t, n, a, o, r) {
        let l = p(t, r);
        if (!l) return;
        let i = l.width / 1.3,
          u = l.height / 1.3;
        (e.save(),
          e.translate(n, a),
          e.rotate((o * Math.PI) / 180),
          (e.shadowColor = "rgba(40, 24, 10, 0.34)"),
          (e.shadowBlur = 0.0045 * r),
          (e.shadowOffsetX = 0.0012 * r),
          (e.shadowOffsetY = 0.0026 * r),
          (e.imageSmoothingQuality = "high"),
          e.drawImage(l, -i / 2, -u / 2, i, u),
          e.restore());
      }
      function w(e) {
        let t = (0, a.jf)(e);
        if (!t) return 0;
        let n = t.piece ? 1 : h[e].tall;
        return (t.size * Math.max(1, n)) / 2;
      }
      let b = new Map();
      function x(e) {
        let t = (0, a.jf)(e);
        if (!t) return "";
        if (t.piece) return l(e, "-thumb");
        if (!b.has(e)) {
          let n = p(
            e,
            (96 / t.size) * 0.7692307692307692 * Math.min(1, 1 / h[e].tall),
          );
          b.set(e, n ? n.toDataURL("image/png") : "");
        }
        return b.get(e);
      }
      a.D3.map((e) => e.key);
    },
    5825: (e, t, n) => {
      let a, o;
      n.d(t, {
        DG: () => p,
        im: () => h,
        qQ: () => u,
        rs: () => c,
        xh: () => i,
        yi: () => l,
        zD: () => s,
      });
      var r = n(7156);
      function l(e, t) {
        let n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          a = document.createElement("canvas");
        return (
          (a.width = Math.max(1, Math.round(e))),
          (a.height = Math.max(1, Math.round(t))),
          {
            canvas: a,
            ctx: a.getContext("2d", n ? { willReadFrequently: !0 } : void 0),
          }
        );
      }
      function i(e) {
        let t = e >>> 0;
        return () => {
          let e = (t = (t + 0x6d2b79f5) >>> 0);
          return (
            (e = Math.imul(e ^ (e >>> 15), 1 | e)),
            (((e ^= e + Math.imul(e ^ (e >>> 7), 61 | e)) ^ (e >>> 14)) >>> 0) /
              0x100000000
          );
        };
      }
      function u(e) {
        let t = 0x811c9dc5;
        for (let n = 0; n < e.length; n++)
          t = Math.imul(t ^ e.charCodeAt(n), 0x1000193);
        return t >>> 0;
      }
      let s = (e) => "/regal/papers/".concat(e, "-thumb.jpg"),
        f = new Map();
      function h(e) {
        let t = (0, r.a_)(e);
        if ("own" === t.key) return Promise.resolve();
        if (!f.has(t.key)) {
          let e = { img: null, wait: null };
          ((e.wait = new Promise((n) => {
            let a,
              o = new Image();
            ((o.onload = () => {
              ((e.img = o), n());
            }),
              (o.onerror = () => {
                (f.delete(t.key), n());
              }),
              (a = t.key),
              (o.src = "/regal/papers/".concat(a, ".jpg")));
          })),
            f.set(t.key, e));
        }
        return f.get(t.key).wait;
      }
      let c = (e) => {
          var t;
          return !!(null == (t = f.get((0, r.a_)(e).key)) ? void 0 : t.img);
        },
        d = [-0.44, -0.55, 0.71];
      function p(e, t, n, u, s, h) {
        var c;
        let p,
          m = (0, r.a_)(e);
        i(u);
        let { canvas: v, ctx: g } = l(t, n),
          w = "own" === m.key,
          b = w
            ? null == s
              ? void 0
              : s.img
            : null == (c = f.get(m.key))
              ? void 0
              : c.img;
        if (
          ((p = m.base),
          (g.fillStyle = "rgb("
            .concat(p[0], ",")
            .concat(p[1], ",")
            .concat(p[2], ")")),
          g.fillRect(0, 0, t, n),
          b)
        ) {
          let e = b.naturalWidth || b.width,
            a = b.naturalHeight || b.height;
          if (((g.imageSmoothingQuality = "high"), (w && "tile" === s.fit) || m.tile)) {
            let o = t / (m.tile || 3) / e,
              r = l(e * o, a * o);
            ((r.ctx.imageSmoothingQuality = "high"),
              r.ctx.drawImage(b, 0, 0, r.canvas.width, r.canvas.height),
              (g.fillStyle = g.createPattern(r.canvas, "repeat")),
              g.fillRect(0, 0, t, n));
          } else {
            let o = Math.max(t / e, n / a);
            g.drawImage(b, (t - e * o) / 2, (n - a * o) / 2, e * o, a * o);
          }
        }
        (g.save(),
          !0 &&
            ((g.globalCompositeOperation = "soft-light"),
            (g.globalAlpha = 0.62),
            (g.fillStyle = g.createPattern(
              (function () {
                if (o) return o;
                let { canvas: e, ctx: t } = l(512, 512),
                  n = i(4177),
                  a = (e) => {
                    let t = 512 / e,
                      a = Float32Array.from(
                        { length: t * t },
                        () => 2 * n() - 1,
                      );
                    return (n, o) => {
                      let [r, l] = [n / e, o / e],
                        [i, u] = [Math.floor(r), Math.floor(l)],
                        [s, f] = [r - i, l - u],
                        [h, c] = [s * s * (3 - 2 * s), f * f * (3 - 2 * f)],
                        d = (e, n) => a[(n % t) * t + (e % t)],
                        p = d(i, u) + (d(i + 1, u) - d(i, u)) * h;
                      return (
                        p +
                        (d(i, u + 1) +
                          (d(i + 1, u + 1) - d(i, u + 1)) * h -
                          p) *
                          c
                      );
                    };
                  },
                  [r, u, s] = [a(2), a(8), a(64)],
                  f = t.createImageData(512, 512);
                for (let e = 0; e < 512; e++)
                  for (let t = 0; t < 512; t++) {
                    let n = 128 + 44 * r(t, e) + 40 * u(t, e) + 30 * s(t, e),
                      a = (512 * e + t) * 4;
                    ((f.data[a] =
                      f.data[a + 1] =
                      f.data[a + 2] =
                        Math.max(0, Math.min(255, n))),
                      (f.data[a + 3] = 255));
                  }
                (t.putImageData(f, 0, 0), (t.lineCap = "round"));
                for (let e = 0; e < 260; e++) {
                  let [e, a, o, r] = [
                    512 * n(),
                    512 * n(),
                    n() * Math.PI * 2,
                    4 + 14 * n(),
                  ];
                  ((t.strokeStyle =
                    n() > 0.5
                      ? "rgba(255, 255, 255, ".concat(0.1 + 0.16 * n(), ")")
                      : "rgba(0, 0, 0, ".concat(0.08 + 0.12 * n(), ")")),
                    (t.lineWidth = 0.6 + 0.6 * n()),
                    t.beginPath(),
                    t.moveTo(e, a),
                    t.lineTo(e + Math.cos(o) * r, a + Math.sin(o) * r),
                    t.stroke());
                }
                return (o = e);
              })(),
              "repeat",
            )),
            g.fillRect(0, 0, t, n),
            (g.globalAlpha = 1),
            (g.globalCompositeOperation = "multiply"),
            (g.fillStyle = "rgb(253, 250, 243)"),
            g.fillRect(0, 0, t, n),
            (g.globalCompositeOperation = "lighten"),
            (g.fillStyle = "rgb(30, 27, 26)"),
            g.fillRect(0, 0, t, n)),
          (g.globalAlpha = w ? 0.09 : 0.05),
          (g.globalCompositeOperation = "soft-light"),
          (g.fillStyle = g.createPattern(
            (function () {
              if (a) return a;
              let { canvas: e, ctx: t } = l(256, 256),
                n = t.createImageData(256, 256),
                o = i(99);
              for (let e = 0; e < n.data.length; e += 4) {
                let t = o();
                ((n.data[e] = n.data[e + 1] = n.data[e + 2] = 255 * (t > 0.5)),
                  (n.data[e + 3] = 2 * Math.abs(t - 0.5) * 255));
              }
              return (t.putImageData(n, 0, 0), (a = e));
            })(),
            "repeat",
          )),
          g.fillRect(0, 0, t, n),
          g.restore(),
          (g.imageSmoothingQuality = "high"),
          g.drawImage(
            (function (e, t, n, a) {
              let o = Math.round(0.4 * e),
                r = Math.round(0.4 * t),
                u = t / e,
                s = 1 / o,
                f = new Float32Array(o * r),
                h = i(5369127 ^ n),
                c = 2 * Math.PI,
                p = [];
              for (let e = 0; e < 5; e++)
                p.push({
                  a: h() * c,
                  len: 0.45 + 0.6 * h(),
                  tall: 0.0026 + 0.002 * h(),
                  at: h() * c,
                });
              for (let e = 0; e < 9; e++)
                p.push({
                  a: h() * c,
                  len: 0.05 + 0.1 * h(),
                  tall: 16e-5 + 22e-5 * h(),
                  at: h() * c,
                });
              for (let e of p)
                ((e.kx = (Math.cos(e.a) * c) / e.len),
                  (e.ky = (Math.sin(e.a) * c) / e.len));
              let m = (e, t, n) => {
                let a = Math.min(1, Math.max(0, (t + n - Math.abs(e)) / n));
                return a * a * (3 - 2 * a);
              };
              for (let e = 0; e < r; e++) {
                let t = (e + 0.5) * s;
                for (let n = 0; n < o; n++) {
                  let r = (n + 0.5) * s,
                    l = 0;
                  for (let e of p)
                    l += e.tall * Math.sin(r * e.kx + t * e.ky + e.at);
                  let i = Math.min(r, 1 - r, t, u - t);
                  if (i < 0.013) {
                    let e = 1 - i / 0.013;
                    l -= 0.01014 * e * e;
                  }
                  ((l -= 0.0011 * m(r - 0.052, 0.002, 0.012)),
                    a &&
                      ((l -= 0.0013 * m(t - a.at[1], a.wide / 2, 0.006)),
                      a.cross &&
                        (l -= 0.0013 * m(r - a.at[0], a.wide / 2, 0.006))),
                    (f[e * o + n] = l));
                }
              }
              let v = function (e, t, n, a, l, i) {
                let u =
                    arguments.length > 6 && void 0 !== arguments[6]
                      ? arguments[6]
                      : 0,
                  h =
                    arguments.length > 7 &&
                    void 0 !== arguments[7] &&
                    arguments[7],
                  [c, d] = [n - e, a - t],
                  p = Math.hypot(c, d) || 1e-6,
                  [m, v] = [c / p, d / p],
                  g = i + Math.abs(u),
                  w = Math.max(0, Math.floor((Math.min(e, n) - g) * o)),
                  b = Math.min(o - 1, Math.ceil((Math.max(e, n) + g) * o)),
                  x = Math.max(0, Math.floor((Math.min(t, a) - g) * o)),
                  y = Math.min(r - 1, Math.ceil((Math.max(t, a) + g) * o));
                for (let n = x; n <= y; n++) {
                  let a = (n + 0.5) * s - t;
                  for (let t = w; t <= b; t++) {
                    let r = (t + 0.5) * s - e,
                      c = (r * m + a * v) / p;
                    if (c < 0 || c > 1) continue;
                    let d = Math.abs(a * m - r * v - u * Math.sin(Math.PI * c));
                    if (d >= i) continue;
                    let g = 1 - d / i,
                      w = Math.min(
                        1,
                        c / 0.12,
                        h ? (1 - c) * 1.6 : (1 - c) / 0.12,
                      );
                    f[n * o + t] += l * g * g * w;
                  }
                }
              };
              for (let e = 0; e < 4; e++) {
                let e = h() > 0.45,
                  t = 0.1 + 0.8 * h(),
                  n = (h() - 0.5) * 0.28,
                  [a, o] = [-0.02 + 0.2 * h(), 1.02 - 0.2 * h()],
                  r = (h() > 0.5 ? 1 : -1) * (5e-4 + 6e-4 * h()),
                  l = 0.006 + 0.012 * h(),
                  i = (h() - 0.5) * 0.05;
                e
                  ? v(a, (t + n * a) * u, o, (t + n * o) * u, r, l, i)
                  : v(t + n * a, a * u, t + n * o, o * u, r, l, i);
              }
              for (let [e, t] of [
                [0, 0],
                [1, 0],
                [1, 1],
                [0, 1],
              ]) {
                let n = Math.atan2((0.5 - t) * u, 0.5 - e);
                for (let a = 0; a < 3; a++) {
                  let a = n + (h() - 0.5) * 1.15,
                    o = 0.07 + 0.15 * h(),
                    [r, l] = [e + (0.5 - e) * 0.012, t * u + (0.5 - t) * 0.012];
                  v(
                    r,
                    l,
                    r + Math.cos(a) * o,
                    l + Math.sin(a) * o,
                    (h() > 0.35 ? 1 : -1) * (6e-4 + 8e-4 * h()),
                    0.004 + 0.006 * h(),
                    (h() - 0.5) * 0.012,
                    !0,
                  );
                }
              }
              if (a) {
                let e = [
                  [0, a.at[1], 0],
                  [1, a.at[1], Math.PI],
                ];
                for (let [t, n, o] of (a.cross &&
                  e.push([a.at[0], 0, Math.PI / 2], [a.at[0], u, -Math.PI / 2]),
                e))
                  for (let e of [-1, 1])
                    for (let r = 0; r < 2; r++) {
                      let l = o + e * (0.3 + 0.55 * h()),
                        i = 0.04 + 0.07 * h(),
                        u = e * (a.wide / 2 + 0.004 + 0.012 * r),
                        [s, f] = [t - Math.sin(o) * u, n + Math.cos(o) * u];
                      v(
                        s,
                        f,
                        s + Math.cos(l) * i,
                        f + Math.sin(l) * i,
                        5e-4 + 6e-4 * h(),
                        0.004 + 0.004 * h(),
                        0,
                        !0,
                      );
                    }
              }
              let [g, w, b] = d,
                x = Math.hypot(g, w, b + 1),
                [y, M, T] = [g / x, w / x, (b + 1) / x],
                k = Math.pow(T, 48),
                { canvas: R, ctx: S } = l(o, r),
                E = S.createImageData(o, r);
              for (let e = 0; e < r; e++) {
                let [t, n] = [Math.max(0, e - 1), Math.min(r - 1, e + 1)];
                for (let a = 0; a < o; a++) {
                  let [r, l] = [Math.max(0, a - 1), Math.min(o - 1, a + 1)],
                    i = (f[e * o + l] - f[e * o + r]) / ((l - r) * s),
                    u = (f[n * o + a] - f[t * o + a]) / ((n - t) * s),
                    h = 1 / Math.hypot(i, u, 1),
                    c = (-i * g - u * w + b) * h,
                    d = Math.pow(Math.max(0, (-i * y - u * M + T) * h), 48) - k,
                    p =
                      1 +
                      (c / b - 1) * 0.72 +
                      0.5 * Math.max(0, d) +
                      0.12 * Math.min(0, d),
                    m = (e * o + a) * 4;
                  p < 1
                    ? ((E.data[m] = 34),
                      (E.data[m + 1] = 20),
                      (E.data[m + 2] = 10),
                      (E.data[m + 3] = Math.min(150, (1 - p) * 255)))
                    : ((E.data[m] = E.data[m + 1] = E.data[m + 2] = 255),
                      (E.data[m + 3] = Math.min(120, (p - 1) * 255)));
                }
              }
              return (S.putImageData(E, 0, 0), R);
            })(t, n, u, h),
            0,
            0,
            t,
            n,
          ));
        let x = g.createRadialGradient(
          0.42 * t,
          0.36 * n,
          0.1 * t,
          0.5 * t,
          0.5 * n,
          0.62 * Math.hypot(t, n),
        );
        return (
          x.addColorStop(0, "rgba(255, 255, 255, 0.07)"),
          x.addColorStop(0.6, "rgba(255, 255, 255, 0)"),
          x.addColorStop(1, "rgba(40, 24, 10, 0.1)"),
          (g.fillStyle = x),
          g.fillRect(0, 0, t, n),
          v
        );
      }
    },
    7019: (e, t, n) => {
      n.d(t, { A: () => L });
      var a = n(5640),
        o = n(148),
        r = n(9791);
      let l =
          "\nconst vec2 RING[8] = vec2[8](\n  vec2(1.0, 0.0), vec2(0.7071, 0.7071), vec2(0.0, 1.0), vec2(-0.7071, 0.7071),\n  vec2(-1.0, 0.0), vec2(-0.7071, -0.7071), vec2(0.0, -1.0), vec2(0.7071, -0.7071)\n);\n// towards the light, on the page: it comes from the upper left\nconst vec2 TO_LIGHT = vec2(-0.62, -0.78);\nconst vec3 LIGHT = vec3(-0.44, -0.55, 0.71);\n",
        i =
          "\nfloat rag(vec2 m) {\n  float a = texture(uNoise, m * 0.75 / 256.0).r;\n  float b = texture(uNoise, m * 0.3 / 256.0 + 0.5).g;\n  return (a - 0.5) * 0.6 + (b - 0.5) * 0.5;\n}\n// Paper doesn't tear clean through: for a way back from the tear its face comes off with one\n// side and leaves the other pale and furry. This is how far back, 0 to 1 (of the 18 mask pixels\n// uTorn can tell), for the paper that stayed; the strip's face has what's left of it.\nfloat bare(vec2 m) {\n  float slow = texture(uNoise, m * 0.019 / 256.0 + 0.21).b;\n  float quick = texture(uNoise, m * 0.12 / 256.0 + 0.63).r;\n  return clamp((slow - 0.4) * 3.4, 0.0, 1.0) * (0.2 + 0.8 * quick * quick);\n}\n// the fur itself: fibres, lighter and darker\nfloat fur(vec2 m) {\n  return 0.35 + 0.65 * texture(uNoise, m * 0.6 / 256.0 + 0.7).a;\n}\n// how pale the paper is at a point whose torn-map reading is t, where it's bare for w of the way\nfloat pale(float t, float w, vec2 m) {\n  float edge = texture(uNoise, m * 0.42 / 256.0 + 0.3).g + 0.6 * texture(uNoise, m * 0.17 / 256.0 + 0.9).b - 0.8;\n  return smoothstep(0.0, 0.12, t - (1.0 - w) - edge * 0.34) * step(0.03, w);\n}\n",
        u =
          "\nuniform vec4 uView; // the middle of the gift on the canvas, and device pixels per gift width\nuniform vec2 uRes;\nuniform vec4 uPlace; // how far its middle is from where it lies (z towards the eye), and its size\nuniform float uEye; // how far off the eye is, in gift widths\nvec4 seen(vec3 p) {\n  vec3 q = p * uPlace.w + uPlace.xyz;\n  vec2 at = uView.xy + q.xy * (uEye / (uEye - q.z)) * uView.z;\n  return vec4(at.x / uRes.x * 2.0 - 1.0, 1.0 - at.y / uRes.y * 2.0, 0.0, 1.0);\n}\n",
        s =
          "#version 300 es\nin vec2 aPos;\nuniform vec2 uCard; // the gift in its own units: 1 wide, and its height\nout vec2 vUv;\n".concat(
            u,
            "\nvoid main() {\n  vUv = aPos;\n  gl_Position = seen(vec3((aPos - 0.5) * uCard, 0.0));\n}",
          ),
        f =
          "#version 300 es\nprecision highp float;\nin vec2 vUv;\nuniform sampler2D uArt; // the paper, with whatever's stuck on it\nuniform sampler2D uUnder; // the book\nuniform sampler2D uOpen;\nuniform sampler2D uTorn;\nuniform sampler2D uNoise;\nuniform vec2 uMask; // the gift in mask pixels\nuniform vec2 uCard;\nuniform float uRadius;\nuniform float uMend; // 1, and down to 0 as the tears are taken back\nuniform float uClear; // 0, and up to 1 as the last of the paper goes\nuniform float uWrap; // how far the paper's been drawn back over the book, 0 to 1; below 0, not at all\nuniform float uShine; // a light passing over the book's cover: where it is, 0 to 1; below 0, none\nuniform float uDim;\nout vec4 o;\n"
            .concat(l, "\n")
            .concat(
              i,
              "\nfloat openAt(vec2 m) {\n  return texture(uOpen, m / uMask).a;\n}\nfloat around(vec2 m, float r) {\n  float a = 0.0;\n  for (int i = 0; i < 8; i++) a += openAt(m + RING[i] * r);\n  return a / 8.0;\n}\nvoid main() {\n  vec3 art = texture(uArt, vUv).rgb;\n  vec2 m = vUv * uMask;\n  // the book, kept with its transparency multiplied in\n  vec4 under = texture(uUnder, vUv);\n  if (uShine >= 0.0) {\n    float band = (vUv.x * 0.8 + vUv.y * uCard.y * 0.6) / (0.8 + uCard.y * 0.6);\n    float glow = exp(-pow((band - uShine) / 0.09, 2.0));\n    under.rgb += vec3(1.0, 0.98, 0.94) * glow * 0.2 * under.a;\n  }\n  vec4 col = vec4(art, 1.0);\n  float c = openAt(m);\n  float wide = around(m, 5.5);\n  if (c + wide > 0.002) {\n    vec4 t = texture(uTorn, vUv);\n    float torn = smoothstep(0.45, 0.9, t.r) * uMend;\n    float near = (around(m, 1.6) * 2.0 + c) / 3.0;\n    float e = mix(0.22, 0.1, torn);\n    float open = smoothstep(0.5 - e, 0.5 + e, near + rag(m) * torn);\n\n    // the paper that stayed, pale and furry where its face went with the strip\n    float fuzz = pale(t.r, bare(m), m) * uMend;\n    vec3 paper = mix(art, mix(art, vec3(1.0, 0.99, 0.97), 0.5 + 0.2 * fur(m)), fuzz * 0.9);\n    // and its torn edge stands a little proud of the book: lit towards the light, dark away\n    float rise = (openAt(m + TO_LIGHT * 2.2) - openAt(m - TO_LIGHT * 2.2)) * torn;\n    paper *= 1.0 + rise * 0.1;\n\n    // a torn edge throws its shadow on the book, away from the light\n    float shade = 0.0;\n    for (int i = 1; i <= 5; i++) {\n      vec2 q = m + TO_LIGHT * (float(i) * 2.6);\n      shade += (1.0 - openAt(q)) * smoothstep(0.0, 0.18, texture(uTorn, q / uMask).r) * (1.2 - float(i) * 0.14);\n    }\n    vec4 book = under;\n    book.rgb *= mix(vec3(1.0), vec3(0.5, 0.42, 0.4), clamp(shade * 0.2, 0.0, 1.0) * 0.7 * uMend * (1.0 - uClear));\n    col = mix(vec4(paper, 1.0), book, open);\n  }\n  // the last of the paper going\n  col = mix(col, under, uClear);\n  // the paper drawn back over the book: from the top left corner across, its edge leading\n  if (uWrap >= 0.0) {\n    float along = (vUv.x + vUv.y * uCard.y) / (1.0 + uCard.y);\n    float front = uWrap * 1.16 - 0.08;\n    float covered = 1.0 - smoothstep(front - 0.012, front + 0.012, along + rag(m) * 0.012);\n    // the edge of the sheet is lifted as it comes: lit along it, its shadow going before it\n    float lip = exp(-pow((along - front + 0.02) / 0.022, 2.0));\n    float thrown = (1.0 - covered) * exp(-max(along - front, 0.0) / 0.05) * 0.4;\n    vec4 still = vec4(col.rgb * (1.0 - thrown), col.a);\n    col = mix(still, vec4(art * (1.0 + lip * 0.12), 1.0), covered);\n  }\n  // the gift's round corners\n  vec2 p = (vUv - 0.5) * uCard;\n  vec2 q = abs(p) - (uCard * 0.5 - uRadius);\n  float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uRadius;\n  float alpha = clamp(0.5 - d / max(fwidth(d), 1e-5), 0.0, 1.0);\n  o = col * alpha * uDim;\n}",
            ),
        h =
          "#version 300 es\nin vec2 aPos;\nuniform vec2 uCard;\nuniform vec4 uBox; // where the picture lies, in gift widths from the gift's top left: x, y, w, h\nuniform vec2 uShift; // how far it's been drawn off, in gift widths\nuniform vec3 uTwist; // turned by this much (z), about this point (xy, gift widths from the top left)\nuniform float uGrow; // and this much bigger, about the same point\nout vec2 vUv;\n".concat(
            u,
            "\nvoid main() {\n  vUv = aPos;\n  vec2 at = uBox.xy + aPos * uBox.zw;\n  float c = cos(uTwist.z);\n  float s = sin(uTwist.z);\n  at = uTwist.xy + mat2(c, s, -s, c) * (at - uTwist.xy) * uGrow + uShift;\n  gl_Position = seen(vec3(at - uCard * 0.5, 0.0));\n}",
          ),
        c =
          "#version 300 es\nin vec2 aGrid;\nuniform vec2 uCard;\nuniform vec2 uMask;\nuniform vec2 uOrigin;\nuniform vec2 uDir;\nuniform vec4 uSpan; // loose end, torn as far as, folded at, half its width\nuniform vec2 uCurve[4]; // each stretch of the turned-back part: how long, how tightly it turns\nuniform float uLean;\nuniform float uPass; // 2 for the shadow it throws, 4 for the shadow of its top layer on the one below\nuniform float uGap; // how far apart those two layers are\nuniform float uSeed;\nuniform vec2 uDrop;\nuniform vec2 uPivot;\nuniform float uSpin;\nout vec2 vM; // where this bit of paper came from, in mask pixels\nout vec2 vFlap;\nout float vTheta;\nout float vZ;\nout float vS;\nconst vec2 TO_LIGHT = vec2(-0.62, -0.78);\n".concat(
            u,
            "\n// a point s along the turned-back part: how far it's moved along the axis, how high, which way\n// it faces. fat makes the fold a little rounder or tighter\nvec3 curl(float s, float fat) {\n  if (s <= 0.0) return vec3(-s, 0.0, 0.0);\n  vec3 at = vec3(0.0);\n  float left = s;\n  for (int i = 0; i < 4; i++) {\n    float scale = i == 0 ? fat : 1.0;\n    float len = i == 3 ? left : min(left, uCurve[i].x * scale);\n    float k = uCurve[i].y / scale;\n    float th = at.z + k * len;\n    if (abs(k) < 1e-5) at.xy += len * vec2(-cos(at.z), sin(at.z));\n    else at.xy += vec2(-(sin(th) - sin(at.z)), cos(at.z) - cos(th)) / k;\n    at.z = th;\n    left -= len;\n    if (left <= 0.0) break;\n  }\n  return at;\n}\n\nvoid main() {\n  float fold = min(uSpan.z, uSpan.y);\n  float len = max(fold - uSpan.x, 0.0);\n  float arc = min(uCurve[0].x, len);\n  // most of the grid goes where the paper bends: a tenth on what's torn but lying flat, the\n  // fold, then the rest\n  float s;\n  if (aGrid.x < 0.1) s = -(uSpan.y - fold) * (1.0 - aGrid.x / 0.1);\n  else if (aGrid.x < 0.4) s = arc * (aGrid.x - 0.1) / 0.3;\n  else s = arc + (len - arc) * (aGrid.x - 0.4) / 0.6;\n  float u = fold - s;\n  float v = (aGrid.y * 2.0 - 1.0) * uSpan.w;\n  // a fold isn't ruled: it's a little rounder here and tighter there along it\n  float fat = 1.0 + 0.22 * sin(v * 0.071 + uSeed * 40.0) + 0.12 * sin(v * 0.19 + uSeed * 90.0);\n  vec3 c = curl(s, fat);\n  vec2 perp = vec2(-uDir.y, uDir.x);\n  vM = uOrigin + uDir * u + perp * v;\n  vec2 at = uOrigin + uDir * (fold + c.x) + perp * (v + uLean * max(s, 0.0));\n  float cs = cos(uSpin);\n  float sn = sin(uSpin);\n  at = uPivot + mat2(cs, sn, -sn, cs) * (at - uPivot) + uDrop;\n  float z = max(c.y, 0.0);\n  // its shadow falls away from the light, further the higher the paper is\n  if (uPass > 1.5 && uPass < 2.5) at -= TO_LIGHT * z * 0.62;\n  if (uPass > 3.5) at -= TO_LIGHT * uGap * 0.62;\n  vFlap = vec2(u, v);\n  vTheta = c.z;\n  vZ = z;\n  vS = s;\n  float k = 1.0 / uMask.x; // gift widths per mask pixel\n  // what's lifted stands off the gift, nearer the eye; a shadow lies on it\n  bool shadow = (uPass > 1.5 && uPass < 2.5) || uPass > 3.5;\n  gl_Position = seen(vec3(at * k - uCard * 0.5, shadow ? 0.0 : z * k));\n}",
          ),
        d =
          "#version 300 es\nprecision highp float;\nin vec2 vM;\nin vec2 vFlap;\nin float vTheta;\nin float vZ;\nin float vS;\nuniform sampler2D uArt;\nuniform sampler2D uPiece; // a: the paper this strip took\nuniform sampler2D uTorn;\nuniform sampler2D uNoise;\nuniform vec2 uMask;\nuniform vec4 uBox; // where uPiece sits on the gift, in mask pixels\nuniform vec2 uDir;\nuniform vec3 uBack; // the paper's other side\n// which layer of it to draw: 0 its face, before the fold; 1 its underside; 2 the shadow it\n// throws; 3 its face again, where a long one has gone over on itself; 4 the shadow of that on\n// the underside below it\nuniform float uPass;\nuniform float uMend;\nuniform float uSeed; // each strip is creased its own way\nuniform float uWide; // half its width\nuniform float uRoll; // the radius of its fold\nuniform float uOver; // how far along it goes over on itself\nuniform float uFade; // 1, and down to 0 as one that's been thrown aside goes\nuniform float uUp; // how far a strip that's been thrown aside has turned face up, 0 to 1\nuniform float uDim;\nout vec4 o;\n"
            .concat(l, "\n")
            .concat(
              i,
              "\nfloat pieceAt(vec2 m) {\n  vec2 uv = (m - uBox.xy) / uBox.zw;\n  if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) return 0.0;\n  return texture(uPiece, uv).a;\n}\nfloat around(vec2 m, float r) {\n  float a = 0.0;\n  for (int i = 0; i < 8; i++) a += pieceAt(m + RING[i] * r);\n  return a / 8.0;\n}\nvoid main() {\n  float c = pieceAt(vM);\n  vec3 n = vec3(uDir * sin(vTheta), cos(vTheta));\n  bool under = n.z < 0.0;\n  float layer = under ? 1.0 : (vS > uOver ? 3.0 : 0.0);\n  if (uPass > 1.5 && uPass < 2.5) {\n    // the shadow of what's lifted, softer and fainter the higher it is. It's gathered in a\n    // picture of its own, the darkest of its layers at each point, so that where the strip lies\n    // over itself its shadow is no darker\n    float r = min(3.5 + vZ * 0.09, 10.0);\n    float soft = (around(vM, r) * 3.0 + around(vM + 0.4, r * 0.5) * 2.0 + c) / 6.0;\n    o = vec4(soft * smoothstep(1.0, 13.0, vZ) * 0.42 / (1.0 + vZ * 0.01) * uFade);\n    return;\n  }\n  if (uPass > 3.5) {\n    // and where a long one has gone over on itself, the shadow of the part on top\n    if (layer < 2.5) discard;\n    float a = (around(vM, 5.0) * 2.0 + c) / 3.0 * 0.3 * uDim * uFade;\n    o = vec4(vec3(0.17, 0.07, 0.05) * a, a);\n    return;\n  }\n  if (abs(layer - uPass) > 0.5) discard;\n  if (under) n = -n;\n\n  float t = texture(uTorn, vM / uMask).r;\n  float torn = smoothstep(0.45, 0.9, t) * uMend;\n  float near = (around(vM, 1.6) * 2.0 + c) / 3.0;\n  float e = mix(0.22, 0.1, torn);\n  float cover = smoothstep(0.5 - e, 0.5 + e, near + rag(vM) * torn);\n  if (cover < 0.004) discard;\n  vec2 uv = vM / uMask;\n  vec3 col;\n  if (under) {\n    // the paper from behind: its other side's colour, flat and matt, a little of the print\n    // showing through, and furry here and there along its torn edges\n    vec3 through = textureLod(uArt, uv, 4.0).rgb;\n    float tooth = dot(texture(uArt, uv).rgb, vec3(0.333)) / max(dot(textureLod(uArt, uv, 3.0).rgb, vec3(0.333)), 0.05);\n    col = mix(uBack, through, 0.16) * clamp(tooth, 0.94, 1.06);\n    float fuzz = pale(t, bare(vM + 91.0) * 0.8, vM) * uMend;\n    col = mix(col, mix(col, vec3(1.0, 0.99, 0.97), 0.3 + 0.3 * fur(vM)), fuzz * 0.8);\n    // (thrown aside, it may have come down face up)\n    col = mix(col, texture(uArt, uv).rgb, uUp);\n  } else {\n    // its face lost its skin to the paper that stayed in a few places of its own\n    col = texture(uArt, uv).rgb;\n    float fuzz = pale(t, bare(vM + 37.0) * 0.6, vM) * uMend;\n    col = mix(col, mix(col, vec3(1.0, 0.99, 0.97), 0.4 + 0.25 * fur(vM)), fuzz * 0.85);\n  }\n\n  // Lit from the upper left. Paper is matt, so the light only falls off gently round a curve;\n  // but once it's been pulled about it cups a little from side to side, and keeps a crease\n  // across it wherever it was bent\n  float lift = smoothstep(0.0, 7.0, vZ);\n  float slow = texture(uNoise, vec2((vS - vFlap.y * 0.18) / 70.0 / 256.0 + uSeed * 1.7, 0.4 + uSeed)).g - 0.5;\n  float cup = texture(uNoise, vec2(vFlap.y / 70.0 / 256.0 + uSeed * 2.3, 0.8)).b - 0.5;\n  vec2 across = vec2(-uDir.y, uDir.x);\n  n.xy += (uDir * slow * 0.3 + across * (cup * 0.3 + vFlap.y / uWide * 0.16)) * lift;\n  n = normalize(n);\n  float lit = dot(n, LIGHT) / LIGHT.z;\n  col *= clamp(mix(1.0, lit, 0.55), 0.76, 1.07);\n  float bent = texture(uNoise, vec2((vS + vFlap.y * 0.27) / 38.0 / 256.0 + uSeed, uSeed * 3.1 + vFlap.y / 240.0 / 256.0)).r;\n  col *= 1.0 - 0.08 * lift * (1.0 - smoothstep(0.0, 0.024, abs(bent - 0.5)));\n  col *= 1.0 + 0.03 * lift * (1.0 - smoothstep(0.0, 0.03, abs(bent - 0.455)));\n  // what's turned away from the eye is in its own shade, and so is the inside of the fold\n  col *= mix(0.84, 1.0, smoothstep(0.0, 0.7, abs(n.z)));\n  if (under) col *= mix(0.9, 1.0, smoothstep(0.0, 26.0, vS - uRoll * 1.4));\n  o = vec4(col * cover, cover) * uDim * uFade;\n}",
            ),
        p =
          "#version 300 es\nin vec3 aCenter;\nin vec3 aSide;\nin vec3 aTan;\nin vec4 aUV; // how far along (in its own widths), which edge (-1 or 1), how much light reaches it, how much shadow it throws\nuniform vec2 uCard;\nuniform float uPass; // 0 the ribbon, 1 the shadow it throws\nuniform vec2 uShift; // how far it's been drawn off, in gift widths\nuniform vec3 uTwist; // turned by this much (z), about this point (xy)\nuniform float uGrow; // and this much bigger, about the same point\nuniform float uThin; // the least of its width that's ever seen: its own thickness, edge on\nuniform float uKind; // what it's made of (see the fragment shader)\nuniform vec3 uSoft; // its shadow: how soft where it touches, how much softer for its height, how far it falls for its height\nout vec3 vT;\nout vec3 vB;\nout vec3 vUV;\nout vec4 vShade; // for its shadow: how far from its middle, half its width, how soft, how deep\nconst vec2 TO_LIGHT = vec2(-0.62, -0.78);\n".concat(
            u,
            "\nvoid main() {\n  float cs = cos(uTwist.z);\n  float sn = sin(uTwist.z);\n  mat2 spin = mat2(cs, sn, -sn, cs);\n  vec3 c = aCenter;\n  vec3 side = aSide * uGrow;\n  vec3 t = aTan;\n  c.xy = uTwist.xy + spin * (c.xy - uTwist.xy) * uGrow + uShift;\n  c.z *= uGrow;\n  side.xy = spin * side.xy;\n  t.xy = spin * t.xy;\n  // across it, on the page\n  float run = length(t.xy);\n  vec2 perp = run > 1e-4 ? vec2(-t.y, t.x) / run : normalize(side.xy + vec2(1e-5, 0.0));\n  float wide = length(side.xy);\n  float way = dot(side.xy, perp) < 0.0 ? -1.0 : 1.0;\n  vT = t;\n  vB = side;\n  vUV = aUV.xyz;\n  // (how near a loose end it is goes with it, for a cord's fraying)\n  vShade = vec4(0.0, 0.0, 0.0, aUV.w);\n  if (uPass < 0.5) {\n    vec3 p = c + side * aUV.y;\n    if (wide < uThin) p.xy = c.xy + perp * way * uThin * aUV.y;\n    gl_Position = seen(vec3(p.xy - uCard * 0.5, p.z));\n  } else {\n    float z = max(c.z, 0.0);\n    // (it's jute's cord that throws a shadow, not the hairs to each side of it)\n    float reach = max(wide * (uKind > 2.5 ? 0.55 : 1.0), uThin);\n    float soft = uSoft.x + z * uSoft.y;\n    vec2 at = c.xy - TO_LIGHT * z * uSoft.z + perp * way * (reach + soft) * aUV.y;\n    vShade = vec4((reach + soft) * aUV.y, reach, soft, aUV.w / (1.0 + z * 24.0));\n    gl_Position = seen(vec3(at - uCard * 0.5, 0.0));\n  }\n}",
          ),
        m = { r: 13, wrap: 2.5, bend: 0.0028 },
        v = 2 * Math.PI,
        g = [0.15, -0.21, 0.08, -0.17, 0.25],
        w = [
          [0.05, 0.03],
          [-0.08, 0.05],
          [0.075, -0.05],
          [-0.055, 0.065],
          [0.09, -0.02],
        ],
        b = [0.93, 1, 0.89, 1.04, 0.96],
        x = (e) => 0.22 + (((7 * e) % 5) * 0.07) / 4,
        y = [1, 0.93, 0.97, 0.9, 0.95],
        M = Math.PI / 2,
        T = 2.6 * 2.6,
        k = (e, t, n) => Math.min(n, Math.max(t, e)),
        R = (e, t, n) => {
          let a = k((n - e) / (t - e), 0, 1);
          return a * a * (3 - 2 * a);
        },
        S = (e) => (e < 0.5 ? 2 * e * e : 1 - Math.pow(-2 * e + 2, 2) / 2),
        E = (e) => 1 - Math.pow(1 - e, 3),
        P = (e, t, n) => e + (t - e) * n;
      function A(e) {
        let t = e >>> 0;
        return () => {
          let e = (t = (t + 0x6d2b79f5) >>> 0);
          return (
            (e = Math.imul(e ^ (e >>> 15), 1 | e)),
            (((e ^= e + Math.imul(e ^ (e >>> 7), 61 | e)) ^ (e >>> 14)) >>> 0) /
              0x100000000
          );
        };
      }
      function C(e) {
        let t = Array.from({ length: 64 }, () => 2 * e() - 1);
        return (e) => {
          let n = Math.floor(e),
            a = e - n,
            o = t[((n % 64) + 64) % 64];
          return o + (t[(((n + 1) % 64) + 64) % 64] - o) * a * a * (3 - 2 * a);
        };
      }
      function I(e, t) {
        if (e <= 0) return [-e, 0, 0];
        let [n, a, o] = [0, 0, 0],
          r = e;
        for (let e = 0; e < t.length && r > 0; e++) {
          let l = e === t.length - 1 ? r : Math.min(r, t[e][0]),
            i = t[e][1],
            u = o + i * l;
          (1e-5 > Math.abs(i)
            ? ((n -= l * Math.cos(o)), (a += l * Math.sin(o)))
            : ((n -= (Math.sin(u) - Math.sin(o)) / i),
              (a += (Math.cos(o) - Math.cos(u)) / i)),
            (o = u),
            (r -= l));
        }
        return [n, a, o];
      }
      function z(e, t, n, a) {
        let o = e.createProgram();
        for (let [r, l] of ([]
          .concat(a)
          .forEach((t, n) => e.bindAttribLocation(o, n, t)),
        [
          [e.VERTEX_SHADER, t],
          [e.FRAGMENT_SHADER, n],
        ])) {
          let t = e.createShader(r);
          if (
            (e.shaderSource(t, l),
            e.compileShader(t),
            !e.getShaderParameter(t, e.COMPILE_STATUS))
          )
            throw Error(e.getShaderInfoLog(t));
          (e.attachShader(o, t), e.deleteShader(t));
        }
        if ((e.linkProgram(o), !e.getProgramParameter(o, e.LINK_STATUS)))
          throw Error(e.getProgramInfoLog(o));
        let r = {},
          l = e.getProgramParameter(o, e.ACTIVE_UNIFORMS);
        for (let t = 0; t < l; t++) {
          let n = e.getActiveUniform(o, t).name;
          r[n.replace("[0]", "")] = e.getUniformLocation(o, n);
        }
        return { p: o, u: r };
      }
      function _(e, t) {
        let n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          a = document.createElement("canvas");
        return (
          (a.width = e),
          (a.height = t),
          {
            canvas: a,
            ctx: a.getContext("2d", n ? { willReadFrequently: !0 } : void 0),
          }
        );
      }
      let L = (0, o.forwardRef)(function (e, t) {
        let {
            boxRef: n,
            mode: l = "open",
            onState: i,
            onRip: u,
            onLet: L,
            onMend: U,
            onFail: F,
            onArrange: D,
            onPick: N,
            onLook: G,
          } = e,
          B = (0, o.useRef)(null),
          O = (0, o.useRef)(null),
          W = (0, o.useRef)({});
        return (
          (W.current = {
            onState: i,
            onRip: u,
            onLet: L,
            onMend: U,
            onFail: F,
            onArrange: D,
            onPick: N,
            onLook: G,
            mode: l,
          }),
          (0, o.useEffect)(() => {
            let e = (function (e, t, n) {
              var a, o;
              let l,
                {
                  onState: i,
                  onRip: u,
                  onLet: L,
                  onMend: U,
                  onFail: F,
                  onArrange: D,
                  onPick: N,
                  onLook: G,
                  modeOf: B,
                } = n,
                O = document.createElement("canvas");
              ((O.className = "gift-canvas"),
                O.setAttribute("role", "img"),
                e.appendChild(O));
              let W = O.getContext("webgl2", {
                antialias: !1,
                alpha: !0,
                premultipliedAlpha: !0,
              });
              try {
                if (!W) throw Error("no webgl2");
                l = {
                  card: z(W, s, f, "aPos"),
                  layer: z(
                    W,
                    h,
                    "#version 300 es\nprecision highp float;\nin vec2 vUv;\nuniform sampler2D uLayer; // kept with its transparency multiplied in\nuniform float uFade;\nuniform float uFlip; // 1 for a picture the stage drew itself, which is kept bottom row first\nout vec4 o;\nvoid main() {\n  o = texture(uLayer, vec2(vUv.x, uFlip > 0.5 ? 1.0 - vUv.y : vUv.y)) * uFade;\n}",
                    "aPos",
                  ),
                  ribbon: z(
                    W,
                    p,
                    "#version 300 es\nprecision highp float;\nin vec3 vT;\nin vec3 vB;\nin vec3 vUV;\nin vec4 vShade;\nuniform sampler2D uNoise;\nuniform float uPass;\nuniform float uKind; // 0 satin, 1 woven check, 2 cotton twine, 3 jute\nuniform vec3 uColor;\nuniform vec3 uAnd; // a check's or a twine's second colour\nuniform float uDepth; // how dark its shadow is\nuniform float uFade;\nout vec4 o;\nconst vec3 LIGHT = vec3(-0.44, -0.55, 0.71);\n// a smooth wavering along x, a different one for each row\nfloat wave(float x, float row) {\n  float i = floor(x);\n  float f = fract(x);\n  f = f * f * (3.0 - 2.0 * f);\n  float a = texture(uNoise, vec2((i + 0.5) / 256.0, row)).r;\n  float b = texture(uNoise, vec2((i + 1.5) / 256.0, row)).r;\n  return mix(a, b, f) - 0.5;\n}\n// 1 for half of every 1 along x, 0 for the other half, with soft edges\nfloat stripe(float x) {\n  float w = fwidth(x) * 1.2;\n  return 1.0 - smoothstep(0.25 - w, 0.25 + w, abs(fract(x) - 0.5));\n}\nvoid main() {\n  if (uPass > 0.5) {\n    float a = (1.0 - smoothstep(vShade.y - vShade.z, vShade.y + vShade.z, abs(vShade.x))) * vShade.w * uDepth * uFade;\n    o = vec4(a);\n    return;\n  }\n  float u = vUV.x;\n  float v = vUV.y;\n  float edge = clamp((1.0 - abs(v)) / max(fwidth(v), 1e-4), 0.0, 1.0);\n  if (edge < 0.004) discard;\n  vec3 T = normalize(vT);\n  vec3 B = normalize(vB);\n  vec3 N = normalize(cross(T, B));\n  // (the side of it that's seen: its other side, where it's turned over)\n  float inner = N.z < 0.0 ? 1.0 : 0.0;\n  if (N.z < 0.0) N = -N;\n  vec3 L = normalize(LIGHT);\n  vec3 H = normalize(L + vec3(0.0, 0.0, 1.0));\n  vec3 col;\n  if (uKind < 0.5) {\n    // Satin. It's never quite flat: it rises and dips along its length and cups a little across,\n    // and its sheen goes with that\n    float slow = wave(u * 0.27, 0.13) + 0.5 * wave(u * 0.61 + 5.0, 0.83);\n    float quick = wave(u * 1.7 + 3.0, 0.57);\n    float cup = wave(u * 0.9 + 7.0, 0.31);\n    vec3 Tn = normalize(T + N * (slow * 0.2 + quick * 0.05));\n    vec3 Nn = normalize(cross(Tn, B));\n    if (dot(Nn, N) < 0.0) Nn = -Nn;\n    // (and it has an edge: woven a little thicker, it rounds over at each side; and where the\n    // knot draws it in it's gathered in folds along its length, deepest at the knot)\n    float gather = clamp((1.0 - vUV.z) * 3.2, 0.0, 1.0);\n    float folds = sin(v * 6.3 + wave(u * 0.21 + 2.0, 0.71) * 5.0) + 0.5 * sin(v * 13.0 + 1.7);\n    Nn = normalize(Nn + B * (v * 0.09 + cup * 0.1 + sign(v) * 0.5 * smoothstep(0.88, 1.0, abs(v)) + folds * 0.3 * gather));\n    float nl = dot(Nn, L);\n    float wrap = clamp(nl * 0.6 + 0.4, 0.0, 1.0);\n    float th = dot(Tn, H);\n    float sheen = sqrt(max(0.0, 1.0 - th * th));\n    // the threads along it throw a narrow bright band and a broad soft one; the threads across\n    // it, mostly hidden, a faint one of their own\n    float bh = dot(B, H);\n    float weft = pow(sqrt(max(0.0, 1.0 - bh * bh)), 24.0);\n    float shine = pow(sheen, 70.0) * 0.3 + pow(sheen, 9.0) * 0.08 + weft * 0.04;\n    col = uColor * (0.45 + 0.52 * wrap) + mix(uColor, vec3(1.0), 0.6) * shine * smoothstep(-0.15, 0.45, nl);\n    // its woven edge: a thread's width a shade deeper, just in from each side\n    col *= 1.0 - 0.06 * smoothstep(0.82, 0.9, abs(v));\n    col *= 1.0 - 0.1 * (1.0 - smoothstep(0.0, 0.03, abs(abs(v) - 0.86)));\n    col *= mix(1.0, 0.8, inner);\n  } else if (uKind < 1.5) {\n    // Gingham: five checks across, the same along. Where two coloured threads cross it's the\n    // full colour, where one crosses white it's half\n    float along = stripe(u * 2.5 + 0.25);\n    float across = stripe((v * 0.5 + 0.5) * 2.5 + 0.25);\n    col = mix(uAnd, uColor, (along + across) * 0.5);\n    // (gathered in folds where the knot draws it in)\n    float gather = clamp((1.0 - vUV.z) * 3.2, 0.0, 1.0);\n    float folds = sin(v * 6.3 + wave(u * 0.21 + 2.0, 0.71) * 5.0) + 0.5 * sin(v * 13.0 + 1.7);\n    float nl = dot(normalize(N + B * (v * 0.06 + folds * 0.26 * gather)), L);\n    float wrap = clamp(nl * 0.6 + 0.4, 0.0, 1.0);\n    // the weave shows as a fine grain\n    float grain = texture(uNoise, vec2(u * 0.31, v * 0.21 + 0.4)).g - 0.5;\n    col *= (0.5 + 0.56 * wrap) * (1.0 + grain * 0.07);\n    col *= 1.0 - 0.08 * smoothstep(0.86, 0.96, abs(v));\n    col *= mix(1.0, 0.82, inner);\n  } else {\n    // Twine: round, so lit round. Its two strands wind along it, each as long as the cord is\n    // wide and slanting across it, and it's narrower at the groove between one and the next.\n    // Jute takes up only the middle of its strip: what's to each side is where its hairs are.\n    bool jute = uKind > 2.5;\n    float core = jute ? 0.55 : 1.0;\n    float w = v / core;\n    float uc = u / core;\n    float wind = jute ? uc * 0.64 + w * 0.21 : uc * 0.5 + w * 0.25;\n    // (0 along the middle of a strand, 1 in the groove)\n    float groove = smoothstep(0.5, 1.0, abs(fract(wind * 2.0 + 0.5) - 0.5) * 2.0);\n    float rough = jute ? (texture(uNoise, vec2(uc * 0.021, 0.61)).r - 0.5) * 0.2 : 0.0;\n    float rim = 1.0 - 0.11 * groove + rough;\n    float inside = clamp((rim - abs(w)) / max(fwidth(w), 1e-4), 0.0, 1.0);\n    float a = clamp(w / rim, -1.0, 1.0) * 1.3;\n    vec3 Nr = normalize(N * cos(a) + B * sin(a));\n    float nl = dot(Nr, L);\n    float lit = (0.42 + 0.64 * clamp(nl * 0.6 + 0.4, 0.0, 1.0)) * (1.0 - 0.26 * groove);\n    // its fibres lie along each strand\n    float fibre = texture(uNoise, vec2(wind * 0.12, w * 0.011 + 0.3)).g - 0.5;\n    float cover = inside;\n    if (jute) {\n      col = mix(uColor, uAnd, clamp(0.18 * stripe(wind) + 0.3 + fibre * 1.0, 0.0, 1.0)) * lit;\n      // the hairs that stand off it: fine, lying this way and that along it, fewer further out\n      float h1 = texture(uNoise, vec2((uc + w * 0.4) * 0.0045, (w - uc * 0.4) * 0.036)).r;\n      float h2 = texture(uNoise, vec2((uc - w * 0.3) * 0.0045 + 0.37, (w + uc * 0.3) * 0.036 + 0.21)).b;\n      float hair = smoothstep(0.63, 0.72, max(h1, h2)) * (1.0 - smoothstep(0.9, 1.78, abs(w))) * 0.86;\n      cover = max(inside, hair);\n      col = mix(mix(uColor, vec3(1.0), 0.12) * 0.96, col, inside);\n    } else {\n      col = mix(uColor, uAnd, stripe(wind)) * lit * (1.0 + fibre * 0.14);\n    }\n    // a loose end has come apart: each fibre of it stops where it stops\n    float fray = 1.0 - vShade.w;\n    if (fray > 0.001) {\n      float stops = texture(uNoise, vec2(v * 0.045 + 0.13, 0.77)).r;\n      cover *= 1.0 - smoothstep(stops * 0.85, stops * 0.85 + 0.14, fray);\n    }\n    edge *= cover;\n  }\n  col *= vUV.z;\n  o = vec4(col * edge, edge) * uFade;\n}",
                    ["aCenter", "aSide", "aTan", "aUV"],
                  ),
                  box: z(
                    W,
                    "#version 300 es\nin vec2 aPos;\nuniform vec4 uView; // the middle of where the gift in hand lies, on the canvas, and pixels per gift width\nuniform vec2 uRes;\nuniform float uEye;\nuniform vec3 uCorner; // one corner of the face, in gift widths from there (z towards the eye)\nuniform vec3 uAcross; // from that corner, along the face\nuniform vec3 uDown; // and down it\nout vec2 vAt;\nvoid main() {\n  vAt = aPos;\n  vec3 q = uCorner + aPos.x * uAcross + aPos.y * uDown;\n  vec2 at = uView.xy + q.xy * (uEye / (uEye - q.z)) * uView.z;\n  gl_Position = vec4(at.x / uRes.x * 2.0 - 1.0, 1.0 - at.y / uRes.y * 2.0, 0.0, 1.0);\n}",
                    "#version 300 es\nprecision highp float;\nin vec2 vAt;\nuniform sampler2D uFace; // kept with its transparency multiplied in\nuniform vec2 uFrom; // the part of the picture that's on this face: where its corner is,\nuniform vec2 uAlong; // the way along it,\nuniform vec2 uOver; // and the way down it\nuniform float uFlip; // 1 for a picture the stage drew itself, which is kept bottom row first\nuniform float uKind; // 0 a picture; 1 the side of a bare book; 2 the stack's shadow on the table\nuniform vec3 uLit; // how bright the light leaves it; how much darker towards its foot; how dark just under its head. (For a shadow: how dark, and how far out it's fully that)\nuniform float uFade;\nout vec4 o;\nvoid main() {\n  if (uKind > 1.5) {\n    vec2 c = abs(vAt - 0.5) * 2.0;\n    float core = uLit.y > 0.0 ? uLit.y : 0.42;\n    float a = (1.0 - smoothstep(core, 1.0, c.x)) * (1.0 - smoothstep(core, 1.0, c.y)) * uLit.x * uFade;\n    o = vec4(vec3(0.235, 0.188, 0.14) * a, a);\n    return;\n  }\n  vec2 uv = uFrom + vAt.x * uAlong + vAt.y * uOver;\n  if (uFlip > 0.5) uv.y = 1.0 - uv.y;\n  vec4 col = texture(uFace, uv);\n  if (uKind > 0.5) {\n    // a bare book from the side: its boards at the top and the foot, in its cover's colour, and\n    // the edges of its pages between them\n    float pages = smoothstep(0.06, 0.1, vAt.y) * (1.0 - smoothstep(0.9, 0.94, vAt.y));\n    vec3 leaves = vec3(0.95, 0.92, 0.85) * (0.93 + 0.07 * sin(vAt.y * 150.0)) * (0.96 + 0.04 * sin(vAt.x * 37.0));\n    col = vec4(mix(col.rgb / max(col.a, 0.05) * 0.86, leaves, pages), 1.0);\n  }\n  // in shade just under the edge of what's on top of it, and a little darker towards its foot\n  float shade = uLit.x * (1.0 - uLit.y * vAt.y) * (1.0 - uLit.z * (1.0 - smoothstep(0.0, 0.3, vAt.y)));\n  o = vec4(col.rgb * shade, col.a) * uFade;\n}",
                    "aPos",
                  ),
                  flap: z(W, c, d, "aGrid"),
                  shade: z(
                    W,
                    "#version 300 es\nin vec2 aPos;\nout vec2 vUv;\nvoid main() {\n  vUv = aPos;\n  gl_Position = vec4(aPos * 2.0 - 1.0, 0.0, 1.0);\n}",
                    "#version 300 es\nprecision highp float;\nin vec2 vUv;\nuniform sampler2D uShade;\nuniform float uDim;\nout vec4 o;\nvoid main() {\n  float a = texture(uShade, vUv).a * uDim;\n  o = vec4(vec3(0.17, 0.07, 0.05) * a, a);\n}",
                    "aPos",
                  ),
                  ground: z(
                    W,
                    "#version 300 es\nin vec2 aPos;\nuniform vec4 uView;\nuniform vec2 uRes;\nuniform vec2 uCard;\nuniform float uGrow; // how large the gift is seen\nuniform vec2 uShift; // where its middle is from where the gift in hand lies, in gift widths\nuniform float uSpin; // how it's turned on the page\nout vec2 vAt; // the gift's own widths from its middle\nvoid main() {\n  vAt = (aPos - 0.5) * uCard * 2.2;\n  float c = cos(uSpin);\n  float s = sin(uSpin);\n  vec2 at = uView.xy + (mat2(c, s, -s, c) * vAt * uGrow + uShift) * uView.z;\n  gl_Position = vec4(at.x / uRes.x * 2.0 - 1.0, 1.0 - at.y / uRes.y * 2.0, 0.0, 1.0);\n}",
                    "#version 300 es\nprecision highp float;\nin vec2 vAt;\nuniform vec2 uCard;\nuniform float uRadius;\nuniform float uOff; // 0 lying on the page, 1 picked up off it\nuniform float uSpin;\nuniform float uDim;\nout vec4 o;\nfloat box(vec2 p, vec2 size, float r) {\n  vec2 q = abs(p) - (size - r);\n  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;\n}\n// the way a shadow falls on the page (down and a little right), as the turned gift sees it\nvec2 fall(vec2 d) {\n  float c = cos(uSpin);\n  float s = sin(uSpin);\n  return vec2(c * d.x + s * d.y, c * d.y - s * d.x);\n}\nvoid main() {\n  vec2 size = uCard * 0.5;\n  float r = uRadius;\n  float far = 1.0 + uOff * 0.9;\n  float touch = 0.2 * (1.0 - uOff * 0.7) * (1.0 - smoothstep(-0.004, 0.009, box(vAt, size, r)));\n  float near = 0.26 * (1.0 - smoothstep(-0.05 * far, 0.05 * far, box(vAt - fall(vec2(0.008, 0.026)) * far, size, r) + 0.02));\n  float wide = 0.22 * (1.0 - smoothstep(-0.1, 0.1 * far, box(vAt - fall(vec2(0.014, 0.056)) * far, size, r) + 0.04));\n  float a = (1.0 - (1.0 - touch) * (1.0 - near) * (1.0 - wide)) * uDim;\n  o = vec4(vec3(0.235, 0.188, 0.14) * a, a);\n}",
                    "aPos",
                  ),
                };
              } catch (e) {
                return (console.error(e), O.remove(), null == F || F(), null);
              }
              let H = window.matchMedia(
                "(prefers-reduced-motion: reduce)",
              ).matches;
              (W.disable(W.DEPTH_TEST),
                W.enable(W.BLEND),
                W.blendFunc(W.ONE, W.ONE_MINUS_SRC_ALPHA));
              let q = W.createVertexArray();
              (W.bindVertexArray(q),
                W.bindBuffer(W.ARRAY_BUFFER, W.createBuffer()),
                W.bufferData(
                  W.ARRAY_BUFFER,
                  new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]),
                  W.STATIC_DRAW,
                ),
                W.enableVertexAttribArray(0),
                W.vertexAttribPointer(0, 2, W.FLOAT, !1, 0, 0));
              let X = W.createVertexArray();
              W.bindVertexArray(X);
              let V = new Float32Array(1430);
              for (let e = 0, t = 0; e <= 10; e++)
                for (let n = 0; n <= 64; n++)
                  ((V[t++] = n / 64), (V[t++] = e / 10));
              let Y = new Uint16Array(3840);
              for (let e = 0, t = 0; e < 10; e++)
                for (let n = 0; n < 64; n++) {
                  let a = 65 * e + n,
                    o = a + 64 + 1;
                  (Y.set([a, a + 1, o, o, a + 1, o + 1], t), (t += 6));
                }
              (W.bindBuffer(W.ARRAY_BUFFER, W.createBuffer()),
                W.bufferData(W.ARRAY_BUFFER, V, W.STATIC_DRAW),
                W.enableVertexAttribArray(0),
                W.vertexAttribPointer(0, 2, W.FLOAT, !1, 0, 0),
                W.bindBuffer(W.ELEMENT_ARRAY_BUFFER, W.createBuffer()),
                W.bufferData(W.ELEMENT_ARRAY_BUFFER, Y, W.STATIC_DRAW),
                W.bindVertexArray(null));
              let j = W.createVertexArray(),
                Q = W.createBuffer();
              for (let [e, [t, n]] of (W.bindVertexArray(j),
              W.bindBuffer(W.ARRAY_BUFFER, Q),
              [
                [0, 3],
                [3, 3],
                [6, 3],
                [9, 4],
              ].entries()))
                (W.enableVertexAttribArray(e),
                  W.vertexAttribPointer(e, n, W.FLOAT, !1, 4 * r.HE, 4 * t));
              W.bindVertexArray(null);
              let K = (e, t, n) => {
                  (W.bindTexture(W.TEXTURE_2D, e),
                    W.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !!n),
                    W.texImage2D(
                      W.TEXTURE_2D,
                      0,
                      W.RGBA,
                      W.RGBA,
                      W.UNSIGNED_BYTE,
                      t,
                    ),
                    W.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !1));
                },
                Z = W.getExtension("EXT_texture_filter_anisotropic"),
                J = function (e) {
                  let {
                      mips: t = !1,
                      repeat: n = !1,
                      premultiplied: a = !1,
                    } = arguments.length > 1 && void 0 !== arguments[1]
                      ? arguments[1]
                      : {},
                    o = W.createTexture();
                  K(o, e, a);
                  let r = n ? W.REPEAT : W.CLAMP_TO_EDGE;
                  return (
                    W.texParameteri(W.TEXTURE_2D, W.TEXTURE_WRAP_S, r),
                    W.texParameteri(W.TEXTURE_2D, W.TEXTURE_WRAP_T, r),
                    W.texParameteri(
                      W.TEXTURE_2D,
                      W.TEXTURE_MAG_FILTER,
                      W.LINEAR,
                    ),
                    W.texParameteri(
                      W.TEXTURE_2D,
                      W.TEXTURE_MIN_FILTER,
                      t ? W.LINEAR_MIPMAP_LINEAR : W.LINEAR,
                    ),
                    t &&
                      (W.generateMipmap(W.TEXTURE_2D),
                      Z &&
                        W.texParameterf(
                          W.TEXTURE_2D,
                          Z.TEXTURE_MAX_ANISOTROPY_EXT,
                          4,
                        )),
                    o
                  );
                },
                $ = function (e, t) {
                  let { mips: n = !1, premultiplied: a = !1 } =
                    arguments.length > 2 && void 0 !== arguments[2]
                      ? arguments[2]
                      : {};
                  (K(e, t, a), n && W.generateMipmap(W.TEXTURE_2D));
                },
                ee = _(256, 256);
              {
                let e = ee.ctx.createImageData(256, 256),
                  t = A(7);
                for (let n = 0; n < e.data.length; n++) e.data[n] = 256 * t();
                ee.ctx.putImageData(e, 0, 0);
              }
              let et = J(ee.ctx.getImageData(0, 0, 256, 256), { repeat: !0 }),
                en = J(new ImageData(1, 1)),
                ea = {
                  tex: W.createTexture(),
                  fbo: W.createFramebuffer(),
                  w: 0,
                  h: 0,
                };
              for (let [e, t] of (W.bindTexture(W.TEXTURE_2D, ea.tex),
              [
                [W.TEXTURE_WRAP_S, W.CLAMP_TO_EDGE],
                [W.TEXTURE_WRAP_T, W.CLAMP_TO_EDGE],
                [W.TEXTURE_MAG_FILTER, W.LINEAR],
                [W.TEXTURE_MIN_FILTER, W.LINEAR],
              ]))
                W.texParameteri(W.TEXTURE_2D, e, t);
              let eo = {
                  dpr: 1,
                  w: 1,
                  h: 1,
                  x: 0,
                  y: 0,
                  wide: 1,
                  left: 0,
                  top: 0,
                  css: 1,
                  tall: 1.5,
                  room: 1.6,
                },
                er = null,
                el = [],
                ei = null,
                eu = null,
                es = null,
                ef = 0,
                eh = null,
                ec = !1,
                ed = !1,
                ep = { x: 0, to: 0 },
                em = -1,
                ev = {
                  t: 1,
                  to: 1,
                  first: "R",
                  pull: null,
                  way: [0.6, 0.8],
                  pop: 0,
                  nudge: 0,
                  drawn: "",
                  layers: [],
                },
                eg = new Map(),
                ew = [],
                eb = { on: !1, coming: !1 },
                ex = { x: 0, to: 0 },
                ey = new Map(),
                eM = 0,
                eT = null,
                ek = window.matchMedia("(hover: hover)").matches,
                eR = null,
                eS = { x: 0, y: 0, tx: 0, ty: 0 },
                eE = (e) => {
                  e !== eR && ((eR = e), null == G || G(e), tx());
                },
                eP = null,
                eA = 1,
                eC = 0,
                eI = 0,
                ez = 0,
                e_ = !1,
                eL = { ready: !1, tied: !1, torn: !1, open: !1, pulling: !1 },
                eU = (e) => {
                  let t = { ...eL, ...e };
                  Object.keys(t).every((e) => t[e] === eL[e]) ||
                    ((eL = t), null == i || i(eL));
                },
                eF = () => !!(null == er ? void 0 : er.ribbon) && ev.t < 0.999;
              function eD(e) {
                W.deleteTexture(e.tex);
              }
              function eN(e) {
                for (let t of Object.values(e.tex)) t && W.deleteTexture(t);
              }
              function eG(e) {
                let t = (e.clientX - eo.left) / eo.css,
                  n = (e.clientY - eo.top) / (eo.css * er.tall);
                return {
                  x: t * er.W,
                  y: n * er.H,
                  u: t,
                  v: n,
                  on: t >= 0 && t <= 1 && n >= 0 && n <= 1,
                };
              }
              let eB = () =>
                  (o = er).openData ||
                  (o.openData = er.open.ctx.getImageData(
                    0,
                    0,
                    er.W,
                    er.H,
                  ).data),
                eO = (e, t) => e >= 0 && t >= 0 && e < er.W && t < er.H,
                eW = (e, t) =>
                  eO(e, t) && eB()[((0 | t) * er.W + (0 | e)) * 4 + 3] > 127;
              function eH(e) {
                let t = er.open.ctx;
                ((t.globalCompositeOperation = "source-over"),
                  t.clearRect(0, 0, er.W, er.H),
                  e && ((t.fillStyle = "#fff"), t.fillRect(0, 0, er.W, er.H)));
                let n = er.torn.ctx;
                ((n.globalCompositeOperation = "source-over"),
                  (n.fillStyle = "#000"),
                  n.fillRect(0, 0, er.W, er.H),
                  (er.dirty.open = er.dirty.torn = !0),
                  (er.openData = null));
              }
              let eq = (e, t, n) => {
                  let a = k((n - t.u0) / 2, 0, e.length - 1),
                    o = Math.min(Math.floor(a), e.length - 2);
                  return e[o] + (e[o + 1] - e[o]) * (a - o);
                },
                eX = (e, t, n) => [
                  (t - e.ox) * e.dx + (n - e.oy) * e.dy,
                  (t - e.ox) * e.nx + (n - e.oy) * e.ny,
                ],
                eV = (e) => {
                  let t = e.r * e.wrap,
                    n = Math.min(
                      e.over,
                      Math.max(Math.min(e.fold, e.torn) - e.u0 - t, 0),
                    ),
                    a =
                      n > 1
                        ? k(e.bend, (2.25 - e.wrap) / n, (3.08 - e.wrap) / n)
                        : 0;
                  return [
                    [t, 1 / e.r],
                    [e.over, a],
                    [e.r2 * e.turn, -1 / e.r2],
                    [1e6, a * Math.max(0, 1 - e.turn / 0.6)],
                  ];
                };
              function eY(e, t, n) {
                for (let a of el) {
                  if (a === n || a.fall) continue;
                  let [o, r] = eX(a, e, t);
                  if (
                    o > a.torn - 2 &&
                    o < a.torn + 12 &&
                    r > -eq(a.lo, a, o) - 3 &&
                    r < eq(a.hi, a, o) + 3
                  )
                    return !0;
                }
                return !1;
              }
              function ej(e, t, n) {
                let a = [],
                  o = (t, n) =>
                    a.push([
                      e.ox + e.dx * t + e.nx * n,
                      e.oy + e.dy * t + e.ny * n,
                    ]),
                  r = (t) => e.u0 + (Math.floor((t - e.u0) / 2 + 1e-6) + 1) * 2;
                for (let a = t; a < n; a = r(a)) o(a, eq(e.hi, e, a));
                o(n, eq(e.hi, e, n));
                let l = [];
                for (let e = t; e < n; e = r(e)) l.push(e);
                o(n, -eq(e.lo, e, n));
                for (let t = l.length - 1; t >= 0; t--)
                  o(l[t], -eq(e.lo, e, l[t]));
                let i = a.length;
                if (t <= e.u0 + 1e-6) {
                  let n = -eq(e.lo, e, t),
                    a = eq(e.hi, e, t);
                  for (let r = n + 3; r < a - 3; r += 3)
                    o(t + 4 * e.end(r / 9) + 1.5 * e.end(r / 3.1 + 20), r);
                }
                return { pts: a, sides: i };
              }
              let eQ = function (e, t) {
                let n =
                    arguments.length > 2 && void 0 !== arguments[2]
                      ? arguments[2]
                      : 0,
                  a =
                    arguments.length > 3 && void 0 !== arguments[3]
                      ? arguments[3]
                      : t.length;
                (e.beginPath(), e.moveTo(t[n][0], t[n][1]));
                for (let o = n + 1; o < a; o++) e.lineTo(t[o][0], t[o][1]);
              };
              function eK(e, t, n) {
                let [a, o, r, l] = [1 / 0, 1 / 0, -1 / 0, -1 / 0];
                for (let [t, n] of e)
                  ((a = Math.min(a, t)),
                    (o = Math.min(o, n)),
                    (r = Math.max(r, t)),
                    (l = Math.max(l, n)));
                ((a = k(Math.floor(a) - 2, 0, er.W)),
                  (o = k(Math.floor(o) - 2, 0, er.H)));
                let i = k(Math.ceil(r) + 2, 0, er.W) - a,
                  u = k(Math.ceil(l) + 2, 0, er.H) - o;
                if (i <= 0 || u <= 0) return null;
                let s = er.scratch.ctx;
                for (let t of (s.save(),
                s.beginPath(),
                s.rect(a, o, i, u),
                s.clip(),
                (s.globalCompositeOperation = "source-over"),
                s.clearRect(a, o, i, u),
                (s.fillStyle = "#fff"),
                eQ(s, e),
                s.fill(),
                (s.globalCompositeOperation = "destination-out"),
                el)) {
                  if (t === n || t.fall) continue;
                  let e = t.torn - 2,
                    a = t.torn + 12,
                    o = (e, n) => [
                      t.ox + t.dx * e + t.nx * n,
                      t.oy + t.dy * e + t.ny * n,
                    ];
                  (eQ(s, [
                    o(e, -eq(t.lo, t, e) - 3),
                    o(e, eq(t.hi, t, e) + 3),
                    o(a, eq(t.hi, t, a) + 3),
                    o(a, -eq(t.lo, t, a) - 3),
                  ]),
                    s.fill());
                }
                return (
                  t &&
                    ((s.globalCompositeOperation = "destination-out"),
                    s.drawImage(er.before.canvas, 0, 0)),
                  s.restore(),
                  [a, o, i, u]
                );
              }
              function eZ(e, t) {
                let n = e.torn;
                if (t <= n) return;
                e.torn = t;
                let a = eK(ej(e, Math.max(e.u0, n - 2), t).pts, !0, e);
                if (a) {
                  let [t, n, o, r] = a;
                  (e.piece.ctx.drawImage(
                    er.scratch.canvas,
                    t,
                    n,
                    o,
                    r,
                    t - e.box.x,
                    n - e.box.y,
                    o,
                    r,
                  ),
                    (e.dirty = !0),
                    (e.data = null));
                }
                let o = t - 3,
                  r = Math.max(e.u0, n - 3 - 2);
                if (o <= r) return;
                let { pts: l, sides: i } = ej(e, r, o),
                  u = eK(l, !1, e);
                if (u) {
                  let [e, t, n, a] = u;
                  (er.open.ctx.drawImage(
                    er.scratch.canvas,
                    e,
                    t,
                    n,
                    a,
                    e,
                    t,
                    n,
                    a,
                  ),
                    (er.dirty.open = !0),
                    (er.openData = null));
                }
                let [s, f, h, c] = [1 / 0, 1 / 0, -1 / 0, -1 / 0];
                for (let [e, t] of l)
                  ((s = Math.min(s, e)),
                    (f = Math.min(f, t)),
                    (h = Math.max(h, e)),
                    (c = Math.max(c, t)));
                ((s = k(Math.floor(s) - 20, 0, er.W)),
                  (f = k(Math.floor(f) - 20, 0, er.H)));
                let d = k(Math.ceil(h) + 20, 0, er.W) - s,
                  p = k(Math.ceil(c) + 20, 0, er.H) - f;
                if (d > 0 && p > 0) {
                  let e = er.scratch.ctx,
                    t = Math.floor(i / 2);
                  for (let [n, a] of (e.save(),
                  e.beginPath(),
                  e.rect(s, f, d, p),
                  e.clip(),
                  (e.globalCompositeOperation = "source-over"),
                  e.clearRect(s, f, d, p),
                  (e.lineJoin = "round"),
                  (e.lineCap = "round"),
                  [
                    [36, 42],
                    [30, 85],
                    [24, 128],
                    [18, 170],
                    [12, 213],
                    [6, 255],
                  ]))
                    ((e.lineWidth = n),
                      (e.strokeStyle = "rgb(".concat(a, ",0,0)")),
                      eQ(e, l, 0, t),
                      e.stroke(),
                      eQ(e, l, t, i),
                      e.stroke(),
                      l.length > i + 1 && (eQ(e, l, i), e.stroke()));
                  ((e.globalCompositeOperation = "destination-out"),
                    e.drawImage(er.before.canvas, 0, 0),
                    e.restore());
                  let n = er.torn.ctx;
                  ((n.globalCompositeOperation = "lighten"),
                    n.drawImage(er.scratch.canvas, s, f, d, p, s, f, d, p));
                }
                er.dirty.torn = !0;
              }
              function eJ(e, t, n) {
                for (let a = 0; a < n; a++) {
                  let n = e.x - t.x * a,
                    o = e.y - t.y * a;
                  if (!eO(n, o) || eW(n, o))
                    return a ? { x: n + t.x, y: o + t.y } : null;
                }
                return null;
              }
              function e$(e, t) {
                ((e.held = !0), (el = el.filter((t) => t !== e).concat(e)));
                let n = er.before.ctx;
                return (
                  n.clearRect(0, 0, er.W, er.H),
                  n.drawImage(er.open.canvas, 0, 0),
                  { flap: e, grab: t }
                );
              }
              function e0(e, t, n, a) {
                let o = (function (e) {
                  for (let t of el) {
                    if (t.fall) continue;
                    let [n, a] = eX(t, e.x, e.y);
                    if (
                      n > t.torn - 3 - 5 &&
                      n < t.torn + 5 &&
                      a > -eq(t.lo, t, n) - 2 &&
                      a < eq(t.hi, t, n) + 2
                    )
                      return t;
                  }
                  return null;
                })(e);
                if (o)
                  return o.dx * t.x + o.dy * t.y > 0.25 && o.torn < o.max - 2
                    ? e$(o, o.torn)
                    : null;
                let r = (function (e, t, n) {
                  let a =
                      arguments.length > 3 && void 0 !== arguments[3]
                        ? arguments[3]
                        : 1,
                    o = A(7919 * eA++ + er.salt),
                    r = -t.y,
                    l = t.x;
                  for (let i of [1, 0.7]) {
                    let u = er.unit * (0.105 + 0.05 * o()) * i * a,
                      s = -Math.min(0.55 * u, 24),
                      f = Math.ceil((1400 - s) / 2) + 2,
                      h = () => {
                        let [e, t, a, r] = [C(o), C(o), C(o), C(o)],
                          l = u * (0.82 + 0.36 * o()),
                          i = -0.06 + 0.26 * o(),
                          h = new Float32Array(f);
                        for (let o = 0; o < f; o++) {
                          let f = s + 2 * o,
                            c = Math.max(f, 0),
                            d = 0.3 + Math.min(1, c / 70),
                            p =
                              0.3 * u * e(f / 64) * d +
                              6.5 * Math.tanh(3.5 * t(f / 29)) * d +
                              4 * a(f / 13) +
                              1.6 * r(f / 3.7),
                            m = Math.max(5, l + Math.min(i * c, 0.9 * u) + p);
                          h[o] = n
                            ? Math.max(3.5, m * (0.07 + 0.93 * R(0, 96, f - s)))
                            : m;
                        }
                        return h;
                      },
                      c = {
                        ox: e.x,
                        oy: e.y,
                        dx: t.x,
                        dy: t.y,
                        nx: r,
                        ny: l,
                        u0: s,
                        hi: h(),
                        lo: h(),
                      },
                      d = 0,
                      p = [!1, !1, !1, !1];
                    e: for (let n = 0; n < 1400; n += 2) {
                      let a = e.x + t.x * n,
                        o = e.y + t.y * n;
                      if (
                        !eO(a, o) ||
                        eY(a, o) ||
                        (n > 10 && eW(a + 5 * t.x, o + 5 * t.y))
                      )
                        break;
                      for (let [e, t] of [-0.9, -0.45, 0.45, 0.9].entries()) {
                        let i = t < 0 ? t * eq(c.lo, c, n) : t * eq(c.hi, c, n),
                          u = a + r * i,
                          s = o + l * i;
                        if (eO(u, s) && !eY(u, s)) p[e] = !0;
                        else if (p[e] && !eW(u, s) && eO(u, s)) break e;
                      }
                      d = n;
                    }
                    if (d < 0.05 * er.unit) continue;
                    let v = Math.ceil((d - s) / 2) + 2;
                    ((c.hi = c.hi.subarray(0, v)),
                      (c.lo = c.lo.subarray(0, v)),
                      (c.max = d),
                      (c.wide = Math.max(...c.hi, ...c.lo) + 8));
                    let [g, w, b, x] = [1 / 0, 1 / 0, -1 / 0, -1 / 0];
                    for (let [n, a] of [
                      [s, -c.wide],
                      [s, c.wide],
                      [d, -c.wide],
                      [d, c.wide],
                    ]) {
                      let o = e.x + t.x * n + r * a,
                        i = e.y + t.y * n + l * a;
                      ((g = Math.min(g, o)),
                        (w = Math.min(w, i)),
                        (b = Math.max(b, o)),
                        (x = Math.max(x, i)));
                    }
                    return (
                      (c.box = {
                        x: (g = k(Math.floor(g), 0, er.W - 1)),
                        y: (w = k(Math.floor(w), 0, er.H - 1)),
                        w: k(Math.ceil(b), g + 1, er.W) - g,
                        h: k(Math.ceil(x), w + 1, er.H) - w,
                      }),
                      (c.piece = _(c.box.w, c.box.h, !0)),
                      (c.tex = J(c.piece.canvas)),
                      (c.dirty = !1),
                      (c.data = null),
                      (c.end = C(o)),
                      (c.torn = s),
                      (c.fold = s),
                      (c.r = m.r),
                      (c.wrap = m.wrap),
                      (c.wrapV = 0),
                      (c.bend = m.bend),
                      (c.lean = 0),
                      (c.over = 1e6),
                      (c.r2 = 12),
                      (c.turn = 0),
                      (c.held = !1),
                      (c.rest = null),
                      (c.fall = null),
                      (c.seed = o()),
                      c
                    );
                  }
                  return null;
                })(e, t, n, a);
                return r ? (el.push(r), e$(r, 0.5 * r.u0)) : null;
              }
              function e1(e, t, n, a, o) {
                let r = 1 - Math.exp(-(18 * o));
                ((e.r += (m.r - e.r) * r),
                  (e.wrap += (m.wrap - e.wrap) * r),
                  (e.wrapV = 0),
                  (e.bend += (m.bend - e.bend) * r),
                  (e.turn += (0 - e.turn) * r),
                  e.turn < 0.01 && ((e.turn = 0), (e.over = 1e6)));
                let l = Math.min(
                  (function (e, t, n) {
                    if (t <= n) return Math.max(e.u0, n - 2 * (n - t));
                    let a = eV(e),
                      o = n,
                      r = t + 4 * e.r + 2;
                    for (let e = 0; e < 22; e++) {
                      let e = (o + r) / 2;
                      e + I(e - n, a)[0] > t ? (r = e) : (o = e);
                    }
                    return (o + r) / 2;
                  })(e, t, a),
                  e.max,
                );
                ((e.fold += (l - e.fold) * (1 - Math.exp(-o * (H ? 60 : 30)))),
                  (e.lean +=
                    (k(n / Math.max(70, e.fold - a + 40), -0.45, 0.45) -
                      e.lean) *
                    (1 - Math.exp(-(14 * o)))));
                let i = e.torn;
                return (
                  e.fold > e.torn &&
                    (eZ(e, e.fold), (eC -= o) <= 0 && ((eC = 0.18), e3())),
                  e.torn - i
                );
              }
              function e2(e, t, n) {
                if (e.fall) return;
                let a = Math.max(e.u0, e.torn - 3 - 4),
                  o = eK(ej(e, a, e.torn + 14).pts, !1, e);
                if (o) {
                  let [e, t, n, a] = o;
                  (er.open.ctx.drawImage(
                    er.scratch.canvas,
                    e,
                    t,
                    n,
                    a,
                    e,
                    t,
                    n,
                    a,
                  ),
                    (er.dirty.open = !0),
                    (er.openData = null));
                }
                let r = A(Math.round(1e6 * e.seed) + 3),
                  l = Math.min(e.fold, e.torn),
                  i = Math.max(0, l - e.u0),
                  u = e.ox + e.dx * (l - 0.3 * i),
                  s = e.oy + e.dy * (l - 0.3 * i),
                  f = Math.hypot(t, n),
                  [h, c] = f > 1 ? [t / f, n / f] : [e.dx, e.dy],
                  d = h > 0.001 ? (er.W - u) / h : h < -0.001 ? -u / h : 1 / 0,
                  p = c > 0.001 ? (er.H - s) / c : c < -0.001 ? -s / c : 1 / 0,
                  m = d < p,
                  v = k(Math.min(d, p), 0, er.W + er.H),
                  g = !m && c > 0,
                  w = (m || g ? Math.PI / 2 : 0) - Math.atan2(e.dy, e.dx),
                  b = w - Math.PI * Math.round(w / Math.PI) + (r() - 0.5) * 0.3,
                  x = 0.62 * e.wide + 8 + 26 * r(),
                  y = (r() - 0.5) * 90,
                  M = m
                    ? [u + h * v + Math.sign(h) * x, s + c * v + y]
                    : g
                      ? [
                          u < er.W / 2 ? -x : er.W + x,
                          k(s + y, 0.25 * er.H, 0.8 * er.H),
                        ]
                      : [u + h * v + y, s + c * v + Math.sign(c) * x],
                  [T, R] = [Math.cos(b), Math.sin(b)],
                  S = [e.dx * i * 0.75, e.dy * i * 0.75],
                  E = [
                    M[0] - (T * S[0] - R * S[1]),
                    M[1] - (R * S[0] + T * S[1]),
                  ];
                ((e.held = !1),
                  (e.rest = null),
                  (e.fall = {
                    t: 0,
                    time: 0.5 + 0.25 * r(),
                    x: 0,
                    y: 0,
                    by: 0,
                    to: [E[0] - u, E[1] - s],
                    turn: b,
                    up: r() > 0.3,
                    px: u,
                    py: s,
                  }));
                let P = el.filter((e) => e.fall);
                P.length > 22 &&
                  ((el = el.filter((e) => e !== P[0])), eD(P[0]));
              }
              function e5(e) {
                let t =
                    arguments.length > 1 && void 0 !== arguments[1]
                      ? arguments[1]
                      : 0,
                  n =
                    arguments.length > 2 && void 0 !== arguments[2]
                      ? arguments[2]
                      : 0;
                if (
                  (null == L || L({ size: (e.torn - e.u0) / er.unit }),
                  e.max - e.torn < 22)
                ) {
                  eZ(e, e.max);
                  let a = Math.hypot(t, n),
                    o = a > 1 ? Math.min(1, 1500 / a) : 0;
                  (e2(e, 420 * e.dx + t * o * 0.6, 420 * e.dy + n * o * 0.6),
                    e3());
                  return;
                }
                let a = A(Math.round(1e6 * e.seed) + Math.round(e.torn)),
                  o = e.torn - e.u0,
                  r = o > 0.27 * er.unit;
                ((e.rest = {
                  r: 8 + 8 * a(),
                  wrap: 2.42 + 0.45 * a(),
                  bend: 0.003 + 0.012 * a(),
                  lean: (a() - 0.5) * 0.2,
                  turn: r ? 2.7 + 0.45 * a() : 0,
                }),
                  r &&
                    0 === e.turn &&
                    ((e.over = o * (0.3 + 0.16 * a())), (e.r2 = 10 + 9 * a())),
                  (e.held = !1),
                  (e.wrapV = 0),
                  e3(),
                  e.data ||
                    (e.data = e.piece.ctx.getImageData(
                      0,
                      0,
                      e.box.w,
                      e.box.h,
                    ).data));
                let l = 0;
                for (let t = 3; t < e.data.length; t += 4)
                  e.data[t] > 127 && l++;
                l < 0.004 * er.area &&
                  ((el = el.filter((t) => t !== e)), eD(e));
              }
              function e3() {
                let { W: e, H: t } = er,
                  n = eB(),
                  a = e >> 1,
                  o = t >> 1,
                  r = new Uint8Array(a * o),
                  l = [];
                for (let t = 0; t < o; t++)
                  for (let i = 0; i < a; i++) {
                    if (n[(2 * t * e + 2 * i) * 4 + 3] > 127) continue;
                    let u = 0 === i || 0 === t || i === a - 1 || t === o - 1;
                    ((r[t * a + i] = u ? 2 : 1), u && l.push(t * a + i));
                  }
                for (; l.length;) {
                  let e = l.pop(),
                    t = e % a;
                  (t > 0 && 1 === r[e - 1] && ((r[e - 1] = 2), l.push(e - 1)),
                    t < a - 1 &&
                      1 === r[e + 1] &&
                      ((r[e + 1] = 2), l.push(e + 1)),
                    e >= a && 1 === r[e - a] && ((r[e - a] = 2), l.push(e - a)),
                    e < a * (o - 1) &&
                      1 === r[e + a] &&
                      ((r[e + a] = 2), l.push(e + a)));
                }
                let i = er.open.ctx;
                ((i.globalCompositeOperation = "source-over"),
                  (i.fillStyle = "#fff"));
                let u = !1;
                for (let e = 0; e < r.length; e++)
                  1 === r[e] &&
                    (i.fillRect(
                      (e % a) * 2 - 1,
                      2 * Math.floor(e / a) - 1,
                      4,
                      4,
                    ),
                    (u = !0));
                if (u)
                  for (let e of ((er.dirty.open = !0),
                  (er.openData = null),
                  el)) {
                    if (e.held || e.fall) continue;
                    let t = e.ox + e.dx * (e.torn + 7),
                      n = e.oy + e.dy * (e.torn + 7);
                    (!eO(t, n) || eW(t, n)) &&
                      e2(e, 260 * e.dx, 260 * e.dy + 120);
                  }
              }
              function e4() {
                let e = eB(),
                  t = 0;
                for (let n = 3; n < e.length; n += 4) e[n] > 127 && t++;
                return t / er.area;
              }
              function e6(e) {
                if (!er || ei || eu || eh || eF()) return !1;
                let t = null;
                for (let n = 0; n < 4 && !t; n++) {
                  let n = (function () {
                    let { W: e, H: t } = er,
                      n = A(13 * eA + 3),
                      a = [];
                    for (let n = 8; n < t; n += 16)
                      for (let t = 8; t < e; t += 16)
                        eW(t, n) || a.push([t, n]);
                    if (!a.length) return null;
                    let o = null;
                    for (let e = 0; e < 36; e++) {
                      let [e, t] = a[Math.floor(n() * a.length)],
                        r = n() * v,
                        l = { x: Math.cos(r), y: Math.sin(r) },
                        i = eJ({ x: e, y: t }, l, 1400) || { x: e, y: t };
                      if (eY(i.x, i.y)) continue;
                      let u = 0;
                      for (
                        ;
                        u < 1400 &&
                        eO(i.x + l.x * u, i.y + l.y * u) &&
                        !eW(i.x + l.x * u, i.y + l.y * u) &&
                        !eY(i.x + l.x * u, i.y + l.y * u);
                      )
                        u += 6;
                      let s =
                        u *
                        (0.75 + 0.25 * Math.max(Math.abs(l.x), Math.abs(l.y)));
                      u > 30 &&
                        (!o || s > o.score) &&
                        (o = { g: i, d: l, score: s });
                    }
                    return o;
                  })();
                  if (!n) return !1;
                  ((t = e0(n.g, n.d, !1, e ? 1.5 : 1.15)), eA++);
                }
                if (!t) return !1;
                let n = t.flap,
                  a = A(31 * eA + 7);
                return (
                  (eu = {
                    flap: n,
                    t: 0,
                    time: H
                      ? 0.01
                      : e
                        ? 0.2 + (n.max - n.u0) / 3600
                        : 0.5 + (n.max - n.u0) / 2400,
                    reach: (n.max - n.u0) * 2 + 80,
                    sway: (a() - 0.5) * 60,
                  }),
                  eU({ pulling: !0, torn: !0 }),
                  tx(),
                  !0
                );
              }
              let e8 = (e) => ({
                a: R(0, 0.42, e),
                b: R(0.3, 0.68, e),
                c: k((e - 0.6) / 0.4, 0, 1),
              });
              function e7(e) {
                let { ribbon: t, tall: n } = er,
                  a = e.u - r.HM[0],
                  o = (e.v - r.HM[1]) * n;
                if (0.34 > Math.abs(a) && o > -0.24 && o < 0.5) return !0;
                let l = Math.max(0.05, 1.3 * t.wide);
                return Math.abs(o) < l || (t.cross && Math.abs(a) < l);
              }
              function e9(e, t) {
                ((ev.to = e), t && (ev.way = t), tx());
              }
              function te() {
                if ((eU({ pulling: !1 }), ed || es || ef > 0)) return;
                let e = e4();
                e > 0.965
                  ? tt()
                  : e > 0.66 &&
                    !eL.open &&
                    ((em = H ? -1 : 0), eU({ open: !0, torn: !0 }));
              }
              function tt() {
                for (let e of el) e.fall || e2(e, 300 * e.dx, 300 * e.dy);
                (eH(!0),
                  (ec = !1),
                  (ed = !0),
                  (ep.to = 1),
                  eL.open || (em = H ? -1 : 0),
                  eU({ open: !0, torn: !0, pulling: !1 }));
              }
              let tn = (e, t) => {
                  t.forEach((t, n) => {
                    let [a, o] = t;
                    (W.activeTexture(W.TEXTURE0 + n),
                      W.bindTexture(W.TEXTURE_2D, o),
                      W.uniform1i(e[a], n));
                  });
                },
                ta = (e, t, n, a) => (o) => {
                  (W.uniform4f(o.uView, ...e),
                    W.uniform2f(o.uRes, ...t),
                    W.uniform4f(o.uPlace, ...n),
                    W.uniform1f(o.uEye, 2.6),
                    W.uniform2f(o.uCard, 1, a));
                };
              function to(e, t, n) {
                let { p: a, u: o } = l.card;
                (W.useProgram(a),
                  t.common(o),
                  tn(o, [
                    ["uArt", e.art],
                    ["uUnder", e.under],
                    ["uOpen", e.open],
                    ["uTorn", e.torn],
                    ["uNoise", et],
                  ]),
                  W.uniform2f(o.uMask, ...e.mask),
                  W.uniform1f(o.uRadius, e.radius),
                  W.uniform1f(o.uMend, 1),
                  W.uniform1f(o.uClear, n.clear),
                  W.uniform1f(o.uWrap, n.wrap),
                  W.uniform1f(o.uShine, n.shine),
                  W.uniform1f(o.uDim, 1),
                  W.bindVertexArray(q),
                  W.drawArrays(W.TRIANGLE_STRIP, 0, 4));
              }
              function tr(e, t, n, a) {
                let o = r.HM[0],
                  i = r.HM[1] * e.tall,
                  u = e.ribbon.cloth,
                  s = l.ribbon,
                  f = (e) => {
                    (W.useProgram(s.p),
                      n.common(s.u),
                      W.uniform2f(s.u.uShift, ...a.shift),
                      W.uniform3f(s.u.uTwist, o, i, 0.12 * a.off + e),
                      W.uniform1f(s.u.uGrow, a.grow),
                      W.uniform1f(s.u.uThin, 0.0016),
                      W.uniform3f(s.u.uSoft, 0.0042, 0.62, 0.86),
                      W.uniform1f(s.u.uKind, u.kind),
                      W.uniform3f(
                        s.u.uColor,
                        u.rgb[0] / 255,
                        u.rgb[1] / 255,
                        u.rgb[2] / 255,
                      ),
                      W.uniform3f(
                        s.u.uAnd,
                        u.and[0] / 255,
                        u.and[1] / 255,
                        u.and[2] / 255,
                      ),
                      W.uniform1f(s.u.uDepth, 0.5),
                      W.uniform1f(s.u.uFade, a.fade),
                      W.activeTexture(W.TEXTURE0),
                      W.bindTexture(W.TEXTURE_2D, et),
                      W.uniform1i(s.u.uNoise, 0),
                      W.bindVertexArray(j));
                  },
                  h = !e.tag;
                for (let r of t) {
                  let t = "bands" === r.name ? 0 : a.shiver;
                  if (!h && "bands" !== r.name) {
                    h = !0;
                    let t = e.ribbon.tag.box,
                      { p: r, u } = l.layer;
                    (W.useProgram(r),
                      n.common(u),
                      W.uniform1f(u.uFade, a.fade),
                      W.uniform1f(u.uFlip, 0),
                      W.uniform2f(u.uShift, ...a.shift),
                      W.uniform1f(u.uGrow, a.grow),
                      W.uniform3f(u.uTwist, o, i, 0.12 * a.off + a.shiver),
                      W.uniform4f(u.uBox, o + t.x, i + t.y, t.w, t.h),
                      W.activeTexture(W.TEXTURE0),
                      W.bindTexture(W.TEXTURE_2D, e.tag),
                      W.uniform1i(u.uLayer, 0),
                      W.bindVertexArray(q),
                      W.drawArrays(W.TRIANGLE_STRIP, 0, 4));
                  }
                  for (let [e, a] of (W.bindFramebuffer(
                    W.FRAMEBUFFER,
                    n.shade.fbo,
                  ),
                  W.viewport(0, 0, n.shade.w, n.shade.h),
                  W.clear(W.COLOR_BUFFER_BIT),
                  W.blendEquation(W.MAX),
                  f(t),
                  W.uniform1f(s.u.uPass, 1),
                  r.strips))
                    W.drawArrays(W.TRIANGLE_STRIP, e, a);
                  for (let [e, a] of (W.blendEquation(W.FUNC_ADD),
                  W.bindFramebuffer(W.FRAMEBUFFER, n.fbo),
                  W.viewport(0, 0, n.w, n.h),
                  W.useProgram(l.shade.p),
                  W.activeTexture(W.TEXTURE4),
                  W.bindTexture(W.TEXTURE_2D, n.shade.tex),
                  W.uniform1i(l.shade.u.uShade, 4),
                  W.uniform1f(l.shade.u.uDim, 1),
                  W.bindVertexArray(q),
                  W.drawArrays(W.TRIANGLE_STRIP, 0, 4),
                  f(t),
                  W.uniform1f(s.u.uPass, 0),
                  r.strips))
                    W.drawArrays(W.TRIANGLE_STRIP, e, a);
                }
              }
              function tl(e, t) {
                let n = W.createTexture();
                for (let [a, o] of (W.bindTexture(W.TEXTURE_2D, n),
                W.texImage2D(
                  W.TEXTURE_2D,
                  0,
                  W.RGBA8,
                  e,
                  t,
                  0,
                  W.RGBA,
                  W.UNSIGNED_BYTE,
                  null,
                ),
                [
                  [W.TEXTURE_WRAP_S, W.CLAMP_TO_EDGE],
                  [W.TEXTURE_WRAP_T, W.CLAMP_TO_EDGE],
                  [W.TEXTURE_MAG_FILTER, W.LINEAR],
                  [W.TEXTURE_MIN_FILTER, W.LINEAR],
                ]))
                  W.texParameteri(W.TEXTURE_2D, a, o);
                let a = W.createFramebuffer();
                return (
                  W.bindFramebuffer(W.FRAMEBUFFER, a),
                  W.framebufferTexture2D(
                    W.FRAMEBUFFER,
                    W.COLOR_ATTACHMENT0,
                    W.TEXTURE_2D,
                    n,
                    0,
                  ),
                  { tex: n, fbo: a, w: e, h: t }
                );
              }
              function ti(e) {
                (W.deleteTexture(e.tex),
                  W.deleteTexture(e.side),
                  e.spine && e.spine !== e.under && W.deleteTexture(e.spine),
                  W.deleteTexture(e.under));
              }
              function tu() {
                let e = new Set(ew.map((e) => e.key));
                for (let [t, n] of eg) e.has(t) || (ti(n), eg.delete(t));
              }
              function ts() {
                let e = ew
                    .filter((e) => e.opened && !e.leaving)
                    .sort((e, t) => {
                      var n, a;
                      return (
                        (null != (n = ey.get(e.slot)) ? n : 0) -
                        (null != (a = ey.get(t.slot)) ? a : 0)
                      );
                    })
                    .map((e) => {
                      var t, n;
                      let a = eg.get(e.key),
                        o = y[e.slot % 5],
                        r =
                          null != (t = null == a ? void 0 : a.thick) ? t : 0.22,
                        l = P(M, 0.36, S(e.turned || 0));
                      return {
                        m: e,
                        grow: o,
                        wide: (r * Math.sin(l) + Math.cos(l)) * o,
                        room:
                          (0.35227423327508994 * r + 0.9358968236779348 - r) *
                          o,
                        tall:
                          (null != (n = null == a ? void 0 : a.tall)
                            ? n
                            : 1.5) * o,
                      };
                    }),
                  t =
                    e.reduce((e, t) => e + t.wide, 0) +
                    0.022 * Math.max(0, e.length - 1),
                  n =
                    e.reduce((e, t) => {
                      var n, a;
                      return (
                        e +
                        t.wide -
                        (t.wide -
                          (null !=
                          (a = null == (n = eg.get(t.m.key)) ? void 0 : n.thick)
                            ? a
                            : 0.22) *
                            t.grow)
                      );
                    }, 0) +
                    0.022 * Math.max(0, e.length - 1);
                return {
                  books: e,
                  wide: t,
                  fit: n + (ek ? Math.max(0, ...e.map((e) => e.room)) : 0),
                  tall: Math.max(0, ...e.map((e) => e.tall)),
                };
              }
              function tf() {
                let e =
                    arguments.length > 0 &&
                    void 0 !== arguments[0] &&
                    arguments[0],
                  t = e ? 0 : 0.5 * eS.x,
                  n = 1.24 + (e ? 0 : 0.13 * eS.y),
                  [a, o] = [Math.cos(n), Math.sin(n)],
                  [r, l] = [Math.cos(t), Math.sin(t)];
                return ew
                  .filter((e) => !e.opened)
                  .map((e) => {
                    var i, u, s;
                    let [f, h] = w[e.slot % 5],
                      [c, d] = [f * r - h * l, f * l + h * r],
                      p = null != (u = e.z) ? u : 0;
                    return {
                      m: e,
                      x: c,
                      y: d * a - p * o,
                      z: d * o + p * a,
                      yaw: -1.14 + g[e.slot % 5] + t,
                      pitch: n,
                      size: b[e.slot % 5],
                      thick: x(e.slot),
                      tall:
                        null !=
                        (s = null == (i = eg.get(e.key)) ? void 0 : i.tall)
                          ? s
                          : 1.5,
                    };
                  });
              }
              function th() {
                let e =
                    arguments.length > 0 && void 0 !== arguments[0]
                      ? arguments[0]
                      : ts(),
                  [t, n] = [0.32479628443877623, 0.945783999449539],
                  [a, o, r, l] = [1 / 0, 1 / 0, -1 / 0, -1 / 0];
                for (let e of tf(!0)) {
                  if (e.m.leaving) continue;
                  let [i, u] = [Math.cos(e.yaw), Math.sin(e.yaw)];
                  for (let [s, f] of [
                    [-0.5, -e.tall / 2],
                    [0.5, -e.tall / 2],
                    [0.5, e.tall / 2],
                    [-0.5, e.tall / 2],
                  ]) {
                    let h = (s * i - f * u) * e.size,
                      c = (s * u + f * i) * e.size;
                    for (let i of [0, -e.thick * e.size]) {
                      let u = e.y + c * t - i * n;
                      ((a = Math.min(a, e.x + h)),
                        (r = Math.max(r, e.x + h)),
                        (o = Math.min(o, u)),
                        (l = Math.max(l, u)));
                    }
                  }
                }
                let i = a <= r,
                  u = e.books.length > 0,
                  s = Math.min(1.7, eo.room - 0.1),
                  f = eT ? { ...eT.stack } : { s: 1, x: 0, y: 0 };
                if (i) {
                  let e = Math.min(
                    1.05,
                    s / (r - a),
                    (u ? 0.5 * eo.tall : eo.tall + 0.04) / (l - o),
                  );
                  ((f.s = e),
                    (f.x = -((a + r) / 2) * e),
                    (f.y = (u ? 0.27 * eo.tall : 0) - ((o + l) / 2) * e));
                }
                let h = eT ? { ...eT.shelf } : { s: 0.4, x: 0, y: 0 };
                return (
                  u &&
                    ((h.x = 0),
                    i
                      ? ((h.s = Math.min(
                          0.56,
                          (0.44 * eo.tall) / e.tall,
                          s / e.fit,
                        )),
                        (h.y = -eo.tall / 2 - 0.02 + 0.44 * eo.tall))
                      : ((h.s = Math.min(
                          0.8,
                          (0.82 * eo.tall) / e.tall,
                          Math.min(2.4, eo.room - 0.12) / e.fit,
                        )),
                        (h.y = (e.tall * h.s) / 2 - 0.02))),
                  { stack: f, shelf: h }
                );
              }
              function tc() {
                if ("open" !== B() || eo.css * eo.room < 1e3) return 0;
                let e = (eo.room - 1) / 2 - 0.08;
                return e >= 0.7 ? Math.min(e, 1.3) : 0;
              }
              function td() {
                let e = eT || th(),
                  t = S(k(ex.x, 0, 1)),
                  n = tc(),
                  a = P(n ? k((n - 0.1) / 1.8, 0.3, 0.62) : 0.82, 1, t),
                  o = n ? 0 : P(1.25, 0, t),
                  r = n ? P(-(0.56 + n / 2), 0, t) : 0,
                  l = n ? 1 : R(0.05, 0.7, ex.x),
                  i = e.stack.s * a,
                  u = (e, t) => {
                    let n,
                      a = e.m.there < 1;
                    return {
                      ...e,
                      place: t,
                      pose: a
                        ? (function (e, t, n) {
                            let a =
                                n < 0.5
                                  ? 4 * n * n * n
                                  : 1 - Math.pow(-2 * n + 2, 3) / 2,
                              o = (n) => P(e[n], t[n], a);
                            return {
                              x: o("x"),
                              y: o("y"),
                              z: o("z") + 0.3 * Math.sin(Math.PI * a),
                              pitch: o("pitch"),
                              yaw: o("yaw"),
                              roll: o("roll"),
                              s: o("s"),
                            };
                          })(
                            {
                              x: 0,
                              y: (n = e.m.open) ? -0.012 : 0,
                              z: 0.085 * !!n,
                              pitch: 0,
                              yaw: 0,
                              roll: 0,
                              s: 1,
                            },
                            (e.m.leaving && e.m.from) || t,
                            e.m.there,
                          )
                        : t,
                      flying: a,
                      fade: a ? P(1, l, R(0.75, 1, e.m.there)) : l,
                    };
                  };
                return [
                  ...tf().map((t) =>
                    u(t, {
                      x: r + e.stack.x * a + t.x * i,
                      y: e.stack.y * a + o + t.y * i,
                      z: t.z * i - 0.02,
                      pitch: t.pitch,
                      yaw: t.yaw,
                      roll: 0,
                      s: i * t.size,
                    }),
                  ),
                  ...ew
                    .filter((e) => e.opened)
                    .map((t) => {
                      var n, l, i;
                      let s = eg.get(t.key),
                        f = y[t.slot % 5],
                        h = e.shelf.s * a * f,
                        [c, d] = [
                          null != (n = null == s ? void 0 : s.thick) ? n : 0.22,
                          null != (l = null == s ? void 0 : s.tall) ? l : 1.5,
                        ],
                        p = (null != (i = t.sx) ? i : 0) * e.shelf.s * a,
                        m = S(t.turned || 0),
                        v = P(M, 0.36, m),
                        [g, w] = [Math.cos(v), Math.sin(v)];
                      return u(
                        { m: t, thick: c, tall: d, shelved: !0 },
                        {
                          x: r + e.shelf.x + p + (0.5 * g + c * w) * h,
                          y: e.shelf.y * a + o - (d / 2) * h,
                          z: (0.06 * m - 0.5 * w) * h,
                          pitch: 0,
                          yaw: 0,
                          roll: v,
                          s: h,
                        },
                      );
                    }),
                ];
              }
              function tp(e, t, n) {
                let a =
                    arguments.length > 3 && void 0 !== arguments[3]
                      ? arguments[3]
                      : 1,
                  [o, r, l, i] = [
                    Math.cos(e.yaw),
                    Math.sin(e.yaw),
                    Math.cos(e.pitch),
                    Math.sin(e.pitch),
                  ],
                  [u, s] = [Math.cos(e.roll || 0), Math.sin(e.roll || 0)],
                  f = (e) => {
                    let [t, n, a] = e,
                      f = t * u + a * s,
                      h = a * u - t * s,
                      c = f * r + n * o;
                    return [f * o - n * r, c * l - h * i, c * i + h * l];
                  },
                  h = (t) => {
                    let n = f(t);
                    return [
                      e.x + n[0] * e.s,
                      e.y + n[1] * e.s,
                      e.z + n[2] * e.s,
                    ];
                  },
                  c = t / 2,
                  d = a / 2;
                return [
                  {
                    side: "top",
                    n: [0, 0, 1],
                    c: [-d, -c, 0],
                    a: [d, -c, 0],
                    d: [-d, c, 0],
                    from: [0, 0],
                    along: [1, 0],
                    over: [0, 1],
                  },
                  {
                    side: "front",
                    n: [0, 1, 0],
                    c: [-d, c, 0],
                    a: [d, c, 0],
                    d: [-d, c, -n],
                    from: [0, 1],
                    along: [1, 0],
                    over: [0, -n / t],
                  },
                  {
                    side: "right",
                    n: [1, 0, 0],
                    c: [d, c, 0],
                    a: [d, -c, 0],
                    d: [d, c, -n],
                    from: [1, 1],
                    along: [0, -1],
                    over: [-n, 0],
                  },
                  {
                    side: "left",
                    n: [-1, 0, 0],
                    c: [-d, -c, 0],
                    a: [-d, c, 0],
                    d: [-d, -c, -n],
                    from: [0, 0],
                    along: [0, 1],
                    over: [n, 0],
                  },
                  {
                    side: "back",
                    n: [0, -1, 0],
                    c: [d, -c, 0],
                    a: [-d, -c, 0],
                    d: [d, -c, -n],
                    from: [1, 0],
                    along: [-1, 0],
                    over: [0, n / t],
                  },
                ]
                  .map((e) => ({
                    ...e,
                    n: f(e.n),
                    c: h(e.c),
                    a: h(e.a),
                    d: h(e.d),
                  }))
                  .filter((e) => e.n[2] > 0.02);
              }
              function tm(e, t, n, a, o, r) {
                let {
                  from: l,
                  along: i,
                  over: u,
                  flip: s = 0,
                  kind: f = 0,
                  lit: h = [1, 0, 0],
                  fade: c = 1,
                } = r;
                (W.uniform3f(e.uCorner, ...t),
                  W.uniform3f(e.uAcross, n[0] - t[0], n[1] - t[1], n[2] - t[2]),
                  W.uniform3f(e.uDown, a[0] - t[0], a[1] - t[1], a[2] - t[2]),
                  W.uniform2f(e.uFrom, ...l),
                  W.uniform2f(e.uAlong, ...i),
                  W.uniform2f(e.uOver, ...u),
                  W.uniform1f(e.uFlip, s),
                  W.uniform1f(e.uKind, f),
                  W.uniform3f(e.uLit, ...h),
                  W.uniform1f(e.uFade, c),
                  W.bindTexture(W.TEXTURE_2D, o),
                  W.drawArrays(W.TRIANGLE_STRIP, 0, 4));
              }
              function tv(e) {
                if ((ex.x < 0.6 && !tc()) || !ew.length) return null;
                let t = [eo.left + eo.css / 2, eo.top + (eo.css * eo.tall) / 2],
                  n = (e) => {
                    let n = T / (T - e[2]);
                    return [t[0] + e[0] * n * eo.css, t[1] + e[1] * n * eo.css];
                  },
                  a = (t) => {
                    let n = 0;
                    for (let a = 0; a < t.length; a++) {
                      let [o, r] = t[a],
                        [l, i] = t[(a + 1) % t.length],
                        u =
                          (l - o) * (e.clientY - r) - (i - r) * (e.clientX - o);
                      if (!(1e-9 > Math.abs(u))) {
                        if (n && Math.sign(u) !== n) return !1;
                        n = Math.sign(u);
                      }
                    }
                    return !0;
                  };
                for (let e of td()
                  .filter((e) => !e.flying && eg.has(e.m.key))
                  .sort((e, t) => {
                    var n, a;
                    return (
                      (null != (n = t.m.z) ? n : 0) -
                      (null != (a = e.m.z) ? a : 0)
                    );
                  }))
                  for (let t of tp(e.pose, e.tall, e.thick)) {
                    let o = [
                      t.a[0] + t.d[0] - t.c[0],
                      t.a[1] + t.d[1] - t.c[1],
                      t.a[2] + t.d[2] - t.c[2],
                    ];
                    if (a([t.c, t.a, o, t.d].map(n))) return e.m;
                  }
                return null;
              }
              let tg = (e) => !!e.fall && e.fall.t >= 1;
              function tw(e, t) {
                if (!e.length) return;
                let { tex: n } = er,
                  { p: a, u: o } = l.flap;
                for (let r of (W.useProgram(a),
                t(o),
                tn(o, [
                  ["uArt", n.art],
                  ["uTorn", n.torn],
                  ["uNoise", et],
                ]),
                W.uniform2f(o.uMask, er.W, er.H),
                W.uniform1f(o.uMend, 1),
                W.uniform1f(o.uDim, 1),
                W.uniform3f(
                  o.uBack,
                  er.back[0] / 255,
                  er.back[1] / 255,
                  er.back[2] / 255,
                ),
                W.bindVertexArray(X),
                e)) {
                  if (r.torn - r.u0 < 0.5) continue;
                  (r.dirty && $(r.tex, r.piece.canvas),
                    (r.dirty = !1),
                    W.activeTexture(W.TEXTURE3),
                    W.bindTexture(W.TEXTURE_2D, r.tex),
                    W.uniform1i(o.uPiece, 3),
                    W.uniform4f(o.uBox, r.box.x, r.box.y, r.box.w, r.box.h),
                    W.uniform2f(o.uOrigin, r.ox, r.oy),
                    W.uniform2f(o.uDir, r.dx, r.dy),
                    W.uniform4f(o.uSpan, r.u0, r.torn, r.fold, r.wide));
                  let e = eV(r);
                  (W.uniform2fv(o.uCurve, e.flat()),
                    W.uniform1f(o.uLean, r.lean),
                    W.uniform1f(o.uSeed, r.seed),
                    W.uniform1f(o.uWide, r.wide),
                    W.uniform1f(o.uRoll, r.r),
                    W.uniform1f(o.uOver, e[0][0] + e[1][0]),
                    W.uniform1f(o.uGap, 2 * r.r2));
                  let t = r.fall;
                  (W.uniform2f(o.uDrop, t ? t.x : 0, t ? t.y : 0),
                    W.uniform2f(o.uPivot, t ? t.px : 0, t ? t.py : 0),
                    W.uniform1f(o.uSpin, t ? t.by : 0),
                    W.uniform1f(o.uFade, 1),
                    W.uniform1f(
                      o.uUp,
                      (null == t ? void 0 : t.up) ? R(0.15, 0.7, t.t) : 0,
                    ));
                  let n = (e) => {
                    (W.uniform1f(o.uPass, e),
                      W.drawElements(
                        W.TRIANGLES,
                        Y.length,
                        W.UNSIGNED_SHORT,
                        0,
                      ));
                  };
                  (n(0),
                    W.bindFramebuffer(W.FRAMEBUFFER, ea.fbo),
                    W.viewport(0, 0, ea.w, ea.h),
                    W.clear(W.COLOR_BUFFER_BIT),
                    W.blendEquation(W.MAX),
                    n(2),
                    W.blendEquation(W.FUNC_ADD),
                    W.bindFramebuffer(W.FRAMEBUFFER, null),
                    W.viewport(0, 0, eo.w, eo.h),
                    W.useProgram(l.shade.p),
                    W.activeTexture(W.TEXTURE4),
                    W.bindTexture(W.TEXTURE_2D, ea.tex),
                    W.uniform1i(l.shade.u.uShade, 4),
                    W.uniform1f(l.shade.u.uDim, 1),
                    W.bindVertexArray(q),
                    W.drawArrays(W.TRIANGLE_STRIP, 0, 4),
                    W.useProgram(a),
                    W.bindVertexArray(X),
                    n(1),
                    r.turn > 0 && (n(4), n(3)));
                }
              }
              function tb(t) {
                eI = 0;
                let n = Math.min(0.05, (t - ez) / 1e3);
                ez = t;
                let a = (function (t) {
                  var n;
                  let a = (function (e) {
                    let t = !1;
                    Math.abs(ex.to - ex.x) > 0.001
                      ? ((ex.x = H
                          ? ex.to
                          : ex.x + (ex.to - ex.x) * (1 - Math.exp(-(6 * e)))),
                        (t = !0))
                      : (ex.x = ex.to);
                    let n = 0;
                    for (let a of ew) {
                      a.leaving ||
                        a.opened ||
                        (null === a.z || H
                          ? (a.z = -n)
                          : Math.abs(a.z + n) > 1e-4 &&
                            ((a.z += (-n - a.z) * (1 - Math.exp(-(10 * e)))),
                            (t = !0)),
                        (n += x(a.slot) * b[a.slot % 5]));
                      let o = +!a.leaving;
                      a.there !== o &&
                        ((a.there = H
                          ? o
                          : k(
                              a.there + (o > a.there ? 1 : -1) * (e / 0.85),
                              0,
                              1,
                            )),
                        (t = !0));
                    }
                    for (let n of ew) {
                      let a = n.opened && !n.leaving && eR === n.slot ? 1 : 0;
                      (void 0 === n.turned && (n.turned = 0),
                        Math.abs(n.turned - a) > 0.001
                          ? ((n.turned = H
                              ? a
                              : n.turned +
                                (a - n.turned) * (1 - Math.exp(-(9 * e)))),
                            (t = !0))
                          : (n.turned = a));
                    }
                    for (let [n, a] of [
                      ["x", eb.on || H ? 0 : eS.tx],
                      ["y", eb.on || H ? 0 : eS.ty],
                    ])
                      Math.abs(eS[n] - a) > 0.001
                        ? ((eS[n] += (a - eS[n]) * (1 - Math.exp(-(5 * e)))),
                          (t = !0))
                        : (eS[n] = a);
                    let a = ts(),
                      o = -a.wide / 2;
                    for (let n of a.books)
                      (null === n.m.sx || void 0 === n.m.sx || H
                        ? (n.m.sx = o)
                        : Math.abs(n.m.sx - o) > 1e-4 &&
                          ((n.m.sx += (o - n.m.sx) * (1 - Math.exp(-(9 * e)))),
                          (t = !0)),
                        (o += n.wide + 0.022));
                    let r = th(a);
                    if (!eT || H || ex.x < 0.05) eT = r;
                    else {
                      let n = 1 - Math.exp(-(7 * e));
                      for (let e of ["stack", "shelf"])
                        for (let a of ["s", "x", "y"])
                          Math.abs(r[e][a] - eT[e][a]) > 1e-4
                            ? ((eT[e][a] += (r[e][a] - eT[e][a]) * n), (t = !0))
                            : (eT[e][a] = r[e][a]);
                    }
                    return (
                      ew.some((e) => e.leaving && e.there <= 0) &&
                        ((ew = ew.filter((e) => !(e.leaving && e.there <= 0))),
                        (eb.coming = !1),
                        tu(),
                        (t = !0)),
                      t
                    );
                  })(t);
                  if (!er || !eb.on || eb.coming) return a;
                  let o =
                    (function (e) {
                      if (!(null == er ? void 0 : er.ribbon)) return !1;
                      let t = !1;
                      if (
                        (ev.pop > 0 &&
                          ((ev.pop = Math.max(0, ev.pop - e / 0.42)), (t = !0)),
                        ev.nudge > 0 &&
                          ((ev.nudge = Math.max(0, ev.nudge - e / 0.5)),
                          (t = !0)),
                        (null == ei ? void 0 : ei.mode) !== "untie" &&
                          ev.t !== ev.to)
                      ) {
                        let n = H
                            ? 8
                            : ev.to > ev.t
                              ? ev.t < 0.6
                                ? 1.3
                                : 0.4
                              : 3,
                          a = ev.t;
                        ((ev.t =
                          ev.to > ev.t
                            ? Math.min(ev.to, ev.t + e * n)
                            : Math.max(ev.to, ev.t - e * n)),
                          0 === ev.t && (ev.pull = null),
                          ev.pull && ev.t > 0.5 && (ev.pull = null),
                          a < 0.999 &&
                            ev.t >= 0.999 &&
                            ((ev.left = !0),
                            eU({ tied: !1 }),
                            ec && (es = { n: 0, wait: 0.15 })),
                          (t = !0));
                      }
                      return (eU({ tied: eF() && ev.to < 0.5 }), t);
                    })(t) || a;
                  if (
                    (Math.abs(ep.to - ep.x) > 0.001
                      ? ((ep.x +=
                          (ep.to - ep.x) * (1 - Math.exp(-t * (H ? 30 : 5)))),
                        (o = !0))
                      : (ep.x = ep.to),
                    em >= 0 && ((em += t / 1.1) > 1.3 && (em = -1), (o = !0)),
                    eh)
                  )
                    return (
                      (eh.t += t),
                      (eh.t - eh.wait) / (H ? 0.01 : 0.85) >= 1 &&
                        (eH(!1),
                        (eh = null),
                        er.ribbon &&
                          ((ev.t = ev.to = 0),
                          (ev.pull = null),
                          (ev.drawn = ""),
                          (ev.pop = +!H)),
                        eU({
                          torn: !1,
                          open: !1,
                          tied: !!er.ribbon,
                          pulling: !1,
                        })),
                      !0
                    );
                  for (let e of el) {
                    let n = e.fall;
                    if (!n || n.t >= 1) continue;
                    n.t = Math.min(1, n.t + t / (H ? 0.01 : n.time));
                    let a = E(n.t);
                    ((n.x = n.to[0] * a),
                      (n.y = n.to[1] * a),
                      (n.by = n.turn * a),
                      (o = !0));
                  }
                  (null == ei ? void 0 : ei.mode) === "peel" &&
                    (ei.now = eG(ei.at));
                  let r = 0,
                    l = 0,
                    i = null;
                  if (null == ei ? void 0 : ei.flap) {
                    let n = ei.flap;
                    i = n;
                    let [a, u] = eX(n, ei.now.x, ei.now.y),
                      s = n.fold;
                    if (
                      ((r = e1(n, a, u - ei.side, ei.grab, t)),
                      (l = Math.abs(n.fold - s)),
                      (o = !0),
                      n.torn >= n.max - 0.75)
                    ) {
                      let t = ei.v || [0, 0];
                      ((ei = null),
                        delete e.dataset.pulling,
                        e5(n, t[0], t[1]),
                        te());
                    }
                  }
                  if (eu) {
                    eu.t += t;
                    let e = eu.flap;
                    i = e;
                    let n = k(eu.t / eu.time, 0, 1),
                      a = e.fold;
                    ((r = e1(
                      e,
                      e.u0 + S(n) * eu.reach,
                      eu.sway * Math.sin(3.1 * n),
                      0.5 * e.u0,
                      t,
                    )),
                      (l = Math.abs(e.fold - a)),
                      (o = !0),
                      (n >= 1 || e.torn >= e.max - 0.75) &&
                        (e5(e, 900 * e.dx, 900 * e.dy), (eu = null), te()));
                  }
                  let s = 1 / Math.max(t, 0.001) / er.unit;
                  for (let e of (null == u ||
                    u({
                      rate: r * s,
                      move: l * s,
                      wide: i ? (2 * i.wide) / er.unit : 0,
                      held: !!i,
                      pressure:
                        null != (n = null == ei ? void 0 : ei.pressure)
                          ? n
                          : null,
                    }),
                  es &&
                    !ei &&
                    !eu &&
                    ((o = !0),
                    (es.wait -= t),
                    es.wait <= 0 &&
                      (es.n < 9 && 0.93 > e4() && e6(!0)
                        ? (es.n++, (es.wait = 0.14))
                        : ((ef = Math.max(ef, 0.001)), (es = null)))),
                  ef > 0 &&
                    ef < 1 &&
                    ((o = !0),
                    (ef = Math.min(1, ef + t / (H ? 0.01 : 0.34))) >= 1 &&
                      tt()),
                  el))
                    !e.held &&
                      !e.fall &&
                      e.rest &&
                      (function (e, t) {
                        let n = 1 - Math.exp(-(11 * t));
                        if (
                          ((e.fold +=
                            (e.torn - e.fold) * (1 - Math.exp(-(15 * t)))),
                          (e.r += (e.rest.r - e.r) * n),
                          (e.bend += (e.rest.bend - e.bend) * n),
                          (e.lean += (e.rest.lean - e.lean) * n),
                          (e.turn +=
                            (e.rest.turn - e.turn) *
                            (1 - Math.exp(-t * (H ? 40 : 5.5)))),
                          H)
                        )
                          e.wrap += (e.rest.wrap - e.wrap) * n;
                        else
                          for (let n = 0; n < 2; n++)
                            ((e.wrapV +=
                              (-300 * (e.wrap - e.rest.wrap) - 12 * e.wrapV) *
                              (t / 2)),
                              (e.wrap += e.wrapV * (t / 2)));
                        return (
                          Math.abs(e.torn - e.fold) > 0.05 ||
                          Math.abs(e.wrap - e.rest.wrap) > 0.002 ||
                          Math.abs(e.wrapV) > 0.01 ||
                          Math.abs(e.r - e.rest.r) > 0.02 ||
                          Math.abs(e.lean - e.rest.lean) > 0.002 ||
                          Math.abs(e.turn - e.rest.turn) > 0.004
                        );
                      })(e, t) &&
                      (o = !0);
                  return o;
                })(n);
                (W.viewport(0, 0, eo.w, eo.h),
                  W.clearColor(0, 0, 0, 0),
                  W.clear(W.COLOR_BUFFER_BIT));
                let o = [eo.x + eo.wide / 2, eo.y + (eo.wide * eo.tall) / 2];
                (er &&
                  eb.on &&
                  !eb.coming &&
                  (function (e) {
                    let { tex: t, tall: n } = er;
                    (er.dirty.open && $(t.open, er.open.canvas),
                      er.dirty.torn && $(t.torn, er.torn.canvas),
                      (er.dirty.open = er.dirty.torn = !1));
                    let a = E(k(ep.x, 0, 1)),
                      o = [0, -0.012 * a, 0.085 * a, 1],
                      i = 2.6 / (2.6 - o[2]),
                      u = [e[0], e[1], eo.wide, 0],
                      s = ta(u, [eo.w, eo.h], o, n),
                      f = { fbo: null, w: eo.w, h: eo.h, shade: ea, common: s };
                    tw(el.filter(tg), ta(u, [eo.w, eo.h], [0, 0, 0, 1], n));
                    let { p: h, u: c } = l.ground;
                    if (
                      (W.useProgram(h),
                      W.uniform4f(
                        c.uView,
                        u[0],
                        u[1] + o[1] * eo.wide,
                        u[2],
                        0,
                      ),
                      W.uniform2f(c.uRes, eo.w, eo.h),
                      W.uniform2f(c.uCard, 1, n),
                      W.uniform1f(c.uRadius, er.radius),
                      W.uniform1f(c.uGrow, i),
                      W.uniform2f(c.uShift, 0, 0),
                      W.uniform1f(c.uSpin, 0),
                      W.uniform1f(c.uOff, a),
                      W.uniform1f(c.uDim, 1),
                      W.bindVertexArray(q),
                      W.drawArrays(W.TRIANGLE_STRIP, 0, 4),
                      to(
                        {
                          art: t.art,
                          under: t.under,
                          open: t.open,
                          torn: t.torn,
                          mask: [er.W, er.H],
                          radius: er.radius,
                        },
                        f,
                        {
                          clear: ef >= 1 ? 0 : ef,
                          wrap: eh ? k((eh.t - eh.wait) / 0.85, 0, 1) : -1,
                          shine: em,
                        },
                      ),
                      er.ribbon && (ev.t < 0.999 || ev.left) && !eh)
                    ) {
                      !(function () {
                        let { ribbon: e } = er,
                          { a: t, b: n, c: a } = e8(ev.t),
                          o = ev.pull && t < 1 ? ev.pull : null,
                          r = ""
                            .concat(t.toFixed(3), ":")
                            .concat(n.toFixed(3), ":")
                            .concat(a.toFixed(3), ":")
                            .concat(ev.first, ":")
                            .concat(
                              o
                                ? ""
                                    .concat(o[0].toFixed(3), ",")
                                    .concat(o[1].toFixed(3))
                                : "",
                            );
                        if (r === ev.drawn) return;
                        ev.drawn = r;
                        let l = e.build({
                          first: ev.first,
                          a: t,
                          b: n,
                          c: a,
                          pull: o,
                          way: ev.way,
                        });
                        ((ev.layers = l.layers),
                          W.bindBuffer(W.ARRAY_BUFFER, Q),
                          W.bufferData(W.ARRAY_BUFFER, l.data, W.DYNAMIC_DRAW));
                      })();
                      let e = e8(ev.t).c,
                        a =
                          e > 0
                            ? {
                                ...f,
                                common: ta(u, [eo.w, eo.h], [0, 0, 0, 1], n),
                              }
                            : f;
                      tr(
                        { ribbon: er.ribbon, tag: t.tag, tall: n },
                        ev.layers,
                        a,
                        {
                          shift: (function () {
                            let e = e8(ev.t).c;
                            if (e <= 0) return [0, 0];
                            let [t, n] = ev.way,
                              [a, o] = [r.HM[0], r.HM[1] * er.tall],
                              l =
                                (Math.min(
                                  t > 0.001
                                    ? (1 - a) / t
                                    : t < -0.001
                                      ? -a / t
                                      : 1 / 0,
                                  n > 0.001
                                    ? (er.tall - o) / n
                                    : n < -0.001
                                      ? -o / n
                                      : 1 / 0,
                                  2,
                                ) +
                                  0.14) *
                                S(R(0.35, 1, e));
                            return [t * l, n * l];
                          })(),
                          off: 0.6 * R(0.3, 1, e),
                          fade: 1 - 0.999 * R(0.6, 1, ev.pop),
                          grow: 1 + 0.05 * ev.pop * ev.pop,
                          shiver: 0.05 * ev.nudge * Math.sin(20 * ev.nudge),
                        },
                      );
                    }
                    tw(
                      el.filter((e) => !tg(e)),
                      s,
                    );
                  })(o),
                  (function (e) {
                    if (!ew.length) return;
                    let t = td().filter(
                      (e) => e.fade > 0.004 && eg.has(e.m.key),
                    );
                    if (!t.length) return;
                    let { p: n, u: a } = l.box;
                    (W.useProgram(n),
                      W.uniform4f(a.uView, e[0], e[1], eo.wide, 0),
                      W.uniform2f(a.uRes, eo.w, eo.h),
                      W.uniform1f(a.uEye, T),
                      W.activeTexture(W.TEXTURE0),
                      W.uniform1i(a.uFace, 0),
                      W.bindVertexArray(q));
                    let o = t
                        .filter((e) => !e.flying && !e.shelved)
                        .sort((e, t) => e.m.z - t.m.z),
                      r = t.filter((e) => !e.flying && e.shelved),
                      i = o[o.length - 1],
                      u = function (e, t, n, o, r) {
                        let l =
                            arguments.length > 5 && void 0 !== arguments[5]
                              ? arguments[5]
                              : 0,
                          i = tp(e, t, 0, n)[0];
                        i &&
                          tm(a, i.c, i.a, i.d, en, {
                            from: [0, 0],
                            along: [1, 0],
                            over: [0, 1],
                            kind: 2,
                            lit: [o, l, 0],
                            fade: r,
                          });
                      },
                      s = (e, t) => ({
                        ...e.pose,
                        x: e.pose.x + t * e.pose.s,
                        y:
                          e.pose.y +
                          (e.thick * Math.sin(e.pose.pitch) + 0.5 * t) *
                            e.pose.s,
                        z:
                          e.pose.z -
                          e.thick * Math.cos(e.pose.pitch) * e.pose.s,
                      });
                    if (o.length) {
                      let e = o[0];
                      u(s(e, 0.04), e.tall + 0.5, 1.5, 0.55, e.fade);
                    }
                    if (r.length) {
                      let e = Math.min(
                          ...r.map((e) => e.pose.x - e.thick * e.pose.s),
                        ),
                        t = Math.max(...r.map((e) => e.pose.x)),
                        n = Math.max(
                          ...r.map((e) => e.pose.y + (e.tall / 2) * e.pose.s),
                        ),
                        a = r[0].pose.s;
                      u(
                        {
                          x: (e + t) / 2 + 0.02 * a,
                          y: n + 0.008 * a,
                          z: 0,
                          pitch: 0,
                          yaw: 0,
                          roll: 0,
                          s: 1,
                        },
                        0.15 * a,
                        t - e + 0.42 * a,
                        0.6,
                        r[0].fade,
                      );
                    }
                    for (let e of [...o, ...r, ...t.filter((e) => e.flying)]) {
                      let t = eg.get(e.m.key),
                        n = e.m.opened,
                        r = n ? t.under : t.tex;
                      for (let l of (e.flying ||
                        e.shelved ||
                        e === o[0] ||
                        u(s(e, 0.03), t.tall + 0.1, 1.1, 0.44, e.fade, 0.8),
                      tp(e.pose, t.tall, e.thick).reverse()))
                        if ("top" === l.side) {
                          let t = !e.flying && !e.shelved && e !== i;
                          tm(a, l.c, l.a, l.d, r, {
                            from: l.from,
                            along: l.along,
                            over: l.over,
                            flip: +!n,
                            lit: [t ? 0.94 : 1, 0, 0],
                            fade: e.fade,
                          });
                        } else if (n && "left" === l.side)
                          tm(
                            a,
                            l.c,
                            l.a,
                            l.d,
                            (t.spine ||
                              (t.spine = t.paint
                                ? J(t.paint(), { mips: !0 })
                                : t.under),
                            t.spine),
                            {
                              from: [1, 0],
                              along: [0, 1],
                              over: [-1, 0],
                              lit: [0.9 + 0.1 * k(l.n[2], 0, 1), 0, 0],
                              fade: e.fade,
                            },
                          );
                        else {
                          let o = k(
                            0.62 +
                              0.5 *
                                (-0.55 * l.n[0] +
                                  -0.6 * l.n[1] +
                                  0.58 * l.n[2]),
                            0.56,
                            1,
                          );
                          tm(a, l.c, l.a, l.d, n ? t.under : t.side, {
                            from: l.from,
                            along: l.along,
                            over: l.over,
                            flip: +!n,
                            kind: +!!n,
                            lit: [
                              o,
                              0.16,
                              e.flying || e.shelved || e === i ? 0 : 0.22,
                            ],
                            fade: e.fade,
                          });
                        }
                    }
                  })(o),
                  a && (eI = requestAnimationFrame(tb)));
              }
              function tx() {
                eI ||
                  e_ ||
                  ((ez = performance.now()), (eI = requestAnimationFrame(tb)));
              }
              function ty() {
                let n = e.getBoundingClientRect(),
                  a = t.getBoundingClientRect();
                n.width &&
                  a.width &&
                  ((eo.dpr = Math.min(window.devicePixelRatio || 1, 2)),
                  (eo.w = Math.round(n.width * eo.dpr)),
                  (eo.h = Math.round(n.height * eo.dpr)),
                  (O.width !== eo.w || O.height !== eo.h) &&
                    ((O.width = eo.w),
                    (O.height = eo.h),
                    (ea.w = Math.ceil(eo.w / 2)),
                    (ea.h = Math.ceil(eo.h / 2)),
                    W.bindTexture(W.TEXTURE_2D, ea.tex),
                    W.texImage2D(
                      W.TEXTURE_2D,
                      0,
                      W.RGBA8,
                      ea.w,
                      ea.h,
                      0,
                      W.RGBA,
                      W.UNSIGNED_BYTE,
                      null,
                    ),
                    W.bindFramebuffer(W.FRAMEBUFFER, ea.fbo),
                    W.framebufferTexture2D(
                      W.FRAMEBUFFER,
                      W.COLOR_ATTACHMENT0,
                      W.TEXTURE_2D,
                      ea.tex,
                      0,
                    ),
                    W.bindFramebuffer(W.FRAMEBUFFER, null)),
                  (eo.left = a.left),
                  (eo.top = a.top),
                  (eo.css = a.width),
                  (eo.tall = a.height / a.width),
                  (eo.room = n.width / a.width),
                  (eo.x = (a.left - n.left) * eo.dpr),
                  (eo.y = (a.top - n.top) * eo.dpr),
                  (eo.wide = a.width * eo.dpr),
                  tx());
              }
              let tM = () => "arrange" === B(),
                tT = () => eu || eh || es || ef > 0 || eb.coming;
              function tk(t) {
                var n, a;
                if ("mouse" === t.pointerType && 0 !== t.button) return;
                if (!eb.on) {
                  let e = tv(t);
                  (eE(null), e && (null == N || N(e.slot)));
                  return;
                }
                if (!er || ei || eb.coming) return;
                if (tc() && !eu && !eh && !es && !(ef > 0 && ef < 1)) {
                  let e = tv(t);
                  if (e) {
                    null == N || N(e.slot);
                    return;
                  }
                }
                let o = eG(t);
                if (tM()) {
                  (null == D ? void 0 : D("down", o, t)) &&
                    ((ei = { id: t.pointerId, mode: "arrange" }),
                    (e.dataset.pulling = ""),
                    null == (a = e.setPointerCapture) ||
                      a.call(e, t.pointerId));
                  if (ei || !o.on) return;
                  // a l'editor: arrossegar sobre el paper (no sobre un adhesiu) ja comença a obrir el regal
                  e.dispatchEvent(new CustomEvent("regal-obre", { bubbles: !0 }));
                }
                if (!o.on || tT() || ed) return;
                let l = { clientX: t.clientX, clientY: t.clientY };
                // amb la cinta posada: si s'agafa el paper, la cinta es desfà sola i ja s'estripa
                eF() && ev.to <= 0.5 && !e7(o) && (null == U || U(), e9(1));
                if (eF() && ev.to <= 0.5) {
                  let n = o.u - r.HM[0],
                    a = (o.v - r.HM[1]) * er.tall;
                  ((ei = {
                    id: t.pointerId,
                    mode: "untie",
                    x0: t.clientX,
                    y0: t.clientY,
                    from: [n, a],
                    far: 0,
                    t0: ev.t,
                  }),
                    (ev.first = n < 0 ? "L" : "R"),
                    (ev.to = ev.t),
                    (e.dataset.pulling = ""));
                } else
                  ei = {
                    id: t.pointerId,
                    mode: "peel",
                    start: o,
                    now: o,
                    at: l,
                    flap: null,
                    pressure: "pen" === t.pointerType ? t.pressure : null,
                    v: [0, 0],
                    when: performance.now(),
                  };
                (null == (n = e.setPointerCapture) || n.call(e, t.pointerId),
                  tx());
              }
              function tR(t) {
                if (!eb.on) {
                  let n = tv(t);
                  n ? (e.dataset.over = "") : delete e.dataset.over;
                  let a = [
                    eo.left + eo.css / 2,
                    eo.top + (eo.css * eo.tall) / 2,
                  ];
                  ((eS.tx = k((t.clientX - a[0]) / (1.2 * eo.css), -1, 1)),
                    (eS.ty = k((t.clientY - a[1]) / (eo.css * eo.tall), -1, 1)),
                    eE(ek && (null == n ? void 0 : n.opened) ? n.slot : null),
                    tx());
                  return;
                }
                if (!er || eb.coming) return;
                let n = eG(t);
                if (!ei)
                  return void (tM()
                    ? (null == D ? void 0 : D("over", n, t))
                      ? (e.dataset.over = "")
                      : delete e.dataset.over
                    : (n.on && !ed && (!eF() || e7(n))) || (tc() && tv(t))
                      ? (e.dataset.over = "")
                      : delete e.dataset.over);
                if (t.pointerId === ei.id) {
                  if ("arrange" === ei.mode) {
                    null == D || D("move", n, t);
                    return;
                  }
                  if ("untie" === ei.mode) {
                    let e = (t.clientX - ei.x0) / eo.css,
                      n = (t.clientY - ei.y0) / eo.css,
                      a = Math.hypot(e, n);
                    if (((ei.far = Math.max(ei.far, a)), a > 0.012)) {
                      ei.way = [e / a, n / a];
                      let t = er.ribbon.tails[ev.first];
                      ev.pull = [t[0] + e, t[1] + n];
                    }
                    ev.t = ev.to = k(ei.t0 + (a / 0.42) * 0.6, 0, 0.6);
                  } else {
                    let a = performance.now(),
                      o = Math.max(1, a - ei.when) / 1e3;
                    ((ei.v = [
                      0.5 * ei.v[0] + ((n.x - ei.now.x) / o) * 0.5,
                      0.5 * ei.v[1] + ((n.y - ei.now.y) / o) * 0.5,
                    ]),
                      (ei.when = a),
                      (ei.at = { clientX: t.clientX, clientY: t.clientY }),
                      (ei.now = n),
                      "pen" === t.pointerType && (ei.pressure = t.pressure),
                      ei.flap ||
                        (function () {
                          let { start: t, now: n } = ei,
                            a = n.x - t.x,
                            o = n.y - t.y,
                            r = Math.hypot(a, o);
                          if (r < 6) return;
                          let l = { x: a / r, y: o / r },
                            i = null,
                            u = (function (e, t) {
                              for (let n = el.length - 1; n >= 0; n--) {
                                let a = el[n];
                                if (a.fall) continue;
                                let o = Math.min(a.fold, a.torn),
                                  r = o - a.u0;
                                if (r < 4) continue;
                                let [l, i] = eX(a, e, t),
                                  u = eV(a),
                                  s = null;
                                for (let e = 48; e >= 0; e--) {
                                  let t = (r * e) / 48,
                                    n = o + I(t, u)[0];
                                  if (
                                    s &&
                                    (s.at - l) * (n - l) <= 0 &&
                                    t > a.r
                                  ) {
                                    let e =
                                        1e-6 > Math.abs(s.at - n)
                                          ? 0
                                          : (s.at - l) / (s.at - n),
                                      r = s.s + (t - s.s) * e,
                                      u = o - r,
                                      f = i - a.lean * r;
                                    a.data ||
                                      (a.data = a.piece.ctx.getImageData(
                                        0,
                                        0,
                                        a.box.w,
                                        a.box.h,
                                      ).data);
                                    let h =
                                        Math.round(a.ox + a.dx * u + a.nx * f) -
                                        a.box.x,
                                      c =
                                        Math.round(a.oy + a.dy * u + a.ny * f) -
                                        a.box.y;
                                    if (
                                      h >= 0 &&
                                      c >= 0 &&
                                      h < a.box.w &&
                                      c < a.box.h &&
                                      a.data[(c * a.box.w + h) * 4 + 3] > 127
                                    )
                                      return { flap: a, grab: u };
                                    break;
                                  }
                                  s = { s: t, at: n };
                                }
                              }
                              return null;
                            })(t.x, t.y);
                          if (u) i = e$(u.flap, u.grab);
                          else if (eW(t.x, t.y)) {
                            let e = (function (e, t, n) {
                              for (let a = 0; a < n; a++) {
                                let n = e.x + t.x * a,
                                  o = e.y + t.y * a;
                                if (!eO(n, o)) break;
                                if (!eW(n, o)) return { x: n, y: o };
                              }
                              return null;
                            })(t, l, r + 3);
                            e && (i = e0(e, l, !1));
                          } else {
                            let e = eJ(t, l, 48);
                            i = e ? e0(e, l, !1) : e0(t, l, !0);
                          }
                          i &&
                            ((ei.flap = i.flap),
                            (ei.grab = i.grab),
                            (ei.side = eX(i.flap, n.x, n.y)[1]),
                            (e.dataset.pulling = ""),
                            eU({ pulling: !0, torn: !0 }));
                        })());
                  }
                  tx();
                }
              }
              function tS(t) {
                if (!ei || t.pointerId !== ei.id) return;
                let n = ei;
                if (
                  ((ei = null),
                  delete e.dataset.pulling,
                  tx(),
                  "arrange" === n.mode)
                ) {
                  null == D ||
                    D("pointercancel" === t.type ? "cancel" : "up", eG(t), t);
                  return;
                }
                if ("untie" === n.mode)
                  return void (n.far < 0.015 || ev.t > 0.2
                    ? (null == U || U(),
                      e9(1, n.way && n.far > 0.05 ? n.way : void 0))
                    : e9(0));
                if (!n.flap) return;
                let a = performance.now() - n.when > 90;
                (e5(n.flap, a ? 0 : n.v[0], a ? 0 : n.v[1]), te());
              }
              function tE() {
                (ei || delete e.dataset.over,
                  (eS.tx = eS.ty = 0),
                  eE(null),
                  tx());
              }
              (e.addEventListener("pointerdown", tk),
                e.addEventListener("pointermove", tR),
                e.addEventListener("pointerup", tS),
                e.addEventListener("pointercancel", tS),
                e.addEventListener("pointerleave", tE));
              let tP = new ResizeObserver(ty);
              for (let n of (tP.observe(e),
              tP.observe(t),
              (null == (a = t.parentElement) ? void 0 : a.children) || []))
                n !== t && tP.observe(n);
              ty();
              let tA = () => {
                (el.forEach(eD),
                  (el = []),
                  (ei = eu = es = eh = null),
                  (ef = 0),
                  (ec = !1),
                  (ed = !1),
                  (ev.left = !1),
                  (ep = { x: 0, to: 0 }),
                  (em = -1),
                  delete e.dataset.pulling);
              };
              return {
                replace(e) {
                  var t, n;
                  let {
                      wrap: a = !1,
                      label: o = "",
                      opened: r = !1,
                      key: l = "",
                      slot: i = 0,
                    } = arguments.length > 1 && void 0 !== arguments[1]
                      ? arguments[1]
                      : {},
                    [u, s] = e.size,
                    f = s / u,
                    h = Math.round(640 * f);
                  (ty(),
                    eb.on &&
                      er &&
                      er.slot !== i &&
                      (eP = { slot: er.slot, open: eL.open }),
                    tA());
                  let c = ew.find((e) => e.slot === i);
                  (!c || H || a
                    ? ((ew = ew.filter((e) => e !== c)), (eb.coming = !1))
                    : ((c.from =
                        null == (n = td().find((e) => e.m === c))
                          ? void 0
                          : n.place),
                      (c.leaving = !0),
                      (c.open = r),
                      (eb.coming = !0)),
                    (eb.on = !0),
                    (ex.to = 0));
                  let d = er;
                  ((er = {
                    gift: e,
                    key: l,
                    slot: i,
                    W: 640,
                    H: h,
                    tall: f,
                    radius: e.radius,
                    back: e.back,
                    ribbon: e.ribbon,
                    salt: 0 | e.salt,
                    unit: Math.sqrt(640 * h),
                    area: 640 * h,
                    open: _(640, h, !0),
                    torn: _(640, h),
                    scratch: _(640, h),
                    before: _(640, h),
                    openData: null,
                    tex: {
                      art: J(e.art, { mips: !0 }),
                      under: J(e.under, { mips: !0, premultiplied: !0 }),
                      tag: (null == (t = e.ribbon) ? void 0 : t.tag)
                        ? J(e.ribbon.tag.canvas, {
                            mips: !0,
                            premultiplied: !0,
                          })
                        : null,
                      open: null,
                      torn: null,
                    },
                    dirty: { open: !1, torn: !1 },
                  }),
                    eH((a && !H) || r),
                    (er.tex.open = J(er.open.canvas)),
                    (er.tex.torn = J(er.torn.canvas)),
                    (er.dirty.open = er.dirty.torn = !1),
                    d && eN(d),
                    (ev.pull = null),
                    (ev.drawn = ""),
                    (ev.nudge = 0),
                    (ev.pop = 0),
                    r
                      ? ((ev.t = ev.to = 1), (ed = !0), (ep = { x: 1, to: 1 }))
                      : a && !H
                        ? ((eh = { t: 0, wait: 0.5 }), (ev.t = ev.to = 1))
                        : (ev.t = ev.to = +!e.ribbon),
                    o && O.setAttribute("aria-label", o),
                    ty(),
                    tu(),
                    eU({
                      ready: !0,
                      tied: !!e.ribbon && !eh && !r,
                      torn: r,
                      open: r,
                      pulling: !1,
                    }),
                    tx());
                },
                pile(e) {
                  ty();
                  let t = new Set(e.map((e) => e.slot));
                  for (let n of ((ew = ew.filter(
                    (e) => e.leaving || t.has(e.slot),
                  )),
                  e)) {
                    eg.has(n.key) ||
                      eg.set(
                        n.key,
                        (function (e) {
                          var t, n;
                          let [a, o] = e.size,
                            r = o / a,
                            l = k(Math.round(eo.wide), 360, 1024),
                            i = Math.round(l * r),
                            u = tl(Math.ceil(l / 2), Math.ceil(i / 2)),
                            s = J(e.art),
                            f = e.paper ? J(e.paper) : s,
                            h = (null == (t = e.ribbon) ? void 0 : t.tag)
                              ? J(e.ribbon.tag.canvas, { premultiplied: !0 })
                              : null,
                            c = J(e.under, { mips: !0, premultiplied: !0 }),
                            d =
                              null == (n = e.ribbon)
                                ? void 0
                                : n.build({
                                    first: "R",
                                    a: 0,
                                    b: 0,
                                    pull: null,
                                  });
                          d &&
                            (W.bindBuffer(W.ARRAY_BUFFER, Q),
                            W.bufferData(
                              W.ARRAY_BUFFER,
                              d.data,
                              W.DYNAMIC_DRAW,
                            ),
                            (ev.drawn = ""));
                          let p = (t, n, a) => {
                              let o = tl(l, i);
                              (W.viewport(0, 0, l, i),
                                W.clearColor(0, 0, 0, 0),
                                W.clear(W.COLOR_BUFFER_BIT));
                              let s = {
                                fbo: o.fbo,
                                w: l,
                                h: i,
                                shade: u,
                                common: ta(
                                  [l / 2, i / 2, l, 0],
                                  [l, i],
                                  [0, 0, 0, 1],
                                  r,
                                ),
                              };
                              return (
                                to(
                                  {
                                    art: t,
                                    under: c,
                                    open: en,
                                    torn: en,
                                    mask: [1, 1],
                                    radius: e.radius,
                                  },
                                  s,
                                  { clear: 0, wrap: -1, shine: -1 },
                                ),
                                (null == n ? void 0 : n.length) &&
                                  tr(
                                    {
                                      ribbon: e.ribbon,
                                      tag: a ? h : null,
                                      tall: r,
                                    },
                                    n,
                                    s,
                                    {
                                      shift: [0, 0],
                                      off: 0,
                                      fade: 1,
                                      grow: 1,
                                      shiver: 0,
                                    },
                                  ),
                                W.deleteFramebuffer(o.fbo),
                                o.tex
                              );
                            },
                            m = p(s, null == d ? void 0 : d.layers, !0),
                            v = p(
                              f,
                              null == d
                                ? void 0
                                : d.layers.filter((e) => "bands" === e.name),
                              !1,
                            );
                          return (
                            W.bindFramebuffer(W.FRAMEBUFFER, null),
                            W.viewport(0, 0, eo.w, eo.h),
                            W.deleteTexture(s),
                            f !== s && W.deleteTexture(f),
                            h && W.deleteTexture(h),
                            W.deleteFramebuffer(u.fbo),
                            W.deleteTexture(u.tex),
                            {
                              tex: m,
                              side: v,
                              under: c,
                              tall: r,
                              radius: e.radius,
                              thick: e.thick || 0.22,
                              paint: e.spine,
                              spine: null,
                            }
                          );
                        })(n.gift),
                      );
                    let e = ew.find((e) => e.slot === n.slot);
                    if (!e) {
                      let t = eP && eP.slot === n.slot;
                      ((e = {
                        slot: n.slot,
                        z: null,
                        sx: null,
                        there: t && !H ? 0 : 1,
                        open: !!t && eP.open,
                        leaving: !1,
                      }),
                        ew.push(e));
                    }
                    (e.leaving && !eb.coming && (e.leaving = !1),
                      (e.key = n.key),
                      e.opened && !n.opened && (e.z = null),
                      (e.opened = !!n.opened),
                      e.opened
                        ? ey.has(e.slot) || ey.set(e.slot, ++eM)
                        : ey.delete(e.slot));
                  }
                  ((eP = null), ew.sort((e, t) => e.slot - t.slot));
                  let n = 0;
                  for (let e of ew)
                    e.leaving ||
                      e.opened ||
                      (null === e.z && e.there >= 1 && (e.z = -n),
                      (n += x(e.slot) * b[e.slot % 5]));
                  (tu(), eU({ ready: !0 }), tx());
                },
                away() {
                  (eb.on && er && (eP = { slot: er.slot, open: eL.open }),
                    tA(),
                    ei && (ei = null),
                    (eb.on = !1),
                    (eb.coming = !1),
                    ew.forEach((e) => (e.leaving = !1)),
                    (ex.to = 1),
                    eU({ pulling: !1 }),
                    tx());
                },
                paper(e, t) {
                  er &&
                    ($(er.tex.art, e, { mips: !0 }),
                    t && (er.back = t),
                    (er.gift = { ...er.gift, art: e }),
                    tx());
                },
                book(e) {
                  er &&
                    ($(er.tex.under, e, { mips: !0, premultiplied: !0 }),
                    (er.gift = { ...er.gift, under: e }),
                    tx());
                },
                ribbon(e) {
                  er &&
                    (er.tex.tag && W.deleteTexture(er.tex.tag),
                    (er.tex.tag = null),
                    (er.ribbon = e),
                    (er.gift = { ...er.gift, ribbon: e }),
                    (ev.pull = null),
                    (ev.drawn = ""),
                    e
                      ? (e.tag &&
                          (er.tex.tag = J(e.tag.canvas, {
                            mips: !0,
                            premultiplied: !0,
                          })),
                        eL.torn ||
                          eh ||
                          ((ev.t = ev.to = 0), (ev.pop = 0.6 * !H)))
                      : (ev.t = ev.to = 1),
                    eU({ tied: eF() }),
                    tx());
                },
                untie() {
                  er && eF() && !eh && (null == U || U(), e9(1));
                },
                tear() {
                  !er || ed || tT() || e6(!1);
                },
                unwrap() {
                  !er ||
                    ed ||
                    eh ||
                    ((ec = !0),
                    eF()
                      ? (null == U || U(), e9(1))
                      : es || 0 !== ef || (es = { n: 0, wait: 0 }),
                    tx());
                },
                fresh() {
                  if (!er || eh) return;
                  let e = eL.open;
                  if ((tA(), !e && !eL.torn)) {
                    (er.ribbon &&
                      ((ev.t = ev.to = 0),
                      (ev.pull = null),
                      (ev.drawn = ""),
                      (ev.pop = +!H)),
                      eU({ tied: !!er.ribbon, pulling: !1 }),
                      tx());
                    return;
                  }
                  (null == U || U(),
                    (ev.t = ev.to = 1),
                    eH(!0),
                    (eh = { t: 0, wait: 0.05 }),
                    eU({ pulling: !1 }),
                    tx());
                },
                destroy() {
                  var t;
                  ((e_ = !0),
                    cancelAnimationFrame(eI),
                    tP.disconnect(),
                    e.removeEventListener("pointerdown", tk),
                    e.removeEventListener("pointermove", tR),
                    e.removeEventListener("pointerup", tS),
                    e.removeEventListener("pointercancel", tS),
                    e.removeEventListener("pointerleave", tE),
                    el.forEach(eD),
                    er && eN(er),
                    eg.forEach(ti),
                    W.deleteTexture(et),
                    null == (t = W.getExtension("WEBGL_lose_context")) ||
                      t.loseContext(),
                    O.remove());
                },
              };
            })(B.current, n.current, {
              onState: (e) => {
                var t, n;
                return null == (t = (n = W.current).onState)
                  ? void 0
                  : t.call(n, e);
              },
              onRip: (e) => {
                var t, n;
                return null == (t = (n = W.current).onRip)
                  ? void 0
                  : t.call(n, e);
              },
              onLet: (e) => {
                var t, n;
                return null == (t = (n = W.current).onLet)
                  ? void 0
                  : t.call(n, e);
              },
              onMend: () => {
                var e, t;
                return null == (e = (t = W.current).onMend)
                  ? void 0
                  : e.call(t);
              },
              onFail: () => {
                var e, t;
                return null == (e = (t = W.current).onFail)
                  ? void 0
                  : e.call(t);
              },
              onArrange: function () {
                for (
                  var e, t, n = arguments.length, a = Array(n), o = 0;
                  o < n;
                  o++
                )
                  a[o] = arguments[o];
                return null == (e = (t = W.current).onArrange)
                  ? void 0
                  : e.call(t, ...a);
              },
              onPick: (e) => {
                var t, n;
                return null == (t = (n = W.current).onPick)
                  ? void 0
                  : t.call(n, e);
              },
              onLook: (e) => {
                var t, n;
                return null == (t = (n = W.current).onLook)
                  ? void 0
                  : t.call(n, e);
              },
              modeOf: () => W.current.mode,
            });
            return (
              (O.current = e),
              () => {
                (null == e || e.destroy(), (O.current = null));
              }
            );
          }, [n]),
          (0, o.useImperativeHandle)(
            t,
            () => ({
              replace: function () {
                for (
                  var e, t = arguments.length, n = Array(t), a = 0;
                  a < t;
                  a++
                )
                  n[a] = arguments[a];
                return null == (e = O.current) ? void 0 : e.replace(...n);
              },
              pile: function () {
                for (
                  var e, t = arguments.length, n = Array(t), a = 0;
                  a < t;
                  a++
                )
                  n[a] = arguments[a];
                return null == (e = O.current) ? void 0 : e.pile(...n);
              },
              away: () => {
                var e;
                return null == (e = O.current) ? void 0 : e.away();
              },
              paper: function () {
                for (
                  var e, t = arguments.length, n = Array(t), a = 0;
                  a < t;
                  a++
                )
                  n[a] = arguments[a];
                return null == (e = O.current) ? void 0 : e.paper(...n);
              },
              book: function () {
                for (
                  var e, t = arguments.length, n = Array(t), a = 0;
                  a < t;
                  a++
                )
                  n[a] = arguments[a];
                return null == (e = O.current) ? void 0 : e.book(...n);
              },
              ribbon: function () {
                for (
                  var e, t = arguments.length, n = Array(t), a = 0;
                  a < t;
                  a++
                )
                  n[a] = arguments[a];
                return null == (e = O.current) ? void 0 : e.ribbon(...n);
              },
              untie: () => {
                var e;
                return null == (e = O.current) ? void 0 : e.untie();
              },
              tear: () => {
                var e;
                return null == (e = O.current) ? void 0 : e.tear();
              },
              unwrap: () => {
                var e;
                return null == (e = O.current) ? void 0 : e.unwrap();
              },
              fresh: () => {
                var e;
                return null == (e = O.current) ? void 0 : e.fresh();
              },
            }),
            [],
          ),
          (0, a.jsx)("div", { ref: B, className: "gift-stage" })
        );
      });
    },
    7156: (e, t, n) => {
      n.d(t, {
        D3: () => u,
        Rm: () => f,
        YR: () => M,
        Z: () => c,
        _T: () => i,
        a_: () => y,
        b1: () => s,
        cz: () => h,
        hB: () => p,
        jf: () => T,
        os: () => l,
        pu: () => r,
        s0: () => a,
        s2: () => o,
        sE: () => x,
        uQ: () => b,
        w4: () => k,
      });
      let a = [
          { key: "flors", name: "Flors", base: [229, 196, 150], back: [252, 250, 247] },
          { key: "selva", name: "Selva", base: [226, 150, 120], back: [252, 250, 247] },
          { key: "tartan-verd", name: "Tartan verd", base: [16, 60, 28], back: [246, 244, 238], tile: 1.6 },
          { key: "tartan-vermell", name: "Tartan vermell", base: [184, 28, 30], back: [252, 250, 247], tile: 1.5 },
        ],
        o = {
          key: "own",
          name: "La teva imatge",
          base: [236, 234, 228],
          back: [252, 250, 247],
        },
        r = [
          { key: "fill", name: "Omple" },
          { key: "tile", name: "Repeteix" },
        ],
        l = [
          {
            key: "sage",
            name: "Setí sàlvia",
            kind: "satin",
            rgb: [156, 190, 128],
          },
          {
            key: "cream",
            name: "Setí crema",
            kind: "satin",
            rgb: [245, 236, 214],
          },
          {
            key: "blush",
            name: "Setí rosa",
            kind: "satin",
            rgb: [240, 176, 186],
          },
          {
            key: "cherry",
            name: "Setí cirera",
            kind: "satin",
            rgb: [200, 36, 50],
          },
          { key: "navy", name: "Setí blau marí", kind: "satin", rgb: [38, 52, 98] },
          {
            key: "check",
            name: "Cinta de vichy verda",
            kind: "check",
            rgb: [58, 138, 84],
            and: [250, 248, 240],
          },
          {
            key: "picnic",
            name: "Cinta de vichy vermella",
            kind: "check",
            rgb: [206, 52, 58],
            and: [252, 248, 242],
          },
          {
            key: "baker",
            name: "Cordill bicolor",
            kind: "twine",
            rgb: [226, 40, 64],
            and: [253, 249, 243],
          },
          {
            key: "jute",
            name: "Cordill de jute",
            kind: "jute",
            rgb: [230, 205, 158],
            and: [186, 152, 106],
          },
        ],
        i = [
          { key: "cross", name: "En creu" },
          { key: "band", name: "Una volta" },
          { key: "none", name: "Sense cinta" },
        ],
        u = [{ key: "n01", name: "Les tres corones", size: 0.34, piece: !0 }, { key: "n02", name: "El tió", size: 0.3, piece: !0 }, { key: "n03", name: "El regal mal embolicat", size: 0.28, piece: !0 }, { key: "n04", name: "L’estel sorprès", size: 0.3, piece: !0 }, { key: "n05", name: "El camell", size: 0.3, piece: !0 }, { key: "n07", name: "El torró", size: 0.28, piece: !0 }, { key: "n08", name: "El carbó dolç", size: 0.26, piece: !0 }, { key: "n10", name: "L’avet", size: 0.28, piece: !0 }, { key: "n11", name: "El regal", size: 0.28, piece: !0 }, { key: "n12", name: "L’estel", size: 0.26, piece: !0 }, { key: "n14", name: "El floc de neu", size: 0.26, piece: !0 }, { key: "n15", name: "La bola", size: 0.24, piece: !0 }, { key: "m01", name: "espero que t’agradi", size: 0.4, piece: !0, net: !0 }, { key: "m02", name: "moltes felicitats", size: 0.4, piece: !0, net: !0 }, { key: "m03", name: "per molts anys", size: 0.38, piece: !0, net: !0 }, { key: "m04", name: "bon nadal", size: 0.36, piece: !0, net: !0 }, { key: "m05", name: "no el sacsegis", size: 0.4, piece: !0, net: !0 }, { key: "m06", name: "obre’m ja", size: 0.32, piece: !0, net: !0 }, { key: "m07", name: "fet amb amor", size: 0.36, piece: !0, net: !0 }],
        s = {
          to: 24,
          from: 24,
          note: 280,
          title: 140,
          author: 90,
          url: 600,
          stickers: 14,
        },
        f = { min: 0.5, max: 0.84, usual: 0.667 },
        h = [
          [142, 44, 52],
          [34, 70, 92],
          [38, 84, 62],
          [196, 142, 58],
          [86, 62, 110],
          [176, 86, 62],
          [48, 54, 68],
        ],
        c = 5,
        d = [
          {
            paper: "tartan-vermell",
            ribbon: "cream",
            tie: "cross",
            stickers: [],
          },
          {
            paper: "selva",
            ribbon: "cream",
            tie: "cross",
            stickers: [],
          },
          {
            paper: "tartan-verd",
            ribbon: "cherry",
            tie: "cross",
            stickers: [],
          },
          {
            paper: "flors",
            ribbon: "sage",
            tie: "cross",
            stickers: [],
          },
          {
            paper: "selva",
            ribbon: "jute",
            tie: "cross",
            stickers: [],
          },
        ],
        p = (e) => ({
          ...d[e % d.length],
          fit: null,
          note: "",
          book: { title: "", author: "", url: "", aspect: f.usual },
        }),
        m = { to: "", from: "", gifts: [p(0)] },
        v = (e, t, n) => (e.some((e) => e.key === t) ? t : n),
        g = (e, t, n, a) =>
          Number.isFinite(Number(e)) ? Math.min(n, Math.max(t, Number(e))) : a,
        w = (e, t) =>
          String(null != e ? e : "")
            .replace(/[\u0000-\u001f\u007f​-‏‪-‮⁠﻿]+/g, " ")
            .replace(/\s+/g, " ")
            .trim()
            .slice(0, t);
      function b() {
        let e =
            arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          t =
            arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          n = Array.isArray(e.gifts) && e.gifts.length ? e.gifts : [e];
        return {
          v: 2,
          to: w(e.to, s.to),
          from: w(e.from, s.from),
          gifts: n.slice(0, c).map((e, n) => {
            var h, c;
            return (function () {
              let e,
                t,
                n =
                  arguments.length > 0 && void 0 !== arguments[0]
                    ? arguments[0]
                    : {},
                h =
                  arguments.length > 1 &&
                  void 0 !== arguments[1] &&
                  arguments[1],
                c =
                  arguments.length > 2 &&
                  void 0 !== arguments[2] &&
                  arguments[2],
                d = n.book || {},
                p = (Array.isArray(n.stickers) ? n.stickers : [])
                  .filter((e) => e && u.some((t) => t.key === e.k))
                  .slice(0, s.stickers)
                  .map((e) => ({
                    k: e.k,
                    x: Math.round(1e3 * g(e.x, 0, 1, 0.5)) / 1e3,
                    y: Math.round(1e3 * g(e.y, 0, 1, 0.5)) / 1e3,
                    r: Math.round(g(e.r, -180, 180, 0)),
                  }));
              return {
                paper: c ? o.key : v(a, n.paper, m.gifts[0].paper),
                fit: c ? v(r, n.fit, "fill") : null,
                ribbon: v(l, n.ribbon, m.gifts[0].ribbon),
                tie: v(i, n.tie, m.gifts[0].tie),
                stickers: p,
                note:
                  ((e = n.note),
                  (t = s.note),
                  String(null != e ? e : "")
                    .replace(/\r\n?/g, "\n")
                    .replace(
                      /[\u0000-\u0009\u000b-\u001f\u007f​-‏‪-‮⁠﻿]+/g,
                      " ",
                    )
                    .replace(/\n{3,}/g, "\n\n")
                    .trim()
                    .slice(0, t)),
                book: {
                  title: w(d.title, s.title),
                  author: w(d.author, s.author),
                  url: (function (e) {
                    let t = String(null != e ? e : "").trim();
                    if (!t || t.length > s.url) return "";
                    try {
                      let e = new URL(t);
                      if (
                        ("http:" !== e.protocol && "https:" !== e.protocol) ||
                        e.username ||
                        e.password
                      )
                        return "";
                      return e.href;
                    } catch (e) {
                      return "";
                    }
                  })(d.url),
                  aspect:
                    Math.round(1e3 * g(d.aspect, f.min, f.max, f.usual)) / 1e3,
                  cover: !!h,
                },
              };
            })(
              e,
              !!(null == (h = t[n]) ? void 0 : h.cover),
              !!(null == (c = t[n]) ? void 0 : c.own),
            );
          }),
        };
      }
      let x = (e, t) => ({ ...e.gifts[t], to: e.to, from: e.from }),
        y = (e) => (e === o.key ? o : a.find((t) => t.key === e) || a[0]),
        M = (e) => l.find((t) => t.key === e) || l[0],
        T = (e) => u.find((t) => t.key === e) || null;
      function k(e) {
        try {
          return new URL(e).hostname.replace(/^www\./i, "");
        } catch (e) {
          return "";
        }
      }
    },
    8162: (e, t, n) => {
      n.d(t, {
        $d: () => i,
        AD: () => P,
        OB: () => f,
        Qp: () => M,
        W4: () => E,
        _u: () => u,
        eX: () => k,
        fO: () => S,
        gZ: () => y,
        hB: () => R,
        n5: () => x,
        v7: () => T,
        yt: () => l.yt,
      });
      var a = n(7156),
        o = n(5825),
        r = n(9791),
        l = n(4962);
      let i = (e) => [1080, Math.round(1080 / e.book.aspect)];
      function u(e) {
        let t = e.naturalWidth || e.width,
          n = e.naturalHeight || e.height;
        return t && n
          ? Math.min(a.Rm.max, Math.max(a.Rm.min, t / n))
          : a.Rm.usual;
      }
      let s = function (e) {
        let t =
          arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return t >= 1
          ? "rgb(".concat(e[0], ",").concat(e[1], ",").concat(e[2], ")")
          : "rgba("
              .concat(e[0], ",")
              .concat(e[1], ",")
              .concat(e[2], ",")
              .concat(t, ")");
      };
      function f(e, t, n, r) {
        let { canvas: l, ctx: i } = (0, o.yi)(n, r),
          u = 0.011 * n;
        if ((i.beginPath(), i.roundRect(0, 0, n, r, u), i.clip(), t)) {
          let e = t.naturalWidth || t.width,
            a = t.naturalHeight || t.height,
            o = Math.max(n / e, r / a);
          ((i.imageSmoothingQuality = "high"),
            i.drawImage(t, (n - e * o) / 2, (r - a * o) / 2, e * o, a * o));
          // una imatge pujada es veu tal qual: sense llom ni ombres de llibre
          return l;
        } else if (!0) {
          // sense imatge: una targeta amb el nom del regal, amb els colors i la lletra de la marca
          (function (c, w, h, b) {
            let P = [
                [[47, 27, 17], "#FBF6D1"],
                [[76, 5, 12], "#FBF6D1"],
                [[172, 202, 230], "#2F1B11"],
              ][(0, o.qQ)(b.title || "regal") % 3],
              m = 0.085 * w,
              F = '"Helvetica Neue", Helvetica, Arial, sans-serif',
              t = (b.title || "un regal").toLowerCase(),
              z = 0.2 * w,
              L = [];
            ((c.fillStyle = s(P[0])), c.fillRect(0, 0, w, h));
            ((c.fillStyle = P[1]), (c.textAlign = "left"), (c.textBaseline = "alphabetic"));
            for (; z > 0.07 * w; z *= 0.92) {
              c.font = "700 ".concat(z, "px ").concat(F);
              try {
                c.letterSpacing = "".concat(-0.055 * z, "px");
              } catch (e) {}
              L = [];
              let cur = "";
              for (let wd of t.split(/\s+/).filter(Boolean)) {
                let nx = cur ? "".concat(cur, " ").concat(wd) : wd;
                cur && c.measureText(nx).width > w - 2 * m ? (L.push(cur), (cur = wd)) : (cur = nx);
              }
              if ((cur && L.push(cur), L.length <= 6 && L.every((x) => c.measureText(x).width <= w - 2 * m))) break;
            }
            L = L.slice(0, 7);
            let lh = 0.9 * z,
              y = h - m - (L.length - 1) * lh - (b.author ? 0.1 * w : 0);
            L.forEach((x, k) => c.fillText(x, m, y + k * lh, w - 2 * m));
            try {
              c.letterSpacing = "0px";
            } catch (e) {}
            c.font = "400 ".concat(0.066 * w, 'px "NeueBit", "Helvetica Neue", sans-serif');
            (c.fillText("un regal per a tu", m, m + 0.045 * w), b.author && c.fillText(b.author.toLowerCase(), m, h - m, w - 2 * m));
          })(i, n, r, e.book);
          return l;
        } else
          !(function (e, t, n, r) {
            ((e.fillStyle = s(
              a.cz[(0, o.qQ)(r.title || "book") % a.cz.length],
            )),
              e.fillRect(0, 0, t, n),
              (e.globalAlpha = 0.05));
            for (let a = 0; a < t; a += 3)
              ((e.fillStyle = a % 6 ? "#fff" : "#000"), e.fillRect(a, 0, 1, n));
            for (let a = 0; a < n; a += 3)
              ((e.fillStyle = a % 6 ? "#000" : "#fff"), e.fillRect(0, a, t, 1));
            e.globalAlpha = 1;
            let l = "#e9d3a0";
            ((e.strokeStyle = l),
              (e.lineWidth = 0.006 * t),
              e.strokeRect(0.1 * t, 0.085 * t, 0.82 * t, n - 0.17 * t),
              (e.lineWidth = 0.002 * t),
              e.strokeRect(0.118 * t, 0.103 * t, 0.784 * t, n - 0.206 * t),
              (e.fillStyle = l),
              (e.textAlign = "center"),
              (e.textBaseline = "middle"));
            let i = "Georgia, 'Times New Roman', serif",
              u = 0.51 * t,
              f = (r.title || "Un regal").toUpperCase(),
              h = 0.092 * t,
              c = [];
            for (; h > 0.036 * t; h *= 0.92) {
              e.font = "".concat(h, "px ").concat(i);
              try {
                e.letterSpacing = "".concat(0.06 * h, "px");
              } catch (e) {}
              if (
                (c = (function (e, t, n) {
                  let a = [],
                    o = "";
                  for (let r of t.split(/\s+/).filter(Boolean)) {
                    let t = o ? "".concat(o, " ").concat(r) : r;
                    o && e.measureText(t).width > n
                      ? (a.push(o), (o = r))
                      : (o = t);
                  }
                  return (o && a.push(o), a);
                })(e, f, 0.64 * t)).length <= 5 &&
                c.every((n) => e.measureText(n).width <= 0.66 * t)
              )
                break;
            }
            c = c.slice(0, 6);
            let d = 1.3 * h,
              p = 0.37 * n - ((c.length - 1) * d) / 2;
            c.forEach((n, a) => e.fillText(n, u, p + a * d, 0.68 * t));
            let m = p + (c.length - 0.5) * d + 0.5 * h;
            if (
              (e.fillRect(u - 0.11 * t, m - 0.0012 * t, 0.085 * t, 0.0024 * t),
              e.fillRect(u + 0.025 * t, m - 0.0012 * t, 0.085 * t, 0.0024 * t),
              e.save(),
              e.translate(u, m),
              e.rotate(Math.PI / 4),
              e.fillRect(-(0.009 * t), -(0.009 * t), 0.018 * t, 0.018 * t),
              e.restore(),
              r.author)
            ) {
              let a = 0.04 * t;
              e.font = "italic ".concat(a, "px ").concat(i);
              try {
                e.letterSpacing = "0px";
              } catch (e) {}
              e.fillText(r.author, u, n - 0.2 * t, 0.66 * t);
            }
            try {
              e.letterSpacing = "0px";
            } catch (e) {}
          })(i, n, r, e.book);
        let f = 0.047 * n,
          h = i.createLinearGradient(f - 0.012 * n, 0, f + 0.014 * n, 0);
        (h.addColorStop(0, "rgba(0, 0, 0, 0)"),
          h.addColorStop(0.42, "rgba(0, 0, 0, 0.2)"),
          h.addColorStop(0.58, "rgba(255, 255, 255, 0.2)"),
          h.addColorStop(1, "rgba(255, 255, 255, 0)"),
          (i.fillStyle = h),
          i.fillRect(f - 0.012 * n, 0, 0.026 * n, r));
        let c = i.createLinearGradient(0, 0, 0.03 * n, 0);
        (c.addColorStop(0, "rgba(0, 0, 0, 0.26)"),
          c.addColorStop(1, "rgba(0, 0, 0, 0)"),
          (i.fillStyle = c),
          i.fillRect(0, 0, 0.03 * n, r));
        let d = i.createLinearGradient(0, 0, n, r);
        return (
          d.addColorStop(0, "rgba(255, 255, 255, 0.13)"),
          d.addColorStop(0.45, "rgba(255, 255, 255, 0)"),
          d.addColorStop(1, "rgba(0, 0, 0, 0.1)"),
          (i.fillStyle = d),
          i.fillRect(0, 0, n, r),
          (i.lineWidth = Math.max(1.5, 0.003 * n)),
          (i.strokeStyle = "rgba(255, 255, 255, 0.28)"),
          i.beginPath(),
          i.moveTo(0, r),
          i.lineTo(0, 0),
          i.lineTo(n, 0),
          i.stroke(),
          (i.strokeStyle = "rgba(0, 0, 0, 0.3)"),
          i.beginPath(),
          i.moveTo(n, 0),
          i.lineTo(n, r),
          i.lineTo(0, r),
          i.stroke(),
          l
        );
      }
      let h = (e) =>
          0.25 + 0.12 * (((0, o.qQ)("thick:".concat(e.title)) % 997) / 997),
        c = (e) => (0.299 * e[0] + 0.587 * e[1] + 0.114 * e[2]) / 255,
        d = (e, t) => Math.hypot(e[0] - t[0], e[1] - t[1], e[2] - t[2]),
        p = [250, 244, 228],
        m = [38, 32, 30],
        v = /^[ -~ -ÿ‘’“”–—…]*$/,
        g = (e) => (0, o.qQ)("paper:".concat(e.paper)),
        w = new Map();
      function b(e, t, n, l) {
        let i =
            "none" === e.tie
              ? null
              : {
                  wide: (0, r.x3)((0, a.YR)(e.ribbon)),
                  at: [r.HM[0], (r.HM[1] * n) / t],
                  cross: "cross" === e.tie,
                },
          u = ""
            .concat(e.paper, "|")
            .concat(t, "x")
            .concat(n, "|")
            .concat(g(e), "|")
            .concat(
              "own" === e.paper
                ? "".concat(null == l ? void 0 : l.id, "|").concat(e.fit)
                : (0, o.rs)(e.paper),
              "|",
            )
            .concat(i ? "".concat(i.wide).concat(i.cross) : "");
        return (
          w.has(u) ||
            (w.size > 8 && w.clear(),
            w.set(
              u,
              (0, o.DG)(
                e.paper,
                t,
                n,
                g(e),
                l && { img: l.img, fit: e.fit },
                i,
              ),
            )),
          w.get(u)
        );
      }
      let x = (e) =>
        Promise.all([
          (0, o.im)(e.paper),
          (0, l.Gc)(e.stickers.map((e) => e.k)),
        ]);
      function y(e, t, n, a, r) {
        let { canvas: i, ctx: u } = (0, o.yi)(n, a);
        for (let t of (u.drawImage(b(e, n, a, r), 0, 0), e.stickers))
          (0, l.tZ)(u, t.k, t.x * n, t.y * a, t.r, n);
        return i;
      }
      function M(e, t, n, o) {
        if ("none" === e.tie) return null;
        let l = (0, a.YR)(e.ribbon),
          i = o / n;
        return {
          build: (t) => (0, r.NV)(e, i, t),
          cloth: (0, r.Ot)(e.ribbon),
          tag: (0, r.Yk)(e, n, t),
          wide: (0, r.x3)(l),
          tails: (0, r.RG)(e.ribbon),
          cross: "cross" === e.tie,
        };
      }
      async function T(e, t, n, r) {
        let [l, u] = i(e),
          w = n.split(",")[0].trim();
        return (
          await Promise.all([
            x(e),
            document.fonts
              .load(
                "40px ".concat(w),
                "per a ".concat(e.to, " de d’").concat(e.from),
              )
              .catch(() => {}),
          ]),
          {
            size: [l, u],
            radius: 0.016,
            art: y(e, n, l, u, r),
            paper: b(e, l, u, r),
            under: f(e, t, l, u),
            back: (0, a.a_)(e.paper).back,
            ribbon: M(e, n, l, u),
            salt: g(e) % 1e5,
            thick: h(e.book),
            spine: () =>
              (function (e, t, n) {
                let r =
                    arguments.length > 3 && void 0 !== arguments[3]
                      ? arguments[3]
                      : h(e.book),
                  { book: l } = e,
                  i = Math.max(96, Math.round(1100 * r * l.aspect)),
                  { canvas: u, ctx: f } = (0, o.yi)(i, 1100),
                  {
                    base: g,
                    ink: w,
                    band: b,
                  } = (function (e, t) {
                    if (e)
                      try {
                        let [t, n] = [36, 54],
                          { ctx: a } = (0, o.yi)(t, n, !0);
                        a.drawImage(e, 0, 0, t, n);
                        let r = a.getImageData(0, 0, t, n).data,
                          l = new Map();
                        for (let e = 0; e < r.length; e += 4) {
                          let t =
                              ((r[e] >> 5) << 6) |
                              ((r[e + 1] >> 5) << 3) |
                              (r[e + 2] >> 5),
                            n = l.get(t) || [0, 0, 0, 0];
                          ((n[0] += r[e]),
                            (n[1] += r[e + 1]),
                            (n[2] += r[e + 2]),
                            n[3]++,
                            l.set(t, n));
                        }
                        let i = [...l.values()]
                            .map((e) => ({
                              c: [e[0] / e[3], e[1] / e[3], e[2] / e[3]].map(
                                Math.round,
                              ),
                              share: e[3] / (t * n),
                            }))
                            .sort((e, t) => t.share - e.share),
                          u = i[0].c,
                          s = i.filter((e) => e.share > 0.012),
                          f = s
                            .map((e) => ({ ...e, d: Math.abs(c(e.c) - c(u)) }))
                            .sort((e, t) => t.d - e.d)[0],
                          h = f && f.d > 0.38 ? f.c : 0.56 > c(u) ? p : m,
                          v = s
                            .map((e) => ({
                              ...e,
                              d: Math.min(d(e.c, u), d(e.c, h)),
                            }))
                            .sort((e, t) => t.d - e.d)[0];
                        return {
                          base: u,
                          ink: h,
                          band: v && v.d > 70 ? v.c : null,
                        };
                      } catch (e) {}
                    return {
                      base: a.cz[(0, o.qQ)(t.title || "book") % a.cz.length],
                      ink: [233, 211, 160],
                      band: null,
                    };
                  })(t, l),
                  x = (0, o.qQ)("spine:".concat(l.title, "|").concat(l.author)),
                  y = (0, o.xh)(x),
                  M = l.title || "A book";
                ((f.fillStyle = s(g)), f.fillRect(0, 0, i, 1100));
                let T = 0.5 > c(g);
                for (let e = 0; e < 26; e++) {
                  let e = y() * i,
                    t = (0.05 + 0.22 * y()) * i;
                  f.fillStyle =
                    y() > 0.5
                      ? "rgba(255, 255, 255, ".concat(
                          (T ? 0.03 : 0.05) + 0.04 * y(),
                          ")",
                        )
                      : "rgba(0, 0, 0, ".concat(0.02 + 0.035 * y(), ")");
                  let n = 1100 * y() * 0.3 - 110;
                  f.fillRect(e - t / 2, n, t, 1100 * (0.5 + 0.7 * y()));
                }
                let k = ["plain", "band", "rules", "label", "band", "rules"][
                    x % 6
                  ],
                  R = b || w,
                  S = w,
                  E = w,
                  P = [0.07, 0.74];
                if ("band" === k)
                  ((f.fillStyle = s(R)),
                    f.fillRect(0, 880, i, 220),
                    (E = 0.56 > c(R) ? p : m),
                    (P = [0.06, 0.77]));
                else if ("rules" === k) {
                  for (let e of ((f.fillStyle = s(R)), [0.045, 0.062, 0.79]))
                    f.fillRect(0, 1100 * e, i, 7.7);
                  P = [0.09, 0.76];
                } else if ("label" === k) {
                  let e = 0.56 > c(g) ? p : [...m];
                  ((f.fillStyle = s(e)),
                    f.fillRect(0.13 * i, 110, 0.74 * i, 638),
                    (S = 0.5 > c(e) ? p : T ? g : m),
                    (P = [0.12, 0.66]));
                }
                let A = v.test("".concat(M).concat(l.author))
                    ? n
                    : "Georgia, 'Times New Roman', serif",
                  C = x % 5 == 1 || x % 5 == 3 ? M.toUpperCase() : M;
                ((f.textAlign = "center"), (f.textBaseline = "middle"));
                let I = (P[1] - P[0]) * 1100,
                  z = (e, t) => (
                    (f.font = "100px ".concat(A)),
                    Math.min(
                      t,
                      (100 * I) /
                        Math.max(
                          1,
                          Math.max(...e.map((e) => f.measureText(e).width)),
                        ),
                    )
                  ),
                  _ = C.split(/\s+/).filter(Boolean),
                  L = [C],
                  U = z(L, 0.62 * i);
                if (_.length > 1) {
                  let e = null;
                  for (let t = 1; t < _.length; t++) {
                    let n = [_.slice(0, t).join(" "), _.slice(t).join(" ")],
                      a = z(n, 0.37 * i);
                    (!e || a > e.size) && (e = { lines: n, size: a });
                  }
                  e.size > 1.02 * U && ({ lines: L, size: U } = e);
                }
                if (
                  (f.save(),
                  f.translate(i / 2, ((P[0] + P[1]) / 2) * 1100),
                  f.rotate(Math.PI / 2),
                  (f.font = "".concat(U, "px ").concat(A)),
                  (f.fillStyle = s(S)),
                  L.forEach((e, t) =>
                    f.fillText(
                      e,
                      0,
                      (t - (L.length - 1) / 2) * U * 1.02 + 0.04 * U,
                    ),
                  ),
                  f.restore(),
                  l.author)
                ) {
                  let e = 0.25 * i;
                  f.font = "".concat(e, "px ").concat(A);
                  let t = l.author.split(/\s+/).filter(Boolean),
                    n =
                      [l.author, t[t.length - 1]].find(
                        (e) => f.measureText(e).width <= 165,
                      ) || null;
                  n &&
                    (f.save(),
                    f.translate(i / 2, 973.5),
                    f.rotate(Math.PI / 2),
                    (f.fillStyle = s(E, 0.86)),
                    f.fillText(n, 0, 0.04 * e),
                    f.restore());
                }
                ((f.strokeStyle = s(E, 0.8)),
                  (f.lineWidth = Math.max(2, 0.022 * i)),
                  f.beginPath(),
                  f.arc(i / 2, 1069.2, 0.1 * i, 0, 2 * Math.PI),
                  f.stroke(),
                  (f.fillStyle = s(E, 0.8)),
                  f.fillRect(
                    i / 2 - 0.011 * i,
                    1069.2 - 0.16 * i,
                    0.022 * i,
                    0.32 * i,
                  ));
                let F = f.createLinearGradient(0, 0, i, 0);
                for (let [e, t] of (F.addColorStop(0, "rgba(0, 0, 0, 0.22)"),
                F.addColorStop(0.16, "rgba(0, 0, 0, 0.03)"),
                F.addColorStop(0.36, "rgba(255, 255, 255, 0.1)"),
                F.addColorStop(0.6, "rgba(255, 255, 255, 0)"),
                F.addColorStop(0.86, "rgba(0, 0, 0, 0.05)"),
                F.addColorStop(1, "rgba(0, 0, 0, 0.24)"),
                (f.fillStyle = F),
                f.fillRect(0, 0, i, 1100),
                [
                  [0, 13.200000000000001],
                  [1100, 1086.8],
                ])) {
                  let n = f.createLinearGradient(0, e, 0, t);
                  (n.addColorStop(0, "rgba(255, 255, 255, 0.2)"),
                    n.addColorStop(1, "rgba(255, 255, 255, 0)"),
                    (f.fillStyle = n),
                    f.fillRect(0, Math.min(e, t), i, Math.abs(t - e)));
                }
                return u;
              })(e, t, n),
          }
        );
      }
      async function k(e, t) {
        let n =
            arguments.length > 2 && void 0 !== arguments[2]
              ? arguments[2]
              : 600,
          a = Math.round(n / t),
          { canvas: r, ctx: l } = (0, o.yi)(n, a),
          i = e.naturalWidth || e.width,
          u = e.naturalHeight || e.height,
          s = Math.max(n / i, a / u);
        ((l.fillStyle = "#fff"),
          l.fillRect(0, 0, n, a),
          (l.imageSmoothingQuality = "high"),
          l.drawImage(e, (n - i * s) / 2, (a - u * s) / 2, i * s, u * s));
        let f = (e, t) => new Promise((n) => r.toBlob(n, e, t)),
          h = await f("image/webp", 0.84);
        if (
          ((h && "image/webp" === h.type) || (h = await f("image/jpeg", 0.86)),
          !h)
        )
          throw Error("No s’ha pogut preparar la imatge per enviar-la");
        return h.size > 307200 && n > 360 ? k(e, t, Math.round(0.75 * n)) : h;
      }
      async function R(e, t, n) {
        let a = e.naturalWidth || e.width,
          r = e.naturalHeight || e.height,
          l = (e, t, n) => new Promise((a) => e.toBlob(a, t, n));
        for (let [i, u] of [
          [900, 0.82],
          [900, 0.62],
          [680, 0.6],
          [520, 0.5],
        ]) {
          let s;
          if ("tile" === t) {
            let t = Math.min(1, (0.6 * i) / Math.max(a, r));
            (((s = (0, o.yi)(a * t, r * t)).ctx.fillStyle = "#fff"),
              s.ctx.fillRect(0, 0, s.canvas.width, s.canvas.height),
              (s.ctx.imageSmoothingQuality = "high"),
              s.ctx.drawImage(e, 0, 0, s.canvas.width, s.canvas.height));
          } else {
            let t = Math.round(i / n);
            s = (0, o.yi)(i, t);
            let l = Math.max(i / a, t / r);
            ((s.ctx.fillStyle = "#fff"),
              s.ctx.fillRect(0, 0, i, t),
              (s.ctx.imageSmoothingQuality = "high"),
              s.ctx.drawImage(
                e,
                (i - a * l) / 2,
                (t - r * l) / 2,
                a * l,
                r * l,
              ));
          }
          let f = await l(s.canvas, "image/webp", u);
          if (
            ((f && "image/webp" === f.type) ||
              (f = await l(s.canvas, "image/jpeg", u)),
            f && f.size <= 409600)
          )
            return f;
        }
        throw Error("Aquesta imatge és massa gran per embolicar");
      }
      function S(e) {
        let t =
            arguments.length > 1 && void 0 !== arguments[1]
              ? arguments[1]
              : 112,
          { canvas: n, ctx: a } = (0, o.yi)(t, t),
          r = e.naturalWidth || e.width,
          l = e.naturalHeight || e.height,
          i = Math.max(t / r, t / l);
        return (
          (a.imageSmoothingQuality = "high"),
          a.drawImage(e, (t - r * i) / 2, (t - l * i) / 2, r * i, l * i),
          n.toDataURL("image/jpeg", 0.85)
        );
      }
      function E(e, t) {
        let n =
            arguments.length > 2 && void 0 !== arguments[2]
              ? arguments[2]
              : 132,
          { canvas: a, ctx: r } = (0, o.yi)(Math.round(n * t), n),
          l = e.naturalWidth || e.width,
          i = e.naturalHeight || e.height,
          u = Math.max(a.width / l, n / i);
        return (
          (r.imageSmoothingQuality = "high"),
          r.drawImage(e, (a.width - l * u) / 2, (n - i * u) / 2, l * u, i * u),
          a.toDataURL("image/jpeg", 0.85)
        );
      }
      function P(e) {
        return new Promise((t, n) => {
          let a = URL.createObjectURL(e),
            o = new Image();
          ((o.onload = () => {
            (URL.revokeObjectURL(a), t(o));
          }),
            (o.onerror = () => {
              (URL.revokeObjectURL(a), n(Error("Aquest fitxer no és una imatge")));
            }),
            (o.src = a));
        });
      }
    },
    9791: (e, t, n) => {
      n.d(t, {
        HE: () => g,
        HM: () => u,
        NV: () => M,
        Ot: () => T,
        PD: () => A,
        RG: () => c,
        Yk: () => E,
        x3: () => h,
      });
      var a = n(7156),
        o = n(5825);
      let r = 2 * Math.PI,
        l = function (e) {
          let t =
            arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
          return t >= 1
            ? "rgb(".concat(e[0], ",").concat(e[1], ",").concat(e[2], ")")
            : "rgba("
                .concat(e[0], ",")
                .concat(e[1], ",")
                .concat(e[2], ",")
                .concat(t, ")");
        },
        i = (e, t, n) => {
          let a = Math.min(1, Math.max(0, (n - e) / (t - e)));
          return a * a * (3 - 2 * a);
        },
        u = [0.5, 0.45],
        s = {
          satin: {
            wide: 0.042,
            loops: {
              L: { way: 3.32, len: 0.262, spread: 0.52, lean: 2.62 },
              R: { way: -0.5, len: 0.246, spread: 0.54, lean: 2.72 },
            },
            tails: { L: [-0.25, 0.39], R: [0.13, 0.45] },
            knot: 0.056,
            loft: 0.017,
          },
          check: {
            wide: 0.04,
            loops: {
              L: { way: 3.32, len: 0.255, spread: 0.52, lean: 2.62 },
              R: { way: -0.5, len: 0.24, spread: 0.54, lean: 2.72 },
            },
            tails: { L: [-0.25, 0.39], R: [0.13, 0.45] },
            knot: 0.054,
            loft: 0.016,
          },
          twine: {
            wide: 0.0145,
            loops: {
              L: { way: 3.34, len: 0.215, spread: 0.3, lean: 0 },
              R: { way: -0.78, len: 0.2, spread: 0.33, lean: 0 },
            },
            tails: { L: [-0.2, 0.21], R: [0.17, 0.27] },
            knot: 0.024,
            loft: 0.008,
          },
          jute: {
            wide: 0.0105,
            loops: {
              L: { way: 3.42, len: 0.19, spread: 0.46, lean: 0 },
              R: { way: -0.56, len: 0.18, spread: 0.48, lean: 0 },
            },
            tails: { L: [-0.1, 0.34], R: [0.07, 0.4] },
            knot: 0.027,
            loft: 0.009,
          },
        },
        f = (e) => s[e.kind] || s.satin,
        h = (e) => f(e).wide,
        c = (e) => f((0, a.YR)(e)).tails,
        d = (e, t) => [e[0] + t[0], e[1] + t[1], e[2] + t[2]],
        p = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]],
        m = (e, t) => [e[0] * t, e[1] * t, e[2] * t],
        v = (e, t) => [
          e[1] * t[2] - e[2] * t[1],
          e[2] * t[0] - e[0] * t[2],
          e[0] * t[1] - e[1] * t[0],
        ],
        g = 13;
      function w(e, t, n, a) {
        let { at: o, roll: r, half: l, lit: i, casts: u, cut: s = 0 } = a,
          f = [];
        for (let e = 0; e < t; e++) f.push(o(e / (t - 1)));
        let h = f.map((e, n) =>
            ((e) => {
              let t = Math.hypot(e[0], e[1], e[2]) || 1;
              return [e[0] / t, e[1] / t, e[2] / t];
            })(p(f[Math.min(n + 1, t - 1)], f[Math.max(n - 1, 0)])),
          ),
          c = h.map((e) => {
            let t = v([0, 0, 1], e),
              n = Math.hypot(t[0], t[1]);
            return n > 0.08 ? [t[0] / n, t[1] / n, 0] : null;
          });
        for (let e = 0; e < t; e++) c[e] || (c[e] = c[e - 1] || null);
        for (let e = t - 1; e >= 0; e--) c[e] || (c[e] = c[e + 1] || [0, 1, 0]);
        let w = e.length / g,
          b = 0;
        for (let a = 0; a < t; a++) {
          let o = a / (t - 1),
            g = h[a],
            w = r ? r(o) : 0,
            x = d(m(c[a], Math.cos(w)), m(v(g, c[a]), Math.sin(w))),
            y = l(o);
          for (let r of (a && (b += Math.hypot(...p(f[a], f[a - 1]))),
          [-1, 1])) {
            let l = s && a === t - 1 ? d(f[a], m(g, s * r * y * 2)) : f[a];
            e.push(
              l[0],
              l[1],
              l[2],
              x[0] * y,
              x[1] * y,
              x[2] * y,
              g[0],
              g[1],
              g[2],
              b / n,
              r,
              i ? i(o) : 1,
              u ? u(o) : 1,
            );
          }
        }
        return [w, 2 * t];
      }
      let b = (e) => (t) =>
        0.6 * Math.sin(5.1 * t + 1.7 * e) +
        0.3 * Math.sin(12.3 * t + 4.1 * e) +
        0.1 * Math.sin(27.7 * t + 2.9 * e);
      function x(e, t, n, a, o, r, l) {
        let u = a.len * r,
          s = a.spread * (0.45 + 0.55 * r),
          f = a.lean * l,
          h = Math.max(25, 2 * Math.round(40 * Math.sqrt(r)) + 1),
          c = (e) => f * i(0.33, 0.67, e),
          d = t / 2,
          p = (e) =>
            0.5 + 0.5 * Math.sign(e - 0.5) * Math.pow(Math.abs(2 * e - 1), 1.5),
          [m, v] = w(e, h, t, {
            at: (e) => {
              let t = p(e),
                l = u * Math.pow(Math.sin(Math.PI * t), 0.85),
                i = a.way + (t - 0.5) * 2 * s,
                f =
                  0.006 +
                  o * r * Math.pow(Math.sin(Math.PI * t), 1.2) +
                  0.92 * d * Math.abs(Math.sin(c(t)));
              return [n[0] + Math.cos(i) * l, n[1] + Math.sin(i) * l, f];
            },
            roll: (e) => c(p(e)),
            half: (e) =>
              d * (0.46 + 0.54 * i(0, 0.17, Math.min(p(e), 1 - p(e)))),
            lit: (e) => 0.66 + 0.34 * i(0, 0.15, Math.min(p(e), 1 - p(e))),
          }),
          g = 2 * Math.floor(h / 2);
        return [
          [m, g + 2],
          [m + g, v - g],
        ];
      }
      function y(e, t, n, a, o, r, l, u) {
        let [s, f] = a,
          h = Math.hypot(s, f) || 0.001,
          c = s / 2 + (-f / h) * o * h,
          d = f / 2 + (s / h) * o * h,
          p = t / 2,
          m = b(l),
          v = b(l + 5),
          g = (e) =>
            (0.3 * m(1.6 * e) + 0.12 * Math.sin(9 * e + l)) *
            (1 - 0.7 * r) *
            i(0.04, 0.3, e);
        return w(e, Math.max(16, Math.round(h / 0.012)), t, {
          at: (e) => {
            let t =
              0.0035 +
              0.0022 * (1 + v(2.4 * e)) * (1 - 0.6 * r) +
              0.92 * p * Math.abs(Math.sin(g(e))) +
              0.004 * i(0.8, 1, e) +
              0.012 * r * Math.sin(Math.PI * e);
            return [
              n[0] + 2 * (1 - e) * e * c + e * e * s,
              n[1] + 2 * (1 - e) * e * d + e * e * f,
              t,
            ];
          },
          roll: g,
          half: (e) => p * (0.46 + 0.54 * i(0, 0.15, e)),
          lit: (e) => 0.66 + 0.34 * i(0, 0.13, e),
          casts: (e) => 1 - i(0.93, 1, e),
          cut: u,
        });
      }
      function M(e, t, n) {
        let o = (0, a.YR)(e.ribbon),
          r = f(o),
          l = "jute" === o.kind,
          s = "twine" === o.kind || l,
          h = r.wide,
          c = l ? h / 0.55 : h,
          d = [u[0], u[1] * t],
          p = [],
          m = [],
          {
            first: v = "R",
            a: g = 0,
            b: M = 0,
            pull: T = null,
            c: k = 0,
            way: R = null,
          } = n || {},
          S = { [v]: 1 - g, ["R" === v ? "L" : "R"]: 1 - M },
          E = i(0, 0.3, k),
          P = i(0.05, 0.8, k),
          A = (e, t) =>
            k > 0 ? { keep: [e * P, t - (t - e) * P], slack: E } : null,
          C = (e, t) => {
            let n = (function (e, t, n) {
              let {
                  down: a,
                  at: o,
                  tilt: r = 0,
                  far: l,
                  lift: u,
                  seed: s,
                  knot: f = null,
                  keep: h = null,
                  slack: c = 0,
                } = n,
                d = Math.min(0.011, 0.6 * t + 0.004),
                p = (Math.PI / 2) * d,
                m = l - 2 * d + 2 * p,
                v = b(s),
                g = b(s + 9),
                x = b(s + 21),
                y = [];
              for (let e = 0; e <= 7; e++) y.push((p * e) / 7);
              let M = Math.max(24, Math.round((l - 2 * d) / 0.016));
              for (let e = 1; e < M; e++) y.push(p + ((l - 2 * d) * e) / M);
              for (let e = 0; e <= 7; e++) y.push(m - p + (p * e) / 7);
              let T = [!!h && h[0] > d, !!h && h[1] < l - d],
                k = T[0] ? p + (h[0] - d) : 0,
                R = T[1] ? p + (h[1] - d) : m;
              if (R - k < 0.012) return null;
              let S = [k, ...y.filter((e) => e > k + 1e-4 && e < R - 1e-4), R],
                E = S.length,
                P = (e) =>
                  Math.max(
                    T[0] ? 1 - i(0, 0.14, e - h[0]) : 0,
                    T[1] ? 1 - i(0, 0.14, h[1] - e) : 0,
                  ),
                A = (e) =>
                  null === f
                    ? 0
                    : Math.exp(
                        -(
                          ((Math.min(
                            l,
                            Math.max(0, d + (S[Math.round(e * (E - 1))] - p)),
                          ) -
                            f) /
                            0.075) **
                          2
                        ),
                      );
              return w(e, E, t, {
                at: (e) => {
                  let t,
                    n = S[Math.round(e * (E - 1))],
                    i = u;
                  if (n < p) {
                    let e = Math.max(0.24, n / d);
                    ((t = d * (1 - Math.cos(e))),
                      (i = u - d + d * Math.sin(e)));
                  } else if (n > m - p) {
                    let e = Math.max(0.24, (m - n) / d);
                    ((t = l - d * (1 - Math.cos(e))),
                      (i = u - d + d * Math.sin(e)));
                  } else
                    i =
                      u +
                      9e-4 * (1 + g(9 * (t = d + (n - p)))) +
                      c * (0.004 * (1 + g(4.3 * t)) + 0.014 * P(t));
                  let s =
                    o +
                    (t / l - 0.5) * r +
                    (0.0016 + 0.012 * c) * v(3.1 * t) +
                    0.02 * c * P(t) * v(1.1 * t + 2);
                  return a ? [s, t, i] : [t, s, i];
                },
                roll: (e) => (0.035 + 0.3 * c) * x(7 * e),
                half: (e) => (t / 2) * (1 - 0.3 * A(e) * (1 - c)),
                lit: (e) => 1 - 0.3 * A(e) * (1 - c),
              });
            })(p, c, t);
            n && e.push(n);
          },
          I = [],
          z = [],
          _ = s ? 0.016 : 0.004;
        if ("cross" === e.tie) {
          let e = A(d[1], t);
          l
            ? (C(I, {
                down: !0,
                at: d[0] - 0.9 * h,
                tilt: 3 * h,
                far: t,
                lift: 0.0018,
                seed: 1,
                ...e,
              }),
              C(I, {
                down: !0,
                at: d[0] + 0.8 * h,
                tilt: -(2.2 * h),
                far: t,
                lift: 0.0026,
                seed: 2,
                ...e,
              }))
            : C(I, {
                down: !0,
                at: d[0],
                tilt: _,
                far: t,
                lift: 0.0018,
                seed: 1,
                knot: s ? null : d[1],
                ...e,
              });
        }
        let L = A(d[0], 1);
        (l
          ? (C(z, {
              down: !1,
              at: d[1] - 0.8 * h,
              tilt: 2.6 * h,
              far: 1,
              lift: 0.0034,
              seed: 3,
              ...L,
            }),
            C(z, {
              down: !1,
              at: d[1] + 0.9 * h,
              tilt: -(2.4 * h),
              far: 1,
              lift: 0.0042,
              seed: 4,
              ...L,
            }))
          : C(z, {
              down: !1,
              at: d[1],
              tilt: -(0.75 * _),
              far: 1,
              lift: 0.0036,
              seed: 3,
              knot: s ? null : d[0],
              ...L,
            }),
          I.length && m.push({ name: "bands", strips: I }),
          z.length && m.push({ name: "bands", strips: z }));
        let U = [];
        for (let e of ["L", "R"]) {
          let t,
            n = r.tails[e],
            a = Math.hypot(n[0], n[1]),
            o = [n[0] / a, n[1] / a],
            u = 1.3 * r.loops[e].len;
          if (e === v) {
            if (((t = T || [o[0] * (a + u * g), o[1] * (a + u * g)]), k > 0)) {
              let e = Math.hypot(t[0], t[1]),
                n = i(0, 0.6, k),
                a = R
                  ? [
                      t[0] / e + (R[0] - t[0] / e) * n,
                      t[1] / e + (R[1] - t[1] / e) * n,
                    ]
                  : [t[0] / e, t[1] / e],
                o = (e + 0.5 * k) / (Math.hypot(a[0], a[1]) || 1);
              t = [a[0] * o, a[1] * o];
            }
          } else {
            let e = (a + u * M) * (1 - i(0.2, 0.9, k));
            if (e < 0.03) continue;
            t = [o[0] * e, o[1] * e];
          }
          if (
            (U.push(
              y(
                p,
                c,
                d,
                t,
                "L" === e ? 0.1 : -0.08,
                e === v ? g : 0,
                "L" === e ? 11 : 17,
                s ? 0 : "L" === e ? 0.42 : -0.42,
              ),
            ),
            l)
          ) {
            let n =
              "L" === e
                ? [0.8 * t[0] - 0.035, 0.86 * t[1]]
                : [0.84 * t[0] + 0.04, 0.82 * t[1]];
            U.push(
              y(
                p,
                c,
                d,
                n,
                "L" === e ? -0.06 : 0.1,
                e === v ? g : 0,
                "L" === e ? 23 : 31,
                0,
              ),
            );
          }
        }
        m.push({ name: "tails", strips: U });
        let F = [],
          D = [];
        for (let e of ["L", "R"]) {
          if (S[e] < 0.06) continue;
          let [t, n] = x(p, c, d, r.loops[e], r.loft, S[e], -1);
          if ((F.push(t), D.push(n), l)) {
            let t = r.loops[e],
              [n, a] = x(
                p,
                c,
                d,
                {
                  ...t,
                  way: t.way + ("L" === e ? 0.2 : -0.22),
                  len: 0.8 * t.len,
                  spread: 0.86 * t.spread,
                },
                r.loft,
                S[e],
                -1,
              );
            (F.push(n), D.push(a));
          }
        }
        F.length &&
          m.push({ name: "loops", strips: F }, { name: "loops", strips: D });
        let N = r.knot * (1 - M);
        return (
          N > 0.006 &&
            m.push({
              name: "knot",
              strips: [
                (function (e, t, n, a, o) {
                  let [r, l] = [0.9902159962126371, -0.1395431146442365],
                    i = (o ? 0.9 * t : 0.46 * t) * Math.min(1, a / 0.03 + 0.2);
                  return w(e, 18, t, {
                    at: (e) => {
                      let t = (e - 0.5) * 3.84,
                        o = Math.sin(t) * a * 0.52,
                        i = 0.011 + Math.cos(t) * a * 0.4 + 0.14 * a;
                      return [n[0] - l * o, n[1] + r * o, Math.max(0.002, i)];
                    },
                    half: (e) => i * (0.8 + 0.2 * Math.cos((e - 0.5) * 3.84)),
                    lit: (e) => 0.74 + 0.26 * Math.cos((e - 0.5) * 3.2),
                  });
                })(p, c, d, N, s),
              ],
            }),
          { data: new Float32Array(p), layers: m }
        );
      }
      function T(e) {
        var t;
        let n = (0, a.YR)(e);
        return {
          kind:
            null != (t = { satin: 0, check: 1, twine: 2, jute: 3 }[n.kind])
              ? t
              : 0,
          rgb: n.rgb,
          and: n.and || n.rgb,
        };
      }
      let k = { wide: 0.235, tall: 0.128, hole: 0.026 },
        R = { x: 0.275, y: 0.185, turn: -0.2 },
        S = { x: -0.03, y: -0.04, w: 0.5, h: 0.4 };
      function E(e, t, n) {
        let a = 0.9 * t,
          { canvas: l, ctx: i } = (0, o.yi)(S.w * a, S.h * a);
        i.translate(-S.x * a, -S.y * a);
        let u = R.x * a,
          s = R.y * a,
          f = u + Math.cos(R.turn) * (-k.wide / 2 + k.hole) * a,
          h = s + Math.sin(R.turn) * (-k.wide / 2 + k.hole) * a;
        for (let t of (i.save(),
        i.translate(u, s),
        i.rotate(R.turn),
        !(function (e, t, n, a) {
          let { to: o, from: l } = n,
            i = k.wide * t,
            u = k.tall * t,
            s = 0.3 * u,
            f = () => {
              (e.beginPath(),
                e.moveTo(-i / 2 + s, -u / 2),
                e.lineTo(i / 2 - 0.08 * u, -u / 2),
                e.quadraticCurveTo(i / 2, -u / 2, i / 2, -u / 2 + 0.08 * u),
                e.lineTo(i / 2, u / 2 - 0.08 * u),
                e.quadraticCurveTo(i / 2, u / 2, i / 2 - 0.08 * u, u / 2),
                e.lineTo(-i / 2 + s, u / 2),
                e.lineTo(-i / 2, u / 2 - s),
                e.lineTo(-i / 2, -u / 2 + s),
                e.closePath());
            };
          (e.save(),
            (e.shadowColor = "rgba(44, 26, 10, 0.38)"),
            (e.shadowBlur = 0.009 * t),
            (e.shadowOffsetX = 0.003 * t),
            (e.shadowOffsetY = 0.005 * t),
            f(),
            (e.fillStyle = "#f7eedb"),
            e.fill(),
            e.restore(),
            e.save(),
            f(),
            e.clip());
          let h = e.createLinearGradient(-i / 2, -u / 2, i / 2, u / 2);
          (h.addColorStop(0, "rgba(255, 255, 255, 0.5)"),
            h.addColorStop(0.5, "rgba(255, 255, 255, 0)"),
            h.addColorStop(1, "rgba(120, 90, 50, 0.1)"),
            (e.fillStyle = h),
            e.fillRect(-i / 2, -u / 2, i, u),
            e.restore(),
            f(),
            (e.strokeStyle = "rgba(150, 120, 80, 0.35)"),
            (e.lineWidth = Math.max(1, 0.0015 * t)),
            e.stroke());
          let c = -i / 2 + k.hole * t;
          ((e.fillStyle = "#e3d2ad"),
            e.beginPath(),
            e.arc(c, 0, 0.14 * u, 0, r),
            e.fill(),
            e.save(),
            (e.globalCompositeOperation = "destination-out"),
            e.beginPath(),
            e.arc(c, 0, 0.065 * u, 0, r),
            e.fill(),
            e.restore());
          let d = a.split(",")[0].trim(),
            p = o ? "per a ".concat(o) : "per a tu",
            m = l ? (/^h?[aeiouàèéíòóú]/i.test(l) ? "d’" : "de ").concat(l) : "",
            v = i - k.hole * t - 0.34 * u,
            g = -i / 2 + k.hole * t + 0.2 * u + v / 2;
          ((e.fillStyle = "#3b2c24"),
            (e.textAlign = "center"),
            (e.textBaseline = "middle"));
          let w = (t, n) => {
            e.font = "".concat(n, "px ").concat(d, ", cursive");
            let a = e.measureText(t).width;
            return a > v ? (n * v) / a : n;
          };
          if (m) {
            let t = w(p, 0.4 * u);
            ((e.font = "".concat(t, "px ").concat(d, ", cursive")),
              e.fillText(p, g, -(0.17 * u)));
            let n = w(m, 0.3 * u);
            ((e.font = "".concat(n, "px ").concat(d, ", cursive")),
              (e.fillStyle = "rgba(59, 44, 36, 0.78)"),
              e.fillText(m, g, 0.22 * u));
          } else {
            let t = w(p, 0.5 * u);
            ((e.font = "".concat(t, "px ").concat(d, ", cursive")),
              e.fillText(p, g, 0.02 * u));
          }
        })(i, a, { to: e.to, from: e.from }, n),
        i.restore(),
        (i.lineCap = "round"),
        [-0.014, 0.012])) {
          let e = () => {
            (i.beginPath(),
              i.moveTo(0, 0),
              i.quadraticCurveTo(
                0.5 * f + t * a,
                0.5 * h + (0.02 - t) * a,
                f,
                h,
              ));
          };
          (i.save(),
            (i.shadowColor = "rgba(44, 26, 10, 0.4)"),
            (i.shadowBlur = 0.003 * a),
            (i.shadowOffsetX = 0.0015 * a),
            (i.shadowOffsetY = 0.0026 * a),
            (i.strokeStyle = "#b08d5c"),
            (i.lineWidth = Math.max(1.2, 0.0036 * a)),
            e(),
            i.stroke(),
            i.restore(),
            (i.strokeStyle = "rgba(255, 240, 210, 0.45)"),
            (i.lineWidth = Math.max(0.6, 0.0012 * a)),
            e(),
            i.stroke());
        }
        return { canvas: l, box: S };
      }
      let P = new Map();
      function A(e) {
        let t =
            arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 96,
          n =
            arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 44;
        if (P.has(e)) return P.get(e);
        let r = (0, a.YR)(e),
          i = "twine" === r.kind || "jute" === r.kind,
          { canvas: u, ctx: s } = (0, o.yi)(t, n),
          f = (e, n, a) => {
            if (
              (s.save(),
              s.translate(t / 2, e),
              s.rotate(a),
              (s.shadowColor = "rgba(44, 26, 10, 0.32)"),
              (s.shadowBlur = 3),
              (s.shadowOffsetY = 1.6),
              (s.fillStyle = l(r.rgb)),
              s.fillRect(-t, -n / 2, 2 * t, n),
              (s.shadowColor = "transparent"),
              "check" === r.kind)
            ) {
              let e = n / 5;
              ((s.fillStyle = l(r.and)),
                s.fillRect(-t, -n / 2, 2 * t, n),
                (s.fillStyle = l(r.rgb, 0.6)));
              for (let a = 0; a < 5; a += 2)
                s.fillRect(-t, -n / 2 + a * e, 2 * t, e);
              for (let a = -t; a < t; a += 2 * e) s.fillRect(a, -n / 2, e, n);
            } else if (i) {
              let e = "jute" === r.kind ? 0.9 : 2;
              s.fillStyle = l(r.and, "jute" === r.kind ? 0.55 : 1);
              for (let a = -t; a < t; a += n * e)
                (s.beginPath(),
                  s.moveTo(a, n / 2),
                  s.lineTo(a + n * e * 0.5, n / 2),
                  s.lineTo(a + n * (0.5 * e + 1), -n / 2),
                  s.lineTo(a + n, -n / 2),
                  s.fill());
            }
            let u = s.createLinearGradient(0, -n / 2, 0, n / 2);
            if (
              (i
                ? (u.addColorStop(0, "rgba(30, 16, 6, 0.4)"),
                  u.addColorStop(0.36, "rgba(255, 255, 255, 0.16)"),
                  u.addColorStop(1, "rgba(30, 16, 6, 0.46)"))
                : (u.addColorStop(0, "rgba(30, 16, 6, 0.1)"),
                  u.addColorStop(0.1, "rgba(30, 16, 6, 0)"),
                  u.addColorStop(
                    0.4,
                    "rgba(255, 255, 255, ".concat(
                      "satin" === r.kind ? 0.3 : 0.08,
                      ")",
                    ),
                  ),
                  u.addColorStop(0.75, "rgba(255, 255, 255, 0)"),
                  u.addColorStop(1, "rgba(30, 16, 6, 0.14)")),
              (s.fillStyle = u),
              s.fillRect(-t, -n / 2, 2 * t, n),
              "jute" === r.kind)
            ) {
              let a = (0, o.xh)(Math.round(97 * e));
              ((s.lineWidth = 0.7), (s.strokeStyle = l(r.rgb, 0.7)));
              for (let e = 0; e < 46; e++) {
                let e = (2 * a() - 1) * t,
                  o = a() > 0.5 ? 1 : -1;
                (s.beginPath(),
                  s.moveTo(e, (o * n) / 2),
                  s.lineTo(
                    e + (a() - 0.5) * n * 2.4,
                    o * n * (0.6 + 0.5 * a()),
                  ),
                  s.stroke());
              }
            }
            s.restore();
          };
        return (
          "jute" === r.kind
            ? (f(0.38 * n, 0.2 * n, 0.05), f(0.64 * n, 0.2 * n, -0.04))
            : i
              ? f(n / 2, 0.26 * n, 0.03)
              : f(n / 2, 0.6 * n, 0),
          P.set(e, u.toDataURL("image/png")),
          P.get(e)
        );
      }
    },
  },
]);
