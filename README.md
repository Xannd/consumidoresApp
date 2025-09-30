# 🛒 Sistema do Consumidor (Frontend React/Vite)

Este é o painel onde o consumidor interage com o catálogo de produtos, cria novos pedidos e acompanha o status (Kanban) dos seus pedidos.

## Funcionalidades Principais

* **Criação de Pedidos:** Seleção de produtos do catálogo e submissão de novos pedidos (`POST /orders`).
* **Acompanhamento Kanban:** Visualização do status de pedidos em colunas (Pendente, Em Andamento, Finalizado, Recusado).
* **Exclusão:** Permite a exclusão de pedidos que ainda estejam no status **Pendente** (`DELETE /orders/:id`).
* **Catálogo:** Busca o catálogo de produtos na API (`GET /products`).

## Arquitetura e Tecnologia

* **Framework:** React
* **Ferramenta de Build:** Vite
* **Comunicação:** API Central (REST/HTTP)

## Como Executar

1.  **Pré-requisito:** Certifique-se de que a **API Central (Backend)** esteja rodando e acessível.
2.  **Instalação de Dependências:**
    ```bash
    npm install
    ```
3.  **Configuração da API:** Verifique se o arquivo de serviço (ex: `src/services/requests.js`) aponta para a URL correta da API.
4.  **Iniciar a Aplicação:**
    ```bash
    npm run dev
    ```
5.  Acesse `http://localhost:[PORTA]` no seu navegador.