function calcularTotal(precoUnitario, quantidade) {
    return precoUnitario * quantidade;
}

function aplicarDesconto(valorTotal) {
    if (valorTotal > 100) {
        return valorTotal * 0.90;
    }
    return valorTotal;
}

function exibirResumo() {
    const precoStr = prompt("Digite o preço unitário do produto:");
    const qtdStr = prompt("Digite a quantidade comprada:");

    const precoUnitario = parseFloat(precoStr);
    const quantidade = parseInt(qtdStr, 10);

    if (isNaN(precoUnitario) || isNaN(quantidade) || precoUnitario <= 0 || quantidade <= 0) {
        alert("Valores inválidos. Por favor, insira um preço e uma quantidade válidos.");
        return;
    }

    const totalAntesDesconto = calcularTotal(precoUnitario, quantidade);
    const totalComDesconto = aplicarDesconto(totalAntesDesconto);

    const resumo = `--- Resumo da Compra ---
Valor total original: R$ ${totalAntesDesconto.toFixed(2)}
Valor final com desconto: R$ ${totalComDesconto.toFixed(2)}`;

    alert(resumo);
}

exibirResumo();