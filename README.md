# 💚 Cuidar Bem — Cuidadora de Idosos

Landing page profissional para divulgação de serviços de **cuidadora de idosos**, com foco em cuidado humanizado, confiança e conversão via WhatsApp.

Projeto desenvolvido em **HTML5, CSS3 e JavaScript puro** (sem frameworks), leve, responsivo e pronto para deploy estático na **Vercel**.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
![Vercel](https://img.shields.io/badge/Deploy-Vercel-000000?style=flat&logo=vercel&logoColor=white)

---

## 📋 Sobre o projeto

O site apresenta a cuidadora, seus serviços, momentos de cuidado, diferenciais e depoimentos de famílias atendidas, conduzindo o visitante até o contato direto pelo WhatsApp.

Originalmente publicado em WordPress, foi reescrito como site estático para hospedagem gratuita, mais rápida e sem dependência de plugins ou de servidor.

## ✨ Funcionalidades

- **Design responsivo** — adaptado para celular, tablet e desktop
- **Menu mobile** com animação (hambúrguer → X)
- **Header fixo** com sombra ao rolar e destaque da seção ativa
- **Animações de entrada** com `IntersectionObserver` (respeita `prefers-reduced-motion`)
- **Formulário inteligente** — valida os campos, aplica máscara de telefone e abre o WhatsApp com a mensagem já formatada
- **Botão flutuante de WhatsApp**
- **Ano automático** no rodapé
- **Acessibilidade** — HTML semântico, link "Ir para o conteúdo", `aria-labels` e textos alternativos nas imagens
- **SEO básico** — `title`, `meta description` e `lang="pt-BR"`
- **Ícones em SVG inline** — sem bibliotecas externas

## 🧭 Seções

| Seção | Âncora | Conteúdo |
|---|---|---|
| Início | `#inicio` | Chamada principal, CTAs e números de destaque |
| Sobre Mim | `#sobre` | Apresentação da cuidadora e qualificações |
| Serviços | `#servicos` | 6 serviços especializados |
| Atividades | `#momentos` | Galeria de momentos de cuidado |
| Diferenciais | `#diferenciais` | Motivos para contratar + orçamento |
| Depoimentos | `#depoimentos` | Avaliações de famílias atendidas |
| Contato | `#contato` | WhatsApp, área de atendimento e formulário |

## 🗂️ Estrutura de pastas

```
cuidar-bem/
├── index.html        # Estrutura e conteúdo
├── style.css         # Estilos, paleta e responsividade
├── script.js         # Menu, animações, máscara e formulário
├── README.md
└── images/
    ├── hero.jpg
    ├── sobre-ana.jpg
    ├── momento-xadrez.jpg
    ├── momento-passeio.jpg
    └── momento-familia.jpg
```

## 🎨 Identidade visual

| Token | Cor | Uso |
|---|---|---|
| `--primary` | `#0f8a7e` | Verde-azulado principal, botões e destaques |
| `--primary-dark` | `#0a6a61` | Hover e seção de diferenciais |
| `--accent` | `#f29e6d` | Pêssego — selos e detalhes afetivos |
| `--bg` | `#fbf8f4` | Fundo creme acolhedor |
| `--ink` | `#1d2b2a` | Texto principal |

**Tipografia:** [Fraunces](https://fonts.google.com/specimen/Fraunces) (títulos) e [Nunito Sans](https://fonts.google.com/specimen/Nunito+Sans) (textos), via Google Fonts.

As cores podem ser alteradas em um único lugar: o bloco `:root` no início do `style.css`.

## ⚙️ Personalização

1. **Número do WhatsApp** — substitua `5511999999999` em:
   - `script.js` → constante `WHATSAPP_NUMBER`
   - `index.html` → links `https://wa.me/...` (use *Localizar e substituir*)
   - `index.html` → texto do botão `(11) 99999-9999`
2. **Textos** — edite diretamente no `index.html`.
3. **Imagens** — substitua os arquivos da pasta `images/` mantendo os mesmos nomes (formato recomendado: JPG/WebP, até ~300 KB cada).

## 💻 Rodando localmente

Não há dependências nem etapa de build. Basta abrir o `index.html` no navegador, ou usar um servidor local:

```bash
# Opção 1 — VS Code
# Instale a extensão "Live Server" e clique em "Go Live"

# Opção 2 — Node
npx serve .

# Opção 3 — Python
python -m http.server 5500
```

## 🚀 Deploy na Vercel

**Pelo GitHub (recomendado):**

1. Crie um repositório e envie os arquivos:
   ```bash
   git init
   git add .
   git commit -m "feat: site Cuidar Bem"
   git branch -M main
   git remote add origin https://github.com/SEU-USUARIO/cuidar-bem.git
   git push -u origin main
   ```
2. Acesse [vercel.com](https://vercel.com) → **Add New → Project** → importe o repositório.
3. Em *Framework Preset*, deixe **Other**. Não é preciso comando de build nem diretório de saída.
4. Clique em **Deploy**. O site ficará disponível em `cuidar-bem.vercel.app` (ou similar).

**Pela CLI:**

```bash
npm i -g vercel
vercel        # deploy de preview
vercel --prod # deploy de produção
```

A cada `git push` na branch `main`, a Vercel publica automaticamente a nova versão.

## 🌐 Domínio próprio (opcional)

Em **Project → Settings → Domains**, adicione o domínio desejado e configure o DNS conforme as instruções exibidas pela Vercel (registro `A` ou `CNAME`).

## ✅ Compatibilidade

Chrome, Edge, Firefox, Safari e navegadores mobile modernos.

## 📄 Licença

© 2026 Cuidar Bem — Todos os direitos reservados.
Desenvolvido por **Liliane Lima** · LC Visia Digital.
