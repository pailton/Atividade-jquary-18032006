$("#calcular").click(function() {
    let peso = parseFloat($("#peso").val());
    let altura = parseFloat($("#altura").val());

    if (isNaN(peso) || isNaN(altura) || peso <= 0 || altura <= 0) {
        $("#resultado").html("Por favor, insira valores válidos.");
        return;
    }

    let imc = calcularIMC(peso, altura);
    let classificacao = classificarIMC(imc);
    
    $("#resultado").html("Seu IMC é: <strong>" + imc.toFixed(2) + "</strong> - " + classificacao);
});

$("#limpar").click(function() {
    $("#peso").val("");
    $("#altura").val("");
    $("#resultado").html("Resultado aparecerá aqui");
    $("#peso").focus();
});

function calcularIMC(peso, altura) {
    return peso / (altura * altura);
}

function classificarIMC(imc) {
    if (imc < 18.5) {
        return "Abaixo do peso";
    } else if (imc >= 18.5 && imc < 25) {
        return "Peso normal";
    } else if (imc >= 25 && imc < 30) {
        return "Sobrepeso";
    } else if (imc >= 30 && imc < 35) {
        return "Obesidade Grau I";
    } else if (imc >= 35 && imc < 40) {
        return "Obesidade Grau II";
    } else {
        return "Obesidade Grau III";
    }
}

