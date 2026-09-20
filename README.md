# lions design system

> fonte única da verdade visual da Lions Intelligence.
> padrão 360 v2.1 (rampa vigente desde 25.07.2026) + tema de produto atendeaí,oh + paleta prime tekhelet.
> qualquer cor, fonte ou componente fora desta pasta não é da lions.

---

## as três peles

mesma rampa de azul/verde/papel/ink. aliases diferentes. **nunca se misturam na mesma peça.**

| pele | ocasião | cta | display | fundo |
|---|---|---|---|---|
| **360** | site, app, dashboard, proposta, papel timbrado | `blue-500` `#0038B8` + texto branco | Poppins | branco `#FFFFFF` |
| **atendeaioh** | CRM WhatsApp (produto) | `green-500` `#25D366` + texto `ink-950` | Bricolage Grotesque | branco / paper |
| **tekhelet** | dossiê, laudo, pitch, leitura | `blue-500` preenchimento; joia `blue-400` pontual | Jost 200/300 | abyss `#020814` |

atendeaioh **não substitui** a 360. é tema de produto: verde no botão, azul na marca. tekhelet **não é** 360 invertida — fundo `#001852` (blue-900) é erro.

---

## as quatro cores de marca

| papel | token | hex | uso na 360 |
|---|---|---|---|
| primária | `blue-500` | `#0038B8` | botão, link, foco, barra de marca |
| fundo | `white` | `#FFFFFF` | fundo de página, de card, papel |
| sucesso | `green-500` | `#25D366` | status, selo whatsapp — **não CTA** |
| destaque | `yellow-500` | `#F5C518` | marcação rara |

o azul e o branco vêm da **bandeira de israel**. o símbolo da casa é o **leão da tribo de judá**, em branco e azul.

neutros: `ink-950 #0F1419` · `ink-700 #2A3138` · `ink-500 #6B7280` · `paper #F7F5F0` · `paper-line #E5E1D8` · `danger #DC2626`.

o dourado `#C9A84C` foi **aposentado em 25.07.2026** e não é usado em lugar nenhum.

---

## tipografia

- **360:** Poppins 400/500/600/700/800 — display
- **atendeaioh:** Bricolage Grotesque 600/700/800 — display
- **tekhelet:** Jost 200/300 — display (peso fino = luxo)
- **Inter** 400/500/600/700 — corpo em todas as peles
- **JetBrains Mono** 400/500 — kicker, dado, código, selo

**nunca serifa.** raio de canto 360: 4 · 8 · 12 · 20 · pill. atendeaioh troca pill por 8px. tekhelet não usa pill.

---

## regras que não se negociam

1. **use os aliases semânticos** (`--color-primary`, `--color-bg`, `--color-text`), nunca o hex cru.
2. **todo card sobre fundo branco leva borda.** fundo e card são ambos brancos: sem borda o card some.
3. **texto colorido sobre branco:** `blue-600` ou mais escuro.
4. **em fundo tekhelet a primária de texto é `blue-300`.** `blue-500` como texto tem 2,2:1.
5. **`green-500` e `yellow-500` nunca são cor de texto** na 360 — 1,9:1 e 1,7:1. servem como preenchimento, com `ink-950` por cima. atendeaioh usa exatamente essa regra no CTA.
6. **branco sobre `green-600` ~2,9:1 — reprovado.** hover do botão verde mantém ink.
7. **cor nunca é o único sinal** — todo estado tem texto ou ícone junto.
8. **assinatura obrigatória:** toda peça termina com `by lions intelligence` em letras miúdas.
9. **sem gradiente arco-íris, emoji decorativo, stock photo tech genérica, ícone de lâmpada/cérebro/robô, nem "powered by AI" visível.**

---

## logo, símbolo e favicon

não moram aqui. a marca tem pasta própria:

```
assets-marca-lions/lions-intelligence-premium-lx-kit/
```

**divisão de responsabilidade:** o kit de marca cuida do logo; este design system cuida da interface.

---

## estrutura desta pasta

```
lions-design-system/
├── index.html                       ← capa da galeria pública
├── README.md
├── tokens/
│   ├── tokens-lions.css             ← 360 — importe em qualquer web
│   ├── tokens-lions.json            ← máquina / ia / build
│   ├── tema-atendeaioh.css          ← overlay semântico do CRM
│   ├── tekhelet.css                 ← pele prime
│   └── tailwind.lions.js            ← preset next/react (sem ouro)
├── componentes/
│   └── componentes.html             ← biblioteca, três peles
├── referencias/
├── docs/CONTRASTE.md
└── scripts/check-tokens.sh
```

---

## como aplicar

**projeto web novo (360)**
```css
@import url('lions-design-system/tokens/tokens-lions.css');
.cta { background: var(--color-primary); color: var(--color-on-primary); }
```

**CRM atendeaí,oh**
```css
@import url('lions-design-system/tokens/tokens-lions.css');
@import url('lions-design-system/tokens/tema-atendeaioh.css');
/* <html data-tema="atendeaioh"> */
```

**peça prime**
```css
@import url('lions-design-system/tokens/tokens-lions.css');
@import url('lions-design-system/tokens/tekhelet.css');
/* <html data-tema="tekhelet"> */
```

**tailwind**
```js
module.exports = {
  presets: [require('./lions-design-system/tokens/tailwind.lions.js')],
  content: [/* ... */],
}
```

---

## componentes canônicos

botão (4 variantes × 3 tamanhos × 5 estados) · campo e formulário · select · badge · card · card nobre · kpi · tabela · barra de progresso · abas · avisos · toast · esqueleto · estado vazio · cabeçalho · rodapé · modal · hero · escala tipográfica.

todos em `componentes/componentes.html`. **se o que você precisa não está lá, avise antes de desenhar do zero.**

---

## acessibilidade — contrastes medidos

ver `docs/CONTRASTE.md`. resumo 360:

| par | contraste | veredito |
|---|---|---|
| `ink-950` sobre branco | 17,9:1 | AAA |
| `blue-500` sobre branco | 9,3:1 | AAA |
| branco sobre `blue-500` | 9,3:1 | AAA |
| `ink-950` sobre `green-500` | fill ok | CTA atendeaioh |
| `green-500` sobre branco (texto) | 1,9:1 | **reprovado** |
| branco sobre `green-600` | ~2,9:1 | **reprovado** |

produtos com público 55+ (pastor.ia) devem oferecer controle de tamanho de texto visível.

---

## publicação

galeria: `https://preview.lionsintelligence.com.br/design-system/`
nunca em `spectrumxai.com/<pasta>/`.

---

by lions intelligence
