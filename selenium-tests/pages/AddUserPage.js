const { By, until } = require('selenium-webdriver');
const path = require('path');

class AddUserPage {

    constructor(driver) {
        this.driver = driver;
    }

    async open() {

        await this.driver.get('http://localhost:3000/add');

        await this.driver.wait(
            until.elementLocated(By.id('userName')),
            20000
        );

    }

    async createUser(name, email, phone, imageName) {

        await this.driver.findElement(By.id('userName'))
            .sendKeys(name);

        await this.driver.findElement(By.id('userEmail'))
            .sendKeys(email);

        await this.driver.findElement(By.id('userPhone'))
            .sendKeys(phone);

        const imagePath = path.resolve(__dirname, '../resources', imageName);

        await this.driver.findElement(By.id('userImage'))
            .sendKeys(imagePath);

        await this.driver.findElement(By.id('addButton'))
            .click();

    }

    async isFieldInvalid(fieldId) {
        return await this.driver.executeScript(
            `return !document.getElementById('${fieldId}').checkValidity();`
        );
    }

}

module.exports = AddUserPage;