const { expect } = require('chai');

const createDriver = require('../utils/driver');
const takeScreenshot = require('../utils/screenshot');

const LoginPage = require('../pages/LoginPage');
const HomePage = require('../pages/HomePage');

describe('Login', function () {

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

    it('Debe iniciar sesión correctamente', async () => {

        try {
            await loginPage.open();

            await loginPage.login('rossaespinal01@gmail.com', '123456');
            expect(await homePage.isLogged()).to.equal(true);

            await takeScreenshot(driver, 'login_exitoso');
        } catch (error) {
            
            await takeScreenshot(driver, 'login_error');
            throw error;
        }
    });

});