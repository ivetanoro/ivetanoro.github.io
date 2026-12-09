// Detecció de la mà en un fil a part, perquè el dibuix no s'hagi d'esperar.
// La pàgina hi envia un fotograma i rep els punts de la mà.
const MP = "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14";

// El paquet CommonJS no es pot carregar amb importScripts (el CDN el serveix amb un tipus
// que el navegador rebutja), així que es baixa com a text i s'executa aquí.
var exports = {}; var module = { exports: exports };
const paquet = (async () => {
  const txt = await (await fetch(`${MP}/vision_bundle.cjs`)).text();
  (0, eval)(txt);
  return module.exports.FilesetResolver ? module.exports : exports;
})();

let landmarker = null;

onmessage = async (e) => {
  const m = e.data;
  try {
    if (m.tipus === "init") {
      const { FilesetResolver, HandLandmarker } = await paquet;
      const files = await FilesetResolver.forVisionTasks(`${MP}/wasm`);
      landmarker = await HandLandmarker.createFromOptions(files, {
        baseOptions: { modelAssetPath: m.model, delegate: "CPU" },
        runningMode: "VIDEO", numHands: 2,
        minHandDetectionConfidence: 0.6, minHandPresenceConfidence: 0.5, minTrackingConfidence: 0.5,
      });
      postMessage({ tipus: "llest" });
    } else if (m.tipus === "frame") {
      const a = performance.now();
      const r = landmarker.detectForVideo(m.bitmap, m.t);
      m.bitmap.close();
      postMessage({ tipus: "res", t: m.t, ms: performance.now() - a, landmarks: r.landmarks });
    }
  } catch (err) {
    if (m.bitmap) m.bitmap.close();
    postMessage({ tipus: "error", fase: m.tipus, msg: String((err && err.message) || err) });
  }
};
