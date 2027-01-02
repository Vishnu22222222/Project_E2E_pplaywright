import { test, expect } from '@playwright/test';
import { Homepage } from '../Pages/Homepage';
import { EntryPage } from '../Pages/EntryPage';
import { RegisterPage } from '../Pages/RegisterPage';
import { Actionclass } from '../Pages/Actionclass';
import { AccountPage } from '../Pages/Accountpage';
import testData from '../testdata/registrationdata.json' with { type: 'json' };
import { coustomertests } from '../Fixtures/testfixture';


    test('user reg with fixture data', async ({ page, testdata }) => {

        const entrypage = new EntryPage(page);
        const homepage = new Homepage(page);
        const registerpage = new RegisterPage(page);
        const accountpage = new AccountPage(page);
        const actionclass = new Actionclass(page);
        
    //Random Data
const Bussname = testdata.Bussname;
const username = testdata.username;
const email = testdata.email;
const password = testdata.password;

// Actions
await actionclass.gotoapplink('https://www.medimention.com/home');
await actionclass.clickelement(entrypage.browsebtn);
await actionclass.clickelement(homepage.signupbtn);

await registerpage.grouptextarea.selectOption({ index: testdata.id });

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
        await page.waitForTimeout(5000);
    }
);