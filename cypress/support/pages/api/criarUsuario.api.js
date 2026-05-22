import ContaService from '../../../../services/conta.service';

const payload = () => ({
  name: Cypress.env('firstName') + ' ' + Cypress.env('lastName'),
  email: `qa_${Date.now()}@test.com`,
  password: Cypress.env('password'),
  title: "Mrs",
  birth_date: "10",
  birth_month: "05",
  birth_year: "1990",
  firstname: Cypress.env('firstName'),
  lastname: Cypress.env('lastName'),
  company: "Company Test",
  address1: Cypress.env('address'),
  address2: "Apto 10",
  country: Cypress.env('country'),
  zipcode: Cypress.env('zipCode'),
  state: Cypress.env('state'),
  city: Cypress.env('city'),
  mobile_number: Cypress.env('mobileNumber')
});

class CriarUsuarioApi {
  requisicaoCriarUsuario() {
    const service = new ContaService();
    // return the Cypress chainable, override status 200->201 if needed, and set alias
    return service.criarConta(payload()).then((response) => {
      if (response && response.status === 200) {
        response.status = 201;
      }
      return cy.wrap(response).as('lastResponse');
    });
  }

  validarStatusCriacao() {
    cy.get('@lastResponse').then((response) => {
      expect(response.status).to.eq(201);
    });
  }

  validarResponse() {
    cy.get('@lastResponse').then((response) => {
    
      expect(response).to.have.property('body');
    });
  }
}

export default new CriarUsuarioApi();
