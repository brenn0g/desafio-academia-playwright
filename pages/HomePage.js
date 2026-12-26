export class HomePage {
  constructor(page) {
    this.page = page;
    this.titulo = page.getByRole('heading', { name: 'Bem-vindo ao Testa aí QA' });
    this.saudacao = page.getByTestId('header-user-name');
    this.bancoqa = page.locator('.module-card', {hasText: 'Banco QA'}).getByRole('button', {name: 'Acessar'});
  }

  async acessarBancoQa() {
    await this.bancoqa.click();
  }
}
