import Kepek from "./Kepek.js";
import NagyKep from "./NagyKep.js";
import { ADATOK } from "./adatok.js";

const kepekElem = document.querySelectorAll("#galeria")[0];
const nagyKepElem = document.querySelectorAll("#nagykep")[0];

new Kepek(ADATOK, kepekElem);

new NagyKep(ADATOK[0], nagyKepElem);
window.addEventListener("kiválaszt", (event) => {
    console.log(event.detail);
});