// Definizione degli oggetti
const animale1 = {
    specie: "mucca",
    razza: "chianina",
    zampe: 4,
    caratteristicheComplete: function(){
        return `Specie: ${this.specie}, Razza: ${this.razza}, Zampe: ${this.zampe}`;
    }
};

const animale2 = {
    specie: "cane",
    razza: "bassotto",
    zampe: 4,
    caratteristicheComplete: function(){
        return `Specie: ${this.specie}, Razza: ${this.razza}, Zampe: ${this.zampe}`;
    }
};

const animale3 = {
    specie: "gallina",
    razza: "andalusa",
    zampe: 2,
    caratteristicheComplete: function(){
    return `Specie: ${this.specie}, Razza: ${this.razza}, Zampe: ${this.zampe}`;
    }
};

// Riferimento al paragrafo HTML
const p = document.getElementById("visualizzatore");

// Funzioni per visualizzare i dati
function mostraAnimale1() {
    p.innerText = `Specie: ${animale1.specie}, Razza: ${animale1.razza}, Zampe: ${animale1.zampe}`;
}

function mostraAnimale2() {
    p.innerText = `Specie: ${animale2.specie}, Razza: ${animale2.razza}, Zampe: ${animale2.zampe}`;
}

function mostraAnimale3() {
    // Utilizzo della notazione con parentesi
    const info = "Specie: " + animale3["specie"] + 
                 ", Razza: " + animale3["razza"] + 
                 ", Zampe: " + animale3["zampe"];
    p.innerText = info;
}

function mostraRecinto() {
   const recinto= [animale1,animale2,animale3];
   let stringa= " ";
   for(let i = 0; i < recinto.length; i++){
 stringa += recinto[i].caratteristicheComplete() + "\n"
   }
   p.innerText=stringa
}