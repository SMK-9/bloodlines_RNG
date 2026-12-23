let min = 1;
let max = 10000;

let numrolled = 0;
let clanrolled = "clanless";

let count = document.getElementById("count");
let legendarycount = document.getElementById("legendarycount");

let lc = 0;
let c = 0;

let clan = document.getElementById("clan");

function Roll() {
    let randomnum = Math.floor(Math.random() * (max - min + 1) + min);
    numrolled = randomnum;

    if (numrolled > 8000) {
        clanrolled = "Akimichi";
        clan.style.color = "rgb(137, 137, 137)";
    }
    else if (numrolled > 6000) {
        clanrolled = "Ayrui";
        clan.style.color = "rgb(137, 137, 137)";
    }
    else if (numrolled > 4000) {
        clanrolled = "Haruno";
        clan.style.color = "rgb(137, 137, 137)";
    }
    else if (numrolled > 3100) {
        clanrolled = "Zetsu";
        clan.style.color = "rgb(36, 255, 20)";
    }
    else if (numrolled > 2200) {
        clanrolled = "Hoshigaki";
        clan.style.color = "rgb(36, 255, 20)";
    }
    else if (numrolled > 1300) {
        clanrolled = "Aburame";
        clan.style.color = "rgb(36, 255, 20)";
    }
    else if (numrolled > 800) {
        clanrolled = "Uzumaki";
        clan.style.color = "rgb(48, 131, 255)";
    }
    else if (numrolled > 300) {
        clanrolled = "Chinoike";
        clan.style.color = "rgb(48, 131, 255)";
    }
    else if (numrolled > 160) {
        clanrolled = "Senju";
        clan.style.color = "rgb(204, 36, 204)";
    }
    else if (numrolled > 20) {
        clanrolled = "Lee";
        clan.style.color = "rgb(204, 36, 204)";
    }
    else if (numrolled > 15) {
        clanrolled = "Uchiha";
        clan.style.color = "rgb(248, 203, 0)";
        lc += 1;
    }
    else if (numrolled > 10) {
        clanrolled = "Hyuga";
        clan.style.color = "rgb(248, 203, 0)";
        lc += 1;
    }
    else if (numrolled > 5) {
        clanrolled = "Gaara";
        clan.style.color = "rgb(248, 203, 0)";
        lc += 1;
    }
    else {
        clanrolled = "Otsutsuki";
        clan.style.color = "rgb(248, 203, 0)";
        lc += 1;
    }
    c += 1;
    count.textContent = c;
    legendarycount.textContent = lc;
    

    clan.textContent = clanrolled;
}