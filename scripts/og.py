"""SNSに出す画像（1200×630）を、組み立て済みのページから作る。

使い方: npm run build のあと、dist を http://localhost:4500 で配信した状態で
  uv run --no-project --with playwright --with pillow python scripts/og.py
"""
import io
import pathlib

from PIL import Image
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "public/og"
URL = "http://localhost:4500"
WORKS = [f.stem for f in sorted((ROOT / "src/content/works").glob("*.md"))]

BASE = """
  html, body { margin: 0; overflow: hidden; }
  .og { position: relative; width: 1200px; height: 630px; box-sizing: border-box; padding: 60px 64px; color: #fff; overflow: hidden; }
  .og .by { font-size: 24px; font-weight: 700; margin: 0; }
  .og h1 { font-weight: 900; line-height: 1.2; letter-spacing: -0.015em; margin: 0; }
  .og h1 span { display: inline-block; }
"""
WORK_CSS = BASE + """
  .og { background: var(--bg); }
  .og .text { position: absolute; left: 64px; bottom: 60px; width: 440px; }
  .og h1 { font-size: 58px; }
  .og .tag { font-size: 27px; line-height: 1.55; margin: 16px 0 0; }
  .og .tag span { display: inline-block; }
  .og .pic { position: absolute; left: 550px; top: 60px; width: 590px; height: 510px; display: grid; align-content: center; justify-items: center; }
  .og .pic > img { max-width: 100%; max-height: 510px; width: auto; height: auto; }
  .og .pic .shots { width: 100%; }
  .og.low .text { width: 900px; bottom: 270px; }
  .og.low .pic { left: 64px; top: 410px; width: 1072px; height: 160px; }
"""
WORK_JS = """() => {
  const q = (s) => document.querySelector(s), pic = q('.one, .shots').cloneNode(true), src = q('.one');
  const low = src && src.naturalWidth / src.naturalHeight > 4;
  const og = document.createElement('div'); og.className = 'og' + (low ? ' low' : '');
  og.innerHTML = '<p class="by">Akira Matsumoto Portfolio 2026</p><div class="text"></div><div class="pic"></div>';
  og.children[1].append(q('.head h1').cloneNode(true), q('.head .tag').cloneNode(true)); og.children[2].append(pic);
  og.querySelectorAll('img').forEach((i) => { i.sizes = '1200px'; i.classList.remove('one', 'tall'); });
  document.body.replaceChildren(og);
}"""
TOP_CSS = BASE + """
  .og { background: #000; display: flex; flex-direction: column; justify-content: center; gap: 64px; }
  .og h1 { font-size: 104px; } .og h1 b { display: block; font-weight: 900; }
  .og ul { display: flex; gap: 36px; list-style: none; margin: 0; padding: 0; }
  .og li img { display: block; width: 100px; height: 100px; object-fit: contain; border-radius: 20%; }
"""
TOP_JS = """() => {
  const icons = [...document.querySelectorAll('.overview .spot img')].map((i) => i.src);
  document.documentElement.className = '';
  document.body.innerHTML = '<div class="og"><h1><b>Akira Matsumoto</b><b>Portfolio 2026</b></h1><ul>' + icons.map((s) => `<li><img src="${s}"></li>`).join('') + '</ul></div>';
}"""


def shoot(page, path, js, css, name):
    page.goto(URL + path)
    page.evaluate(js)
    page.add_style_tag(content=css)
    page.evaluate("Promise.all([document.fonts.ready, ...[...document.images].map((i) => i.decode())])")
    page.wait_for_timeout(200)
    Image.open(io.BytesIO(page.screenshot())).convert("RGB").save(OUT / f"{name}.jpg", quality=88)


with sync_playwright() as p:
    browser = p.chromium.launch(executable_path="/usr/bin/google-chrome")
    page = browser.new_page(viewport={"width": 1200, "height": 630}, reduced_motion="reduce")
    shoot(page, "/", TOP_JS, TOP_CSS, "top")
    for w in WORKS:
        shoot(page, f"/works/{w}/", WORK_JS, WORK_CSS, w)
    browser.close()
