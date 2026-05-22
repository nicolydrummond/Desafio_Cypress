#utf-8
#language: pt

Funcionalidade: Fluxo de compra no e-commerce Automation Exercise


  Cenario: Realizar cadastro de usuário com sucesso
    Dado que o usuário acessa o site
    Quando clica em Signup / Login
    E preenche o nome
    E preenche o email
    E clica no botão Signup
    E preenche os dados completos
    E finaliza o cadastro
    E clica no botão Continue
    Então o usuário deve ver que está logado com o nome "Nicoly Teste"

  
  Cenario: Adicionar o produto "Men Tshirt" ao carrinho
    Dado que o usuário está logado
    Quando localiza o produto "Men Tshirt" na tela inicial
    E acessa o detalhe do produto clicando em "View Product"
    E captura o nome e o valor do produto
    E adiciona o produto ao carrinho
    E acessa o carrinho
    Então deve ver o nome do produto no carrinho 
    E deve ver o valor do produto igual ao exibido anteriormente

#   Cenario:: Validar produto no carrinho
#     Given que o usuário adicionou um produto ao carrinho
#     When acessa o carrinho
#     Then deve visualizar o nome do produto corretamente
#     And deve validar que o valor do produto está consistente com o capturado anteriormente
