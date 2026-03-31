export default class Kep{
    #adat="";
    #index=0;
    constructor(adat, index, szuloELEM){
        this.#adat=adat
        this.#index=index
        this.szuloELEM=szuloELEM
        this.kepElem=document.querySelector(".kep:last-child")
        this.megjelenit()
        this.esemenykezelo()

    }

    esemenykezelo() {
        this.kepElem.addEventListener("click", () => {
            this.sajatEsemeny();
        });
    }
    megjelenit() {
        let kod = `
            <div class="kartya">
                <img src="${this.#adat.src}" alt="kep">
                <h3>${this.#adat.cim}</h3>
                <p>${this.#adat.leiras}<p>
            </div>
        `;
        this.szuloELEM.insertAdjacentHTML("beforeend", kod);

        this.kepElem = this.szuloELEM.querySelector(".kartya:last-child");
    }
    sajatEsemeny(){
        const esemeny = new CustomEvent("kiválaszt", {detail: this.#index})
        windows.dispatchEvent(esemeny);
    }
}