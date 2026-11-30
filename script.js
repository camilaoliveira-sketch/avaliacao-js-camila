
const formulario = document.getElementById("form-pedido");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const cliente = document.getElementById("cliente").value.trim();
    const cpf = document.getElementById("cpf").value.trim();
    const produto = document.getElementById("produto").value.trim();
    const precoTexto = document.getElementById("preco").value.trim();
    const quantidade = Number(document.getElementById("quantidade").value);

    const erro = document.getElementById("erro");
    const resultado = document.getElementById("resultado");

    erro.textContent = "";
    resultado.innerHTML = "";

    // Validar campos vazios
    if (cliente === "" || cpf === "" || produto === "" || precoTexto === "") {
        erro.textContent = "Preencha todos os campos.";
        return;
    }

    // Validar CPF
    if (cpf.length !== 14 || !cpf.includes("-")) {
        erro.textContent = "CPF inválido.";
        return;
    }

    // Validar quantidade
    if (quantidade <= 0) {
        erro.textContent = "A quantidade deve ser maior que zero.";
        return;
    }

    // Converter preço para número
    const preco = Number(
        precoTexto.replace("R$", "").trim().replace(/\./g, "").replace(",", ".")
    );

    if (isNaN(preco) || preco <= 0) {
        erro.textContent = "Preço inválido.";
        return;
    }

    // Nome em letras maiúsculas
    const nome = cliente.toUpperCase();

    // Calcular subtotal
    const subtotal = preco * quantidade;

    // Calcular desconto
    const desconto = quantidade >= 10 ? subtotal * 0.10 : 0;

    // Calcular frete
    const valorComDesconto = subtotal - desconto;
    const frete = valorComDesconto >= 200 ? 0 : 15;

    // Calcular total
    const total = valorComDesconto + frete;

    // Formatar valores em reais
    function dinheiro(valor) {
        return valor.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });
    }

    // Calcular datas
    const hoje = new Date();

    const vencimento = new Date(hoje);
    vencimento.setDate(vencimento.getDate() + 30);

    function formatarData(data) {
        return data.toLocaleDateString("pt-BR");
    }

    // Mostrar resultado
    resultado.innerHTML = `
        <h2>Resumo do Pedido</h2>

        <p><strong>Cliente:</strong> ${nome}</p>
        <p><strong>CPF:</strong> ${cpf}</p>
        <p><strong>Produto:</strong> ${produto}</p>
        <p><strong>Quantidade:</strong> ${quantidade}</p>

        <p><strong>Subtotal:</strong> ${dinheiro(subtotal)}</p>
        <p><strong>Desconto:</strong> ${dinheiro(desconto)}</p>
        <p><strong>Frete:</strong> ${frete === 0 ? "Grátis" : dinheiro(frete)}</p>

        <p><strong>Total a pagar:</strong> ${dinheiro(total)}</p>

        <p><strong>Emissão:</strong> ${formatarData(hoje)}</p>
        <p><strong>Vencimento:</strong> ${formatarData(vencimento)}</p>
    `;
});
