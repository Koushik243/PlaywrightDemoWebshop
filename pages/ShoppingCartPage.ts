import { Page, Locator, expect } from "@playwright/test";
import { BasePage } from "./BasePage";
import { fakerdata } from "../utils/Fakerdata";
//import Books from "../testdata/Books.json";
import PersonalDetails from "../testdata/PersonalDetails.json";
import { BooksPage } from "./BooksPage";



export class ShoppingCartPage extends BasePage {
    private readonly removecheckbox: Locator;
    private readonly updateCartbtn: Locator;
    private readonly continueshoppingbtn: Locator;  
    private readonly couponfield: Locator;
    private readonly couponbtn: Locator;
    private readonly giftcardfield: Locator;
    private readonly addgiftcardbtn: Locator;
    private readonly agreeCheckbox: Locator;
    private readonly checkoutbtn: Locator;
    private readonly readpolicy: Locator;
    private readonly quantity: Locator;
    private readonly cartTable: Locator;
    private readonly megaTotal: Locator;
    private readonly country: Locator;
    private readonly state: Locator;
    private readonly zipCode: Locator;
    public static readonly cartPageProducts:string[] = []

    constructor(page: Page) {
        super(page);
        this.removecheckbox = page.locator("input[name='removefromcart']");
        this.updateCartbtn = page.locator("input[name='updatecart']");
        this.continueshoppingbtn = page.locator("input[name='continueshopping']");
        this.couponfield = page.locator(".discount-coupon-code");
        this.couponbtn = page.locator("input[name='applydiscountcouponcode']");
        this.giftcardfield = page.locator(".gift-card-coupon-code");
        this.addgiftcardbtn = page.locator(".applygiftcardcouponcode");
        this.agreeCheckbox = page.locator("#termsofservice");
        this.checkoutbtn = page.locator("#checkout");
        this.readpolicy = page.locator(".read");
        this.quantity = page.locator("input.qty-input");
        this.cartTable = page.locator("table.cart tbody tr.cart-item-row");
        this.megaTotal = page.locator("td.cart-total-right span.product-price").first();
        this.country = page.locator("select.country-input");
        this.state = page.locator("select.state-input");
        this.zipCode = page.locator("input.zip-input");
    }

    async removeProduct() {
        await this.checkAction(this.removecheckbox);
        await this.clickActions(this.updateCartbtn);
    }

    async applyCoupon() {
        await this.fillActions(this.couponfield, fakerdata.getCoupon());
        await this.clickActions(this.couponbtn);
        await this.fillActions(this.giftcardfield, fakerdata.getgiftCard());
        await this.clickActions(this.addgiftcardbtn);
    }

    async productsText(){
        
        const productLocators = await this.cartTable.all();
        for(let locators of productLocators){
             ShoppingCartPage.cartPageProducts.push(await locators.locator("td.product a").innerText());
        }
        console.log(ShoppingCartPage.cartPageProducts);
    }

    async quantityUpdate(deleteBook:string,productQuantToBeUpdated1?:string[]) {
        const productLocators = await this.cartTable.all();
        console.log(productLocators);
        console.log(BooksPage.books);
        for (const locators of productLocators) {
            const produtName = await locators.locator("td.product a").innerText();
            const quant = locators.locator("input.qty-input");
            if(productQuantToBeUpdated1){
                if (productQuantToBeUpdated1.includes(produtName)) {
                    await this.fillActions(quant, (Math.floor(Math.random()*10)+1).toString());
                }
            }
            else{
                await this.fillActions(quant, (Math.floor(Math.random()*10)+1).toString());
            }
                /*else if (produtName === Books.P2) {
                    await this.fillActions(quant, (Books.q2).toString());

                }
                else if (produtName === Books.P3) {
                    await this.fillActions(quant, (Books.q3).toString());

                }*/
        }
        await this.clickActions(this.updateCartbtn);

        const productLocatorsUpdate = await this.cartTable.all();
        let totalPriceUpdate:number[] = [];
        for (const locators of productLocatorsUpdate) {
            //const produtName = await locators.locator("td.product a").innerText();
            const quant = locators.locator("input.qty-input");
            const price = locators.locator(".product-unit-price");
            const totalPrice = locators.locator(".product-subtotal");
                //if (produtName === BooksPage.books[i]) {
                    const subTotal = await totalPrice.innerText();
                    const productPrice = await price.innerText();
                    const calPrice = (parseInt(await quant.inputValue())) * (parseInt(productPrice));
                    //totalPrices[] = calPrice;
                    expect(calPrice).toEqual(parseInt(subTotal));
                //}
                /*else if (produtName === Books.P2) {
                    const subTotal = await totalPrice.innerText();
                    const productPrice = await price.innerText();
                    totalPrice2 = (parseInt(await quant.inputValue())) * (parseInt(productPrice));
                    expect(totalPrice2).toEqual(parseInt(subTotal));
                }
                else if (produtName === Books.P3) {
                    const subTotal = await totalPrice.innerText();
                    const productPrice = await price.innerText();
                    totalPrice3 = (parseInt(await quant.inputValue())) * (parseInt(productPrice));
                    expect(totalPrice3).toEqual(parseInt(subTotal));
                }*/
            
            
        }
        for(const locators of productLocatorsUpdate){
            const produtName = await locators.locator("td.product a").innerText();
            if (produtName===deleteBook){
                await this.checkAction(locators.locator(this.removecheckbox));
            }
        }
        await this.clickActions(this.updateCartbtn);
        const productPriceLocators = await this.cartTable.locator(".product-subtotal").all();
        for (const locators of productPriceLocators) {
            const subTotalText = await locators.innerText();
            totalPriceUpdate.push((parseInt(subTotalText)));
          }
       
        console.log(totalPriceUpdate);
        const megaPrice = await this.megaTotal.innerText();
        let allProductPrice = 0;
        for(const allPrices of totalPriceUpdate){
            allProductPrice = allProductPrice+allPrices;
        }
        //const allProductPrice = totalPriceUpdate.reduce((sum,price)=>sum+price,0);  -- alternative of for loop
        console.log(allProductPrice);
        console.log(megaPrice);
        expect(parseFloat(megaPrice)).toBe(allProductPrice);


    }

    /*async quantityUpdate() {
        const productLocators = await this.cartTable.all();
        
        for (const locators of productLocators) {
            const produtName = await locators.locator("td.product a").innerText();
            const quant = locators.locator("input.qty-input");
            const price = locators.locator("td.unit-price.nobr span.product-unit-price");
            const totalPrice = locators.locator("td.subtotal.nobr.end span.product-subtotal");
            
            if (Books.books.includes(produtName)) {
                if (produtName === Books.P1) {
                    await this.fillActions(quant, (Books.q1).toString());
                    await this.clickActions(this.updateCartbtn);
                    const subTotal = await totalPrice.innerText();
                    const productPrice = await price.innerText();
                    const totalCheck  = (Books.q1) * (parseInt(productPrice));
                    expect(totalCheck).toEqual(parseInt(subTotal));
                }
                else if (produtName === Books.P2) {
                    await this.fillActions(quant, (Books.q2).toString());
                    await this.clickActions(this.updateCartbtn);
                    const subTotal = await totalPrice.innerText();
                    const productPrice = await price.innerText();
                    const totalCheck  = (Books.q2) * (parseInt(productPrice));
                    expect(totalCheck).toEqual(parseInt(subTotal));
                }
                else if (produtName === Books.P3) {
                    await this.fillActions(quant, (Books.q3).toString());
                    await this.clickActions(this.updateCartbtn);
                    const subTotal = await totalPrice.innerText();
                    const productPrice = await price.innerText();
                    const totalCheck = (Books.q3) * (parseInt(productPrice));
                    expect(totalCheck).toEqual(parseInt(subTotal));
                }
            }
            //console.log(totalCheck1);
        }
        

        await this.page.waitForTimeout(2000);
    }*/



    async checkout() {
        const boolean = await this.country.isVisible()
        if(boolean){
        await this.dropDownByLable(this.country, PersonalDetails.Country);
        const country = await this.country.inputValue();
        if (country !== PersonalDetails.USA) {
            console.log(`${await this.state.innerText()}`);
        }
    

    
        await this.fillActions(this.zipCode, PersonalDetails.Zipcode);

        
        await this.clickActions(this.checkoutbtn);
        const warningMsg = this.page.locator("#terms-of-service-warning-box");

        if (await warningMsg.isVisible()) {

            await this.clickActions(this.page.locator(".ui-button-icon-primary.ui-icon.ui-icon-closethick"));
            await this.checkAction(this.agreeCheckbox);
            await this.clickActions(this.checkoutbtn);
        }

    }
    else{
        await this.clickActions(this.checkoutbtn);
        const warningMsg = this.page.locator("#terms-of-service-warning-box");

        if (await warningMsg.isVisible()) {

            await this.clickActions(this.page.locator(".ui-button-icon-primary.ui-icon.ui-icon-closethick"));
            await this.checkAction(this.agreeCheckbox);
            await this.clickActions(this.checkoutbtn);
        }
        
    }

    }
}