# ams-lab

AMS Lab — modelador guiado pelas exigências do cliente e do mercado (AMS · 1º Ano N · Colégio Estadual Pedro Macedo)

## O aplicativo

Página única, sem dados pessoais, que guia o estudante em 6 etapas:

1. Examinar o cliente
2. Examinar o mercado
3. Requisitos
4. Canvas do modelo
5. Modelagem
6. MVP e usabilidade

Arquivos: `index.html`, `styles.css` e `app.js`.

## Containers

- `apache`: porta 8080, faz proxy para o aplicativo.
- `app`: Python servindo os arquivos estáticos na porta 8000 (interna).
- `banco`: programa em C (`banco.c`), com volume `dados`.

Para subir: `docker compose up -d --build` e abrir a porta 8080.

## Autor

Prof. Nelson Almeida Junior
