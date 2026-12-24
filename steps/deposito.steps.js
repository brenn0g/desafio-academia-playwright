import { Given, When, Then } from "../support/bdd";
import { HomePage } from "../pages/HomePage";
import { BancoQaPage } from "../pages/BancoQaPage";

Given('acesso o módulo Banco QA', async ({ page }) => {
    const homepage = new HomePage(page);
    await homepage.acessarBancoQa();
});

When('informo o valor de {int} para depósito', async ({ page }, valor) => {
    const bancoqapage = new BancoQaPage(page);
    await bancoqapage.adicionaValor(valor);
});

When('confirmo o depósito', async ({ page }) => {
    const bancoqapage = new BancoQaPage(page);
    await bancoqapage.depositar();
});