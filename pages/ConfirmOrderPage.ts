import{expect,Locator, Page} from "@playwright/test";
import { BasePage } from "./BasePage";
import confirmationMsg from "../testdata/confirmationMsg.json";


export class ConfirmOrderPage extends BasePage{
    private readonly successMsg:Locator;
    private readonly orderDetailsLink:Locator;
    private readonly continueBtn:Locator;

    constructor(page:Page){
        super(page);
        this.successMsg=page.locator("div.section.order-completed div.title");
        this.orderDetailsLink = page.locator("div.section.order-completed ul.details li a");
        this.continueBtn = page.locator("input.button-2.order-completed-continue-button");
    }

    async orderConfrimPage(){
        const msg = await this.successMsg.innerText();
        expect(msg).toBe(confirmationMsg.Msg);
        await this.clickActions(this.continueBtn);
    }
}