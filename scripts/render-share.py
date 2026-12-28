"""用本网站标和插画生成 1200 × 630 分享卡。运行前设置 CHROMIUM_PATH。"""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
public = root / "public"
output = public / "share"
cards = {
    "gps": (
        ("生活实验", "手机没信号，<br>GPS 怎么定位？", "调一调测距误差，看看蓝点会偏多远。"),
        ("Everyday labs", "How does GPS work<br>without cell service?", "Change the distances and watch the position shift.")),
    "java": (
        ("Java 第一课", "用循环算总数", "逐笔追踪变量，找出程序的返回值。"),
        ("First Java lesson", "Add up changes<br>with a loop", "Trace the running total and find the return value.")),
    "solar": (
        ("光储实战", "核对一张<br>光储电站月表", "推演 2,976 个时段，再核对电表读数。"),
        ("Solar and storage", "Check a month of<br>meter readings", "Simulate 2,976 intervals and reconcile the meter.")),
}
style = """
*{box-sizing:border-box}
body{margin:0;width:1200px;height:630px;background:#f9f5eb;color:#142c40;
font:600 29px "Segoe UI","Microsoft YaHei",sans-serif;padding:64px}
header{display:flex;gap:16px;align-items:center;font:bold 35px Georgia}
header b{transform:rotate(-5deg);background:#c64729;color:white;padding:13px 5px;border-radius:13px;font:bold 28px Georgia;letter-spacing:-1px}
section{position:absolute;left:64px;top:194px;width:680px}
strong{color:#b73d26}
h1{font:700 64px/1.21 Georgia,"Microsoft YaHei";margin:26px 0}
p{font-size:27px;line-height:1.5;font-weight:500;margin:0;color:#385369}
aside{position:absolute;right:64px;top:104px;width:360px;height:422px;border-radius:36px;
display:grid;place-items:center;background:#e1efea;overflow:hidden}
aside svg,aside img{width:78%}
.gps img{width:100%;height:100%;object-fit:cover;object-position:78% 50%}
.java{background:#fae5cc}
footer{position:absolute;bottom:0;left:0;right:0;height:12px;background:#227265}
"""


def render(page):
    solar = (root / "src/components/EnergyLaunch.astro").read_text(encoding="utf-8")
    station = "<svg " + solar.split("<svg ", 1)[1].split("</svg>", 1)[0] + "</svg>"
    art = {"gps": '<img src="design/satellite.webp">', "java": '<img src="design/nav-practice.svg">', "solar": station}
    output.mkdir(exist_ok=True)
    page.goto((public / "tool").as_uri() + "/")
    for key, pair in cards.items():
        for lang, (topic, title, subtitle) in zip(("zh", "en"), pair):
            html = f"""<!doctype html><html lang="{lang}"><meta charset="utf-8">
            <base href="{public.as_uri()}/"><style>{style}</style>
            <header><b>404</b> objectnotfound</header>
            <section><strong>{topic}</strong><h1>{title}</h1><p>{subtitle}</p></section>
            <aside class="{key}">{art[key]}</aside><footer></footer></html>"""
            page.set_content(html)
            page.evaluate("document.fonts.ready")
            assert page.evaluate("""() => document.querySelector('section').getBoundingClientRect().bottom<600 &&
              document.querySelector('section').scrollWidth<=680 &&
              Array.from(document.images).every(img => img.naturalWidth>0)"""), key
            page.screenshot(path=output / f"{key}-{lang}.jpg", quality=93)


if __name__ == "__main__":
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.environ.get("CHROMIUM_PATH"))
        render(browser.new_page(viewport={"width": 1200, "height": 630}))
        browser.close()
