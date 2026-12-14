// Décline les scènes 16:9 de la vidéo de lancement en 9:16 : mêmes horloges, mise en page recomposée.
// usage : node vertical-scenes.cjs   (depuis le dossier Teranga Talents)
const fs = require("fs");
const src = "video-lancement/compositions/", dst = "video-lancement-9x16/compositions/";
const rep = (file, pairs) => {
  let s = fs.readFileSync(src + file, "utf8");
  for (const [a, b] of pairs) {
    if (!s.includes(a)) throw new Error(file + " : motif absent -> " + a.slice(0, 80));
    s = s.split(a).join(b);
  }
  s = s.split('data-width="1920" data-height="1080"').join('data-width="1080" data-height="1920"');
  fs.writeFileSync(dst + file, s);
  console.log("ok", file);
};

rep("cercle.html", [
  ["#c-stage { position: absolute; left: 240px; top: 160px;", "#c-stage { position: absolute; left: 160px; top: 200px;"],
  [".c-word { position: absolute; left: 1080px; top: 0; height: 1080px; width: 800px;\n      display: flex; flex-direction: column; justify-content: center;\n      font-weight: 900; color: #f6f5ef; font-size: 180px;",
    ".c-word { position: absolute; left: 150px; top: 1020px; width: 860px;\n      font-weight: 900; color: #f6f5ef; font-size: 150px;"],
  [".c-sport { font-size: 160px;", ".c-sport { font-size: 150px;"],
  [".c-plate div { font-weight: 900; font-size: 330px;", ".c-plate div { font-weight: 900; font-size: 210px;"],
]);

rep("pourtoi.html", [
  ["#t-mark { position: absolute; left: 820px; top: 300px;", "#t-mark { position: absolute; left: 400px; top: 330px;"],
  ["#t-word { position: absolute; left: 860px; top: 316px; color: #f6f5ef; }", "#t-word { position: absolute; left: 0; top: 660px; width: 1080px; text-align: center; color: #f6f5ef; }"],
  ["margin-top: 16px; padding-left: 4px; }", "margin-top: 16px; padding-left: 0.36em; }"],
  ["#t-line { position: absolute; left: 420px; top: 660px; font-weight: 900; font-size: 190px;", "#t-line { position: absolute; left: 90px; top: 960px; width: 920px; font-weight: 900; font-size: 170px; line-height: 0.9;"],
  ["width: 1920px; height: 1080px; background: #f6f5ef;", "width: 1080px; height: 1920px; background: #f6f5ef;"],
  ['    tl.fromTo("#t-mark", { x: 0 }, { x: -400, duration: 0.4, ease: "power3.inOut" }, 0.45);\n', ""],
  ['tl.fromTo("#t-word", { x: -110, clipPath: "inset(0% 100% 0% 0%)" }, { x: -110, clipPath: "inset(0% 0% 0% 0%)",', 'tl.fromTo("#t-word", { clipPath: "inset(0% 50% 0% 50%)" }, { clipPath: "inset(0% 0% 0% 0%)",'],
  ["{ y: 1080 }, { y: 0, duration: 0.33", "{ y: 1920 }, { y: 0, duration: 0.33"],
]);

rep("inscris.html", [
  [".i-h { position: absolute; left: 120px; top: 130px; font-weight: 900; font-size: 140px;", ".i-h { position: absolute; left: 80px; top: 260px; width: 940px; font-weight: 900; font-size: 128px;"],
  ["#i-url { position: absolute; left: 110px; top: 330px; font-weight: 900; font-size: 330px;", "#i-url { position: absolute; left: 70px; top: 470px; font-weight: 900; font-size: 196px;"],
  ["#i-tiles { position: absolute; left: 120px; top: 480px; width: 1722px; height: 466px; }", "#i-tiles { position: absolute; left: 70px; top: 760px; width: 940px; height: 386px; }"],
  ['<span class="w g">PASSEPORT</span> <span class="w g">SPORTIF.</span>', '<span class="w g">PASSEPORT</span><br /><span class="w g">SPORTIF.</span>'],
  ['src="assets/img/tuiles.png"', 'src="assets/img/tuiles-2.png"'],
  ['{ x: 900, opacity: 0, filter: "blur(12px)" }', '{ x: 700, opacity: 0, filter: "blur(12px)" }'],
]);

rep("filme.html", [
  ["#m-phone { position: absolute; left: 1230px; top: 72px; width: 460px; height: 936px; background: #07140d; border-radius: 66px; padding: 16px; }",
    "#m-phone { position: absolute; left: 360px; top: 600px; width: 360px; height: 716px; background: #07140d; border-radius: 52px; padding: 12px; }"],
  ["#m-screen { position: relative; width: 428px; height: 904px; border-radius: 52px;", "#m-screen { position: relative; width: 336px; height: 692px; border-radius: 42px;"],
  ["#m-rec { position: absolute; left: 0; top: 46px; width: 428px;", "#m-rec { position: absolute; left: 0; top: 32px; width: 336px;"],
  ["#m-btn { position: absolute; left: 176px; bottom: 44px; width: 76px; height: 76px;", "#m-btn { position: absolute; left: 134px; bottom: 30px; width: 68px; height: 68px;"],
  [".m-h { position: absolute; left: 120px; top: 260px; width: 1040px; font-weight: 900; font-size: 140px;", ".m-h { position: absolute; left: 80px; top: 230px; width: 940px; font-weight: 900; font-size: 108px;"],
  [".m-big { position: absolute; left: 120px; top: 380px; width: 1080px; font-weight: 900; font-size: 165px;", ".m-big { position: absolute; left: 80px; top: 250px; width: 940px; font-weight: 900; font-size: 140px;"],
  ['<span class="w">TON</span> <span class="w acc">TÉLÉPHONE.</span>', '<span class="w">TON</span><br /><span class="w acc">TÉLÉPHONE.</span>'],
  ['<div class="in">EN <span class="acc">COMPÉTITION.</span></div>', '<div class="in">EN<br /><span class="acc">COMPÉTITION.</span></div>'],
  ["{ y: 1100 }, { y: 0, duration: 0.6", "{ y: 1400 }, { y: 0, duration: 0.6"],
]);

rep("publie.html", [
  ["#u-h { position: absolute; left: 120px; top: 130px; font-weight: 900; font-size: 170px;", "#u-h { position: absolute; left: 80px; top: 250px; width: 940px; font-weight: 900; font-size: 160px;"],
  ['<span class="w">TES</span> <span class="w">VIDÉOS</span><br />', '<span class="w">TES</span><br /><span class="w">VIDÉOS</span><br />'],
  ["#u-row { position: absolute; left: 120px; top: 640px; width: 1680px;", "#u-row { position: absolute; left: 80px; top: 800px; width: 920px;"],
  ["#u-row .t1 { font-weight: 600; font-size: 60px; margin-top: 60px; }", "#u-row .t1 { font-weight: 600; font-size: 54px; margin-top: 50px; }"],
  ["#u-row .t2 { font-weight: 400; font-size: 40px; color: #5d6b62; margin-top: 16px; }", "#u-row .t2 { font-weight: 400; font-size: 38px; color: #5d6b62; margin-top: 14px; line-height: 1.35; }"],
  ["width: 1920px; height: 1080px; background: #40d43a;", "width: 1080px; height: 1920px; background: #40d43a;"],
  ["#u-big { position: absolute; left: 130px; top: 250px; font-weight: 900; font-size: 270px;", "#u-big { position: absolute; left: 80px; top: 420px; font-weight: 900; font-size: 220px;"],
  ['<span class="w">FAIS</span> <span class="w">VOIR</span><br /><span class="w">TON</span> <span class="w">TALENT&nbsp;!</span>',
    '<span class="w">FAIS</span><br /><span class="w">VOIR</span> <span class="w">TON</span><br /><span class="w">TALENT&nbsp;!</span>'],
  ["{ y: 1080 }, { y: 0, duration: 0.35", "{ y: 1920 }, { y: 0, duration: 0.35"],
]);

rep("offres.html", [
  ["#o-h { position: absolute; left: 120px; top: 110px;", "#o-h { position: absolute; left: 70px; top: 220px; width: 940px;"],
  ["font-size: 130px; line-height: 0.88; letter-spacing: -0.01em; text-transform: uppercase; }", "font-size: 108px; line-height: 0.88; letter-spacing: -0.01em; text-transform: uppercase; }"],
  ['<span class="w">ET</span> <span class="w">LES</span> <span class="w">RECRUTEURS</span><br />', '<span class="w">ET</span><br /><span class="w">LES</span> <span class="w">RECRUTEURS</span><br />'],
  ['<span class="w">LEURS</span> <span class="w g">OFFRES.</span>', '<span class="w">LEURS</span><br /><span class="w g">OFFRES.</span>'],
  ["#o-card { position: absolute; left: 120px; top: 470px; width: 1680px; height: 430px;", "#o-card { position: absolute; left: 70px; top: 660px; width: 940px; height: 560px;"],
  ["#o-card .t1 { position: absolute; left: 60px; top: 56px; font-family", "#o-card .t1 { position: absolute; left: 50px; top: 46px; width: 840px; line-height: 0.98; font-family"],
  ["font-weight: 800; font-size: 84px;", "font-weight: 800; font-size: 76px;"],
  ["#o-card .t2 { position: absolute; left: 60px; top: 170px; width: 1500px;", "#o-card .t2 { position: absolute; left: 50px; top: 230px; width: 840px;"],
  ["#o-btn { position: absolute; left: 60px; top: 282px;", "#o-btn { position: absolute; left: 50px; top: 420px;"],
  ["width: 1920px; height: 1080px; background: #40d43a;", "width: 1080px; height: 1920px; background: #40d43a;"],
  ["#o-post { position: absolute; left: 140px; top: 280px;", "#o-post { position: absolute; left: 80px; top: 440px;"],
  ["font-size: 260px; line-height: 0.88; color: #102e22;", "font-size: 200px; line-height: 0.88; color: #102e22;"],
  ['<span class="w">TU</span> <span class="w">POSTULES&nbsp;!</span>', '<span class="w">TU</span><br /><span class="w">POSTULES&nbsp;!</span>'],
  ["{ x: 1500, y: 1120 }, { x: 420, y: 770,", "{ x: 900, y: 1500 }, { x: 364, y: 1098,"],
  ['circle(0px at 436px 798px)" }, { clipPath: "circle(2300px at 436px 798px)"', 'circle(0px at 380px 1126px)" }, { clipPath: "circle(2300px at 380px 1126px)"'],
]);
