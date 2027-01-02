
export class AccountPage {

    constructor(page) {
        this.page = page;

        this.acchead = page.locator('//a[@class="navbar-brand"]');

        this.profilehead = page.locator('(//span[@class="user-info"])[1]');
    }

    async ACCText() {
        return await this.acchead.textContent();
    }

    async profText() {
        return await this.profilehead.textContent();
    }

}
