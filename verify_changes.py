
import asyncio
from playwright.async_api import async_playwright
import os

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        page = await browser.new_page()

        # Construct the absolute file path
        html_file_path = os.path.abspath('index.html')

        # Use the file:// protocol to open the local file
        await page.goto(f'file://{html_file_path}')

        # Create a directory for verification screenshots if it doesn't exist
        os.makedirs('/home/jules/verification', exist_ok=True)

        # Take a full-page screenshot
        await page.screenshot(path='/home/jules/verification/verification.png', full_page=True)

        await browser.close()

if __name__ == '__main__':
    asyncio.run(main())
