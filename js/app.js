const PRET_BILET = 350;
const MIN_BILETE = 0;
const MAX_BILETE = 6;
const PRAG_REDUCERE = 4;
const PROCENT_REDUCERE = 0.10;

let numarBilete = 0;

const btnMinus = document.getElementById("btn-minus");
const btnPlus = document.getElementById("btn-plus");
const btnReset = document.getElementById("btn-reset");
const ticketCountEl = document.getElementById("ticket-count");
const totalPriceEl = document.getElementById("total-price");
const discountBadgeEl = document.getElementById("discount-badge");
const maxMessageEl = document.getElementById("max-message");

function actualizeazaInterfata() {
    ticketCountEl.textContent = numarBilete;

    let total = numarBilete * PRET_BILET;

    if (numarBilete >= PRAG_REDUCERE) {
        total = total * (1 - PROCENT_REDUCERE);
        discountBadgeEl.style.display = "block";
    } else {
        discountBadgeEl.style.display = "none";
    }

    totalPriceEl.textContent = "Total: " + total + " lei";

    if (numarBilete <= MIN_BILETE) {
        btnMinus.disabled = true;
        btnMinus.classList.add("disabled");
    } else {
        btnMinus.disabled = false;
        btnMinus.classList.remove("disabled");
    }

    if (numarBilete >= MAX_BILETE) {
        btnPlus.disabled = true;
        btnPlus.classList.add("disabled");
        maxMessageEl.style.display = "block";
    } else {
        btnPlus.disabled = false;
        btnPlus.classList.remove("disabled");
        maxMessageEl.style.display = "none";
    }
}
function incrementeaza() {
    if (numarBilete < MAX_BILETE) {
        numarBilete = numarBilete + 1;
        actualizeazaInterfata();
    }
}

function decrementeaza() {
    if (numarBilete > MIN_BILETE) {
        numarBilete = numarBilete - 1;
        actualizeazaInterfata();
    }
}

function reseteaza() {
    numarBilete = MIN_BILETE;
    actualizeazaInterfata();
}

btnPlus.addEventListener("click", incrementeaza);
btnMinus.addEventListener("click", decrementeaza);
btnReset.addEventListener("click", reseteaza);

document.addEventListener("keydown", function (event) {
    if (event.key === "ArrowUp") {
        event.preventDefault();
        incrementeaza();
    } else if (event.key === "ArrowDown") {
        event.preventDefault();
        decrementeaza();
    }
});

actualizeazaInterfata();
