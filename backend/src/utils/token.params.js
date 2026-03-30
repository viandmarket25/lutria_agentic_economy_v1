import baseUrl from '../base-url.js';
import connection from '../config/database.js';
import { mode, env, envProcess } from '../config/mode.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
let jwtDecryptEncryptKey = envProcess.parsed.JWT_KEY // JWT :::: ENCRYPTION KEY
let encryptionKey = envProcess.parsed.ENCRYPTION_KEY // AES :::: ENCRYPTION KEY
let tokenInformation = {
    userId: '',
    username: '',
    role: '',
    authorizeParams: '',
    token: {},
    authorizeList: ["USER", "ADMIN"],
    sellerResourceList: [],
    buyerResourceList: [],
    getTokenInformation: (request) => {
        return new Promise(async(resolve) => {
            tokenInformation.token = await tokenInformation.getToken(request);
            let token_ = await tokenInformation.decryptToken();
            if (token_ != false) {
                resolve(token_);
            } else {
                resolve(false);
            }
        })
    },
    getToken: (tokenInRequest) => {
        if (typeof tokenInRequest.headers.authorization !== 'undefined') {
            console.log('token split: ', tokenInRequest.headers.authorization)
            tokenInRequest = tokenInRequest.headers.authorization.split(" ")[1]
            return tokenInRequest;
        } else {
            console.log('no token ')
            return null;
        }
    },
    decryptToken: () => {
        console.log("decrypt token :: ")
        try {
            let decodedToken = jwt.verify(tokenInformation.token, jwtDecryptEncryptKey);
            return decodedToken;
        } catch (error) {
            return false;
        }
    },
    roleToString: (role) => {
        try {

            if (role == 10) {
                return "USER";
            }
            if (role == 20) {
                return "ADMIN";
            }
            if (role == 5) {
                role = "VIEWER";
            }
            if (role == 7) {
                return "EDITOR";
            }
            if (role == 9) {
                return "WEB-ADMIN";
            }
            return true;
        } catch (error) {
            return false;
        }
    }
};

export default tokenInformation;