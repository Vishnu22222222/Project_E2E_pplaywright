
export class EntryPage {

    constructor(page) {
        this.page = page;

        this.browsebtn = page.getByRole('link', {
            name: 'browse'
        });
    }

}

    // async gotoapplink(){
    //     await paeg.goto('https://www.medimention.com/#google_vignette');

    // }
    // async clickbrowsebtn(){
    //     await this.page.getbyrole('link', { name: '(this.browsebtn)'.click()});
    // }
