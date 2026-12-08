function inserttodisplay(data){
    document.getElementById("display").value += data;
}
function clean(){
    document.getElementById("display").value = "";
}

function apagar(){
    var apagar = document.getElementById("display").value;
   apagar = apagar.slice(0, -1);
   document.getElementById("display").value = apagar;
}

function calcular(){
var calcular =document.getElementById("display").value;

if(calcular == "0/0"){
    document.getElementById("display").value = "infinito";
} else {
    document.getElementById("display").value = eval(calcular);
}
}

function decimal() {

    var display = document.getElementById("display");

    var valor = display.value;
    var partes = valor.split(/[+\-*/]/);
    var ultimoNumero = partes[partes.length - 1];
    if (!ultimoNumero.includes('.')) {

        display.value += '.';

    }

}
