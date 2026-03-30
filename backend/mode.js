import baseUrl from './base-url.js';
import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';
const readConfigFile = (filename) => {
    try {
        return fs.readFileSync(path.join(baseUrl, filename), 'utf-8').trim();
    } catch (error) {
        console.error(`Error reading ${filename}:`, error.message);
        return null;
    }
}

const sanitizeString = (str) => {
    return str ? str.replace(/\s+/g, '').trim() : '';
}

let mode = sanitizeString(readConfigFile('mode.yaml'));
let railway = sanitizeString(readConfigFile('railway.yaml'));

let env = '.env';
if (mode === 'dev') {
    //console.log('Mode is dev');
   env = '.env.dev';
} else if (mode === 'production') {
    console.log('Mode is production');
} else {
    console.log(`Mode is unexpected: "${mode}" (length: ${mode.length})`);
}

let envVariables = dotenv.config({ path: path.join(baseUrl, env) });


let envProcess = {
    parsed: envVariables.parsed
};

if (railway === 'railway' && mode === 'production') {
    envProcess.parsed = process.env;
}

//console.log(`Mode: ${mode}, Env: ${env}`);

export {
    mode,
    env,
    envProcess,
};