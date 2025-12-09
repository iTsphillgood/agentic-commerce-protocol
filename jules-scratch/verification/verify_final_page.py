import asyncio
from playwright.async_api import async_playwright, expect
import os

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch()

        # --- Desktop Verification ---
        page = await browser.new_page()
        file_path = os.path.abspath('index.html')
        await page.goto(f'file://{file_path}')
        await page.wait_for_selector('#model-grid .model-card')

        # Screenshot of the full desktop page
        await page.screenshot(path='jules-scratch/verification/final_desktop_full.png', full_page=True)

        # --- Mobile Verification ---
        iphone_13_pro = p.devices['iPhone 13 Pro']
        mobile_page = await browser.new_page(**iphone_13_pro)
        await mobile_page.goto(f'file://{file_path}')
        await mobile_page.wait_for_selector('#model-grid .model-card')

        # Screenshot of the full mobile page
        await mobile_page.screenshot(path='jules-scratch/verification/final_mobile_full.png', full_page=True)

        # --- Modal Verification (on Desktop) ---
        first_card = page.locator('#model-grid > div').first
        await first_card.click()
        modal_content = page.locator('#modal-content')
        await modal_content.wait_for(state='visible')
        await page.wait_for_timeout(500) # Wait for animation

        # Screenshot of the modal
        await page.screenshot(path='jules-scratch/verification/final_modal_view.png')

        await browser.close()

if __name__ == '__main__':
    asyncio.run(main())