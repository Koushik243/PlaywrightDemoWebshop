import { test } from "../fixtures/fixtures";
import Assertions from "../testdata/Assertions.json";
import { BasePage } from "../pages/BasePage";



test("test", async ({ homePage, genericPage, addingCartPage, shoppingCartPage, checkOutPage, registerPage, basePage }) => {
    await basePage.gotoPage("/");
    await homePage.clickRegisterBtn();
    await registerPage.registerAction();
    //await basePage.ClickActions(page.locator("a.ico-login"));
    //await genericPage.LoginAction();
    await basePage.radioBtnAction(Assertions.Poll);
    //await homePage.Header("books","");
    //await genericPage.SearchAction("Laptop");
    //await homePage.populartagssection("View all");
    //await homePage.popularviewall("View all");
    await homePage.featureProductSelect(Assertions.Product);
    await addingCartPage.AddingtocartpageActions(Assertions.Price, Assertions.Quantity, registerPage.firstname, BasePage.registraionEmail, "The product has been added to your shopping cart");
    console.log("Test email-", BasePage.registraionEmail);
    await shoppingCartPage.checkout();
    await checkOutPage.billingAddressAction(BasePage.registraionEmail);
    await checkOutPage.paymentMethodAction();
    await checkOutPage.confirmOption();
    await genericPage.logoutAction();
    //await checkoutPage.footermenuactions("Sitemap");

})