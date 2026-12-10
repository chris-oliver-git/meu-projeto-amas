# Design System AMAS

Versão 1.0, extraída do código do site em 24/11/2026. Este pacote é independente de React, Tailwind e serviços externos.

## Aplicar em outro site

Copie `amas-design-system.css` para o projeto e carregue no HTML:

```html
<link rel="stylesheet" href="/css/amas-design-system.css">
<body class="amas-ui">
  <main class="amas-container amas-section amas-stack">
    <h1 class="amas-title">Título do novo site</h1>
    <p class="amas-muted">Descrição do serviço.</p>
    <a class="amas-button amas-button--accent" href="/contato">Fale conosco</a>
  </main>
</body>
```

Em React, importe o CSS e coloque `className="amas-ui"` no ancestral da interface. Use `className` no lugar de `class` nos componentes. O CSS não converte automaticamente a aparência de componentes existentes: aplique as classes indicadas. Não coloque `.amas-ui` novamente em cada componente, pois isso redefine tokens personalizados no ancestral.

## Identidade visual

| Token | Valor | Uso |
|---|---|---|
| primary | #0b1f52 | Títulos, botões, cabeçalho visual e rodapé |
| primary-hover | #112d75 | Interação azul |
| accent | #ff6b00 | Ações, destaques, bordas e ícones |
| accent-hover | #e05e00 | Interação laranja |
| accent-soft | #fdf2e9 | Fundo suave de destaques |
| background | #f8fafc | Fundo principal |
| background-alt | #f4f6f9 | Seções alternativas |
| surface | #ffffff | Cards e campos |
| text | #2c3e50 | Texto principal |
| muted | #4b5563 | Texto secundário |
| border | #e5e7eb | Divisórias |
| footer-text | #a5b4fc | Texto em fundo azul |

Tipografia: fonte sans-serif do sistema, como no `font-sans` do projeto original; não há fonte web personalizada. Pesos: 400 para corpo, 700 para rótulos/cards, 800 para ações, 900 para títulos. Título 30–48 px, hero até 54 px, seção 24–30 px, card 20 px, corpo 16 px, rótulo 12–14 px.

Espaçamento em múltiplos de 4 px: 4, 8, 12, 16, 24, 32, 48 e 64. Raios: 8, 12, 16, 24 px e pílula. Container máximo 1280 px; estreito 1024 px. Grid de uma coluna, duas a partir de 640 px, três a partir de 1024 px. O site original também usa 768 e 1280 px em layouts específicos; a navegação desktop original aparece a partir de 1280 px.

## Componentes

| Classe | Uso |
|---|---|
| amas-container / amas-container--narrow | Alinhamento e largura |
| amas-section / amas-stack / amas-grid | Seções, espaçamento e grid |
| amas-header / amas-header-row / amas-logo | Cabeçalho e imagem da marca |
| amas-nav / amas-nav-link | Navegação; ativo com aria-current="page" |
| amas-hero / amas-title / amas-heading | Destaque e títulos |
| amas-card / amas-card-title | Card básico |
| amas-card--plan / amas-card--featured / amas-price | Cards de planos |
| amas-button | Ação azul |
| amas-button--accent / --outline / --pill | Modificadores, sempre junto à classe base |
| amas-badge / amas-badge--accent | Etiquetas |
| amas-alert | Aviso informativo |
| amas-field / amas-input / amas-error | Campos e mensagens |
| amas-footer | Rodapé |

Veja `exemplo.html` para composição completa. O exemplo abre diretamente no navegador, sem instalar dependências. Os links levam a seções do próprio exemplo. Navegação mobile é apenas quebra de linha; um menu recolhível exige comportamento no projeto de destino.

## Personalizar

Carregue seu CSS depois do design system e sobrescreva os tokens:

```css
.minha-marca.amas-ui {
  --amas-primary: #123456;
  --amas-accent: #f8b400;
  --amas-font: Arial, sans-serif;
}
```

Use `class="amas-ui minha-marca"` no ancestral. Logos, imagens, textos, preços e links comerciais não fazem parte do pacote: inclua os da marca de destino. O original usa ícones Lucide de traço, em geral 16–24 px; o CSS não exige nem carrega biblioteca de ícones.

## Adaptações para reutilização

As cores principais, tipografia, espaçamentos, raios e padrões foram extraídos de `src/App.jsx`, `Planos.jsx`, `Rede.jsx`, `Beneficios.jsx`, `Contato.jsx`, `Anexos.jsx` e `Agendamento.jsx`. Classes e tokens foram consolidados para uso fora do Tailwind. Campos de formulário são uma extensão coerente: não havia formulário próprio no site original. Sombras são aproximações CSS dos níveis usados no site.

Para melhorar legibilidade, botões laranja usam texto azul e texto secundário usa cinza mais escuro; isso difere de alguns rótulos brancos/cinzas claros do original. O pacote adiciona foco visível, alvos mínimos de 44 px nos controles e respeito a movimento reduzido. Valide contraste novamente ao mudar tokens; esses ajustes não equivalem a uma auditoria completa de acessibilidade.

Não inclui widget EZchat, identificadores de conta, serviços de agendamento, rastreamento ou comportamento de envio. Campos e links de demonstração não implementam backend.
