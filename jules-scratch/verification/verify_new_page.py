import asyncio
from playwright.async_api import async_playwright
import os

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        page = await browser.new_page()

        # Get the absolute path to the HTML file
        file_path = os.path.abspath('kampanj-ivecodaily-box-and-lift.html')

        # Go to the local HTML file
        await page.goto(f'file://{file_path}')

        # Wait for the page to load and cards to be present
        await page.wait_for_selector('#model-grid .model-card')

        # Take a screenshot of the main page
        await page.screenshot(path='jules-scratch/verification/new_main_page.png')

        # Find and click the first model card to open the modal
        first_card = page.locator('#model-grid > div').first
        await first_card.click()

        # Wait for the modal to be visible and animation to complete
        modal_content = page.locator('#modal-content')
        await modal_content.wait_for(state='visible')
        await page.wait_for_timeout(500) # Wait for animation

        # Take a screenshot of the modal
        await page.screenshot(path='jules-scratch/verification/new_modal_view.png')

        await browser.close()

if __name__ == '__main__':
    asyncio.run(main())