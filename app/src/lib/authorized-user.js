
import config from '../services/config.js'
const BASE_URL = config.domain;
/**
 * 
 * @param {*} cookieName 
 * @returns 
 */
let getCookie = (cookieName) => {
  const name = cookieName + "=";
  const cDecoded = decodeURIComponent(document.cookie); //to be careful
  const cArr = cDecoded.split("; ");
  let result;
  cArr.forEach((val) => {
    if (val.indexOf(name) === 0) result = val.substring(name.length);
  });
  return result;
};
const cookie = config.cookie;
let authUserPass
if (typeof getCookie(cookie) === 'undefined') {
  console.log('The variable is undefined.');
} else {
    authUserPass = JSON.parse(getCookie(cookie)).token
}


export default{
    authUserPass,
}



