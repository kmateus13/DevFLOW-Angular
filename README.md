# 🚀 DevFLOW - Frontend (Angular)

> A interface dinâmica, responsiva e moderna da comunidade DevFLOW.

Este é o repositório do front-end do **DevFLOW**, desenvolvido com as práticas mais modernas do **Angular**. O projeto consome a API RESTful do DevFLOW (Spring Boot) e gerencia todo o fluxo do usuário, desde a autenticação segura até a interação com os posts e comentários.

*(Adicione aqui uma screenshot ou GIF da sua aplicação rodando)*

## 💻 Tecnologias e Ferramentas

O projeto foi construído utilizando as versões mais recentes do ecossistema Angular, aproveitando recursos de ponta para performance e reatividade:

* **Angular & TypeScript:** Framework principal e tipagem estática.
* **Angular Signals:** Utilizado para o gerenciamento de estado reativo, substituindo a complexidade do RxJS na interface.
* **Route Guards (Guardiões Funcionais):** Controle estrito de acesso às rotas (ex: `authGuard` para proteger o feed e `guestGuard` para bloquear usuários logados de acessarem a tela de login).
* **CSS3 & Flexbox:** Estilização 100% fluida e responsiva, garantindo um layout perfeito em monitores ultra-wide ou telas de smartphones, sem o uso excessivo de *media queries*.
* **FontAwesome:** Para a iconografia dinâmica da interface.
* **Integração com JWT:** Armazenamento seguro e interceptação de tokens no LocalStorage para requisições autenticadas.

## ⚙️ Funcionalidades Principais

* **Autenticação:** Telas de Login e Registro com validação de formulários reativos (`ReactiveForms`).
* **Feed de Publicações:** Listagem de posts em tempo real, ordenados do mais recente para o mais antigo.
* **Gestão de Conteúdo:** Criação, edição e exclusão de publicações (com renderização condicional baseada no dono do post).
* **Engajamento:** Sistema de curtir/descurtir dinâmico e área de comentários integrada.
* **UX/UI:** Animações de loading (spinners) para chamadas de API e design baseado no estilo "Dark Mode".

## 🚀 Como executar o projeto localmente

### Pré-requisitos
Antes de começar, você precisará ter instalado em sua máquina:
* [Node.js](https://nodejs.org/) (Versão 18 LTS ou superior recomendada)
* [Angular CLI](https://angular.dev/tools/cli) (`npm install -g @angular/cli`)
* A API do [DevFLOW Backend](https://github.com/kmateus13/DevFLOW-API) rodando localmente na porta `8080`.

### Passo a passo

1. **Clone o repositório:**
   ```bash
   git clone https://github.com/kmateus13/DevFLOW-Angular.git
   cd devflow-angular

2. **Instale as dependências:**
   ```bash
   npm install

3. **Configuração da API:**
   Crie uma pasta chamada `environments` dentro do diretório `src/` e, dentro dela, crie um arquivo chamado `environment.ts` com o seguinte conteúdo:

   ```typescript
   export const environment = {
     production: false,
     apiUrl: 'http://localhost:8080' 
   };

4. **Execute a aplicação:**
   ```bash
   ng serve
   
5. **O servidor iniciará e a aplicação estará disponível no seu navegador em:**
  * 👉 http://localhost:4200

## 👨‍💻 Autor
Desenvolvido por Klisman 🚀
