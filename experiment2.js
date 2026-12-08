const fs = require('fs').promises;

async function quickCRUD() {
    const file = 'test.txt';

    // 1. CREATE
    await fs.writeFile(file, 'Hello World!');

    // 2. READ
    console.log('Read:', await fs.readFile(file, 'utf8'));

    // 3. UPDATE
    await fs.appendFile(file, '\nNew Text!');
    console.log('Updated:', await fs.readFile(file, 'utf8'));

    // 4. DELETE
    await fs.unlink(file);
    console.log('Deleted successfully!');
}

quickCRUD().catch(console.error);