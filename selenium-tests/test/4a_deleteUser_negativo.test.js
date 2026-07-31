const { expect } = require('chai');
const createDriver = require('../utils/driver');
const takeScreenshot = require('../utils/screenshot');
const LoginPage = require('../pages/LoginPage');

describe('Eliminar Usuario - Prueba Negativa', function () {
    this.timeout(30000);
    let driver, loginPage;

    before(async () => {
        driver = await createDriver();
        loginPage = new LoginPage(driver);
    });

    after(async () => {
        await driver.quit();
    });

    it('No debe fallar al intentar eliminar un usuario inexistente', async () => {
        try {
            await loginPage.open();
            await loginPage.login('rossaespinal01@gmail.com', '123456');

            // ID con formato válido de MongoDB pero que no existe en la BD
            await driver.get('http://localhost:3000/delete/000000000000000000000000');

            const currentUrl = await driver.getCurrentUrl();
            expect(currentUrl).to.equal('http://localhost:3000/');

            await takeScreenshot(driver, 'deleteUser_negativo');
        } catch (error) {
            await takeScreenshot(driver, 'deleteUser_negativo_error');
            throw error;
        }
    });
});