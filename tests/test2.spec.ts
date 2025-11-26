import{test} from "../fixtures/fixtures";
import {fakerdata} from "../utils/Fakerdata";
import RegistrationDetails from "../testdata/RegistrationDetails.json";

test("test2",async({page,registerPage,basePage,homePage,genericPage})=>{

    await basePage.gotoPage('/');
    let emails:string[] = [];
    for(let i=0;i<5;i++){
        emails[i] = fakerdata.getemail();
    }
    console.log(emails);
    const emailObject: Record<string, string> = {};
    emails.forEach((email, index) => {
    emailObject[`email${index + 1}`] = email;
});
    console.log(emailObject);
    const jsonData = JSON.stringify(emailObject);
    console.log(jsonData);

    for(let i=0;i<5;i++){
        const currentEmail = emailObject[`email${i + 1}`];
        await homePage.clickRegisterBtn();
        await registerPage.randomRegisterAction(currentEmail);  
        await genericPage.logoutAction();
    }
    console.log(emails[3]);
    await page.waitForTimeout(1000);

    await homePage.clickLoginBtn();
    await genericPage.loginAction(emails[3],RegistrationDetails.Password);

})