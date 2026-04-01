


import axios from 'axios';
import config from '../services/config.js'
const BASE_URL = config.domain;
let token = null;
let guestPass = null;

const Post = async (url, data) => {
  try {
    const response = await axios.post(BASE_URL + url,
      data, {
      headers: {
        // "Authorization" : `Bearer ${token}`,
        "Access-Control-Allow-Origin": "*",
        "Content-Type": "multipart/form-data"
      },
    },
    );
    console.log(response.data);
    let result = response.data;
    return result;
  } catch (error) {
    console.log(error);
  }
}

const savePub = async () => {
  const formData = new FormData();
  // /${this.projectId}
  let cp = await Post(`/api/v1/guest/key`, formData);
  if (cp.code == 1) {
    // :::::::::: save guest token
    let localStoreData = JSON.stringify({
      pukey: cp.data.pukey,
    });
    setCookie(config.guestPublicKey, localStoreData, 5)
    let guestPk = JSON.parse(getCookie(config.guestPublicKey)).pukey;
    console.log(guestPk);
    //cookie.set(config.guestCookie, localStoreData);
  }
}

const signGuest = async () => {
  const formData = new FormData();
  // /${this.projectId}
  let cp = await Post(`/guest/sign`, formData);
  if (cp.resultCode == 1) {
    // :::::::::: save guest token
    let localStoreData = JSON.stringify({
      token: cp.resultContent.token,
      pukey: cp.resultContent.pukey
    });
    setCookie(config.guestCookie, localStoreData, 5)
    guestPass = JSON.parse(getCookie(config.guestCookie)).token;
    //cookie.set(config.guestCookie, localStoreData);

    //savePub()

  }
}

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

let setCookie = (cookieName, cookieValue, expirationDays) => {
  const d = new Date();
  d.setTime(d.getTime() + (expirationDays * 24 * 60 * 60 * 1000));
  let expires = "expires=" + d.toUTCString();
  document.cookie = cookieName + "=" + cookieValue + ";" + expires + ";path=/";
};

if (typeof getCookie(config.cookie) === 'undefined') {
  //console.log('The variable is undefined.');
} else {
  token = JSON.parse(getCookie(config.cookie)).token
}










import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue';
import AppView from '../views/AppView.vue'
import login from '@/pages/login.vue';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'h',
      component: HomeView // AppView
    },
    {
      path: '/app',
      name: 'app',
      // route level code-splitting
      // this generates a separate chunk (About.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: AppView
    },
    {
      path: '/home',
      name: 'home',
      // route level code-splitting
      // this generates a separate chunk (About.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: HomeView
    },

     {
      path: '/login',
      name: 'login',
      // route level code-splitting
      // this generates a separate chunk (About.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: login 
    },
  


  ],
})

export default router
