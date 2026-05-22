export default class ContaService {
  criarConta(payload) {
    return cy.request({
      method: "POST",
      url: "https://automationexercise.com/api/createAccount",
      headers: { 'Content-Type': 'application/json' },
      body: payload,
      failOnStatusCode: false
    });
  }
}