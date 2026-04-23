function validarTexto(valor) {
  return valor !== null && valor.trim() !== "";
}

function validarNumero(valor) {
  var num = Number(valor);
  return !isNaN(num) && num >= 0;
}

function classificarVinho(safra) {
  var anoAtual = new Date().getFullYear();
  var idade = anoAtual - Number(safra);
  if (idade <= 3) return "Jovem";
  if (idade <= 10) return "Amadurecido";
  return "Antigo";
}


function estoqueBaixo(quantidade) {
  return Number(quantidade) < 5;
}

function exibirVinho(num, nome, safra, tipo, quantidade) {
  var classificacao = classificarVinho(safra);
  var alertaEstoque = estoqueBaixo(quantidade) ? "Estoque baixo!" : "Estoque Ok";

  var mensagem =
    "Vinho #" + num + "\n" +
    "Nome:          " + nome + "\n" +
    "Safra:         " + safra + "\n" +
    "Tipo:          " + tipo + "\n" +
    "Quantidade:    " + quantidade + " unidades\n" +
    "Classificação: " + classificacao + "\n" +
    alertaEstoque;

  console.log(mensagem);
  alert(mensagem);
}

function pedirTexto(pergunta) {
  var valor = prompt(pergunta);
  while (!validarTexto(valor)) {
    valor = prompt("" + pergunta);
  }
  return valor.trim();
}

function pedirNumero(pergunta) {
  var valor = prompt(pergunta);
  while (!validarNumero(valor)) {
    valor = prompt("Digite um número válido! " + pergunta);
  }
  return Number(valor);
}

function pedirSafra() {
  var anoAtual = new Date().getFullYear();
  var safra = prompt("Safra (ano entre 1900 e " + anoAtual + "):");
  while (
    !validarNumero(safra) ||
    Number(safra) < 1900 ||
    Number(safra) > anoAtual
  ) {
    safra = prompt("Safra inválida! Digite um ano entre 1900 e " + anoAtual + ":");
  }
  return Number(safra);
}

function perguntarContinuar() {
  var resposta = prompt("Deseja cadastrar outro vinho? (s/n)");
  while (
    resposta === null ||
    (resposta.toLowerCase() !== "s" && resposta.toLowerCase() !== "n")
  ) {
    resposta = prompt("Digite apenas 's' para sim ou 'n' para não:");
  }
  return resposta.toLowerCase() === "s";
}


var totalCadastros = 0;

var nome1 = "", safra1 = 0, tipo1 = "", quantidade1 = 0;
var nome2 = "", safra2 = 0, tipo2 = "", quantidade2 = 0;
var nome3 = "", safra3 = 0, tipo3 = "", quantidade3 = 0;
var nome4 = "", safra4 = 0, tipo4 = "", quantidade4 = 0;
var nome5 = "", safra5 = 0, tipo5 = "", quantidade5 = 0;

var MAX_VINHOS = 5;
var continuar = true;


alert("Bem-vindo ao sistema de Cadastro de Vinhos!\nVocê pode cadastrar até " + MAX_VINHOS + " vinhos.");

while (continuar && totalCadastros < MAX_VINHOS) {
  totalCadastros++;
  alert("Cadastrando vinho #" + totalCadastros);

  var nomeAtual    = pedirTexto("Nome do vinho:");
  var safraAtual   = pedirSafra();
  var tipoAtual    = pedirTexto("Tipo (Tinto, Branco, Rosé...):");
  var quantAtual   = pedirNumero("Quantidade em estoque:");

  if (totalCadastros === 1) {
    nome1 = nomeAtual; safra1 = safraAtual; tipo1 = tipoAtual; quantidade1 = quantAtual;
  } else if (totalCadastros === 2) {
    nome2 = nomeAtual; safra2 = safraAtual; tipo2 = tipoAtual; quantidade2 = quantAtual;
  } else if (totalCadastros === 3) {
    nome3 = nomeAtual; safra3 = safraAtual; tipo3 = tipoAtual; quantidade3 = quantAtual;
  } else if (totalCadastros === 4) {
    nome4 = nomeAtual; safra4 = safraAtual; tipo4 = tipoAtual; quantidade4 = quantAtual;
  } else if (totalCadastros === 5) {
    nome5 = nomeAtual; safra5 = safraAtual; tipo5 = tipoAtual; quantidade5 = quantAtual;
  }

  exibirVinho(totalCadastros, nomeAtual, safraAtual, tipoAtual, quantAtual);

  if (totalCadastros < MAX_VINHOS) {
    continuar = perguntarContinuar();
  } else {
    alert("Limite de " + MAX_VINHOS + " vinhos atingido!");
    continuar = false;
  }
}


var vinhoMaisAntigo = "";
var safraMaisAntiga = 9999;

function verificarEstoquesBaixos() {
  var estoqueBaixoCont = 0;

  if (totalCadastros >= 1 && estoqueBaixo(quantidade1)) estoqueBaixoCont++;
  if (totalCadastros >= 2 && estoqueBaixo(quantidade2)) estoqueBaixoCont++;
  if (totalCadastros >= 3 && estoqueBaixo(quantidade3)) estoqueBaixoCont++;
  if (totalCadastros >= 4 && estoqueBaixo(quantidade4)) estoqueBaixoCont++;
  if (totalCadastros >= 5 && estoqueBaixo(quantidade5)) estoqueBaixoCont++;

  return estoqueBaixoCont;
}

function verificarVinhoMaisAntigo(){
  if (totalCadastros >= 1 && safra1 < safraMaisAntiga) {
  safraMaisAntiga = safra1;
  vinhoMaisAntigo = nome1;
  }

  if (totalCadastros >= 2 && safra2 < safraMaisAntiga) {
    safraMaisAntiga = safra2;
    vinhoMaisAntigo = nome2;
  }

  if (totalCadastros >= 3 && safra3 < safraMaisAntiga) {
    safraMaisAntiga = safra3;
    vinhoMaisAntigo = nome3;
  }

  if (totalCadastros >= 4 && safra4 < safraMaisAntiga) {
    safraMaisAntiga = safra4;
    vinhoMaisAntigo = nome4;
  }

  if (totalCadastros >= 5 && safra5 < safraMaisAntiga) {
    safraMaisAntiga = safra5;
    vinhoMaisAntigo = nome5;
  }
}

verificarEstoquesBaixos();
verificarVinhoMaisAntigo(safraMaisAntiga);

function exibirQtdes (){
  var mensagemFinal =
  "Resumo do Acesso\n" +
  "Total de cadastros: " + totalCadastros + "\n" +
  "Vinhos com estoque baixo: " + verificarEstoquesBaixos() + "\n" +
  "Vinho mais antigo: " + vinhoMaisAntigo +
  " (Safra: " + safraMaisAntiga + ")";

  console.log(mensagemFinal);
  alert(mensagemFinal);
}

exibirQtdes();




