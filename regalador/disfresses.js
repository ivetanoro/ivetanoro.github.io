/* Les quatre disfresses del regalador. Tot inventat: cap marca, diari, club ni persona real.
   L'element amb data-tornar és on s'ha de mantenir premut per tornar. */
const icona = (fons, lletra, color = '#fff', radi = 6) =>
  'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="${radi}" fill="${fons}"/><text x="16" y="23" font-family="Arial,sans-serif" font-size="19" font-weight="700" text-anchor="middle" fill="${color}">${lletra}</text></svg>`);

const ICONA_REGALADOR = icona('#4a6798', 'R', '#fff', 9);

const DISFRESSES = {
  recepta: {
    nom: 'Recepta de llenties',
    titolGros: 'Llenties estofades amb xampinyons i carbassó',
    titol: 'Llenties estofades amb xampinyons i carbassó, recepta fàcil | cuinetes',
    icona: icona('#1f5c3a', 'c', '#fff', 16),
    html: `
<div class="d-recepta">
  <header class="r-cap"><span class="r-menu">☰</span><b>cuinetes</b><span class="r-cerca">⌕</span></header>
  <article>
    <p class="r-ruta">Receptes <i>/</i> Llegums <i>/</i> Plats de cullera</p>
    <h1 data-tornar>Llenties estofades amb xampinyons i carbassó</h1>
    <p class="r-entrada">Sense remull, amb una sola olla i en menys d'una hora. La recepta que fem servir cada setmana quan refresca.</p>
    <p class="r-autor"><span class="r-avatar">MR</span><span>Per <u>la redacció</u><br><small>Actualitzada el 14 de novembre de 2026 · 5 min de lectura</small></span></p>
    <div class="r-accions"><span>♡ Desa</span><span>⎙ Imprimeix</span><span>↗ Comparteix</span></div>
    <img class="r-foto" src="fotos/llenties.jpg" alt="" onerror="this.remove()">
    <p class="r-salta">↓ Ves directament a la recepta</p>
    <p>Hi ha tantes maneres de fer llenties com cases. Aquesta és la que fem quan volem un plat de cullera sense carn: un sofregit curt, xampinyons ben daurats, tomàquet i les llenties en fred. La llentia pardina aguanta bé la cocció, no es desfà i no demana remull, així que es pot decidir a última hora.</p>
    <p>El que marca la diferència són dues coses petites. La primera, daurar els xampinyons a foc viu i sense remenar gaire, perquè agafin color en lloc de bullir-se. La segona, posar el carbassó al final, tallat en cintes: tres minuts i prou, que quedi sencer.</p>
    <div class="r-anunci">Publicitat</div>
    <section class="r-fitxa">
      <h2>Llenties amb xampinyons i carbassó</h2>
      <p class="r-valor">★★★★★ <span>4,7 · 312 valoracions</span></p>
      <dl><div><dt>Preparació</dt><dd>15 min</dd></div><div><dt>Cocció</dt><dd>45 min</dd></div><div><dt>Total</dt><dd>1 h</dd></div><div><dt>Dificultat</dt><dd>Fàcil</dd></div></dl>
      <div class="r-racions"><span>Racions</span><span class="r-mesmenys"><i>−</i><b>4</b><i>+</i></span></div>
      <h3>Ingredients</h3>
      <ul class="r-ingredients"><li><i></i>350 g de llentia pardina</li><li><i></i>250 g de xampinyons</li><li><i></i>1 carbassó mitjà</li><li><i></i>1 ceba grossa</li><li><i></i>2 pastanagues</li><li><i></i>2 grans d'all</li><li><i></i>400 g de tomàquet triturat</li><li><i></i>1 fulla de llorer</li><li><i></i>1 cullerada de pebre vermell dolç</li><li><i></i>3 cullerades d'oli d'oliva verge extra</li><li><i></i>1 l d'aigua freda</li><li><i></i>Sal i pebre negre</li></ul>
      <h3>Elaboració</h3>
      <ol class="r-passos">
        <li><b>Els xampinyons.</b> Lamineu-los gruixuts. Escalfeu una cullerada d'oli a l'olla, a foc viu, i daureu-los 4 o 5 minuts sense remenar gaire. Reserveu-los en un plat.</li>
        <li><b>El sofregit.</b> A la mateixa olla, amb la resta de l'oli, poseu la ceba i l'all picats i la pastanaga a daus petits. Foc baix, uns 10 minuts, amb una mica de sal.</li>
        <li><b>El tomàquet.</b> Aparteu l'olla del foc, tireu-hi el pebre vermell i remeneu mig minut: si es crema, amarga. Afegiu-hi el tomàquet i deixeu-lo reduir 5 minuts.</li>
        <li><b>Les llenties, en fred.</b> Esbandiu-les i afegiu-les amb el llorer i l'aigua freda. Han de quedar cobertes uns dos dits.</li>
        <li><b>Foc suau.</b> Quan arrenqui el bull, abaixeu-lo al mínim i deixeu-ho 35 minuts amb la tapa mig posada. Si queda eixut, afegiu-hi aigua freda, mai calenta.</li>
        <li><b>El carbassó, al final.</b> Talleu-lo en cintes amb el pelador. Torneu els xampinyons a l'olla, afegiu-hi el carbassó i deixeu-ho 3 minuts més. Proveu-ho de sal ara, no abans.</li>
      </ol>
    </section>
    <h2>Notes de la recepta</h2>
    <ul class="r-notes"><li><b>Sense pelador.</b> El carbassó a mitges llunes fines també va bé; doneu-li un minut més.</li><li><b>Olla de pressió.</b> 12 minuts des que puja la vàlvula, amb 750 ml d'aigua. El carbassó i els xampinyons, després, amb l'olla oberta.</li><li><b>Més contundent.</b> Un grapat d'arròs els últims 15 minuts i un got més d'aigua.</li></ul>
    <h2>Com es conserven</h2>
    <p>Aguanten quatre dies a la nevera en un recipient tancat i fins a tres mesos al congelador. En escalfar-les, afegiu-hi un raig d'aigua. Si en voleu congelar, feu-ho abans de posar-hi el carbassó.</p>
    <table class="r-nutri"><caption>Valors per ració (aproximats)</caption><tr><td>Energia</td><td>402 kcal</td></tr><tr><td>Proteïnes</td><td>25 g</td></tr><tr><td>Hidrats de carboni</td><td>52 g</td></tr><tr><td>Greixos</td><td>10 g</td></tr><tr><td>Fibra</td><td>15 g</td></tr></table>
    <div class="r-butlleti"><b>El menú de la setmana, cada diumenge</b><p>Cinc sopars i la llista de la compra feta.</p><span class="r-camp">El teu correu</span><span class="r-boto">Apunta-m'hi</span></div>
    <h2>48 comentaris</h2>
    <div class="r-comentari"><p class="r-qui"><b>Montse_cuina</b> · fa 3 dies · ★★★★★</p><p>Hi he posat una mica de comí al sofregit i han quedat boníssimes. A casa han repetit tots.</p><p class="r-respon">Respon · 6 m'agrada</p></div>
    <div class="r-comentari"><p class="r-qui"><b>eldeltercer</b> · fa 1 setmana · ★★★★☆</p><p>Es poden fer amb llentia de pot? Vaig just de temps entre setmana.</p><p class="r-respon">Respon · 2 respostes</p></div>
    <div class="r-comentari"><p class="r-qui"><b>Núria P.</b> · fa 2 setmanes · ★★★★★</p><p>Això de posar el carbassó al final no ho feia mai. Canvia molt, queda sencer i no es desfà.</p><p class="r-respon">Respon · 11 m'agrada</p></div>
    <p class="r-mescom">Mostra'n 45 més</p>
    <h2>També et pot agradar</h2>
    <ul class="r-rel"><li><span>Llegums</span>Cigrons amb espinacs i ou dur</li><li><span>Cremes</span>Crema de carbassa amb gingebre</li><li><span>Arrossos</span>Arròs caldós de verdures</li><li><span>Llegums</span>Mongetes seques amb botifarra</li></ul>
  </article>
  <footer><b>cuinetes</b><p>Qui som · Contacte · Publicitat · Avís legal · Política de galetes</p><p>© 2026 cuinetes. Tots els drets reservats.</p></footer>
  <div class="r-galetes"><p>Fem servir galetes pròpies i de tercers per millorar el servei i mostrar-te publicitat.</p><span>Configura</span><b>Accepta</b></div>
</div>`
  },

  acta: {
    nom: 'Acta de veïns',
    titolGros: 'ACTA DE LA JUNTA GENERAL ORDINÀRIA',
    titol: 'Acta_junta_ordinaria_2026.pdf',
    icona: icona('#d93025', 'PDF'.slice(0, 1), '#fff', 4),
    html: `
<div class="d-acta">
  <header class="a-barra"><span class="a-nom">Acta_junta_ordinaria_2026.pdf</span><span class="a-pag">1 / 3</span><span class="a-zoom">− 100% +</span></header>
  <div class="a-full">
    <p class="a-cap">COMUNITAT DE PROPIETARIS<br>Edifici Els Til·lers · Escala B</p>
    <h1 data-tornar>ACTA DE LA JUNTA GENERAL ORDINÀRIA</h1>
    <p>A la ciutat, a les 19.30 hores del dia 12 de novembre de 2026, es reuneixen al vestíbul de la finca, en segona convocatòria, els propietaris que s'indiquen a continuació, prèviament convocats en temps i forma pel president de la comunitat.</p>
    <h2>Assistents</h2>
    <table><tr><th>Entitat</th><th>Coeficient</th><th>Assistència</th></tr>
      <tr><td>Baixos 1a</td><td>8,40 %</td><td>Present</td></tr><tr><td>1r 1a</td><td>11,20 %</td><td>Present</td></tr><tr><td>1r 2a</td><td>11,20 %</td><td>Representat</td></tr>
      <tr><td>2n 1a</td><td>11,20 %</td><td>Present</td></tr><tr><td>2n 2a</td><td>11,20 %</td><td>Absent</td></tr><tr><td>3r 1a</td><td>11,20 %</td><td>Present</td></tr>
      <tr><td>3r 2a</td><td>11,20 %</td><td>Present</td></tr><tr><td>Àtic</td><td>13,40 %</td><td>Representat</td></tr></table>
    <p>Total de coeficients presents i representats: 77,80 %. Hi ha quòrum suficient per constituir vàlidament la junta.</p>
    <h2>Ordre del dia</h2>
    <ol><li>Lectura i aprovació, si escau, de l'acta anterior.</li><li>Aprovació dels comptes de l'exercici 2025-2026.</li><li>Pressupost de despeses per a l'exercici 2026-2027.</li><li>Reparació de la coberta i derrama extraordinària.</li><li>Renovació de càrrecs.</li><li>Precs i preguntes.</li></ol>
    <h2>Acords</h2>
    <p><b>Primer.</b> Es llegeix l'acta de la junta anterior i s'aprova per unanimitat dels assistents.</p>
    <p><b>Segon.</b> L'administració presenta l'estat de comptes, amb uns ingressos de 14.326,00 € i unes despeses de 13.874,52 €, cosa que deixa un saldo favorable de 451,48 €. S'aprova per unanimitat.</p>
    <p><b>Tercer.</b> S'aprova el pressupost ordinari de 14.900,00 €. La quota mensual s'incrementa un 4 % a partir del gener.</p>
    <table><tr><th>Partida</th><th>Import</th></tr><tr><td>Neteja de l'escala</td><td>3.480,00 €</td></tr><tr><td>Ascensor (manteniment)</td><td>2.112,00 €</td></tr><tr><td>Assegurança</td><td>1.865,40 €</td></tr><tr><td>Llum i aigua comunitàries</td><td>2.940,00 €</td></tr><tr><td>Administració</td><td>1.980,00 €</td></tr><tr><td>Fons de reserva</td><td>2.522,60 €</td></tr></table>
    <p><b>Quart.</b> Vistos els tres pressupostos rebuts per a la impermeabilització de la coberta, s'aprova per majoria (un vot en contra, 2n 1a) el de 9.640,00 € més IVA. S'acorda una derrama en quatre rebuts trimestrals, repartida per coeficients.</p>
    <p><b>Cinquè.</b> Es nomena presidenta la propietat del 3r 1a i secretària la propietat del 1r 1a, que accepten el càrrec.</p>
    <p><b>Sisè.</b> Es recorda que no es poden deixar bicicletes ni cotxets al replà. Es demana revisar el temporitzador del llum de l'escala.</p>
    <p>Sense més assumptes a tractar, s'aixeca la sessió a les 21.10 hores, de la qual s'estén aquesta acta.</p>
    <div class="a-signatures"><div>El president</div><div>La secretària</div></div>
    <p class="a-peu">Pàgina 1 de 3</p>
  </div>
</div>`
  },

  manual: {
    nom: 'Manual de la rentadora',
    titolGros: "Manual d'instruccions",
    titol: 'Nordvik LV-7142 · Manual d’instruccions',
    icona: icona('#e8eaed', 'N', '#3c4043', 4),
    html: `
<div class="d-manual">
  <header class="m-cap"><b>NORDVIK</b><span>Suport › Rentadores › LV-7142</span></header>
  <article>
    <p class="m-codi">LV-7142 · Rentadora de càrrega frontal 7 kg · 1400 rpm</p>
    <h1 data-tornar>Manual d'instruccions</h1>
    <p class="m-idx">Contingut: 1. Seguretat · 2. Instal·lació · 3. Programes · <b>4. Resolució de problemes</b> · 5. Manteniment</p>
    <div class="m-avis"><b>⚠ ADVERTIMENT</b>Desconnecteu sempre l'aparell de la xarxa elèctrica abans de fer qualsevol operació de neteja o manteniment. No obriu la porta amb aigua al tambor.</div>
    <h2>3. Taula de programes</h2>
    <table><tr><th>Programa</th><th>Temp.</th><th>Càrrega</th><th>Durada</th></tr>
      <tr><td>Cotó</td><td>40 °C</td><td>7 kg</td><td>2 h 35</td></tr><tr><td>Eco 40-60</td><td>—</td><td>7 kg</td><td>3 h 28</td></tr><tr><td>Sintètics</td><td>30 °C</td><td>3,5 kg</td><td>1 h 45</td></tr>
      <tr><td>Delicats</td><td>30 °C</td><td>2 kg</td><td>0 h 58</td></tr><tr><td>Llana</td><td>Fred</td><td>1,5 kg</td><td>0 h 42</td></tr><tr><td>Ràpid 15'</td><td>30 °C</td><td>2 kg</td><td>0 h 15</td></tr></table>
    <h2>4. Resolució de problemes</h2>
    <p>Si a la pantalla apareix un codi, consulteu la taula abans de trucar al servei tècnic.</p>
    <table><tr><th>Codi</th><th>Causa possible</th><th>Solució</th></tr>
      <tr><td>E10</td><td>No entra aigua</td><td>Comproveu que l'aixeta és oberta i que la mànega no està doblegada.</td></tr>
      <tr><td>E21</td><td>No desaigua</td><td>Netegeu el filtre de la bomba (vegeu 5.2).</td></tr>
      <tr><td>E40</td><td>Porta mal tancada</td><td>Premeu la porta fins a sentir el clic.</td></tr>
      <tr><td>E52</td><td>Càrrega desequilibrada</td><td>Repartiu la roba dins del tambor i torneu a centrifugar.</td></tr>
      <tr><td>E90</td><td>Error electrònic</td><td>Desendolleu l'aparell 2 minuts. Si continua, contacteu amb el servei tècnic.</td></tr></table>
    <div class="m-nota"><b>NOTA</b>Una petita quantitat d'aigua al calaix del detergent en acabar el programa és normal.</div>
    <h2>5.2 Neteja del filtre de la bomba</h2>
    <ol><li>Obriu la tapa inferior dreta amb una moneda.</li><li>Col·loqueu un recipient pla a sota per recollir l'aigua.</li><li>Gireu el filtre en sentit contrari a les agulles del rellotge i retireu-lo.</li><li>Netegeu-lo sota l'aixeta i torneu-lo a col·locar ben collat.</li></ol>
    <div class="m-esquema"><span>1</span><span>2</span><span>3</span><span>4</span></div>
    <p class="m-peu">Nordvik Electrodomèstics · Ref. 7142-CA-03 · Pàg. 18</p>
  </article>
</div>`
  },

  diari: {
    nom: 'Diari esportiu',
    titolGros: 'EL XUT',
    titol: 'El Xut · Tota l’actualitat esportiva',
    icona: icona('#d1121f', 'X', '#fff', 4),
    html: `
<div class="d-diari">
  <header class="x-cap"><h1 data-tornar>EL XUT</h1><span>Dimecres, 2 de desembre</span></header>
  <nav class="x-menu"><span class="on">Futbol</span><span>Bàsquet</span><span>Motor</span><span>Tennis</span><span>Poliesportiu</span><span>Opinió</span></nav>
  <div class="x-directe"><b>DIRECTE</b>Atlètic Serrallarga 1 – 1 Port Blau · min. 67</div>
  <article class="x-portada">
    <div class="x-foto"></div>
    <p class="x-sobre">LLIGA · JORNADA 15</p>
    <h2>El Port Blau remunta en sis minuts i dorm líder</h2>
    <p>Dos gols al tram final capgiren un partit que el Racing Montagut tenia controlat. El tècnic local demana calma: «Encara no hem guanyat res».</p>
  </article>
  <section class="x-llista">
    <article><div class="x-mini"></div><div><p class="x-sobre">MERCAT</p><h3>El Serrallarga busca un davanter abans que tanqui el mercat d'hivern</h3></div></article>
    <article><div class="x-mini"></div><div><p class="x-sobre">BÀSQUET</p><h3>Pròrroga i triple sobre la botzina al pavelló de Llevant</h3></div></article>
    <article><div class="x-mini"></div><div><p class="x-sobre">POLÈMICA</p><h3>El gol anul·lat que ningú no sap explicar: així ho va veure la sala de vídeo</h3></div></article>
    <article><div class="x-mini"></div><div><p class="x-sobre">MOTOR</p><h3>Pluja, tres banderes vermelles i un podi que no esperava ningú</h3></div></article>
  </section>
  <section class="x-taula"><h4>Classificació</h4>
    <table><tr><th></th><th>Equip</th><th>PJ</th><th>Pts</th></tr><tr><td>1</td><td>CF Port Blau</td><td>15</td><td>34</td></tr><tr><td>2</td><td>Racing Montagut</td><td>15</td><td>32</td></tr><tr><td>3</td><td>Atlètic Serrallarga</td><td>14</td><td>29</td></tr><tr><td>4</td><td>UE Llevant Nord</td><td>15</td><td>27</td></tr><tr><td>5</td><td>Esportiu Rocaverda</td><td>15</td><td>24</td></tr></table></section>
  <section class="x-opinio"><h4>Opinió</h4><p><b>La contracrònica.</b> Hi ha equips que juguen bé i equips que guanyen. Aquest diumenge en vam veure un de cada.</p></section>
  <footer>El Xut · Qui som · Publicitat · Avís legal · Galetes</footer>
</div>`
  }
};
