"""Deterministic frame-by-frame capture of the envelope opening using a fake clock."""
import asyncio, sys
from playwright.async_api import async_playwright

URL = "http://localhost:5173/"
OUT = "/home/user/qa"

FRAMES = [0, 350, 700, 1000, 1400, 1750, 2100, 2450, 2800, 3200, 3600, 4000, 4400, 4800]

async def main(w, h, tag, prefix="f"):
    async with async_playwright() as p:
        b = await p.chromium.launch()
        ctx = await b.new_context(viewport={"width": w, "height": h}, device_scale_factor=2)
        page = await ctx.new_page()
        errs = []
        page.on("pageerror", lambda e: errs.append(str(e)))
        await page.clock.install()
        await page.goto(URL, wait_until="load")
        await page.clock.run_for(2000)
        await page.evaluate("document.fonts.ready")
        await page.clock.run_for(500)
        await page.screenshot(path=f"{OUT}/{tag}-{prefix}00.png")

        await page.get_by_role("button", name="Open Invitation").click()
        elapsed = 0
        for t in FRAMES[1:]:
            await page.clock.run_for(t - elapsed)
            elapsed = t
            await page.screenshot(path=f"{OUT}/{tag}-{prefix}{t:04d}.png")
            print("frame", t)
        print("ERRORS:", errs or "none")
        await b.close()

if __name__ == "__main__":
    tag = sys.argv[1] if len(sys.argv) > 1 else "fx"
    w = int(sys.argv[2]) if len(sys.argv) > 2 else 390
    h = int(sys.argv[3]) if len(sys.argv) > 3 else 844
    asyncio.run(main(w, h, tag))
