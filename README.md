🪄  Verificação de aprendizagem Semanal

# 📚 Cards de Estudo

Aplicação web para criar cards de estudo de forma dinâmica, desenvolvida com HTML, CSS e JavaScript puro.

---

## 💡 Sobre o Projeto

A ideia é simples: você digita um tópico e uma descrição, clica no botão e o card aparece na tela. Também busca uma frase motivacional em inglês de uma API externa toda vez que a página é carregada.

Projeto desenvolvido como atividade prática para fixar os conceitos de **Box Model**, **Flexbox** e manipulação do **DOM**.

---

## 🚀 Como rodar

Não precisa instalar nada. Basta:

1. Clonar ou baixar o repositório
2. Abrir o arquivo `index.html` no navegador

```bash
git clone https://github.com/seu-usuario/cards-de-estudo.git
cd cards-de-estudo
```

Pronto, só abrir o `index.html`.

---

## 🗂️ Estrutura de arquivos

```
📁 cards-de-estudo/
├── index.html     → estrutura da página
├── style.css      → toda a estilização
├── script.js      → lógica de DOM e consumo de API
└── README.md      → esse arquivo aqui
```

---

## ⚙️ Funcionalidades

- Adicionar cards com tópico e descrição
- Remover cards individualmente
- Frase motivacional carregada da API ao abrir a página
- Validação básica dos campos do formulário

---

## 🛠️ Tecnologias usadas

- HTML5
- CSS3 (Flexbox + Box Model)
- JavaScript (DOM + Fetch API)
- Google Fonts (Poppins)
- [Advice Slip API](https://api.adviceslip.com/)

---

## 📋 Requisitos aplicados

| Requisito | Como foi feito |
|---|---|
| Reset CSS | `* { margin: 0; padding: 0; box-sizing: border-box; }` |
| Flexbox | container dos cards com `display: flex` e `flex-wrap: wrap` |
| Box Model | cards com `padding`, `border` e `margin` definidos |
| Google Fonts | fonte Poppins importada no `<head>` |
| querySelector | usado para selecionar os elementos do formulário |
| addEventListener | evento de submit no formulário |
| preventDefault | evita o recarregamento da página ao enviar |
| Fetch API | busca frase motivacional na Advice Slip API |

---

## 👤 Autor

Feito por **Deveza** — Progamadores do Amanhã - T7
