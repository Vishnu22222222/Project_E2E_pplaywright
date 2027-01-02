
export class RegisterPage {

    constructor(page) {
        this.page = page;

        this.grouptextarea = page.locator('#userRole');

        this.nameTxt = page.locator('#DetailName');

        this.emailTxt = page.locator('#userEmail');

        this.passwordTxt = page.locator('#userPass');

        this.confirmpasswordTxt = page.locator('#userpass1');

        this.agreeetick = page.locator('[type="checkbox"]');

        this.regbtn = page.locator("//button[normalize-space()='Register']");
    }

}

    // async entername(Bgroup,Uname,Uemail,Upassword,Uconfirmpassword){

    //     await this.grouptextarea.selectOption(Bgroup);
    //     await this.nameTxt.fill(Uname);
    //     await this.emailTxt.fill(Uemail);
    //    await this.passwordTxt.fill(Upassword);
    //      await this.confirmpasswordTxt.fill(Uconfirmpassword);
    //     await this.agreeetick.check();
    //     await this.regbtn.click();
    //     }    