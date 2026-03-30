
import chalk from 'chalk';
import baseUrl from '../base-url.js';
import dotenv from 'dotenv';
import { mode, env } from '../mode.js';
import crypto from 'crypto'
import jwt from 'jsonwebtoken';

let envProcess = dotenv.config({ path: baseUrl + env });
let jwtDecryptEncryptKey = envProcess.parsed.JWT_KEY;

const generateChannelId = (ipAddress) => {
    const timestamp = Date.now();
    const randomString = crypto.randomBytes(8).toString('hex');
    const hash = crypto.createHash('sha256')
      .update(`${ipAddress}${timestamp}${randomString}`)
      .digest('hex');
    const channelId = `CN_CID:CB${hash.substr(0, 24)}`;
    return channelId;
}

export const signWalletUser = (ws) => {
    return new Promise(async (resolve) => {
        // =============== create token for wallet user
        const channel =  generateChannelId(ws.ipAddress)
        let tokenToSign = {
            role: 0,
            username: 0,
            id: 0,
            ...ws,
            channel: channel
        };
        // :::::: encode token
        let token = jwt.sign(tokenToSign, jwtDecryptEncryptKey);
        resolve(
            JSON.stringify({
                data:{
                    role: tokenToSign.role,
                    username: tokenToSign.username,
                    id: tokenToSign.id,
                    token: token,
                    pukey: envProcess.parsed.MT5_RSA_PUBLIC_KEY,
                    channelId: channel
                },
            })
        )
    });
};
