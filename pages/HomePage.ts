import { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class HomePage extends BasePage {
    private readonly Registerbtn: Locator;
    private readonly Loginbtn: Locator;
    public readonly ShoppingCartbtn: Locator;
    protected readonly Wishlistbtn: Locator;
    private readonly HeaderMenu: Locator;
    private readonly populartags: Locator;
    private readonly FeatureProducts: Locator;

    constructor(page: Page) {
        super(page);
        this.Registerbtn = page.locator("a.ico-register");
        this.Loginbtn = page.locator("a.ico-login");
        this.ShoppingCartbtn = page.locator("#topcartlink");
        this.Wishlistbtn = page.locator("a.ico-wishlist");
        this.HeaderMenu = page.locator("div.header-menu ul.top-menu");
        this.populartags = page.locator("div.leftside-3 div.block.block-popular-tags div.listbox");
        this.FeatureProducts = page.locator("div.product-grid.home-page-product-grid");
    }

    async clickRegisterBtn() {
        await this.clickActions(this.Registerbtn);
    }

    async clickLoginBtn() {
        await this.clickActions(this.Loginbtn);
    }
    async clickCartBtn() {
        await this.clickActions(this.ShoppingCartbtn);
    }

    async clickWishBtn() {
        await this.clickActions(this.Wishlistbtn);
    }

    async header(text: string, subtext?: string) {
        const headeritemsLoc = await this.HeaderMenu.locator("a").all();
        for (const items of headeritemsLoc) {
            const itemname = await items.innerText();

            if (itemname?.trim().toLowerCase() === text.toLowerCase()) {
                const loc = items;

                await loc.hover();

                const submenu = await loc.locator("div.header-menu ul.top-menu > li:hover ul.sublist.firstLevel a").all();

                const submenu_length = submenu.length;
                if (submenu_length > 0) {
                    for (const subitems of submenu) {
                        try {
                            const subitemname = await subitems.innerText();
                            if (subtext?.trim().toLowerCase() === subitemname.toLowerCase()) {
                                await this.clickActions(subitems);
                                return;
                            }

                        }
                        catch (error) {
                            console.log(error);
                        }
                    }
                }
                else {
                    console.log("No subitems found");
                    await this.clickActions(loc);
                }

                break;
            }

        }
    }

    async popularTagsSection(tagname: string) {
        const allsectionsLoc = await this.populartags.locator("ul li a").all();
        console.log(allsectionsLoc);
        for (const list of allsectionsLoc) {
            const listnames = await list.innerText();
            console.log(listnames);
            if (listnames === tagname) {
                await this.clickActions(list);
                break;
            }

        }


    }

    async popularViewall(viewall: string) {
        const allsectionsLoc = await this.populartags.locator("div a").all();
        console.log(allsectionsLoc);
        for (const list of allsectionsLoc) {
            const listnames = await list.innerText();
            console.log(listnames);
            if (listnames === viewall) {
                await this.clickActions(list);
                break;
            }
        }
    }



    async featureProductSelect(product: string) {
        const productDetailsLoc = await this.FeatureProducts.locator("h2.product-title a").all();
        for (const producttext of productDetailsLoc) {
            const innertext = await producttext.innerText();
            console.log(innertext);
            if (innertext?.trim().includes(product)) {
                await this.clickActions(producttext);
                break;
            }
        }
    }

}