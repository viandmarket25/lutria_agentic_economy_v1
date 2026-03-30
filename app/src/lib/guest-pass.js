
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
  
let guestPass
if (typeof getCookie(config.guestCookie) === 'undefined') {
  console.log('The variable is undefined.');
} else {
    guestPass = JSON.parse(getCookie(config.guestCookie)).token
}


export default{
    guestPass,
}



