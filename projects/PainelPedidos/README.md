# PainelPedidos

Protótipo de painel web para acompanhamento de pedidos de uma operação de alimentação.

## Funcionalidades presentes no código

- Organização visual dos pedidos por status: recebido, preparando, concluído e saiu para entrega.
- Leitura em tempo real dos pedidos no Firebase Realtime Database.
- Atualização do status do pedido no banco.
- Dashboard com filtros por período e gráficos de pedidos, vendas, itens e formas de pagamento.
- Tentativa de notificação por uma API local.

## Estado atual

**Protótipo experimental; não pronto para produção.**

A revisão estática identificou limitações importantes:

- Não há autenticação ou controle de perfil do operador no frontend.
- O acesso ao Firebase depende das regras de segurança configuradas no projeto Firebase. Essas regras não estão versionadas aqui e precisam ser verificadas separadamente.
- Dados dos pedidos são interpolados diretamente em `innerHTML`, o que pode permitir XSS caso algum campo seja controlado por um usuário malicioso.
- A notificação chama `http://127.0.0.1:3000/update-status`; esse endereço aponta para a máquina de quem abre o painel, não para um serviço remoto disponível aos demais operadores.
- A configuração web do Firebase está exposta no JavaScript. A chave de API web não é, por si só, uma senha privada; a proteção real depende das regras do Realtime Database, autenticação e restrições adequadas.
- O dashboard contém lógica duplicada de atualização de gráficos e inconsistências na série de vendas; os números precisam ser conferidos com dados de teste.
- Não foram executados testes de integração com Firebase nem verificados regras, notificações ou funcionamento em ambiente publicado.

## Tecnologias

- HTML, CSS e JavaScript
- Bootstrap 4
- Firebase Realtime Database (SDK v8)
- Chart.js

## Execução

Abra `index.html` em um servidor estático e configure um projeto Firebase próprio. Para que o painel funcione com segurança, configure autenticação e regras restritivas no Realtime Database e substitua a integração local de notificações por um backend hospedado e autenticado.

Não use este protótipo para pedidos ou dados pessoais reais antes de corrigir os riscos descritos.
