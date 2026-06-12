<div align="center">

```
███████╗ █████╗ ███╗   ██╗██████╗ ██████╗  ██████╗
██╔════╝██╔══██╗████╗  ██║██╔══██╗██╔══██╗██╔═══██╗
███████╗███████║██╔██╗ ██║██║  ██║██████╔╝██║   ██║
╚════██║██╔══██║██║╚██╗██║██║  ██║██╔══██╗██║   ██║
███████║██║  ██║██║ ╚████║██████╔╝██║  ██║╚██████╔╝
╚══════╝╚═╝  ╚═╝╚═╝  ╚═══╝╚═════╝ ╚═╝  ╚═╝ ╚═════╝
                                          TORRES
```

# ⚡ Portfólio Interativo — Sandro Torres

**Analista de Dados · Power BI Dev · AI & Automações · Inteligência de Frota**

[![LinkedIn](https://img.shields.io/badge/LinkedIn-sandro--torres99-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/sandro-torres99/)
[![Live Demo](https://img.shields.io/badge/🛰️_MicroLab_API-LIVE-00e5a0?style=for-the-badge)](https://mocrovlab.sandro-iago-neves-torres.workers.dev/)
[![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite)](https://vite.dev/)
[![Location](https://img.shields.io/badge/📍-Manaus,_AM_—_Brasil-00e5a0?style=for-the-badge)](.)

</div>

---

## 🎯 O que é isso?

Landing page/portfólio **cinematográfica e interativa** construída com **React + Vite**, substituindo um CV estático por uma experiência visual que demonstra habilidades técnicas através da própria interface.

> *"O portfólio em si é um projeto."*

---

## ✨ Features de UX/Interação

| Feature | Descrição |
|---|---|
| 🖱️ **Cursor customizado** | Dot + ring com lag suave, expande em hover, pulsa no click |
| 🌠 **Glow radial** | Background glow que segue o mouse em tempo real |
| ⌨️ **Typewriter** | 4 roles rotativas com efeito de digitação/apagamento |
| 📊 **Skill bars animadas** | Barras preenchem ao entrar na viewport (IntersectionObserver) |
| 🛰️ **Mapa de frota live** | SVG interativo com veículos, radar sweep e stream de coordenadas |
| 💥 **Ripple effect** | Ondas no click de botões (CSS animation) |
| 🎴 **Card glow hover** | Cards respondem com translate + glow colorido individual |
| 📡 **Accordion geo** | Painel expansível de inteligência de frota com dados ao vivo |
| 🔄 **Scroll reveal** | Seções entram com fade+translate por IntersectionObserver |
| ⚡ **Stagger animations** | Cards aparecem em cascata com delay progressivo |

---

## 🗂️ Estrutura do Projeto

```
portfolio/
├── src/
│   ├── components/
│   │   ├── Cursor.jsx       # Cursor customizado + CSS
│   │   ├── GridBg.jsx       # Grid + orbs + mouse glow
│   │   ├── Hero.jsx         # Typewriter, nome, badges, scroll hint
│   │   ├── About.jsx        # Texto + stats animados
│   │   ├── Experience.jsx   # Timeline + painel GeoMap
│   │   ├── GeoMap.jsx       # 🛰️ Radar SVG + stream lat/long
│   │   ├── Skills.jsx       # Cards com barras animadas
│   │   ├── Projects.jsx     # Cards com glow + ripple + link
│   │   ├── Tools.jsx        # DBs + integrações
│   │   └── Footer.jsx       # Ripple CTA + link MicroLab
│   ├── hooks/
│   │   └── useReveal.js     # IntersectionObserver hook
│   ├── App.jsx
│   └── index.css
├── index.html
└── package.json
```

---

## 🚀 Stack

```
Frontend   React 18 + Vite 8
Styling    CSS Modules + Custom Properties (sem Tailwind, sem UI libs)
Animações  CSS Animations + Web Animations API nativas
Deploy     Cloudflare Workers (MicroLab API)
```

---

## 🛰️ Projeto Destaque — Inteligência de Frota

```
MOBI7 API (geoposicionamento)
        │
        ▼  captura lat/long em tempo real
   ┌────┴────┐
   │ Script  │  Node.js / Bun + TypeScript
   └────┬────┘
        │
   ┌────┴──────────────┐
   │  SQL (MySQL/FB)   │  histórico + relatórios
   │  NoSQL (MongoDB)  │  stream + queries rápidas
   └────┬──────────────┘
        │
   ┌────┴──────────────┐
   │   Power BI        │  dashboards gerenciais
   │   Sistema Web     │  mapa ao vivo, setores
   └───────────────────┘
```

**Casos de uso rastreados:**
- 🚚 Rotas e status de entrega em tempo real
- 👥 Força de vendas — cobertura de área e visitas
- 📍 Setores operacionais e pontos de parada
- 📊 KPIs de frota no Power BI integrados ao SQL

---

## ⚡ Rodando localmente

```bash
cd portfolio
npm install
npm run dev
# → http://localhost:5173
```

```bash
npm run build    # build de produção
npm run preview  # preview do build
```

---

## 🔗 Links

| | |
|---|---|
| 🌐 **MicroLab API (live)** | https://mocrovlab.sandro-iago-neves-torres.workers.dev/ |
| 💼 **LinkedIn** | https://linkedin.com/in/sandro-torres99/ |
| 📧 **Contato** | sandro.draco.torres@gmail.com |

---

<div align="center">

**Feito com dados, código e café ☕ — Manaus, AM · 2026**

`SQL` · `Power BI` · `TypeScript` · `Python` · `Node.js` · `Bun` · `MongoDB` · `Git` · `N8N` · `Claude AI`

</div>
