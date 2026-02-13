function cadastrarProduto() {
  let nome = document.getElementById("nome").value;
  let quantidade = document.getElementById("quantidade").value;
  let valor = document.getElementById("valor").value;
  let erro = document.getElementById("erro");

  if (nome === "" || quantidade === "" || valor === "") {
    erro.innerText = "Preencha todos os campos!";
    return;
  }

  erro.innerText = "";

  let produto = {
    nome: nome,
    quantidade: quantidade,
    valor: valor,
  };

  let lista = document.getElementById("listaProdutos");
  let item = document.createElement("li");

  item.innerText =
    "Produto: " +
    produto.nome +
    " | Quantidade: " +
    produto.quantidade +
    " | Valor: R$ " +
    produto.valor;

  lista.appendChild(item);

  document.getElementById("nome").value = "";
  document.getElementById("quantidade").value = "";
  document.getElementById("valor").value = "";
}
