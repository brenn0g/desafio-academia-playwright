# language: pt
@desafio
Funcionalidade: Realizar depósito no Banco QA

    Cenário: Depósito pela interface com sucesso
        Dado que acesso a plataforma
        E faço login com o meu usuário do arquivo .env
        E acesso o módulo Banco QA
        Quando informo o valor de 100 para depósito
        E confirmo o depósito
        Então vejo a mensagem "Saldo adicionado com sucesso."