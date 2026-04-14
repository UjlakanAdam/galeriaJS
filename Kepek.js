import  Kep  from "./Kep.js";

export default class Kepek {
    #adat=[];
    constructor(adat, szuloELEM) {
        this.szuloELEM = szuloELEM;
        console.log(this.szuloELEM)
        this.#adat=adat;
        this.megjelenit();
    }
    
    megjelenit() {
      this.#adat.forEach((adat,index)=>{
        new Kep(adat, index, this.szuloELEM )
      })
    }
}

