$("#calcular").click(function () {
    // Pegando os valores dos inputs e da operação selecionada
    let n1 = parseInt($("#n1").val());
    let n2 = parseInt($("#n2").val());
    let operacao = $("input[name='operacao']:checked").val();

    // Chamar a função calcular
    let resultado = calcular(n1, n2, operacao);

    // mostrando o resultado
    $("#resultado").html("Resultado: " + resultado);
    $("#resultado2").html("Esperando Valor");

    if (isNaN(n1) || isNaN(n2)) {
        $("#resultado").html("Por favor, insira números válidos.");
        return;
    }
    if (!operacao) {
        $("#resultado").html("Por favor, selecione uma operação.");
        return;
    }

    // Verificar se o n1 é impar, par, negativo ou positivo
    if (n1 % 2 == 0) {
        $("#resultado2").html("O número 1 é par");
    } else {
        $("#resultado2").html("O número 1 é impar");
    }

    if (n1 < 0) {
        $("#resultado2").append(" e negativo");
    } else if (n1 > 0) {
        $("#resultado2").append(" e positivo");
    }
})



function limpar() {
    // Limpando os campos e resultados
    $("#n1").val("");
    $("#n2").val("");
    $("#n1").focus("");
    $("input[name='operacao']").prop("checked", false);
    $("#resultado").text("Resultado aparecerá aqui");
    $("#resultado").html("Resultado: ");
}

function calcular(n1, n2, operacao) {
    // Calculando o resultado de acordo com a operação selecionada
    let resultado = 0;

    switch (operacao) {
        case "soma":
            resultado = n1 + n2;
            break;
        case "sub":
            resultado = n1 - n2;
            break;
        case "mult":
            resultado = n1 * n2;
            break;
        case "div":
            resultado = n1 / n2;
            break;
    }

    return resultado;
}