const fs = require('fs');
const path = require('path');

async function takeScreenshot(driver, fileName) {

    const image = await driver.takeScreenshot();

    const folder = path.join(__dirname, '../screenshots');

    if (!fs.existsSync(folder)) {
        fs.mkdirSync(folder, { recursive: true });
    }

    const now = new Date();

    const timestamp =
        now.getFullYear() + '-' +
        String(now.getMonth() + 1).padStart(2, '0') + '-' +
        String(now.getDate()).padStart(2, '0') + '_' +
        String(now.getHours()).padStart(2, '0') + '-' +
        String(now.getMinutes()).padStart(2, '0') + '-' +
        String(now.getSeconds()).padStart(2, '0');

    const filePath = path.join(
        folder,
        `${fileName}_${timestamp}.png`
    );

    fs.writeFileSync(filePath, image, 'base64');

    console.log(`Captura guardada: ${filePath}`);

}

module.exports = takeScreenshot;