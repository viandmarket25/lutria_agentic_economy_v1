//let baseUrl='/Users/winner/Documents/Source/yopipi/yopipi-api-dev/api/'
import baseUrl from '../base-url.js';
import connection from '../config/database.js';
import { mode, env, envProcess } from '../config/mode.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
let jwtDecryptEncryptKey = envProcess.parsed.JWT_KEY // JWT :::: ENCRYPTION KEY
let encryptionKey = envProcess.parsed.ENCRYPTION_KEY // AES :::: ENCRYPTION KEY
let authorizationService = {
    userId: '',
    username: '',
    role: '',
    authorizeParams: '',
    token: {},
    authorizeList: ["USER", "ADMIN"],
    sellerResourceList: [],
    buyerResourceList: [],
    init: (token, authorizeParams) => {
        return new Promise(async(resolve) => {
            authorizationService.token = token;
            authorizationService.authorizeParams = authorizeParams;
            authorizationService.decryptToken();
            if (authorizationService.decryptToken() == true) {
                let isAuth = await authorizationService.isAuthorized()
                resolve(isAuth);
            } else {
                resolve(false);
            }
        })
    },
    isAuthorized: () => {
        if (authorizationService.authorizeParams.length > 0 && authorizationService.authorizeParams.includes(authorizationService.role)) {
            return true;
        }
        return false;
    },
    decryptToken: () => {
        try {
            let decodedToken = jwt.verify(authorizationService.token, jwtDecryptEncryptKey);
            authorizationService.username = decodedToken.username;
            if (decodedToken.role == 10) {
                authorizationService.role = "USER";
            }
            if (decodedToken.role == 20) {
                authorizationService.role = "ADMIN";
            }
            if (decodedToken.role == 5) {
                authorizationService.role = "VIEWER";
            }
            if (decodedToken.role == 7) {
                authorizationService.role = "EDITOR";
            }
            if (decodedToken.role == 9) {
                authorizationService.role = "WEB-ADMIN";
            }
            return true;
        } catch (error) {
            return false;
        }
    },
    hashPassword: async(password) => {
        let saltRounds = 12;
        /***
         * hash plain password text, then use hashed password to store in database
         * **/
        return new Promise((resolve) => {
            bcrypt.hash(password, saltRounds).then((result) => {
                // createUser.userJoinData.password = result
                // createUser.createUser()
                resolve(result)
            }).catch((error) => {
                console.log(error)
            }).then((error) => {

            })
        })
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

export default authorizationService;