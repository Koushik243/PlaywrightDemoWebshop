import { Page, Locator,expect} from "@playwright/test";
import { BasePage } from "./BasePage";
import { fakerdata } from "../utils/Fakerdata";
import RegistrationDetails from "../testdata/RegistrationDetails.json";
import mysql from "mysql2/promise";

export class RegisterPage extends BasePage {
    private readonly FirstName: Locator;
    private readonly LastName: Locator;
    private readonly Email: Locator;
    private readonly password: Locator;
    private readonly confirmpassword: Locator;
    private readonly registerbtn: Locator;
    private readonly continuebtn: Locator;

    public firstname: string;
    public lastname: string;

    constructor(page: Page) {
        super(page);
        this.FirstName = page.locator("#FirstName");
        this.LastName = page.locator("#LastName");
        this.Email = page.locator("#Email");
        this.password = page.locator("#Password");
        this.confirmpassword = page.locator("#ConfirmPassword");
        this.registerbtn = page.locator("#register-button");
        this.continuebtn = page.locator(".button-1.register-continue-button");
        this.firstname = RegistrationDetails.FirstNmae;
        this.lastname = RegistrationDetails.LastNmae;
        

    }
    
    async registerAction() {

        
        const gender = RegistrationDetails.Gender;
        if (gender.toLowerCase() === "male") {
            await this.radioBtnAction("Male");
            
        }
        else {
            await this.radioBtnAction("Female");
        }
        await this.fillActions(this.FirstName, RegistrationDetails.FirstNmae);
        await this.fillActions(this.LastName, RegistrationDetails.LastNmae);
        await this.fillActions(this.Email, BasePage.registraionEmail);
        await this.fillActions(this.password, RegistrationDetails.Password);
        await this.fillActions(this.confirmpassword, RegistrationDetails.Password);
        await this.clickActions(this.registerbtn);
        await this.clickActions(this.continuebtn);
    }

    async sqlValidation(){
        //sql validation
        const connection = await mysql.createConnection({
            host : 'localhost',
            user : 'QA_User',
            password : 'QA_Password',
            database : 'registration_DB'
        })

        const [rows] = await connection.execute(
            'SELECT * From users WHERE email = ?',
            [BasePage.registraionEmail]
        )

        expect((rows as any).length).toBe(1);
        expect((rows as any)[0]).toBe(BasePage.registraionEmail);

        await connection.end();
    }

    async randomRegisterAction(email:string) {


        const gender = RegistrationDetails.Gender
        if (gender.toLowerCase() === "male") {
            await this.radioBtnAction("Male");
        }
        else {
            await this.radioBtnAction("Female");
        }
        const firstName = fakerdata.getfirstname();
        const lastname = fakerdata.getlastname();
        await this.fillActions(this.FirstName, firstName);
        await this.fillActions(this.LastName, lastname);
        await this.fillActions(this.Email, email);
        const password = RegistrationDetails.Password;
        await this.fillActions(this.password, password);
        await this.fillActions(this.confirmpassword, password);
        await this.clickActions(this.registerbtn);
        await this.clickActions(this.continuebtn);
    }


}