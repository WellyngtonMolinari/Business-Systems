# Business Systems — Catálogo de Projetos

Repositório público que reúne sistemas comerciais, aplicações web e experimentos com PHP, Laravel, JavaScript e serviços externos.

## Projetos com funcionalidades identificadas

| Projeto | Descrição baseada no código | Estágio / observações |
|---|---|---|
| **Cantina-Total** | Interface para selecionar itens e quantidades, calcular o total e o troco com limite de consumo. | **Demonstração funcional de frontend**; não é um sistema completo de vendas. |
| **PainelPedidos** | Painel estático de pedidos por status, leitura/atualização no Firebase Realtime Database e dashboard de vendas. | **Protótipo, não pronto para produção**; o código não implementa autenticação do operador, depende das regras externas do Firebase (não versionadas no repositório), renderiza campos dos pedidos com `innerHTML` (risco de XSS) e chama a API de notificações em `127.0.0.1:3000`. A chave web do Firebase está no frontend; por si só não é uma credencial privada, mas o acesso depende das regras do banco. |
| **FullstackPOS** | Sistema Laravel com módulos de funcionários, clientes, fornecedores, salários, presença, categorias, produtos, despesas e ponto de venda. | **Protótipo/estudo Laravel, não executável como está**; `PosController.php` contém declarações duplicadas e estrutura inválida, há rotas de exclusão via `GET` e validação inconsistente em operações de escrita. Exige correções e testes antes de qualquer demonstração funcional. |
| **PHPTest** | Sistema de gestão de fábrica com módulos de funcionários, inventário, trabalhos, pedidos e salários. | **Projeto legado** em CodeIgniter, MySQL e Bootstrap; requer ambiente e revisão. |
| **Ecoar** | Website estático para divulgação de evento, com seções de detalhes, atração, local e contato. | **Protótipo de interface**; conteúdo e imagens de exemplo precisam ser substituídos. |
| **healthcare** | Aplicação Next.js/React com dependências para tabelas, formulários, Appwrite e Twilio. | **Em desenvolvimento**; funcionalidades e integrações precisam de validação. |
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
