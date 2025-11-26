import { Page, Locator,expect} from "@playwright/test";
import { BasePage } from "./BasePage";
import BooksJson from "../testdata/Books.json";

export class BooksPage extends BasePage {
    private readonly homeLink: Locator;
    private readonly sortBy: Locator;
    private readonly dispalyPerPage: Locator;
    private readonly viewAs: Locator;
    private readonly filterByPrice: Locator;
    private readonly productGrid: Locator;
    public static books: string[] = [];
    //private readonly cartQuantity: Locator;

    constructor(page: Page) {
        super(page);
        this.homeLink = page.locator("div.breadcrumb a[title='Home']");
        this.sortBy = page.locator("select#products-orderby");
        this.dispalyPerPage = page.locator("select#products-pagesize");
        this.viewAs = page.locator("select#products-viewmode");
        this.filterByPrice = page.locator("div.filter-content");
        this.productGrid = page.locator("div.product-grid");
        //this.cartQuantity = page.locator("#topcartlink span.cart-qty")
    }

    async productSelectAction() {
        const allProductLocators = await this.productGrid.locator("div.item-box").all();
        for (const eachProductLoc of allProductLocators) {
            const bookNames = (await eachProductLoc.locator("h2.product-title a").innerText()).trim();
            BooksPage.books.push(bookNames);
            if (BooksJson.booksToBeAddArray.includes(bookNames)) {
                const addToCart = eachProductLoc.locator("input[type='button']");
                const isVisible = await addToCart.isVisible();
                if (isVisible) {
                    console.log(`${bookNames} Has add to cart btn`);
                    await this.clickActions(addToCart);  
                }
                else {
                    console.log(`${bookNames} Has no add to cart btn`);
                }
            }
            await this.page.waitForTimeout(1000);
            
        }
    }
}