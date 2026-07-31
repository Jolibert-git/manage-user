const { By, until } = require('selenium-webdriver');

class LoginPage {

    constructor(driver) {
        this.driver = driver;
    }

    async open() {
        await this.driver.get('http://localhost:3000');
    }

    async login(email, password) {

        const emailLocated = await this.driver.wait(
            until.elementLocated(By.id('loginEmail')),
            10000
        );

        await this.driver.wait(until.elementIsVisible(emailLocated), 10000);

        // Dar tiempo a que termine la animación fade/scale del modal de Bootstrap
        await this.driver.sleep(500);

        const emailInput = await this.driver.findElement(By.id('loginEmail'));
        await emailInput.clear();
        await emailInput.sendKeys(email);

        const passwordInput = await this.driver.findElement(By.id('loginPassword'));
        await passwordInput.clear();
        await passwordInput.sendKeys(password);

        await this.driver.findElement(By.id('loginButton')).click();
    }

    async getErrorMessage() {
        const alertLocated = await this.driver.wait(
            until.elementLocated(By.css('.alert-warning')),
            10000
        );
        await this.driver.wait(until.elementIsVisible(alertLocated), 10000);
        return await alertLocated.getText();
    }

    async isEmailFieldInvalid() {
        return await this.driver.executeScript(
            "return !document.getElementById('loginEmail').checkValidity();"
        );
    }

}

module.exports = LoginPage;