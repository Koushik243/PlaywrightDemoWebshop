import { Page, expect, Locator } from "@playwright/test";
import { BasePage } from "./BasePage";
import { HomePage } from "./HomePage";
import { RegisterPage } from "./RegisterPage";

export class AddingToCartPage extends BasePage {
    private readonly email: Locator;
    private readonly price: Locator;
    private readonly quantity: Locator;
    private readonly addToWishlistbtn: Locator;
    private readonly emailAfriendbtn: Locator;
    private readonly addToComparebtn: Locator;
    private readonly addToCartbtn: Locator;
    private readonly recipientName: Locator;
    private readonly recipientEmail: Locator;
    private readonly barNotification: Locator;
    //homePage: HomePage;

    constructor(page: Page) {
        super(page);
        //this.homePage = new HomePage(page);
        this.email = page.locator("#giftcard_2_SenderEmail");
        this.price = page.locator("div.product-price span.price-value-2");
        this.quantity = page.locator("input.qty-input");
        this.addToWishlistbtn = page.locator("input#add-to-wishlist-button-2");
        this.emailAfriendbtn = page.locator("input.button-2.email-a-friend-button");
        this.addToComparebtn = page.locator("input.button-2.add-to-compare-list-button");
        this.addToCartbtn = page.locator("input#add-to-cart-button-2");
        this.recipientEmail = page.locator("input.recipient-email");
        this.recipientName = page.locator("input.recipient-name");
        this.barNotification = page.locator(".content");
    }

    async AddingtocartpageActions(valueparam: string, quantityparam: string, recipName: string, recipEmail: string, notificatio: string) {

        const homepage = new HomePage(this.page);
        const registerpage = new RegisterPage(this.page);
        await this.fillActions(this.recipientName, recipName);
        await this.fillActions(this.recipientEmail, recipEmail);
        const recipemail = recipEmail;
        const emailcheck = await this.email.inputValue();
        const value = await this.price.innerText();
        const quantityvalue = await this.quantity.inputValue();
        expect(emailcheck).toBe(recipEmail);
        expect(value).toBe(valueparam);
        expect(quantityvalue).toBe(quantityparam);
        await this.clickActions(this.addToCartbtn);
        const notification = await this.barNotification.innerText();
        expect(notification).toBe(notificatio);
        await this.clickActions(homepage.ShoppingCartbtn);
        //await this.homePage.clickActions(this.homePage.ShoppingCartbtn);
    }

}