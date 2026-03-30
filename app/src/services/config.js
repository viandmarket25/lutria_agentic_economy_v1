
// ::::::::: mode [dev, production]

//let mode = fs.readFileSync( '../mode.yaml', 'utf-8')

import deploy from '../mode.json'
// ::::::::: mode [dev, production]
let mode = deploy.deploy
//console.log('mode: ', mode)
//let mode ='dev'
let domain = 'https://53cc60b2f053a7.lhr.life' //'http://127.0.0.1:8001'
let baseUrl = 'http://127.0.0.1'
let settingsCookie = 'shipping-web-dev-admin-settings'
let guestCookie = 'guest-pass'
let guestPublicKey = '001-pub'

if (mode == 'dev') {
    domain = 'http://127.0.0.1:8001'
    baseUrl = 'http://127.0.0.1'
    settingsCookie = 'cookies.dev.trade.app'
    guestCookie = 'guest-pass'
    guestPublicKey = '001-pub'
} else if (mode == 'production') {
    domain = 'https://api.workmirrow.com'
    baseUrl = domain
    settingsCookie = `cookies.dev.trade.app${domain}`,
        guestCookie = 'guest-pass-live'
    guestPublicKey = '001-pub-live'

}

export default {
    domain: domain,
    baseUrl: baseUrl,
    cookie: settingsCookie,
    guestCookie: guestCookie,
    guestPublicKey: guestPublicKey,
}