import { openDB } from 'idb';

class DB{
    constructor(){
        this.database =  openDB('twys-db-dev', 1, {
            upgrade(database) {
                if( !database.objectStoreNames.contains('algos') ) {
                    // If the object store doesn't exist, create it
                    console.log('Creating keyval object store');
                    database.createObjectStore('algos');
                }
                if( !database.objectStoreNames.contains('drafts') ) {
                    // If the object store doesn't exist, create it
                    console.log('Creating keyval object store');
                    database.createObjectStore('drafts');
                }
            },
        });
    }
    async get( storeName, key) {
        return (await this.database).get( storeName, key);
    }
    async set( storeName, key, val) {
        return (await this.database).put( storeName, val, key);
    }
    async del( storeName, key) {
        return (await this.database).delete( storeName, key);
    }
    async clear( storeName ) {
        return (await this.database).clear( storeName );
    }
    async keys( storeName) {
        return (await this.database).getAllKeys(storeName);
    }
    async getAll( storeName ) {
        return (await this.database).getAll(storeName);
    }
}

export { DB }