class AdicionarProdutoPage {

  acessarHome() {
    cy.visit("https://www.automationexercise.com/");
  }

  localizarProduto(nomeProduto) {
    // encontra o produto correto e guarda ele
    cy.contains('.productinfo p', nomeProduto)
      .parents('.product-image-wrapper')
      .as('produtoSelecionado');
    // garanta que o produto foi encontrado antes de prosseguir
    cy.get('@produtoSelecionado').should('exist');
  }

  clicarViewProduct() {
    // clica no View Product do MESMO produto
    cy.get('@produtoSelecionado')
      .contains("View Product")
      .scrollIntoView()
      .should('be.visible')
      .click();
  }

  capturarNomeEPreco() {

    cy.get('.product-information h2')
      .invoke('text')
      .then((nome) => {
        cy.wrap(nome.trim()).as('nomeProduto');
      });

    cy.get('.product-information')
      .contains('Rs.')
      .invoke('text')
      .then((preco) => {
        cy.wrap(preco.trim()).as('precoProduto');
      });
  }

  adicionarAoCarrinho() {
    cy.contains("button", "Add to cart").should('be.visible').click();
  }

  irParaCarrinho() {
  cy.contains("View Cart").click();
}

validarNomeCarrinho() {
  cy.get('@nomeProduto').then((nome) => {
  cy.contains(nome).should('be.visible');
  });
}

validarPrecoCarrinho() {
  cy.get('@precoProduto').then((preco) => {
  cy.contains(preco).should('be.visible');
  });
}

}

export default AdicionarProdutoPage;
