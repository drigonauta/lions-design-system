# lions design system

> fonte única da verdade visual da Lions Intelligence.
> padrão 360 v2.0 (vigente desde 25.07.2026) + paleta prime tekhelet (26.07.2026).
> qualquer cor, fonte ou componente fora desta pasta não é da lions.

---

## as duas peles

| ocasião | pele | fundo | quando |
|---|---|---|---|
| **institucional / diurna** | 360 v2.0 | branco `#FFFFFF` | site, app, dashboard, proposta, papel timbrado, one-pager, peça de cliente |
| **prime / noturna** | tekhelet | azul meia-noite `#001852` | dossiê, laudo, contrato internacional, pitch de investidor, modo de leitura |

mesma marca, mesmos azuis, dois trajes. nunca se misturam na mesma peça.

---

## as quatro cores de marca

| papel | token | hex | uso |
|---|---|---|---|
| primária | `blue-500` | `#0038B8` | botão, link, foco, barra de marca, gráfico principal |
| fundo | `white` | `#FFFFFF` | fundo de página, de card, papel de documento |
| sucesso | `green-500` | `#25D366` | status conectado, confirmação, selo whatsapp |
| destaque | `yellow-500` | `#F5C518` | marcação, número que importa — uso raro |

o azul e o branco vêm da **bandeira de israel**. é escolha declarada do fundador, não coincidência cromática. o símbolo da casa é o **leão da tribo de judá**, em branco e azul.

neutros: `ink-950 #0F1419` (tinta) · `ink-700 #2A3138` (texto secundário) · `ink-500 #6B7280` (apagado) · `paper #F7F5F0` (fundo alternado) · `paper-line #E5E1D8` (borda) · `danger #DC2626`.

o dourado `#C9A84C` foi **aposentado em 25.07.2026** e não é usado em lugar nenhum.

---

## tipografia

- **Poppins** 400/500/600/700/800 — display, título, marca
- **Inter** 400/500/600/700 — corpo e interface
- **JetBrains Mono** 400/500 — kicker, dado, código, selo

**nunca serifa.** raio de canto: 4 · 8 · 12 · 20 · pill (999px).

---

## regras que não se negociam

1. **use os aliases semânticos** (`--color-primary`, `--color-bg`, `--color-text`), nunca o hex cru.
2. **todo card sobre fundo branco leva borda.** fundo e card são ambos brancos: sem borda o card some. armadilha número 1 da 360.
3. **texto colorido sobre branco:** `blue-600` ou mais escuro.
4. **em fundo escuro a primária vira `blue-400`** — o `blue-500` não tem contraste sobre tinta (2,2:1).
5. **`green-500` e `yellow-500` nunca são cor de texto** — 1,9:1 e 1,7:1 sobre branco, reprovados na WCAG. servem como preenchimento, com texto `ink-950` por cima.
6. **cor nunca é o único sinal** — todo estado tem texto ou ícone junto.
7. **assinatura obrigatória:** toda peça termina com `by lions intelligence` em letras miúdas.
8. **sem gradiente arco-íris, emoji decorativo, stock photo tech genérica, ícone de lâmpada/cérebro/robô, nem "powered by AI" visível.**

---

## estrutura desta pasta

```
lions-design-system/
├── README.md                        ← este arquivo
├── tokens/
│   ├── tokens-lions.css             ← variáveis css — importe isto em qualquer web
│   ├── tokens-lions.json            ← leitura por máquina, ia e pipeline de build
│   ├── tailwind.lions.js            ← preset tailwind para next/react
│   └── tekhelet.css                 ← paleta prime / modo noturno
├── componentes/
│   └── componentes.html             ← biblioteca canônica, nos dois temas
└── referencias/
    ├── produto-pastoria-leitura.html    ← produto real na 360 + noturno tekhelet
    ├── paleta-prime-tekhelet.html       ← especificação completa da pele prime
    └── documento-papel-timbrado.html    ← documento institucional em papel timbrado
```

---

## como aplicar

**projeto web novo**
```css
@import url('lions-design-system/tokens/tokens-lions.css');
.cta { background: var(--color-primary); color: var(--color-on-primary); }
```

**projeto tailwind (next / react / vite)**
```js
// tailwind.config.js
module.exports = {
  presets: [require('./lions-design-system/tokens/tailwind.lions.js')],
  content: [/* ... */],
}
```

**modo noturno / peça prime**
```css
@import url('lions-design-system/tokens/tekhelet.css');
/* comute por atributo: <html data-tema="noite"> */
```

---

## componentes canônicos

botão (4 variantes × 3 tamanhos × 5 estados) · campo e formulário · select · badge · card · card nobre · kpi · tabela · barra de progresso · abas · avisos · toast · esqueleto de carregamento · estado vazio · cabeçalho · rodapé · escala tipográfica.

todos em `componentes/componentes.html`, funcionando nos dois temas. **se o que você precisa não está lá, avise antes de desenhar do zero** — componente novo entra na biblioteca, não no projeto.

---

## acessibilidade — contrastes medidos, não estimados

| par | contraste | veredito |
|---|---|---|
| `ink-950` sobre branco | 17,9:1 | AAA |
| `ink-700` sobre branco | 13,2:1 | AAA |
| `blue-500` sobre branco | 9,3:1 | AAA |
| branco sobre `blue-500` | 9,3:1 | AAA |
| `ink-500` sobre branco | 4,8:1 | AA |
| `green-500` sobre branco | 1,9:1 | **reprovado para texto** |
| `yellow-500` sobre branco | 1,7:1 | **reprovado para texto** |

tema noturno (tekhelet, fundo `#001852`): texto `#F5F3EE` 15,1:1 · corpo `#D6DEF5` 12,5:1 · `blue-300` 7,3:1 · `blue-400` 3,6:1 (só texto grande) · `blue-500` 1,8:1 (**nunca texto**).

produtos com público 55+ (pastor.ia, por exemplo) devem oferecer controle de tamanho de texto visível na interface, não escondido em ajustes.

---

by lions intelligence
