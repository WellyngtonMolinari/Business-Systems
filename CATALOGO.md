# Business Systems — Catálogo de Projetos

Repositório público que reúne sistemas comerciais, aplicações web e experimentos com PHP, Laravel, JavaScript e serviços externos.

## Projetos com funcionalidades identificadas

| Projeto | Descrição baseada no código | Estágio / observações |
|---|---|---|
| **Cantina-Total** | Simulador de compras de cantina escolar: seleção de refrigerante, bolo e água, quantidades, cálculo do total e controle de um saldo inicial. | **Pequeno exercício de frontend**, adequado para demonstração de HTML, CSS e JavaScript. |
| **PainelPedidos** | Painel web estático de pedidos por status, leitura/atualização no Firebase Realtime Database e dashboard com gráficos. | **Protótipo, não pronto para produção**; sem autenticação de operador no frontend, regras do Firebase não versionadas, campos renderizados por `innerHTML` (risco de XSS), notificações apontam para `127.0.0.1:3000` e o dashboard tem lógica duplicada/inconsistências nos gráficos. |
| **FullstackPOS** | Sistema Laravel 10/PHP 8.1 com módulos de funcionários, clientes, fornecedores, salários, presença, categorias, produtos, despesas e ponto de venda. | **Protótipo/estudo, não executável como está**; `PosController.php` tem métodos duplicados e estrutura inválida; há rotas destrutivas via `GET` e validação insuficiente a revisar. Dependências, migrações e testes não foram executados. |
| **PHPTest** | Sistema de gestão de fábrica (Job-Site/G.M.S.) em CodeIgniter, PHP e MySQL, com login, funcionários, salários, inventário, itens, pedidos, produção diária e cálculo de pagamentos. | **Projeto legado/protótipo, não seguro para produção**; consultas SQL montadas por concatenação permitem risco de SQL injection, senha armazenada com MD5, opção de lembrar login grava senha em cookie, CSRF desabilitado, cookies sem flags Secure/HttpOnly e ambiente padrão em development com exibição de erros. Há endpoints sem verificação de sessão/nível de acesso consistente; requer atualização do framework/ambiente, revisão de permissões e validação. Configuração de banco usa credenciais locais de exemplo; instalação e testes não foram executados. |
| **Ecoar** | Site institucional de um evento cristão de adoração e evangelismo, com apresentação do evento, missão, visão, valores, identidade visual, atração, local e contato. | **Protótipo de site institucional**; reúne páginas de divulgação e apresentação da marca do evento. |
| **healthcare** | Aplicação Next.js 14/React para cadastro de pacientes, envio de documentos, solicitação e gestão de agendamentos, painel administrativo e notificações via Appwrite; inclui monitoramento Sentry. | **Protótipo avançado, não pronto para produção**; autenticação administrativa somente no cliente (`NEXT_PUBLIC_` + `localStorage`), autorização insuficiente nas Server Actions que manipulam dados de pacientes/agendamentos, dados sensíveis de saúde/documentos exigem revisão LGPD e controles de acesso, variáveis Appwrite sem documentação de configuração, README vazio e build/testes não executados. Twilio consta nas dependências, mas não foi identificada utilização no fluxo inspecionado. |
| **kdatracker** | Script Python que lê eventos TCPR de servidor King Arthur's Gold e envia estatísticas de kills/deaths para Firebase. | **Ferramenta funcional condicionada à configuração** de servidor, credenciais e Firebase. |

## Projetos Laravel e PHP

| Projeto | Descrição / classificação |
|---|---|
| **laravel-car-dealership** | Projeto Laravel de estudo com site público e painel administrativo para conteúdo, páginas, portfólio, galeria e blog; apesar do nome, o código inspecionado se concentra em CMS/site institucional. |
| **laravel-hotelmanagement** | Sistema Laravel de gestão hoteleira: quartos, tipos de quartos, reservas, hóspedes, equipe, relatórios, avaliações e painel administrativo. |
| **laravel-property-management** | Sistema Laravel de gestão imobiliária: imóveis, tipos e localização, agentes, usuários, favoritos, comparação, chat e painel administrativo. |
| **laravel-point-of-sale** | Sistema Laravel de comércio/PDV com produtos, categorias, estoque, vendas, pedidos, clientes, fornecedores, funcionários, salários, despesas e produção. |
| **LaravelAWSDeploy** | Tutorial ilustrado, em português e inglês, ensinando a publicar aplicações Laravel em servidor AWS EC2/Ubuntu, com Nginx, PHP-FPM, MySQL/RDS e configuração de domínio. |
| **LaravelProjects** | README-índice com instruções gerais para executar projetos Laravel e links para Car Dealership e Point of Sale; funciona como documentação, não como aplicação independente. |
| **ManagementSystem** | Fragmento de um CMS/site institucional em Laravel, com painel administrativo, páginas, blog, categorias, portfólio e sliders; a pasta contém apenas parte da estrutura do projeto, sem arquivos suficientes para execução independente. |
| **basic** | Base de aplicação Laravel com autenticação, perfil de usuário, painel administrativo e páginas demonstrativas (sobre e contato). | **Projeto de estudo/estrutura inicial**, com painel e componentes de interface reaproveitáveis; não corresponde a um sistema comercial específico. |
| **cadastro-produtos** | Diretório com estrutura inicial Next.js e um arquivo compactado chamado `marketplace-ads-tracker-nextjs.zip`. | **Conteúdo a reorganizar**: o nome da pasta não esclarece o projeto; o material compactado sugere um rastreador de anúncios de marketplace. Não tratar como cadastro de produtos sem revisar o conteúdo do ZIP. |
| **dieta** | Aplicativo visual de cronograma de refeições, detalhes por refeição, estimativa de proteínas, progresso em relação à meta e indicação da próxima refeição. | **Uma das versões do projeto de controle alimentar**; compartilha a mesma base de refeições e valores nutricionais com `nova-dieta`. |
| **dieta-simples** | Página simples de cronograma diário de refeições, com estimativa de proteína por refeição e resumo de quantidades mensais de alimentos. | **Versão estática e simplificada** do tema de controle alimentar, feita com HTML, CSS e JavaScript. |
| **nova-dieta** | Aplicativo de cronograma alimentar com resumo de proteínas, horários das refeições, alertas de próxima refeição e configuração de notificações. | **Versão mais completa da família `dieta`**; contém recursos de notificações que podem ser incorporados à versão visual principal, evitando manter duas aplicações quase iguais. |
| **phpbrew** | Cópia do projeto de código aberto PHPBrew, ferramenta de terceiros para instalar e alternar diferentes versões do PHP no ambiente local. | **Não é projeto autoral**; avaliar retirar do agrupador Business-Systems ou manter apenas como referência/documentação, sem apresentá-lo como trabalho próprio. |
| **Pizzaria-Luna** | Site de apresentação de uma pizzaria de Jacutinga, com seções sobre a casa, cardápio, especiais, eventos, galeria, colaboradores, contato e link externo para pedidos. | **Projeto de site institucional**, baseado no template Restaurantly e adaptado à identidade da pizzaria; parte do texto e do cardápio ainda conserva conteúdo demonstrativo. |

## Tecnologias identificadas

- **Backend:** PHP, Laravel, CodeIgniter, Python.
- **Frontend:** HTML, CSS, JavaScript, Bootstrap, React, Next.js.
- **Dados e serviços:** MySQL, Firebase Realtime Database, Appwrite.
- **Integrações:** APIs HTTP e serviços locais.

## Critério de classificação

“Funcional” indica que há um fluxo de uso identificável no código ou uma demonstração publicada. Não significa homologação, segurança auditada ou prontidão para produção. Projetos que dependem de credenciais, serviços externos ou correções permanecem marcados como protótipos ou em desenvolvimento.
