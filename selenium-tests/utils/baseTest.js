const createDriver = require('./driver');

class BaseTest {

    async start() {
        this.driver = await createDriver();
    }

    async close() {
        if (this.driver) {
            await this.driver.quit();
        }
    }

}

module.exports = BaseTest;