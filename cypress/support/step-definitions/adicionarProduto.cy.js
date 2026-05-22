import { Given, When, Then, And } from "cypress-cucumber-preprocessor/steps";
import AdicionarProdutoPage from "../pages/adicionarProduto.page";

const produto = new AdicionarProdutoPage();


Given("que o usuário está logado", () => {
    cy.visit("https://www.automationexercise.com/");
});


When("localiza o produto {string} na tela inicial", (nome) => {
  produto.localizarProduto(nome);
});


And("acessa o detalhe do produto clicando em {string}", (botao) => {
  produto.clicarViewProduct();
});

And("captura o nome e o valor do produto", () => {
  produto.capturarNomeEPreco();
});

And("adiciona o produto ao carrinho", () => {
  produto.adicionarAoCarrinho();
});

And("acessa o carrinho", () => {
  produto.irParaCarrinho();  
});

Then("deve ver o nome do produto no carrinho", () =>{
  produto.validarNomeCarrinho();
});

And("deve ver o valor do produto igual ao exibido anteriormente", () =>{
  produto.validarPrecoCarrinho();
});