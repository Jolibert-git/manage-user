const { expect } = require('chai');
const createDriver = require('../utils/driver');

const takeScreenshot = require('../utils/screenshot');
const LoginPage = require('../pages/LoginPage');

const HomePage = require('../pages/HomePage');

describe('Eliminar Usuario - Prueba de Límites', function () {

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

    it('Debe conservar al usuario si se cancela la confirmación de borrado', async () => {
        try {
            await loginPage.open();

            await loginPage.login('rossaespinal01@gmail.com', '123456');

            await homePage.open();
            await homePage.clickDeleteByNameAndCancel('Pedro Pérez Actualizado');

            const stillPresent = await homePage.isUserPresent('Pedro Pérez Actualizado');
            
            expect(stillPresent).to.equal(true);

            await takeScreenshot(driver, 'deleteUser_limite');
        } catch (error) {
            await takeScreenshot(driver, 'deleteUser_limite_error');
            throw error;
        }
    });
});