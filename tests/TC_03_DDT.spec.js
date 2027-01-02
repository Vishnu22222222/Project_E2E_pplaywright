import { test, expect } from '@playwright/test';
import { Homepage } from '../Pages/Homepage';
import { EntryPage } from '../Pages/EntryPage';
import { RegisterPage } from '../Pages/RegisterPage';
import { Actionclass } from '../Pages/Actionclass';
import { AccountPage } from '../Pages/Accountpage';
import testData from '../testdata/registrationdata.json' with { type: 'json' };


for ( const data of testData) {

    test(`user registration: ${data.username}`, async ({ page }) => {
        // Test implementation here
  
        const entrypage = new EntryPage(page);
        const homepage = new Homepage(page);
        const registerpage = new RegisterPage(page);
        const accountpage = new AccountPage(page);
        const actionclass = new Actionclass(page);
        
      // Get data from JSON
const Bussname = data.bussname;
const username = data.username;
const email = data.email;
const password = data.password;

// Actions
await actionclass.gotoapplink('https://www.medimention.com/home');
await actionclass.clickelement(entrypage.browsebtn);
await actionclass.clickelement(homepage.signupbtn);

await registerpage.grouptextarea.selectOption({ label: data.groupname });

await actionclass.filltext(registerpage.nameTxt, username);
await actionclass.filltext(registerpage.emailTxt, email);
await actionclass.filltext(registerpage.passwordTxt, password);
await actionclass.filltext(registerpage.confirmpasswordTxt, password);

await actionclass.checkcheckbox(registerpage.agreeetick);
await actionclass.clickelement(registerpage.regbtn);

        //assertion to verify successful registration
        const AccoHead=await accountpage.ACCText();
       expect(AccoHead).toContain(data.bussname);
        const profHead=await accountpage.profText();
       expect(profHead).toContain(data.username);
        

    });
}