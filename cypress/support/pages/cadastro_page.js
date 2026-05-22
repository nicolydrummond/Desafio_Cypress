class CadastroPage {

  acessarSite() {
    cy.visit("https://www.automationexercise.com");
  }

  clicarSignupLogin() {
    cy.get('.shop-menu > .nav > :nth-child(4) > a').click();
    // cy.contains("Signup/Login").click();
  }

  preencherNome() {
    cy.get('input[name="name"]').type("Nicoly Teste");
  
  }

  preencherEmail() {
  const numeroAleatorio = Math.floor(Math.random() * 10000);

  const email = `teste${numeroAleatorio}@email.com`;

  cy.get('input[data-qa="signup-email"]').type(email);
}

  // preencherEmail() {
  //   cy.get('input[data-qa="signup-email"]').type("nicolyteste123@gmail.com");
  clicarBotaoSignup() {
    cy.contains("button", "Signup").click();
  }

  validarRedirecionamento() {
    cy.contains("Enter Account Information").should("be.visible");
  }

preencherFormularioCompleto() {

  // Title (radio button)
  cy.get('#id_gender2').click(); // Mrs

  // Password
  cy.get('input[name="password"]').type("123456");

  // Data de nascimento
  cy.get('#days').select('10');
  cy.get('#months').select('5');
  cy.get('#years').select('1995');

  // First Name
  cy.get('input[name="first_name"]').type("Nicoly");

  // Last Name
  cy.get('input[name="last_name"]').type("Teste");

  // Address
  cy.get('input[name="address1"]').type("Rua Teste 123");

  // Country (já vem default, mas vamos garantir)
  cy.get('select[name="country"]').select('India');

  // State
  cy.get('input[name="state"]').type("PE");

  // City
  cy.get('input[name="city"]').type("Recife");

  // Zipcode
  cy.get('input[name="zipcode"]').type("50000000");

  // Mobile
  cy.get('input[name="mobile_number"]').type("81999999999");
}

clicarCriarConta() {
  cy.contains("Create Account").click();
}

validarContaCriada() {
  cy.contains("Account Created!").should("be.visible");
}

clicarContinue() {
  cy.contains("Continue").click();
}

validarUsuarioLogado(nome) {
  cy.contains(`Logged in as ${nome}`).should("be.visible");
}

}


export default CadastroPage;
