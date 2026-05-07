const PI = 3.14;
function sumar(x, y){
    return x + y;
};

const multiplicar = (a, b) => { 
    return a * b;
};

function restar(x, y){
    return x - y;
}

const dividir = (a, b) => {
    if (b === 0) {
        return "No se puede dividir por cero";
    }
    return a / b;
};

const array = ["dos", "cuatro", "ocho", "diez"];

export {PI, sumar, multiplicar, restar, dividir, array};