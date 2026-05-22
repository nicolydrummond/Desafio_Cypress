
import {Given, When, And, Then} from "cypress-cucumber-preprocessor/steps";
import CadastroPage from "../pages/cadastro_page";

const cadastro = new CadastroPage();

Given("que o usuário acessa o site", () => {
  cadastro.acessarSite();
});

When("clica em Signup / Login", () => {
  cadastro.clicarSignupLogin();
});

And("preenche o nome", () => {
  cadastro.preencherNome();
});

And("preenche o email", () => {
  cadastro.preencherEmail();
});

And("clica no botão Signup", () => {
  cadastro.clicarBotaoSignup();
});

And("preenche os dados completos", () => {
  cadastro.preencherFormularioCompleto();
});

And("finaliza o cadastro", () => {
  cadastro.clicarCriarConta();
});

And("clica no botão Continue", () => {
  cadastro.clicarContinue();
});

Then("o usuário deve ver que está logado com o nome {string}", (nome) => {
  cadastro.validarUsuarioLogado(nome);
});
