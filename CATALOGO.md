# Business Systems — Catálogo de Projetos

Repositório público que reúne sistemas comerciais, aplicações web e experimentos com PHP, Laravel, JavaScript e serviços externos.

## Projetos com funcionalidades identificadas

| Projeto | Descrição baseada no código | Estágio / observações |
|---|---|---|
| **Cantina-Total** | Interface para selecionar itens e quantidades, calcular o total e o troco com limite de consumo. | **Demonstração funcional de frontend**; não é um sistema completo de vendas. |
| **PainelPedidos** | Painel web estático de pedidos por status, leitura/atualização no Firebase Realtime Database e dashboard com gráficos. | **Protótipo, não pronto para produção**; sem autenticação de operador no frontend, regras do Firebase não versionadas, campos renderizados por `innerHTML` (risco de XSS), notificações apontam para `127.0.0.1:3000` e o dashboard tem lógica duplicada/inconsistências nos gráficos. |
| **FullstackPOS** | Sistema Laravel 10/PHP 8.1 com módulos de funcionários, clientes, fornecedores, salários, presença, categorias, produtos, despesas e ponto de venda. | **Protótipo/estudo, não executável como está**; `PosController.php` tem métodos duplicados e estrutura inválida; há rotas destrutivas via `GET` e validação insuficiente a revisar. Dependências, migrações e testes não foram executados. |
| **PHPTest** | Sistema de gestão de fábrica (Job-Site/G.M.S.) em CodeIgniter, PHP e MySQL, com login, funcionários, salários, inventário, itens, pedidos, produção diária e cálculo de pagamentos. | **Projeto legado/protótipo, não seguro para produção**; consultas SQL montadas por concatenação permitem risco de SQL injection, senha armazenada com MD5, opção de lembrar login grava senha em cookie, CSRF desabilitado, cookies sem flags Secure/HttpOnly e ambiente padrão em development com exibição de erros. Há endpoints sem verificação de sessão/nível de acesso consistente; requer atualização do framework/ambiente, revisão de permissões e validação. Configuração de banco usa credenciais locais de exemplo; instalação e testes não foram executados. |
| **Ecoar** | Website estático para divulgação de evento, com seções de detalhes, atração, local e contato. | **Protótipo de interface**; conteúdo e imagens de exemplo precisam ser substituídos. |
| **healthcare** | Aplicação Next.js 14/React para cadastro de pacientes, envio de documentos, solicitação e gestão de agendamentos, painel administrativo e notificações via Appwrite; inclui monitoramento Sentry. | **Protótipo avançado, não pronto para produção**; autenticação administrativa somente no cliente (`NEXT_PUBLIC_` + `localStorage`), autorização insuficiente nas Server Actions que manipulam dados de pacientes/agendamentos, dados sensíveis de saúde/documentos exigem revisão LGPD e controles de acesso, variáveis Appwrite sem documentação de configuração, README vazio e build/testes não executados. Twilio consta nas dependências, mas não foi identificada utilização no fluxo inspecionado. |
| **kdatracker** | Script Python que lê eventos TCPR de servidor King Arthur's Gold e envia estatísticas de kills/deaths para Firebase. | **Ferramenta funcional condicionada à configuração** de servidor, credenciais e Firebase. |

## Projetos Laravel e PHP

| Projeto | Descrição / classificação |
|---|---|
| **laravel-car-dealership** | Base de aplicação Laravel para gestão de concessionária; requer inspeção funcional e ambiente PHP. |
| **laravel-hotelmanagement** | Base Laravel para gestão hoteleira; precisa de configuração e validação. |
| **laravel-property-management** | Base Laravel para gestão de propriedades; precisa de configuração e validação. |
| **laravel-point-of-sale** | Base Laravel para ponto de venda; precisa de configuração e validação. |
| **LaravelAWSDeploy** | Materiais e arquivos relacionados a implantação Laravel na AWS. |
| **LaravelProjects** | Coleção/índice de práticas com Laravel. |
| **ManagementSystem** | Estrutura inicial de sistema de gestão; conteúdo ainda insuficiente para classificar como concluído. |
| **basic** | Projeto PHP básico; requer revisão do escopo. |
| **cadastro-produtos** | Aplicação web com estrutura Next.js; escopo e estado funcional ainda precisam ser verificados. |
| **dieta** | Projeto de acompanhamento/organização de dieta; requer validação. |
| **dieta-simples** | Projeto simples relacionado a dieta; requer validação. |
| **nova-dieta** | Aplicação relacionada a planejamento de dieta; requer validação. |
| **phpbrew** | Experimento/ferramenta PHP; requer revisão do escopo. |
| **Pizzaria-Luna** | Template de restaurante Restaurantly/BootstrapMade, mantido como referência de interface — não classificado como produto autoral concluído. |

## Tecnologias identificadas

- **Backend:** PHP, Laravel, CodeIgniter, Python.
- **Frontend:** HTML, CSS, JavaScript, Bootstrap, React, Next.js.
- **Dados e serviços:** MySQL, Firebase Realtime Database, Appwrite.
- **Integrações:** APIs HTTP e serviços locais.

## Critério de classificação

“Funcional” indica que há um fluxo de uso identificável no código ou uma demonstração publicada. Não significa homologação, segurança auditada ou prontidão para produção. Projetos que dependem de credenciais, serviços externos ou correções permanecem marcados como protótipos ou em desenvolvimento.
