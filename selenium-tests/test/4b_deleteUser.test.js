const { expect } = require('chai');

const createDriver = require('../utils/driver');
const takeScreenshot = require('../utils/screenshot');

const LoginPage = require('../pages/LoginPage');
const HomePage = require('../pages/HomePage');

describe('Eliminar Usuario', function () {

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

    it('Debe eliminar un usuario correctamente', async () => {
        try {
            await loginPage.open();
            await loginPage.login('rossaespinal01@gmail.com', '123456');
            expect(await homePage.isLogged()).to.equal(true);

            await homePage.open();
            // Ojo: si updateUser.test.js ya corrió, el nombre pudo cambiar.
            // Ajusta el nombre según el orden real de ejecución en tu carpeta test/.
            await homePage.clickDeleteByName('Pedro Pérez Actualizado');

            const page = await driver.getPageSource();
            expect(page).to.not.include('Pedro Pérez Actualizado');

            await takeScreenshot(driver, 'usuario_eliminado');
        } catch (error) {
            await takeScreenshot(driver, 'usuario_eliminado_error');
            throw error;
        }
    });

});