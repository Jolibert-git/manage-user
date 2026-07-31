const { expect } = require('chai');
const createDriver = require('../utils/driver');

const takeScreenshot = require('../utils/screenshot');
const LoginPage = require('../pages/LoginPage');

const AddUserPage = require('../pages/AddUserPage');

describe('Agregar Usuario - Prueba Negativa', function () {

    this.timeout(30000);
    let driver, loginPage, addUserPage;

    before(async () => {

        driver = await createDriver();
        loginPage = new LoginPage(driver);

        addUserPage = new AddUserPage(driver);

    });

    after(async () => {

        await driver.quit();
    });

    it('No debe permitir agregar un usuario con email inválido', async () => {
        try {

            await loginPage.open();

            await loginPage.login('rossaespinal01@gmail.com', '123456');

            await addUserPage.open();
            await addUserPage.createUser('Usuario Prueba', 'correo-invalido', '8091234567', 'user.jpg');

            const isInvalid = await addUserPage.isFieldInvalid('userEmail');
            expect(isInvalid).to.equal(true);

            const currentUrl = await driver.getCurrentUrl();
            expect(currentUrl).to.include('/add');

            await takeScreenshot(driver, 'addUser_negativo');
        } catch (error) {
            
            await takeScreenshot(driver, 'addUser_negativo_error');
            throw error;
        }
    });
});