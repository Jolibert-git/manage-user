const { expect } = require('chai');
const createDriver = require('../utils/driver');

const takeScreenshot = require('../utils/screenshot');
const LoginPage = require('../pages/LoginPage');

describe('Login - Prueba Negativa', function () {

    this.timeout(30000);
    let driver, loginPage;

    before(async () => {
        driver = await createDriver();

        loginPage = new LoginPage(driver);
    });

    after(async () => {
        
        await driver.quit();
    });

    it('Debe rechazar el login con contraseña incorrecta', async () => {
        try {
            await loginPage.open();
            await loginPage.login('rossaespinal01@gmail.com', 'contraseñaIncorrecta');

            const errorMsg = await loginPage.getErrorMessage();
            expect(errorMsg).to.include('incorrectos');

            await takeScreenshot(driver, 'login_negativo');
        } catch (error) {
            await takeScreenshot(driver, 'login_negativo_error');
            throw error;
        }
    });
});