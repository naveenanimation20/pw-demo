import { Browser, BrowserContext, chromium, Locator, Page } from "playwright";

(async () => {
    
    let browser:Browser = await chromium.launch({ headless: false });
    let context:BrowserContext = await browser.newContext();
    let page: Page = await context.newPage();
    await page.goto('https://www.google.com');
    let search: Locator = page.locator("textarea[name='q']");
    
    let title: string = await page.title();
    console.log(title);

    let url: string = await page.url();
    console.log(url);

    //search.fill('naveen automation labs');
   await search.pressSequentially('naveen automation labs ', { delay: 100 });
   await search.highlight();
    let text = await search.getAttribute('title');
    page.keyboard.press('Enter');
    console.log(text);

    //page.close();

})();


