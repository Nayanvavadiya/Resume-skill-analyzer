const fs = require('fs');
const path = require('path');
const dotenv = require('dotenv');

const envPath = path.resolve(__dirname, '.env');
console.log('Checking .env at:', envPath);

if (fs.existsSync(envPath)) {
    const content = fs.readFileSync(envPath, 'utf8');
    console.log('File length:', content.length);
    console.log('First 20 chars charCodes:', content.split('').slice(0, 20).map(c => c.charCodeAt(0)));
    console.log('Content preview:', content.substring(0, 50));

    const result = dotenv.config({ path: envPath });
    if (result.error) {
        console.error('Dotenv Error:', result.error);
    } else {
        console.log('Parsed keys:', Object.keys(result.parsed || {}));
    }
} else {
    console.log('.env file does not exist');
}
