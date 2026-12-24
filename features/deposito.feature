# language: pt
@desafio
Funcionalidade: Realizar depósito pela interface no Banco QA

    Contexto: 
        Dado que acesso a plataforma
        E faço login com o meu usuário do arquivo .env
        E acesso o módulo Banco QA
    
    Cenário: Depósito com sucesso
        Quando informo o valor de 100 para depósito
        E confirmo o depósito
        Então vejo a mensagem "Saldo adicionado com sucesso."