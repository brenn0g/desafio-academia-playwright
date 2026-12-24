export class BancoQaPage {
    constructor(page) {
        this.page = page;
        this.valorDeposito = page.getByLabel('Valor do depósito');
        this.botaoDepositar = page.getByRole('button', { name: 'Adicionar saldo' });
    }

    async adicionaValor(valor) {
        const valorString = String(valor);
        await this.valorDeposito.fill(valorString);
    }

    async depositar() {
        await this.botaoDepositar.click();
    }
}