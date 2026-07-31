const { By, until } = require('selenium-webdriver');
const { expect } = require('chai');

const createDriver = require('../utils/driver');

const takeScreenshot = require('../utils/screenshot');

const LoginPage = require('../pages/LoginPage');

const HomePage = require('../pages/HomePage');

describe('Logout', function () {

    this.timeout(30000);

    let driver, loginPage, homePage;

    before(async () => {
        driver = await createDriver();
        loginPage = new LoginPage(driver);

        homePage = new HomePage(driver);
    });

    after(async () => {
        await driver.quit();
    });

    it('Debe cerrar sesión correctamente', async () => {
        try {
            await loginPage.open();

            await loginPage.login('rossaespinal01@gmail.com', '123456');
            expect(await homePage.isLogged()).to.equal(true);

            await homePage.clickLogout();

            const registerTabLocated = await driver.wait(

                until.elementLocated(By.xpath("//button[contains(text(),'Registrarse')]")),
                10000
            );

            const registerTab = await driver.wait(

                until.elementIsVisible(registerTabLocated),
                10000
            );

            expect(await registerTab.isDisplayed()).to.equal(true);

            await takeScreenshot(driver, 'logout_exitoso');

        } catch (error) {
            await takeScreenshot(driver, 'logout_error');
            
            throw error;
        }
    });

});