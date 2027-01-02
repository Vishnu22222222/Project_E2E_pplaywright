
export class Homepage {

    constructor(page) {
        this.page = page;

        this.loginbtn = page.locator("(//a[text()='Login'])[1]");

        this.signupbtn = page.getByRole('link', {
            name: 'join us'
        });
    }

}

    // async clickloginbtn(){
    //     await this.page.getbyrole('link', { name: '(this.signupbtn)'.click()});
    //     }
    // async clicksignupbtn(){
    //     await this.page.getbyrole('link', { name: '(this.loginbtn)'.click()});
    //     }}
