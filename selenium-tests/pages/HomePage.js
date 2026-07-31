const { By, until } = require('selenium-webdriver');

class HomePage {

    constructor(driver) {
        this.driver = driver;
    }

    async open() {
        await this.driver.get('http://localhost:3000/');
    }

    async isLogged() {
        await this.driver.wait(
            until.elementLocated(By.linkText('Salir')),
            10000
        );
        return await this.driver
            .findElement(By.linkText('Salir'))
            .isDisplayed();
    }

    // Localiza la fila <tr> de la tabla que contiene el nombre dado
    rowLocatorByName(name) {
        return By.xpath(`//table//tr[td[2][normalize-space()='${name}']]`);
    }

    async isUserPresent(name) {
        const rows = await this.driver.findElements(this.rowLocatorByName(name));
        return rows.length > 0;
    }

    async waitForUser(name, timeout = 10000) {
        await this.driver.wait(
            until.elementLocated(this.rowLocatorByName(name)),
            timeout
        );
    }

    async clickEditByName(name) {
        await this.waitForUser(name);
        const row = await this.driver.findElement(this.rowLocatorByName(name));
        const editLink = await row.findElement(By.xpath('.//a[1]'));
        await editLink.click();
    }

    async clickDeleteByName(name) {
        await this.waitForUser(name);
        const row = await this.driver.findElement(this.rowLocatorByName(name));
        const deleteLink = await row.findElement(By.xpath('.//a[2]'));
        await deleteLink.click();

        // El delete usa confirm() nativo del navegador
        const alert = await this.driver.wait(until.alertIsPresent(), 5000);
        await alert.accept();
    }

    async clickLogout() {
        await this.driver.findElement(By.linkText('Salir')).click();
    }

    async clickDeleteByNameAndCancel(name) {
        await this.waitForUser(name);
        const row = await this.driver.findElement(this.rowLocatorByName(name));
        const deleteLink = await row.findElement(By.xpath('.//a[2]'));
        await deleteLink.click();

        const alert = await this.driver.wait(until.alertIsPresent(), 5000);
        await alert.dismiss(); // <-- cancela en vez de aceptar
    }
}

module.exports = HomePage;