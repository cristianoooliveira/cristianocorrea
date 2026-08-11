# Cristiano Correa — Portfólio

Site pessoal em HTML, CSS e JavaScript puros (sem build, sem dependências) —
pronto para publicar no GitHub Pages.

## Estrutura

```
.
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   └── favicon.svg
└── .github/workflows/deploy.yml   # publica no GitHub Pages a cada push na main
```

## Como publicar no GitHub Pages

1. Crie um repositório novo no GitHub (ex.: `portfolio`).
2. Envie estes arquivos para a branch `main`:
   ```bash
   git init
   git add .
   git commit -m "feat: portfólio inicial"
   git branch -M main
   git remote add origin https://github.com/SEU_USUARIO/SEU_REPOSITORIO.git
   git push -u origin main
   ```
3. No repositório, vá em **Settings → Pages** e, em **Build and deployment**,
   selecione **Source: GitHub Actions**. O workflow em
   `.github/workflows/deploy.yml` já está configurado e publica
   automaticamente a cada push na `main`.
4. Após alguns segundos o site fica disponível em:
   `https://SEU_USUARIO.github.io/SEU_REPOSITORIO/`

Não é necessário Node.js, build step nem nenhuma instalação — é HTML/CSS/JS
estático puro, então também funciona direto abrindo o `index.html` no
navegador.

## Personalizar

- **Textos e projetos**: edite diretamente em `index.html`.
- **Cores e tipografia**: tokens no topo de `css/style.css` (bloco `:root`).
- **E-mail / WhatsApp / redes sociais**: seção `#contato` em `index.html`.
