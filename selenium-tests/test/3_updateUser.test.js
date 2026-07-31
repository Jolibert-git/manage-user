const { expect } = require('chai');

const createDriver = require('../utils/driver');
const takeScreenshot = require('../utils/screenshot');

const LoginPage = require('../pages/LoginPage');
const HomePage = require('../pages/HomePage');

const UpdateUserPage = require('../pages/UpdateUserPage');

describe('Actualizar Usuario', function () {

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

    it('Debe actualizar un usuario correctamente', async () => {
        try {
            
            await loginPage.open();

            await loginPage.login('rossaespinal01@gmail.com', '123456');

            expect(await homePage.isLogged()).to.equal(true);

            await homePage.open();

            await homePage.clickEditByName('Pedro Pérez');

            await updateUserPage.updateUser(

                'Pedro Pérez Actualizado',
                'pedro.actualizado@test.com',
                '8099999999'

            );

            await homePage.waitForUser('Pedro Pérez Actualizado');
            expect(await homePage.isUserPresent('Pedro Pérez Actualizado')).to.equal(true);

            await takeScreenshot(driver, 'usuario_actualizado');
        } catch (error) {

            await takeScreenshot(driver, 'usuario_actualizado_error');
            throw error;
        }
    });

});