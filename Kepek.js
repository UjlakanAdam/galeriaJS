import Kep from "./Kep.js";

export default class Kepek {
    #lista = [];

    constructor(lista, szuloELEM) {
        this.szuloELEM = szuloELEM;
        this.#lista = lista;

        this.megjelenit();
    }

    megjelenit() {
        this.#lista.forEach((elem, index) => {
            new Kep(elem, index, this.szuloELEM);
        });
    }
}

