// El catàleg de la paradeta. Per afegir una eina, afegeix-ne una entrada a EINES (l'ordre és el de la pàgina).
// Camps: titol, frase, fitxa ([etiqueta, valor] × 2), boto {text, url}, enllac2 {text, url} (opcional),
// etiqueta (adhesiu sobre la imatge, p. ex. "nova"), i visual:
//   {imatge: "img/…"} · {fons: "img/…", logo: "img/…"} · {ui: "timeline"}
// Per vendre-la: preu ("9 €") i stripe (l'enllaç de pagament de Stripe, https://buy.stripe.com/…).
// A AVIAT, les que encara no hi són: surten difuminades. «llista» hi posa un botó per apuntar-s'hi.
// Amb llista.dalt (true), la targeta surt a dalt de tot, sencera i llegible: la llista d'espera a què porta un reel.
// Amb llista.directe (true), el formulari de Kit no envia correu de confirmació i la pàgina diu «ja ets a la llista».
// La bústia envia les peticions amb Web3Forms: la clau (no el correu) va a bustia.clau. Sense clau, la bústia no surt.

window.PARADETA = {
  nom: "la paradeta",
  lema: "les eines que faig, perquè les provis.",
  actualitzat: "10.12",
  instagram: "https://www.instagram.com/ivetanoro/",
  cafe: "https://buy.stripe.com/cNicN4ds1dSbbto3Lo33W00",   // l’enllaç de propines de Stripe (https://buy.stripe.com/…, el real). Buit, el tiquet no surt.
  bustia: { clau: "2d063f5c-0977-426c-98f8-42de75fbe5a1" },   // clau pública de Web3Forms (envia a l’Ivet; no ensenya el correu)
};

// EINES i AVIAT surten del panell de la paradeta (amb /paradeta). Si els canvies a mà, la passada següent ho recull.
window.EINES = [
  {
    etiqueta: "nova",
    titol: "va, vine",
    frase: "per quedar amb els amics sense cent missatges al grup: cadascú toca els dies que pot i surt el dia que hi sou tots.",
    fitxa: [["cal", "res"], ["on", "mòbil o ordinador"]],
    boto: { text: "crea una taula", url: "https://vavine.ivetanoro.com/" },
    visual: { imatge: "img/vavine.jpg" },
  },
  {
    etiqueta: "nova",
    titol: "s’hauria de dir més",
    frase: "proposes una paraula catalana que trobes a faltar i la resta la vota. la llista es mou cada dia.",
    fitxa: [["cal", "res"], ["on", "mòbil o ordinador"]],
    boto: { text: "proposa’n una", url: "https://shauriadedirmes.com/" },
    visual: { imatge: "img/shauriadedirmes.jpg?v=2" },
  },
  {
    etiqueta: "nova",
    titol: "el regalador",
    frase: "hi apuntes què vols regalar a cadascú, què ja tens comprat i quant portes gastat. i si algú s’acosta, es disfressa de recepta de llenties.",
    fitxa: [["cal", "res"], ["on", "mòbil o ordinador"]],
    boto: { text: "prova’l", url: "regalador/" },
    visual: { imatge: "img/regalador.jpg" },
  },
  {
    etiqueta: "nova",
    titol: "embolica un regal",
    frase: "enganxa un enllaç, tria el paper i la cinta, i envia’l. qui el rep l’ha d’estripar per veure què és.",
    fitxa: [["cal", "res"], ["on", "mòbil o ordinador"]],
    boto: { text: "embolica’n un", url: "regal/" },
    visual: { imatge: "img/regal.jpg" },
  },
  {
    titol: "el creador de marca",
    frase: "una eina per crear la marca dels teus vídeos: claude et fa opcions damunt del teu vídeo, tu dius sí, potser o no, i al final et baixes el fitxer amb el teu estil.",
    fitxa: [["cal", "Claude Code"], ["on", "ordinador · votes des del mòbil"]],
    boto: { text: "crea la teva", url: "personalitza/" },
    visual: { imatge: "img/creador-de-marca.jpg" },
  },
  {
    titol: "el semàfor de cobraments",
    frase: "hi apuntes cada factura i el dia que venç, i et diu qui està fora de termini. també t’escriu el recordatori.",
    fitxa: [["cal", "res"], ["on", "mòbil o ordinador"]],
    boto: { text: "prova’l", url: "semafor/" },
    visual: { imatge: "img/semafor.jpg" },
  },
  {
    titol: "el segon cervell",
    frase: "el cervell és per tenir idees, no per guardar-les. la guia pas a pas per muntar el teu, i el text per començar.",
    fitxa: [["cal", "una IA i un núvol"], ["on", "qualsevol mòbil i ordinador"]],
    boto: { text: "llegeix la guia", url: "https://ivetanoro.github.io/segon-cervell/" },
    visual: { imatge: "https://ivetanoro.github.io/segon-cervell/paradeta-graf.jpg" },
  },
  {
    titol: "intentant trobar l’equilibri",
    frase: "vocació, vida i sou: tria’n dos i mira què li passa a la cara. hi pots posar la teva.",
    fitxa: [["cal", "res"], ["on", "mòbil o ordinador"]],
    boto: { text: "prova-la", url: "equilibri/" },
    visual: { imatge: "img/equilibri.jpg" },
  },
  {
    titol: "tallat",
    frase: "l’editor de reels en català. talles el vídeo tocant les paraules, com si fos un text.",
    fitxa: [["cal", "Claude o Codex"], ["on", "Mac o Windows"]],
    boto: { text: "instal·la’l", url: "https://ivetanoro.github.io/guia-tallat/" },
    visual: { fons: "img/tallat-cafe.jpg", logo: "img/tallat-wordmark.png" },
  },
];

window.AVIAT = [
  { titol: "el meu sistema d’edició", frase: "edito els reels sense tocar cap timeline ni crear un sol keyframe: jo decideixo i claude executa. l’estic acabant de provar en altres ordinadors per compartir-lo.",
    llista: { dalt: true, directe: true, kit: "10246146", text: "apunta’t" } },
  { titol: "app d’estil", frase: "poses un reel que t’agrada i el teu vídeo, i te’l torna editat amb aquell estil.",
    llista: { kit: "10115030", text: "apunta’t" } },
  { titol: "entre línies", frase: "escrius una paraula i les lletres li fan lloc." },
];
