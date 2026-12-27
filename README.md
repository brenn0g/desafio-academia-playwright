# Academia de Automação: Playwright + Cucumber

Projeto desenvolvido para o desafio da Academia QE da Accenture

Os testes foram realizados na plataforma [Testa aí QA](https://projeto-front-automacao.vercel.app/).

## Sobre o desafio

Foram automatizados dois cenários de depósito no módulo Banco QA:

- Realizar um depósito de 100 pela interface e validar a mensagem de sucesso
- Realizar um depósito de 100 pela API e validar o Status Code (201) e a mensagem de sucesso

## Como rodar

1. Instale as dependências: `npm install`
2. Instale o navegador: `npx playwright install chromium`
3. Copie o `.env.example` para `.env` e coloque o e-mail e senha do seu usuário já cadastrado no site:
    - `USUARIO_EMAIL=seu.email@teste.com`
    - `USUARIO_SENHA=sua_senha`
4. Rode os cenários do desafio: `npm test -- --grep "@desafio"`
5. Veja o relatório: `npm run report`

Para rodar todos os testes: `npm test`

Para ver o navegador abrindo: `npm run test:headed`