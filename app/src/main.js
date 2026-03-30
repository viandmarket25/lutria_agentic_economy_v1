// Buffer and process are already set up globally in index.html

import './assets/css/tailwind.css'
import "./css/app.css"
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'
import mitt from 'mitt'
import App from './App.vue'
import router from './router'
import ui from './libs/ui'
// -------
import WalletConnector from "@/libs/wallet.connectors"
// -------
import { createAvatar, schema } from '@dicebear/core';
import { avataaars, lorelei, dylan, notionists, micah, adventurer, personas, notionistsNeutral, adventurerNeutral, loreleiNeutral, avataaarsNeutral } from '@dicebear/collection';
const pinia = createPinia();
const emitter = mitt();
pinia.use(piniaPluginPersistedstate);
console.log('<< loaded >>')

import OrderFlowSignal from './lib/workers/orderflow/signal';
import StoreSignal from './lib/workers/data-thread/signal';
import QSignal from './lib/workers/signal/signal';

import config from './services/config.js'

const Avatar = (options = {}, gender = 'male') => {
    // Helper function to select a random trait
    function randomTrait(traits) {
        return traits[Math.floor(Math.random() * traits.length)];
    }

    // Generate avatar with micah-specific options
    function generateAvatar(gender, seed) {
        // Gender-specific options
        const genderSpecificOptions = {
            hair: gender === 'male'
                ? randomTrait(['short', 'shaggy', 'pixie', 'bald', 'mohawk'])
                : randomTrait(['bun', 'long', 'pixie', 'bob', 'curly']),
            facialHair: gender === 'male'
                ? randomTrait(['beard', 'mustache', 'goatee', 'stubble'])
                : '', // No facial hair for females
            facialHairProbability: gender === 'male' ? 0.8 : 0, // 80% chance for males, 0% for females
        };

        // General options for both genders
        const generalOptions = {
            //seed: seed || Math.random().toString(),
            eyes: randomTrait(['round', 'smiling', 'sleepy', 'happy']),
            mouth: randomTrait(['smile', 'frown', 'neutral', 'surprised']),
            hairColor: [randomTrait(['black', 'brown', 'blonde', 'red', 'grey'])], // Ensure array for colors
            accessories: randomTrait(['glasses', 'earrings', 'hat', 'none']),
            accessoriesProbability: 0.5, // 50% chance of accessories
            baseColor: [randomTrait(['light', 'tan', 'brown', 'dark'])], // Ensure array for colors
            backgroundColor: randomTrait(['ffffff', 'f0f0f0', 'e0e0e0', 'd0d0d0']),
        };

        // Merge general and gender-specific options
        const finalOptions = { ...generalOptions, ...genderSpecificOptions };

        // Debugging output to verify gender is applied correctly
        //console.log('Final Options:', finalOptions);

        // Return the avatar

        // micah
        // adventurer
        return createAvatar(adventurer, { ...finalOptions, ...options });
    }

    try {
        const avatar = generateAvatar(gender, options.seed);
        return avatar.toString();
    } catch (error) {
        console.error('Error generating avatar:', error);
        return '';
    }
};

const VTAvatar = (options = {}, gender = 'male') => {
    // Helper function to select a random trait
    function randomTrait(traits) {
        return traits[Math.floor(Math.random() * traits.length)];
    }

    // Generate avatar with micah-specific options
    function generateAvatar(gender, seed) {
        // Gender-specific options
        const genderSpecificOptions = {
            hair: gender === 'female'
                ? randomTrait(['short', 'shaggy', 'pixie', 'bald', 'mohawk'])
                : randomTrait(['bun', 'long', 'pixie', 'bob', 'curly']),

            facialHair: gender === 'male'
                ? randomTrait(['beard', 'mustache', 'goatee', 'stubble'])
                : '', // No facial hair for females
            // facialHairProbability: gender === 'male' ? 0.8 : 0, // 80% chance for males, 0% for females


        };

        // General options for both genders
        const generalOptions = {
            //seed: seed || Math.random().toString(),
            /*
            eyes: randomTrait(['round', 'smiling', 'sleepy', 'happy']),
            mouth: randomTrait(['smile', 'frown', 'neutral', 'surprised']),
            hairColor: [randomTrait(['black', 'brown', 'blonde', 'red', 'grey'])], // Ensure array for colors
            accessories: randomTrait(['glasses', 'earrings', 'hat', 'none']),
            accessoriesProbability: 0.5, // 50% chance of accessories
            baseColor: [randomTrait(['light', 'tan', 'brown', 'dark'])], // Ensure array for colors
            backgroundColor: randomTrait(['ffffff', 'f0f0f0', 'e0e0e0', 'd0d0d0']),
            */
        };

        // Merge general and gender-specific options
        const finalOptions = { ...generalOptions, ...genderSpecificOptions };

        // Debugging output to verify gender is applied correctly
        //console.log('Final Options:', finalOptions);

        // Return the avatar
        // notionistsNeutral

        // micah
        // adventurer
        return createAvatar(personas, { ...finalOptions, ...options });
    }

    try {
        const avatar = generateAvatar(gender, options.seed);
        return avatar.toString();
    } catch (error) {
        console.error('Error generating avatar:', error);
        return '';
    }
};


const app = createApp(App)
// ---------------------

const OrderFlowSignalInstance = new OrderFlowSignal(
    new Worker(new URL('./lib/workers/orderflow/worker.js',
        import.meta.url),
        { type: 'module' }
    ),
    emitter
)

const StoreSignalInstance = new StoreSignal(
    new Worker(new URL('./lib/workers/data-thread/worker.js',
        import.meta.url),
        { type: 'module' }
    ),
    emitter
)

const QSignalInstance = new QSignal(
    new Worker(new URL('./lib/workers/signal/worker.js',
        import.meta.url)),
    emitter
)

StoreSignalInstance.setupQSignal(QSignalInstance);
OrderFlowSignalInstance.setupQSignal(QSignalInstance);

app.config.globalProperties.ui = ui;
app.config.globalProperties.OrderFlowSignalInstance = OrderFlowSignalInstance;
app.config.globalProperties.StoreSignal = StoreSignalInstance;
app.config.globalProperties.QSignal = QSignalInstance;
app.config.globalProperties.config = config; // global network config
app.config.globalProperties.getCookie = (cookieName) => {
    const name = cookieName + "=";
    const cDecoded = decodeURIComponent(document.cookie); //to be careful
    const cArr = cDecoded.split("; ");
    let result;
    cArr.forEach((val) => {
        if (val.indexOf(name) === 0) result = val.substring(name.length);
    });
    return result;
};

app.config.globalProperties.setCookie = (cookieName, cookieValue, expirationDays) => {
    const d = new Date();
    d.setTime(d.getTime() + (expirationDays * 24 * 60 * 60 * 1000));
    let expires = "expires=" + d.toUTCString();
    document.cookie = cookieName + "=" + cookieValue + ";" + expires + ";path=/";
};

app.config.globalProperties.emitter = emitter;
app.config.globalProperties.GlobalDropdownHandler = (target, closer, OBject, reference, params) => {
    document.addEventListener("click", (event) => {
        //console.log(target, event, event.target)
        try {
            if (target && target instanceof HTMLElement) {
                // console.log('target ✅', target)
                if (target.contains(event.target)) {
                    if (OBject[reference]) {
                        // ::::::::::: outside click
                        if (!target.contains(event.target)) {
                            if (params.outside) {
                                OBject[reference] = false;
                            }
                        } else if (closer.contains(event.target)) {
                            // :::::: close dropdown
                            if (params.trigger) {
                                OBject[reference] = false;
                            }
                        }
                    } else {
                        // ::::::::::::: its closed
                        console.log('open dropdown ✳️')
                        OBject[reference] = true;
                    }
                } else {
                    // outside click closer
                    if (OBject[reference]) {
                        if (params.outside) {
                            OBject[reference] = false;
                        }
                    }
                }
            } else {
                // console.log('Target is not a valid DOM element:', target);
            }
        } catch (error) {
            console.log('error:', error);

        }
    });
}

app.config.globalProperties.PATTERNS = {
    P1: `bg-[repeating-linear-gradient(90.5deg,transparent,transparent_2px,rgba(107,114,128,0.02)_2px,rgba(107,114,128,0.02)_3px,transparent_3px,transparent_3.6px),repeating-linear-gradient(90.5deg,transparent,transparent_2px,rgba(55,65,81,0.02)_2px,rgba(55,65,81,0.02)_3px,transparent_3px,transparent_8px),repeating-linear-gradient(157.5deg,transparent,transparent_2px,rgba(31,41,55,0.03)_2px,rgba(31,41,55,0.03)_3px,transparent_3px,transparent_8px)] `,
    P2: `bg-[repeating-linear-gradient(45.5deg,transparent,transparent_2px,rgba(107,114,128,0.05)_2px,rgba(107,114,128,0.05)_3px,transparent_3px,transparent_3.6px),repeating-linear-gradient(90.5deg,transparent,transparent_2px,rgba(55,65,81,0.05)_2px,rgba(55,65,81,0.02)_3px,transparent_3px,transparent_8px),repeating-linear-gradient(157.5deg,transparent,transparent_2px,rgba(31,41,55,0.03)_2px,rgba(31,41,55,0.03)_3px,transparent_3px,transparent_8px)] `,
    P3: `bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(107,114,128,0.05)_2px,rgba(107,114,128,0.05)_3px,transparent_3px,transparent_3.6px),repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(55,65,81,0.05)_2px,rgba(55,65,81,0.02)_3px,transparent_3px,transparent_8px),repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(31,41,55,0.03)_2px,rgba(31,41,55,0.03)_3px,transparent_3px,transparent_8px)]`,
    P4: `bg-[repeating-linear-gradient(0deg,transparent,transparent_1px,rgba(107,114,128,0.05)_1px,rgba(107,114,128,0.05)_1.5px,transparent_1.5px,transparent_1.8px),repeating-linear-gradient(0deg,transparent,transparent_1px,rgba(55,65,81,0.05)_1px,rgba(55,65,81,0.02)_1.5px,transparent_1.5px,transparent_4px),repeating-linear-gradient(0deg,transparent,transparent_1px,rgba(31,41,55,0.03)_1px,rgba(31,41,55,0.03)_1.5px,transparent_1.5px,transparent_4px)]`,
    P_GRID: `bg-[repeating-linear-gradient(0deg,transparent,transparent_148px,rgba(107,114,128,0.08)_48px,rgba(107,114,128,0.08)_149px),
    repeating-linear-gradient(190deg,transparent,rgba(107,114,128,0.08)_80px]`
}
app.config.globalProperties.STYLE_CONFIG = {
    rounded: '0',
}
app.config.globalProperties.VTAvatar = VTAvatar;
app.config.globalProperties.TRAvatar = Avatar;
app.config.globalProperties.GLOBAL_PROGRAM_INSTANCE = {
    useProgram: null,
}
app.config.globalProperties.WalletConnector = new WalletConnector();


app.use(pinia)
app.use(router)
app.mount('#app')
