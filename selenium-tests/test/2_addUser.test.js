const { expect } = require('chai');

const createDriver = require('../utils/driver');
const takeScreenshot = require('../utils/screenshot');

const LoginPage = require('../pages/LoginPage');
const HomePage = require('../pages/HomePage');
const AddUserPage = require('../pages/AddUserPage');

describe('Agregar Usuario', function () {

    this.timeout(30000);

    let driver;
    let loginPage;
    let homePage;
    let addUserPage;

    before(async () => {

        driver = await createDriver();

        loginPage = new LoginPage(driver);
        homePage = new HomePage(driver);
        addUserPage = new AddUserPage(driver);

    });

    after(async () => {

        await driver.quit();

    });

    it('Debe agregar un usuario correctamente', async () => {

        try {

            // Login
            await loginPage.open();

            await loginPage.login(
                'rossaespinal01@gmail.com',
                '123456'
            );

            expect(await homePage.isLogged()).to.equal(true);

            // Abrir formulario Add
            await addUserPage.open();

            // Crear un usuario
            await addUserPage.createUser(
                'Pedro Pérez',
                'pedro@test.com',
                '8091234567',
                'user.jpg'
            );

            // Verificar que aparezca en la tabla
            const page = await driver.getPageSource();

            expect(page).to.include('Pedro Pérez');

            await takeScreenshot(driver, 'usuario_agregado');

        }
        catch (error) {

            await takeScreenshot(driver, 'usuario_agregado_error');

            throw error;

        }

    });

});