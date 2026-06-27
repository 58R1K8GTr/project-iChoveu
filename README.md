# 🌤️ iChoveu

O **iChoveu** é uma aplicação web interativa focada no monitoramento e exibição de previsões meteorológicas em tempo real. A plataforma permite que a pessoa usuária busque por diferentes cidades do mundo, visualize as condições climáticas atuais e consulte previsões detalhadas para os próximos 7 dias através de uma interface limpa e responsiva.

O projeto foca no consumo assíncrono de APIs externas Restful, manipulação de fluxos assíncronos complexos em JavaScript/TypeScript e gerenciamento dinâmico de elementos no DOM.

---

## 🚀 O que foi desenvolvido

A aplicação engloba o ciclo completo de requisições de dados climáticos e a renderização dinâmica desses dados na interface. As principais funcionalidades desenvolvidas foram:

*   **Busca de Cidades Integrada:** Implementação da função assíncrona `searchCities` integrada ao endpoint de buscas do *WeatherAPI*. Caso a pesquisa não retorne nenhuma localidade correspondente, um alerta nativo (`window.alert`) notifica o usuário com a mensagem *"Nenhuma cidade encontrada"*.
*   **Requisições Assíncronas Simultâneas:** Desenvolvimento da função `getWeatherByCity` e refinamento do fluxo em `handleSearch`. Utilizando o método `Promise.all`, a aplicação dispara requisições simultâneas para mapear o clima atual de todas as cidades retornadas na busca inicial, otimizando o tempo de carregamento da aplicação.
*   **Manipulação e Injeção de Dados no DOM:** Renderização dinâmica das informações recebidas (como temperatura em graus Celsius, condição climática atual, ícone do clima e país) utilizando a função helper `createCityElement`, adicionando cada card gerado como filho da lista estrutural `<ul id="cities">`.
*   **Previsão Expandida de 7 Dias:** Inclusão de um botão interativo com o texto "Ver previsão" para cada cidade listada. Ao ser clicado, o botão aciona o endpoint de *forecast* da API de forma assíncrona para extrair as temperaturas mínimas/máximas e condições de uma semana inteira, exibindo os dados de forma legível dentro de um modal através da função `showForecast`.

---

## 🛠️ Tecnologias e Habilidades Utilizadas

*   **JavaScript (ES6+) / TypeScript:** Lógica de programação assíncrona e tipagem para manipulação segura de payloads de APIs.
*   **Consumo de APIs Rest (WeatherAPI):** Autenticação via tokens locais e parametrização de endpoints de busca (`/search.json`), tempo atual (`/current.json`) e previsões estendidas (`/forecast.json`).
*   **Promises e Fluxo Assíncrono (`async/await` & `Promise.all`):** Resolução eficiente de requisições concorrentes para evitar gargalos na interface do usuário.
*   **Dotenv (`.env`):** Gerenciamento seguro de variáveis de ambiente para esconder chaves de API confidenciais (`import.meta.env.VITE_TOKEN`) usando o ecossistema Vite.
*   **Cypress:** Framework de testes e automação ponta a ponta (E2E) para validação do comportamento da aplicação e integridade do layout na resolução padrão de `1366 x 768`.
*   **ESLint:** Linter para a padronização estilística do código de acordo com as boas práticas de desenvolvimento.

---

## 🔑 Acessando a API

Para rodar o projeto localmente, você precisará obter uma chave de acesso gratuita:

1. Crie uma conta no portal [WeatherAPI](https://www.weatherapi.com/signup.aspx).
2. Acesse o seu painel de controle e clique em **Copy** para copiar a sua chave/token de API.
3. Na raiz do seu projeto local, crie um arquivo chamado `.env`.
4. Adicione a sua chave no arquivo seguindo exatamente o padrão abaixo:
   ```env
   VITE_TOKEN=SUA_CHAVE_AQUI
