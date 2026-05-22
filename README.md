# 🚀 Desafio Cypress

Repositório com testes automatizados utilizando Cypress + Cucumber (BDD) para validação do site https://www.automationexercise.com

## 📌 Objetivo
Automatizar fluxos Web (UI) e API aplicando boas práticas como:
- BDD com Cucumber
- Page Object Model (POM)
- Separação de camadas (UI e API)
- Uso de dados dinâmicos

## 📂 Estrutura do Projeto
cypress/
 ├── e2e/
 │    ├── cadastro.feature
 │    └── api/criarContaApi.feature
 ├── support/
 │    ├── step-definitions/
 │    └── pages/

- Features: cenários em Gherkin (.feature)
- Step Definitions: implementação dos testes
- Pages: mapeamento de elementos (POM)


## ✅ Boas práticas aplicadas
- Uso de Cucumber (BDD)
- Estrutura com Page Object Model
- Separação entre UI e API
- Uso de dados dinâmicos
- Não exposição de dados sensíveis

## 🧪 Cobertura

UI:
- Criação de usuário
- Login
- Busca de produto
- Adição ao carrinho

API:
- Criação de conta via endpoint


## 👩‍💻 Autor
Nicoly Drummond  
Quality Engineering Associate | Testes Funcionais & Automação

## 💬 Observações
Projeto desenvolvido como desafio técnico com foco em boas práticas, organização e clareza na automação de testes.
