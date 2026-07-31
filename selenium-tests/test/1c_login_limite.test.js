const { expect } = require('chai');
const createDriver = require('../utils/driver');

const takeScreenshot = require('../utils/screenshot');
const LoginPage = require('../pages/LoginPage');

describe('Login - Prueba de Límites', function () {

    this.timeout(30000);
    let driver, loginPage;

    before(async () => {
        driver = await createDriver();

        loginPage = new LoginPage(driver);
    });

    after(async () => {

        await driver.quit();
    });

    it('No debe permitir enviar el formulario con campos vacíos', async () => {

        try {
            await loginPage.open();

            await loginPage.login('', '');

            const isInvalid = await loginPage.isEmailFieldInvalid();

            expect(isInvalid).to.equal(true);

            const currentUrl = await driver.getCurrentUrl();

            expect(currentUrl).to.equal('http://localhost:3000/');

            await takeScreenshot(driver, 'login_limite');
        } catch (error) {
            
            await takeScreenshot(driver, 'login_limite_error');
            throw error;
        }
    });
});