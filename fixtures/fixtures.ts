import { test as base } from "@playwright/test";
import { HomePage } from "../pages/HomePage";
import { BasePage } from "../pages/BasePage";
import { GenericPage } from "../pages/GerenicPage";
import { RegisterPage } from "../pages/RegisterPage";
import { AddingToCartPage } from "../pages/AddingCartPage";
import { CheckoutPage } from "../pages/CheckoutPage";
import { ShoppingCartPage } from "../pages/ShoppingCartPage";
import { BooksPage } from "../pages/BooksPage";
import { ConfirmOrderPage } from "../pages/ConfirmOrderPage";

export const test = base.extend<{
  homePage: HomePage;
  basePage: BasePage;
  genericPage: GenericPage;
  registerPage: RegisterPage;
  addingCartPage: AddingToCartPage;
  checkOutPage: CheckoutPage;
  shoppingCartPage: ShoppingCartPage;
  booksPgae: BooksPage;
  confirmOrderPage:ConfirmOrderPage;
}>({
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  basePage: async ({ page }, use) => {
    await use(new BasePage(page));
  },
  genericPage: async ({ page }, use) => {
    await use(new GenericPage(page));
  },
  registerPage: async ({ page }, use) => {
    await use(new RegisterPage(page));
  },
  addingCartPage: async ({ page }, use) => {
    await use(new AddingToCartPage(page));
  },
  checkOutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },
  shoppingCartPage: async ({ page }, use) => {
    await use(new ShoppingCartPage(page));
  },
  booksPgae: async ({ page }, use) => {
    await use(new BooksPage(page));
  },
  confirmOrderPage:async({page},use)=>{
    await use(new ConfirmOrderPage(page));
  }
});
