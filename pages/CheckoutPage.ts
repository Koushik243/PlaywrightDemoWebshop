import { Page, Locator, expect } from "@playwright/test";
import { BasePage } from "./BasePage";
import Logindata from "../testdata/Logindata.json";
import { fakerdata } from "../utils/Fakerdata";
//import { RegisterPage } from "./RegisterPage";
import { GenericPage } from "./GerenicPage";
import CreditCardCredentilas from "../testdata/CreditCardCredentilas.json";
import PersonalDetails from "../testdata/PersonalDetails.json";
import PaymentMode from "../testdata/paymentMode.json";


export class CheckoutPage extends BasePage {
    //private readonly firstnamefield: Locator;
    //private readonly lastnamefield: Locator;
    private readonly email: Locator;
    private readonly company: Locator;
    private readonly Country: Locator;
    private readonly state: Locator;
    private readonly city: Locator;
    private readonly address1: Locator;
    private readonly address2: Locator;
    private readonly postalcode: Locator;
    private readonly phonenumber: Locator;
    private readonly Faxnumber: Locator;
    private readonly billingcontinuebtn: Locator;
    private readonly footerMenu: Locator;
    private readonly paymentMode: Locator;
    private readonly paymentcontinuebtn: Locator;
    private readonly paymentbackbtn: Locator;
    private readonly paymentInformation: Locator;
    private readonly paymentInfobackbtn: Locator;
    private readonly paymentInfocontinuebtn: Locator;
    private readonly confirmbackbtn: Locator;
    private readonly confirmbtn: Locator;
    private readonly shippingAddresscheckBox: Locator;
    private readonly shippingAddressContinueBtn: Locator;
    private readonly shippingAddressBackBtn: Locator;


    constructor(page: Page) {
        super(page);
        //this.firstnamefield = page.locator("#BillingNewAddress_FirstName");
        //this.lastnamefield = page.locator("#BillingNewAddress_LastName");
        this.email = page.locator("#BillingNewAddress_Email");
        this.company = page.locator("#BillingNewAddress_Company");
        this.Country = page.locator("#BillingNewAddress_CountryId");
        this.state = page.locator("#BillingNewAddress_StateProvinceId");
        this.city = page.locator("#BillingNewAddress_City");
        this.address1 = page.locator("#BillingNewAddress_Address1");
        this.address2 = page.locator("#BillingNewAddress_Address2");
        this.postalcode = page.locator("#BillingNewAddress_ZipPostalCode");
        this.phonenumber = page.locator("#BillingNewAddress_PhoneNumber");
        this.Faxnumber = page.locator("#BillingNewAddress_FaxNumber");
        this.billingcontinuebtn = page.locator("input[onclick='Billing.save()']");
        this.footerMenu = page.locator("div.footer-menu-wrapper");
        this.paymentMode = page.locator("div.section.payment-method");
        this.paymentcontinuebtn = page.locator(".button-1.payment-method-next-step-button");
        this.paymentbackbtn = page.locator("#payment-method-buttons-container p a[href='#']");
        this.paymentInformation = page.locator("div.info");
        this.paymentInfobackbtn = page.locator("#payment-info-buttons-container p a[href='']");
        this.paymentInfocontinuebtn = page.locator(".button-1.payment-info-next-step-button");
        this.confirmbtn = page.locator(".button-1.confirm-order-next-step-button");
        this.confirmbackbtn = page.locator("#confirm-order-buttons-container p a[href='#']");
        this.shippingAddresscheckBox = page.locator("input#PickUpInStore");
        this.shippingAddressContinueBtn = page.locator("input[onclick='Shipping.save()']");

        this.shippingAddressBackBtn = page.locator("p.back-link a[onclick='Checkout.back(); return false;']");
    }

    async billingAddressAction(billingemail: string) {
        //await this.FillActions(this.firstnamefield,Logindata.FirstName);
        //await this.FillActions(this.lastnamefield,Logindata.Name);
        //const registerpage = new RegisterPage(this.page);
        const defaultemail = await this.email.inputValue();
        console.log("default mail", defaultemail);
        expect(defaultemail).toMatch(billingemail);
        await this.fillActions(this.company, Logindata.Company);
        const country = PersonalDetails.Country;
        await this.dropDownByLable(this.Country, country);
        if (country?.trim() === PersonalDetails.USA) {
            await this.dropDownByLable(this.state, fakerdata.getState());
        }
        else {
            console.log("The default value:Other (Non US)");
        }
        await this.fillActions(this.city, PersonalDetails.City);
        const Address = PersonalDetails.Address1;
        await this.fillActions(this.address1, Address);
        await this.fillActions(this.address2, Address);
        await this.fillActions(this.postalcode, PersonalDetails.Zipcode);
        await this.fillActions(this.phonenumber, PersonalDetails.PnoneNumber);
        await this.fillActions(this.Faxnumber, PersonalDetails.FaxNumber);
        await this.clickActions(this.billingcontinuebtn);
    }

    async shippingAddressAction() {
        await this.checkAction(this.shippingAddresscheckBox);
        await this.clickActions(this.shippingAddressContinueBtn);
    }

    async paymentMethodAction() {
        const genericpage = new GenericPage(this.page);
        const paymentModes = fakerdata.getPaymentMode();
        console.log(paymentModes);

        await this.radioBtnAction(paymentModes[0]);
        await this.clickActions(this.paymentcontinuebtn);
        if (paymentModes[0] === PaymentMode.paymentMode1) {
            const cardTypes = fakerdata.getcardtype();
            const cardType = Array.isArray(cardTypes) ? cardTypes[0] : cardTypes;
            console.log(cardType);
            genericpage.enterCardDetails(cardType, CreditCardCredentilas.CardName, CreditCardCredentilas.CardNumber, CreditCardCredentilas.ExpiryMonth, CreditCardCredentilas.ExpiryYear, CreditCardCredentilas.CVVnum);
            await this.page.waitForTimeout(3000);
            await this.clickActions(this.paymentInfocontinuebtn);
        }
        else if (paymentModes[0] === PaymentMode.paymentMode2) {
            genericpage.fillPurchaseOrderNum(PersonalDetails.PONumber);
            await this.clickActions(this.paymentInfocontinuebtn);
        }
        else {
            await this.clickActions(this.paymentInfocontinuebtn);
        }
    }


    /*async paymentInfo(){
        await this.ClickActions(this.paymentInfocontinuebtn);
    }*/

    async confirmOption() {
        await this.clickActions(this.confirmbtn);
    }

    async footerMenuActions(footeritem: string) {
        const footercolumnloc = await this.footerMenu.locator("div ul li a").all();
        for (const footertext of footercolumnloc) {
            const footertextNames = await footertext.innerText();
            if (footertextNames === footeritem) {
                await this.clickActions(footertext);
            }
        }
    }
}