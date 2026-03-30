import { defineStore } from "pinia";
import axios from "axios";

export const algoStore = defineStore("algoStateStore", {
  state: () => ({
    //:::::::
    algo: null,
    code:``,
    algoPos: null,
  }),
  actions: {
    setCode(code) {
      return new Promise((resolve, reject) => {
        this.code = code;
        resolve(this.code);
      });
    },
    setAlgo(algo) {
      return new Promise((resolve, reject) => {
        this.algo = algo;
        resolve(this.algo);
      });
    },
    getLastAlgoId(){
       return new Promise((resolve, reject) => {
        resolve( this.algo.id );
      });
    },
    getLastAlgoPos(){
       return new Promise((resolve, reject) => {
        resolve( this.algoPos );
      });
    },
    setLastAlgoPos( index ){
       return new Promise((resolve, reject) => {
        this.algoPos = index
        resolve( 0);
      });
    },
    getBacktestList(algoId){


      
      return new Promise((resolve, reject) => {
        const backtestList  = this.algo['backtestList'];
        resolve( backtestList );
      });


    }
  },
  persist: true,
  //persist: false,
});
