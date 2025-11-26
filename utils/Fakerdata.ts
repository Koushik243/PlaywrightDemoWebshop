import { faker } from "@faker-js/faker";



export class fakerdata {

    static getfirstname() {
        return faker.person.firstName();
    }
    static getlastname() {
        return faker.person.lastName();
    }
    static getemail() {
        return faker.internet.email();
    }
    static getpassword() {
        return faker.internet.password();
    }

    static getGender() {
        return faker.person.sex();
    }

    static getCoupon() {
        return faker.string.alphanumeric(5);
    }

    static getgiftCard() {
        return faker.string.alphanumeric(5);
    }
    static getCountry() {
        return faker.location.country();
    }
    static getState() {
        return faker.helpers.arrayElement([
            "Alabama",
            "Alaska",
            "Arizona",
            "Arkansas",
            "California",
            "Colorado",
            "Connecticut",
            "Delaware",
            "Florida",
            "Georgia",
            "Hawaii",
            "Idaho",
            "Illinois",
            "Indiana",
            "Iowa",
            "Kansas",
            "Kentucky",
            "Louisiana",
            "Maine",
            "Maryland",
            "Massachusetts",
            "Michigan",
            "Minnesota",
            "Mississippi",
            "Missouri",
            "Montana",
            "Nebraska",
            "Nevada",
            "New Hampshire",
            "New Jersey",
            "New Mexico",
            "New York",
            "North Carolina",
            "North Dakota",
            "Ohio",
            "Oklahoma",
            "Oregon",
            "Pennsylvania",
            "Rhode Island",
            "South Carolina",
            "South Dakota",
            "Tennessee",
            "Texas",
            "Utah",
            "Vermont",
            "Virginia",
            "Washington",
            "West Virginia",
            "Wisconsin",
            "Wyoming"
        ]);
    }

    static getcity() {
        return faker.location.city();
    }
    static getZipcode() {
        return faker.location.zipCode();
    }
    static getPhone() {
        return faker.phone.number();
    }
    static getFax() {
        return faker.phone.number();
    }

    static getaddress() {
        return faker.location.streetAddress();
    }

    static getPaymentMode() {
        return faker.helpers.arrayElements(['Credit Card']);
    }

    static getcardtype() {
        return faker.helpers.arrayElements(['Visa', 'Master card', 'Discover', 'Amex']);
    }

    static getcardName() {
        return faker.person.fullName();
    }

    static getcardnum() {
        return faker.finance.creditCardNumber();
    }


    static getcardMonth() {
        return faker.number.int({ min: 1, max: 12 });
    }


    static getcardYear() {
        return faker.number.int({ min: 2025, max: 2035 });
    }


    static getcardCVV() {
        return faker.finance.creditCardCVV();
    }

    static getPO() {
        return faker.string.alphanumeric(9);
    }

}