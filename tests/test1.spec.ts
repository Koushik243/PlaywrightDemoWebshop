import { test } from "../fixtures/fixtures";
import ProductDetails from "../testdata/Books.json";
import deleteBook from "../testdata/bookToBeRemoved.json";
import { BasePage } from "../pages/BasePage";
//import { BooksPage } from "../pages/BooksPage";
import { ShoppingCartPage } from "../pages/ShoppingCartPage";
import mysql from "mysql2/promise";


test("User Registration to Placing the Order", async ({basePage, registerPage, homePage, booksPgae, shoppingCartPage, checkOutPage,confirmOrderPage }) => {
    await basePage.gotoPage('/');
    await homePage.clickRegisterBtn();
    await registerPage.registerAction();
    //await registerPage.sqlValidation();
    await homePage.header(ProductDetails.productSelection);
    await booksPgae.productSelectAction();
    await homePage.clickCartBtn();
    await shoppingCartPage.productsText();
    await shoppingCartPage.quantityUpdate(deleteBook.bookToBeRemoved,['',ShoppingCartPage.cartPageProducts[0],'']);
    await shoppingCartPage.checkout();
    await checkOutPage.billingAddressAction(BasePage.registraionEmail);
    await checkOutPage.shippingAddressAction();
    await checkOutPage.paymentMethodAction();
    await checkOutPage.confirmOption();
    await confirmOrderPage.orderConfrimPage();
})

