import { test, expect } from '@playwright/test';

test('check page title', async ({ page }) => {
    await page.setViewportSize({ width: 1920, height: 1080 }); // Full HD size
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login');
    let title: string = await page.title();
    console.log(title);
    expect(title).toBe('Account Login');
    
})

test('check page url', async ({ page }) => {
    await page.setViewportSize({ width: 1920, height: 1080 }); // Full HD size
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login');
    let url: string = await page.url();
    console.log(url);
    expect(url).toContain('route=account/login');
    
})

test('check page logo', async ({ page }) => {
    await page.setViewportSize({ width: 1920, height: 1080 }); // Full HD size
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login');
    let isLogoPresent: boolean = await page.locator('//img[@class="img-responsive"]').isVisible();
    expect(isLogoPresent).toBeTruthy();
    
})