export default class Kep{
    #adat={};
    #index=0;
    constructor(adat, index, szuloELEM){
        this.#adat=adat
        this.#index=index
        this.szuloELEM=szuloELEM
        this.megjelenit()
        this.kepElem=document.querySelector(".kep:last-child")
        this.esemenykezelo()
    }
    megjelenit() {
        let kod = `
            <div class="kep">
                <img src="${this.#adat.src}" alt="kep">
             
            </div>
        `;
        this.szuloELEM.insertAdjacentHTML("beforeend", kod);

        ;
    }
    esemenykezelo() {
        this.kepElem.addEventListener("click", () => {
            this.sajatEsemeny();
        });
    }
    sajatEsemeny(){
        const esemeny = new CustomEvent("kiválaszt", {detail: this.#index})
        window.dispatchEvent(esemeny);
    }
}