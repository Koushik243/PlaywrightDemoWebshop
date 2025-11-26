import { Page, Locator } from "@playwright/test";
import { BasePage } from "./BasePage";
import LoginLocatorsdata from "../testdata/LoginLocatorsdata.json";
import CardDetailLocators from "../testdata/CardDetailLocators.json";

export class GenericPage extends BasePage {
    protected readonly email: Locator;
    protected readonly password: Locator;
    protected readonly Loginbtn: Locator;
    protected readonly Searchbar: Locator;
    protected readonly Searchbtn: Locator;
    protected readonly Logoutbtn: Locator;
    protected readonly selectcardtype: Locator;
    protected readonly cardholderName: Locator;
    protected readonly Cardnum: Locator;
    protected readonly expiryMonth: Locator;
    protected readonly expiryYear: Locator;
    protected readonly cvv: Locator;
    protected readonly PurchaseOrder: Locator;

    constructor(page: Page) {
        super(page);
        this.email = page.locator(LoginLocatorsdata.emailLocator);
        this.password = page.locator(LoginLocatorsdata.passwordLocator);
        this.Loginbtn = page.locator(LoginLocatorsdata.LoginbtnLocator);
        this.Searchbar = page.locator(LoginLocatorsdata.searchbar);
        this.Searchbtn = page.locator(LoginLocatorsdata.searchbtn);
        this.Logoutbtn = page.locator(LoginLocatorsdata.Logoutbtn);
        this.selectcardtype = page.locator(CardDetailLocators.SelectCardType);
        this.cardholderName = page.locator(CardDetailLocators.cardholderName);
        this.Cardnum = page.locator(CardDetailLocators.Cardnum);
        this.expiryMonth = page.locator(CardDetailLocators.expiryMonth);
        this.expiryYear = page.locator(CardDetailLocators.expiryYear);
        this.cvv = page.locator(CardDetailLocators.CVV);
        this.PurchaseOrder = page.locator(CardDetailLocators.Puchaseorder);
    }

    async loginAction(loginEmail:string,loginPassword:string) {
        await this.fillActions(this.email, loginEmail);
        await this.fillActions(this.password, loginPassword);
        await this.clickActions(this.Loginbtn);
    }

    async searchAction(item: string) {
        await this.fillActions(this.Searchbar, item);
        await this.clickActions(this.Searchbtn);
    }

    async logoutAction() {
        await this.clickActions(this.Logoutbtn);
    }

    async enterCardDetails(cardtype: string, cardName: string, cardnum: string, month: number, year: number, cvv: string) {
        await this.page.waitForLoadState("networkidle");
        await this.dropDownActions(this.selectcardtype, cardtype);
        await this.fillActions(this.cardholderName, cardName);
        await this.fillActions(this.Cardnum, cardnum);
        await this.dropDownActions(this.expiryMonth, month.toString());
        await this.dropDownActions(this.expiryYear, year.toString());
        await this.fillActions(this.cvv, cvv);
    }

    async fillPurchaseOrderNum(POnum: string) {
        await this.fillActions(this.PurchaseOrder, POnum);
    }

}