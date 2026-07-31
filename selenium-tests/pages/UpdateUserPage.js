const { By, until } = require('selenium-webdriver');

class UpdateUserPage {

    constructor(driver) {
        this.driver = driver;
    }

    async waitLoaded() {
        await this.driver.wait(
            until.elementLocated(By.id('name')),
            10000
        );
    }

    async updateUser(name, email, phone) {
        await this.waitLoaded();

        const nameInput = await this.driver.findElement(By.id('name'));
        await nameInput.clear();

        await nameInput.sendKeys(name);

        const emailInput = await this.driver.findElement(By.id('email'));
        await emailInput.clear();

        await emailInput.sendKeys(email);

        const phoneInput = await this.driver.findElement(By.id('phone'));
        await phoneInput.clear();
        
        await phoneInput.sendKeys(phone);

        await this.driver
            .findElement(By.css('form button[type="submit"]'))
            .click();
    }

    async isFieldInvalid(fieldId) {
        return await this.driver.executeScript(
            `return !document.getElementById('${fieldId}').checkValidity();`
        );
    }
}

module.exports = UpdateUserPage;