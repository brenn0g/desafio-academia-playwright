import { Given, When, Then } from "../support/bdd";
import { HomePage } from "../pages/HomePage";
import { BancoQaPage } from "../pages/BancoQaPage";
import { UsuariosApi } from "../api/UsuariosApi";
import { ContaApi } from "../api/ContaApi";
import { expect } from "@playwright/test";

Given('acesso o módulo Banco QA', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.acessarBancoQa();
});

When('informo o valor de {int} para depósito', async ({ page }, valor) => {
    const bancoQaPage = new BancoQaPage(page);
    await bancoQaPage.adicionaValor(valor);
});

When('confirmo o depósito', async ({ page }) => {
    const bancoQaPage = new BancoQaPage(page);
    await bancoQaPage.depositar();
});

Given('que realizo login pela API com o meu usuário do arquivo .env', async ({ request, ctx }) => {
    const usuariosApi = new UsuariosApi(request);
    ctx.resposta = await usuariosApi.login(process.env.USUARIO_EMAIL, process.env.USUARIO_SENHA);
    expect(ctx.resposta.status()).toBe(200);
    ctx.corpo = await ctx.resposta.json();
    ctx.token = ctx.corpo.accessToken;
    expect(ctx.token).toBeTruthy();
});

When('realizo um depósito no valor de {int} pela API', async ({ request, ctx }, valor) => {
    const contaApi = new ContaApi(request);
    ctx.resposta = await contaApi.depositar(ctx.token, valor);
    ctx.corpo = await ctx.resposta.json();
});