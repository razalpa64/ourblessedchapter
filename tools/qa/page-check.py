import asyncio, sys, json
from playwright.async_api import async_playwright

URL = "http://localhost:5173/"
OUT = "/home/user/qa"

async def run(width, height, tag, skip_scene=False):
    async with async_playwright() as p:
        b = await p.chromium.launch()
        ctx = await b.new_context(viewport={"width": width, "height": height}, device_scale_factor=2)
        page = await ctx.new_page()
        errs = []
        page.on("console", lambda m: errs.append(f"{m.type}: {m.text}") if m.type in ("error",) else None)
        page.on("pageerror", lambda e: errs.append(f"pageerror: {e}"))
        await page.goto(URL, wait_until="networkidle")
        await page.evaluate("document.fonts.ready")
        await page.wait_for_timeout(1500)
        await page.screenshot(path=f"{OUT}/{tag}-00-sealed.png")
        await page.get_by_role("button", name="Open the wedding invitation").click()
        await page.wait_for_timeout(9800)
        await page.screenshot(path=f"{OUT}/{tag}-01-hero.png")
        for name, sel in [("countdown", "#countdown"), ("details", "#details"), ("closing", "#closing")]:
            await page.eval_on_selector(sel, "el => window.scrollTo({top: el.offsetTop, behavior: 'instant'})")
            await page.wait_for_timeout(1700)
            await page.screenshot(path=f"{OUT}/{tag}-02-{name}.png")
        await page.wait_for_timeout(500)
        await page.evaluate("window.scrollTo(0,0)")
        await page.wait_for_timeout(1200)
        await page.screenshot(path=f"{OUT}/{tag}-03-full.png", full_page=True)
        m = await page.evaluate("""() => ({
            scrollW: document.documentElement.scrollWidth,
            clientW: document.documentElement.clientWidth,
            height: document.body.scrollHeight,
        })""")
        print(tag, m)
        print("ERR:", errs or "none")
        await b.close()

if __name__ == "__main__":
    tag = sys.argv[1]; w = int(sys.argv[2]); h = int(sys.argv[3])
    asyncio.run(run(w, h, tag))
