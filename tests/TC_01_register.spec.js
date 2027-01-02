    // await entrypage.gotoapplink();
    // await entrypage.clickbrowsebtn();
    // await homepage.clickloginbtn();
    // await homepage.clicksignupbtn();
    // await registerpage.entername('Admin','testuser','testuser@example.com','Password123','Password123');
    // await page.waitForTimeout(5000);
   
import { test, expect } from '@playwright/test';
import { Homepage } from '../Pages/Homepage';
import { EntryPage } from '../Pages/EntryPage';
import { RegisterPage } from '../Pages/RegisterPage';
import { Actionclass } from '../Pages/Actionclass';
import { AccountPage } from '../Pages/Accountpage';

test('user registration', async ({ page }) => {

    const entrypage = new EntryPage(page);
    const homepage = new Homepage(page);
    const registerpage = new RegisterPage(page);
    const accountpage = new AccountPage(page);
    const actionclass = new Actionclass(page);

    // Navigate to application
    await actionclass.gotoapplink('https://www.medimention.com/home');

    // Navigate to registration page
    await actionclass.clickelement(entrypage.browsebtn);
    await actionclass.clickelement(homepage.signupbtn);

    // Registration form
    await registerpage.grouptextarea.selectOption({ label: 'Blood bank' });

    await actionclass.filltext(registerpage.nameTxt, 'testuser');
    await actionclass.filltext(registerpage.emailTxt, 'testuser@example.com');
    await actionclass.filltext(registerpage.passwordTxt, 'Password123');
    await actionclass.filltext(registerpage.confirmpasswordTxt, 'Password123');

    await actionclass.checkcheckbox(registerpage.agreeetick);

    await actionclass.clickelement(registerpage.regbtn);

    //assertion to verify successful registration
    const AccoHead=await accountpage.ACCText();
    await expect(AccoHead.includes('test bussiness')).tobe(true);
    const profHead=await accountpage.profText();
    await expect(profHead.includes('testuser')).tobe(true);
})

