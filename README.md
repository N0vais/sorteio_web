# <p align="center">🎰 Sorteio Web — ********</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/GitHub_Pages-222222?style=for-the-badge&logo=github&logoColor=white" alt="GitHub Pages">
</p>

<p align="center">
  <b>Uma experiência minimalista e poderosa para sorteios aleatórios.</b><br>
  <sub>Construído com foco em UX/UI moderna, performance e precisão matemática.</sub>
</p>

---

## 🎨 O Conceito Visual
O **Sorteio Web** rompe com o design utilitário comum para entregar uma interface baseada em **Glassmorphism** (Efeito Vidro). 

* **Dark Mode Nativo:** Totalmente otimizado para ambientes de baixa luminosidade.
* **Micro-interações:** Feedback visual dinâmico ao gerar resultados.
* **Design Responsivo:** Uma experiência fluida do desktop ao smartphone.

---

## 🔬 A Engenharia por trás do Clique

Não é apenas sorte, é lógica aplicada. Para garantir que cada número no intervalo definido tenha a **mesma probabilidade estatística** de ser escolhido, utilizamos o algoritmo de escalonamento linear.

### A Fórmula do Algoritmo:

A lógica central processa os limites de entrada através da seguinte equação:

$$\text{Resultado} = \lfloor \text{random}() \times (\text{Max} - \text{Min} + 1) \rfloor + \text{Min}$$

> [!TIP]
> **Por que o "+1"?** No JavaScript, o `Math.random()` nunca atinge exatamente o número 1. Sem esse ajuste, o seu valor Máximo seria estatisticamente impossível de ser sorteado. Nós garantimos a integridade do seu sorteio.

---
