# 🌕 LUNAR_OS // Monitoramento de Recursos da Base Lunar (Mobile)

## 📝 Descrição do Projeto
Aplicativo mobile desenvolvido em **React Native com TypeScript** para o monitoramento contínuo dos recursos essenciais de uma base lunar (como água, energia, climatização e sensores). Este front-end atua em conjunto com uma API RESTful em Spring Boot, formando um sistema de painel de controle sci-fi para inicialização, acompanhamento de níveis e emissão de alertas críticos de sobrevivência.

Este projeto foi desenvolvido como escopo de avaliação para a disciplina de **Advanced programming And mobile DEV** na FIAP.

## 👨‍🚀 Integrantes da Equipe
* **Luiz** - RM: 561311
* **Gabriel [Sobrenome]** - RM: [Inserir RM]
* **[Nome do 3º Integrante, se houver]** - RM: [Inserir RM]

## 🚀 Tecnologias Utilizadas
* **React Native:** Framework para desenvolvimento mobile multiplataforma.
* **TypeScript:** Adição de tipagem estática para maior segurança e previsibilidade do código.
* **Expo:** Ferramenta para construção, testes (HMR) e execução do ambiente de desenvolvimento.
* **Fetch API:** Consumo dos dados do backend via requisições HTTP (GET e POST).

## ⚙️ Funcionalidades Implementadas
- [x] **Dashboard em Tempo Real:** Telas de interface *dark mode* (estilo terminal sci-fi) fluídas e responsivas.
- [x] **Cadastro de Recursos:** Envio de requisições `POST` para registrar novos componentes e sensores operacionais.
- [x] **Consulta de Status:** Consumo via `GET` para exibição de níveis atuais e capacidades totais.
- [x] **Alertas Críticos:** Lógica interna que dispara avisos automáticos caso a taxa de operação do recurso caia para menos de 20%.
- [x] **Barras de Progresso Visuais:** Feedback dinâmico indicando o preenchimento de cada recurso em tela.

## 🛠️ Como rodar o projeto localmente

**1. Pré-requisitos:**
Certifique-se de ter o [Node.js](https://nodejs.org/) instalado em sua máquina e a API Spring Boot (backend) rodando ativamente na porta `8080`.

**2. Clonar o repositório e instalar dependências:**
```bash
git clone <URL_DESTE_REPOSITORIO>
cd BaseLunarMobile
npm install