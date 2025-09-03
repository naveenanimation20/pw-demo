import { test, expect, Locator } from '@playwright/test';

test('check title', async ({ page }) => { 
    await page.goto('https://www.google.com');
    await expect(page).toHaveTitle('Google');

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
})