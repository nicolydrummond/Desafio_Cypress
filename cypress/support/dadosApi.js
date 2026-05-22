const { faker } = require("@faker-js/faker");

function gerarUsuario() {
  return {
    name: faker.person.fullName(),
    email: faker.internet.email(),
    password: "123456",
    title: "Mr",
    birth_date: "10",
    birth_month: "5",
    birth_year: "1995",
    firstname: faker.person.firstName(),
    lastname: faker.person.lastName(),
    company: "Empresa Teste",
    address1: "Rua Teste",
    address2: "Apto 10",
    country: "India",
    zipcode: "50000000",
    state: "PE",
    city: "Recife",
    mobile_number: "81999999999"
  };
}

module.exports = { gerarUsuario };
