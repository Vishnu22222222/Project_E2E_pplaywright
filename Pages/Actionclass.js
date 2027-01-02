
export class Actionclass {

    constructor(page) {
        this.page = page;
    }

    async clickelement(locator) {
        await locator.click();
    }

    async filltext(locator, text) {
        await locator.fill(text);
    }

    async checkcheckbox(locator) {
        await locator.check();
    }

    async gotoapplink(url) {
        await this.page.goto(url);
    }

    async getText(locator) {
        return await locator.textContent();
    }

}
