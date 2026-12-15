# FullstackPOS

Sistema de ponto de venda e gestão desenvolvido com Laravel 10, PHP 8.1, Blade e MySQL.

## Módulos identificados

- Funcionários, clientes e fornecedores
- Salários e adiantamentos
- Controle de presença
- Categorias e produtos
- Despesas
- Ponto de venda, carrinho e importação/exportação de produtos

## Estado atual

**Projeto de estudo/protótipo. Não está pronto para uso ou implantação em produção.**

A revisão estática encontrou problemas que impedem considerar o código executável como está:

- `app/Http/Controllers/Backend/PosController.php` contém duas declarações de `AddCart()`, uma chamada a `CartFacade` sem import correspondente e blocos de código/retornos duplicados. A estrutura do arquivo precisa ser corrigida antes de executar a aplicação.
- As rotas de exclusão de funcionários, clientes, fornecedores, categorias e produtos usam `GET`; operações destrutivas devem usar métodos HTTP apropriados e proteção CSRF.
- Os controladores de cadastro e atualização precisam de validação de entrada consistente, especialmente preços, quantidades, datas e arquivos enviados.
- O README original era apenas o texto padrão do Laravel e não documentava o sistema.
- A revisão foi estática; dependências, migrações, testes e fluxo de caixa não foram executados.

## Tecnologias

- PHP 8.1+
- Laravel 10
- MySQL
- Blade, JavaScript e Vite
- Laravel Breeze
- Pacotes para carrinho, geração de códigos, imagens e planilhas

## Execução local

1. Instale PHP 8.1+, Composer, Node.js e MySQL.
2. Copie `.env.example` para `.env` e configure o banco.
3. Execute `composer install`.
4. Execute `php artisan key:generate`.
5. Execute `php artisan migrate`.
6. Execute `npm install` e `npm run build`.
7. Inicie com `php artisan serve`.

Esses passos descrevem a configuração esperada do Laravel; não representam uma instalação validada deste projeto. Corrija os problemas listados e execute os testes antes de qualquer implantação.

## Segurança

Não utilize dados reais de clientes, funcionários, estoque ou pagamentos. Faça uma revisão de autorização, validação, armazenamento de uploads, rotas destrutivas e configuração de produção antes de expor a aplicação.

