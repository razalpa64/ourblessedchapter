import asyncio, sys, time
from playwright.async_api import async_playwright

SLOW = 3
URL = f"http://localhost:5173/?slow={SLOW}"
STEPS = [(900, "untie"), (2700, "bandgone"), (4300, "seal"), (6400, "flapmid"),
         (8200, "flapopen"), (10200, "risemid"), (11500, "out"), (12500, "sink")]

async def shoot(tag, w, h):
    w, h = int(w), int(h)
    async with async_playwright() as p:
        b = await p.chromium.launch()
        ctx = await b.new_context(viewport={"width": w, "height": h}, device_scale_factor=1)
        pg = await ctx.new_page()
        await pg.goto(URL, wait_until="load", timeout=20000)
        await pg.wait_for_timeout(2600)
        await pg.screenshot(path=f"/home/user/qa/{tag}-00-sealed.png")
        await pg.get_by_role("button", name="Open the wedding invitation").click()
        t0 = time.time()
        for target, label in STEPS:
            await asyncio.sleep(max(0, target / 1000 - (time.time() - t0)))
            await pg.screenshot(path=f"/home/user/qa/{tag}-{label}.png")
            print(label, round(time.time() - t0, 1), flush=True)
        await b.close()

async def main():
    await asyncio.wait_for(shoot(*sys.argv[1:]), timeout=100)

asyncio.run(main())
