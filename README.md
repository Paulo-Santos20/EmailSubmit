# EmailSubmit

Formulário de contato em React integrado ao [EmailJS](https://www.emailjs.com/), criado com o Create React App.

## Sobre o projeto

O projeto envia mensagens de contato diretamente do navegador usando o SDK `@emailjs/browser`, sem a necessidade de um back-end próprio. O formulário possui os campos **Name**, **Email** e **Message** e é estilizado com `styled-components`.

## Tecnologias

- React 17
- Create React App (`react-scripts`)
- `@emailjs/browser`
- `styled-components`
- Testing Library

## Como rodar localmente

Requisitos: Node.js 16+ e npm.

```bash
# instalar dependências
npm install

# ambiente de desenvolvimento
npm start
```

A aplicação abre em [http://localhost:3000](http://localhost:3000).

## Scripts disponíveis

| Comando | Descrição |
| --- | --- |
| `npm start` | Inicia o servidor de desenvolvimento |
| `npm test` | Executa os testes em modo watch |
| `npm test -- --watchAll=false` | Executa os testes uma única vez |
| `npm run build` | Gera o build de produção em `build/` |
| `npm run eject` | Expõe a configuração do Create React App (irreversível) |

## Configuração do EmailJS

As chaves de integração (`service`, `template` e public key) estão em `src/components/contact.jsx`. Para enviar e-mails para outra conta, substitua esses valores pelos dados do seu projeto no painel do EmailJS.

## Estrutura

```
public/                  arquivos estáticos e HTML base
src/
  components/contact.jsx formulário e integração com EmailJS
  App.js                 composição da página
  index.js               ponto de entrada
  *.css                  estilos globais e da aplicação
```

## Qualidade e testes

Os testes usam Jest e React Testing Library, configurados pelo Create React App. Para rodar a suíte uma vez:

```bash
CI=true npm test
```

## Build de produção

```bash
npm run build
```

Os arquivos otimizados são gerados na pasta `build/`, prontos para deploy em qualquer hospedagem estática.
