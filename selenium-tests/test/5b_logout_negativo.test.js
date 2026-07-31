const { expect } = require('chai');

const createDriver = require('../utils/driver');
const takeScreenshot = require('../utils/screenshot');

const LoginPage = require('../pages/LoginPage');

const HomePage = require('../pages/HomePage');

describe('Logout - Prueba Negativa', function () {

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

    it('No debe permitir acceder a /add después de cerrar sesión', async () => {
        try {

            await loginPage.open();
            await loginPage.login('rossaespinal01@gmail.com', '123456');

            await homePage.clickLogout();

            await driver.get('http://localhost:3000/add');

            const currentUrl = await driver.getCurrentUrl();

            expect(currentUrl).to.equal('http://localhost:3000/');

            await takeScreenshot(driver, 'logout_negativo');

        } catch (error) {
            
            await takeScreenshot(driver, 'logout_negativo_error');
            throw error;
        }
    });
});