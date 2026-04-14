

export default class NagyKep {
    #adat="";
    constructor(adat, szuloELEM) {
        this.szuloELEM = szuloELEM;
        this.#adat=adat;
        this.megjelenit();
    }
    megjelenit() {
        let kod = `
            <div class="nagykep">
                <img src="${this.#adat.src}" alt="kep">
                <h3>${this.#adat.cim}</h3>
                <p>${this.#adat.leiras}<p>
            </div>
        `;
        this.szuloELEM.insertAdjacentHTML("beforeend", kod);
    
        ;
    }
}

