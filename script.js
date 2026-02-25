const display = document.getElementById('display');

function appendNum(num) {
    display.value += num;
}

function appendOp(op) {
    const lastChar = display.value.slice(-1);
    const operators = ['+', '-', '*', '/', '%'];

    // Permite o sinal de menos se o visor estiver vazio (número negativo)
    if (display.value === "" && op === "-") {
        display.value += op;
        return;
    }

    // Evita repetir operadores seguidos
    if (operators.includes(lastChar)) {
        display.value = display.value.slice(0, -1) + op;
    } else if (display.value !== "") {
        display.value += op;
    }
}

function clearDisplay() {
    display.value = "";
}

function calculate() {
    try {
        // Substitui o % por /100 para cálculo de porcentagem simples
        let expression = display.value.replace('%', '/100');
        
        // eval() resolve a expressão respeitando sinais de + e -
        let result = eval(expression);
        
        // Arredonda para evitar números gigantes (ex: 0.333333333)
        display.value = Number(result.toFixed(8));
    } catch (e) {
        display.value = "Erro";
        setTimeout(clearDisplay, 1500);
    }
}