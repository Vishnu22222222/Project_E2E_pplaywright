
import stealthplugin from 'puppeteer-extra-plugin-stealth';
const { chromium } = require('playwright-extra');

const StealthPlugin = require('puppeteer-extra-plugin-stealth');

chromium.use(StealthPlugin());

(async () => {

    const browser = await chromium.launch({ headless: false });

    const page = await browser.newPage();

    await page.goto('https://www.medimention.com/home');

    await browser.close();

})();