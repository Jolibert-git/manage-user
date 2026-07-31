const { expect } = require('chai');
const createDriver = require('../utils/driver');

const takeScreenshot = require('../utils/screenshot');
const LoginPage = require('../pages/LoginPage');

const AddUserPage = require('../pages/AddUserPage');

describe('Agregar Usuario - Prueba de Límites', function () {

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

    it('No debe permitir agregar un usuario sin nombre', async () => {
        try {
            await loginPage.open();

            await loginPage.login('rossaespinal01@gmail.com', '123456');

            await addUserPage.open();
            await addUserPage.createUser('', 'limite@test.com', '8091234567', 'user.jpg');

            const isInvalid = await addUserPage.isFieldInvalid('userName');

            expect(isInvalid).to.equal(true);

            await takeScreenshot(driver, 'addUser_limite');

        } catch (error) {
            
            await takeScreenshot(driver, 'addUser_limite_error');
            throw error;
        }
    });
});