exports.Homaepage=
    class Homepage{
    constuctor(page){
        this.page=page;
        this.acchead=page.locator('//a[@class="navbar-brand"]');
        this.profilehead=page.locator('(//span[@class="user-info"])[1]');
    }
    async ACCText(){
        return this.acchead.textContent();
}
async profText(){
    return this.profilehead.textContent();
}}