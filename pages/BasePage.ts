import { Page, Locator, expect } from "@playwright/test";
import * as data from '../testdata/Logindata.json';
import RegistrationDetails from "../testdata/RegistrationDetails.json";

export class BasePage {
    protected readonly page: Page;
    public static readonly registraionEmail = RegistrationDetails.Email.replace("{change}",(Math.floor(Math.random()*100000)).toString());

    constructor(page: Page) {
        this.page = page;
    }

    //basepage = new BasePage(this.page)

    async gotoPage(URL: string) {
        await this.page.goto(URL);
    }

    async reloadPage() {
        await this.page.reload();
    }

    async clickActions(locator: Locator) {
        await locator.waitFor({ state: "visible", timeout: data.timeout });
        await locator.scrollIntoViewIfNeeded();
        await expect(locator).toBeVisible();
        await expect(locator).toBeEnabled();
        const enabled = await locator.isEnabled();
        if (enabled) {
            await locator.click();
        }
        else {
            console.log("The Particular Button is not enabled");
        }
        

    }

    async fillActions(locator: Locator, text: string) {
        await locator.waitFor({ state: "visible", timeout: data.timeout });
        await locator.clear();
        await locator.scrollIntoViewIfNeeded();

        await expect(locator).toBeVisible();
        const enabled = await locator.isEnabled();
        if (enabled) {
            await locator.fill(text);
        }
        else {
            console.log("The particular field is not enabled");
        }
    }



    async dropDownActions(locator: Locator, value: any) {
        await locator.scrollIntoViewIfNeeded();
        await expect(locator).toBeVisible();
        await expect(locator).toBeEnabled();
        await locator.selectOption({ value });
    }

    async dropDownByLable(locator: Locator, label: string) {
        await locator.scrollIntoViewIfNeeded();
        await expect(locator).toBeVisible();
        await expect(locator).toBeEnabled();
        await locator.selectOption({ label: label });
    }

    async checkAction(locator: Locator) {
        await locator.waitFor({ state: "visible", timeout: data.timeout });
        await locator.scrollIntoViewIfNeeded();
        await expect(locator).toBeVisible();
        await expect(locator).toBeEnabled();
        if (!(await locator.isChecked())) {
            await locator.check();
        }
        /*else {
            await locator.uncheck();
        }*/
    }
    /*async UnCheckAction(locator: Locator) {
        await locator.scrollIntoViewIfNeeded();
        await expect(locator).toBeVisible();
        await expect(locator).toBeEnabled();
        if (await locator.isChecked()) {
            await locator.uncheck();
        }
    }*/

    /*async RadiobtnAction(locator:Locator) {

        await locator.scrollIntoViewIfNeeded();
        await expect(locator).toBeVisible();
        await expect(locator).toBeEnabled();
        await locator.check();
    }*/

    async radioBtnAction(text: string) {
        const isChecked = await this.page.getByText(`${text}`, { exact: true }).isEnabled();
        if ((isChecked)) {
            await this.page.getByText(`${text}`, { exact: true }).click();
        }
        else {
            console.log("The particular radio button is not enabled");
        }
    }

    async verifyText(locator: Locator, text: string) {
        await expect(locator).toHaveText(text);
    }

    async verifyTitle(title: string) {
        await expect(this.page).toHaveTitle(title);
    }

    async verifyURL(url: string) {
        await expect(this.page).toHaveURL(url);
    }

    async waitTimeout(time: number) {
        await this.page.waitForTimeout(time);
    }

    async waitForSelector(selector: string) {
        await this.page.waitForSelector(selector);
    }

    async alertActionsAccept() {
        this.page.once('dialog', async dialog => await dialog.accept());
    }

    async alertDismiss() {
        this.page.once('dialog', async dialog => await dialog.dismiss());
        
    }

    async takeScreenshot(filename: string) {
        await this.page.screenshot({ path: `${filename}.pgn` });
    }


}