const { expect } = require('chai');

const createDriver = require('../utils/driver');
const takeScreenshot = require('../utils/screenshot');

const LoginPage = require('../pages/LoginPage');
const HomePage = require('../pages/HomePage');

const UpdateUserPage = require('../pages/UpdateUserPage');

describe('Actualizar Usuario - Prueba Negativa', function () {

    this.timeout(30000);
    let driver, loginPage, homePage, updateUserPage;

    before(async () => {
        driver = await createDriver();
        loginPage = new LoginPage(driver);

        homePage = new HomePage(driver);
        updateUserPage = new UpdateUserPage(driver);

    });

    after(async () => {

        await driver.quit();
    });

    it('No debe permitir actualizar con un email inválido', async () => {
        try {

            await loginPage.open();
            await loginPage.login('rossaespinal01@gmail.com', '123456');

            await homePage.open();
            await homePage.clickEditByName('Pedro Pérez Actualizado');

            await updateUserPage.updateUser(
                'Pedro Pérez Actualizado',
                'correo-invalido',
                '8099999999'
            );

            const isInvalid = await updateUserPage.isFieldInvalid('email');
            expect(isInvalid).to.equal(true);

            await takeScreenshot(driver, 'updateUser_negativo');

        } catch (error) {
            
            await takeScreenshot(driver, 'updateUser_negativo_error');
            throw error;
        }
    });
});