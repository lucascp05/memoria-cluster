# 🎯 Acerte o Número

Jogo de adivinhação em React: o jogador tenta descobrir um número secreto entre 1 e 100 e recebe dicas de "maior" ou "menor" a cada palpite. O projeto foi feito para praticar o empacotamento de uma aplicação front-end em **imagem Docker multi-stage** servida pelo **Nginx**.

![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white)
![Nginx](https://img.shields.io/badge/Nginx-009639?style=flat-square&logo=nginx&logoColor=white)

## Como funciona

- O número secreto é sorteado ao iniciar e a cada novo jogo
- Palpites fora do intervalo de 1 a 100 são rejeitados com uma mensagem
- O contador mostra quantas tentativas foram usadas
- Ao acertar, o campo é bloqueado e aparece o botão **Jogar novamente**
- O palpite pode ser enviado pelo botão ou pela tecla **Enter**

Todo o estado do jogo fica no componente `App.tsx` com `useState`.

## Imagem Docker

O `Dockerfile` usa duas etapas para que a imagem final tenha só os arquivos estáticos:

| Etapa | Imagem base | O que faz |
| --- | --- | --- |
| `build` | `node:24-alpine` | Instala as dependências e gera o build com `npm run build` |
| final | `nginx:alpine` | Copia apenas a pasta `dist/` para o Nginx e expõe a porta 80 |

Assim, Node.js, `node_modules` e o código-fonte ficam fora da imagem publicada.

```bash
docker build -t acerte-o-numero .
docker run -d -p 8080:80 --name acerte-o-numero acerte-o-numero
```

Abra `http://localhost:8080`.

## Executar sem Docker

Requer Node.js 20 ou superior.

```bash
git clone https://github.com/lucascp05/memoria-cluster.git
cd memoria-cluster
npm install
npm run dev
```

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento do Vite |
| `npm run build` | Verificação de tipos e build de produção em `dist/` |
| `npm run preview` | Serve o build localmente |
| `npm run lint` | Executa o ESLint |

## Estrutura

```
├── Dockerfile          # build multi-stage (Node → Nginx)
├── .dockerignore
├── src/
│   ├── App.tsx         # lógica e interface do jogo
│   ├── main.tsx        # ponto de entrada
│   └── index.css
└── vite.config.ts
```

---

Desenvolvido por [Lucas Assis da Costa Pereira](https://github.com/lucascp05).
