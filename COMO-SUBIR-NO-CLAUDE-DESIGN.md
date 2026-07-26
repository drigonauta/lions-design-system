# como subir isto no claude design

> claude.ai/design → "Set up your design system"

---

## 1. campo "Company name and blurb"

cole exatamente isto:

```
Lions Intelligence — clínica de engenharia de IA. Sistema único de design para 8 linhas
de produto: plataformas de inteligência de dados (Spectrum-X), diagnóstico jurídico e
tributário com IA (Raio-X), aplicativos de conteúdo (Pastor.IA), dashboards de cliente,
documentos institucionais em papel timbrado e landing pages. Identidade: azul da bandeira
de Israel (#0038B8) e branco, com o leão da tribo de Judá como símbolo. Duas peles: 360
(clara, institucional) e Tekhelet (azul meia-noite, prime/noturna).
```

---

## 2. "Link code from your computer"

arraste **esta pasta inteira**:

```
/Users/rodrigoribeiro/01_Dev_Rodrigo_Google_Appe/lions-design-system
```

não arraste `01_Dev_Rodrigo_Google_Appe` — são mais de duzentas pastas e o sistema entraria com toda a dívida técnica junto. só esta.

---

## 3. "Add fonts, logos and assets"

arraste os arquivos de:

```
/Users/rodrigoribeiro/01_Dev_Rodrigo_Google_Appe/assets-marca-lions/
```

o leão azul (fundo claro), o leão branco (fundo escuro) e os favicons.
**não suba** nada de `_arquivo-dourado/` — é registro histórico, está aposentado.

---

## 4. "Link code from GitHub" (opcional)

só se o repositório for público e estiver com a paleta v2.0 aplicada. hoje nenhum está —
a auditoria de 26.07.2026 mediu 3,95% de conformidade. **pule este campo por enquanto.**

---

## 5. campo "Any other notes?"

cole exatamente isto:

```
Regras que não se negociam:

1. Nunca use dourado (#C9A84C) — aposentado em 25.07.2026. Nunca use serifa.
2. Nunca use a paleta v1 navy/gold/teal (#080d1a / #c9a84c / #00e5c0).
3. Todo card sobre fundo branco leva borda — fundo e card são ambos brancos.
4. green-500 e yellow-500 nunca são cor de texto (1,9:1 e 1,7:1 sobre branco).
5. Em fundo escuro a primária vira blue-400; blue-500 como texto tem só 2,2:1.
6. Cor nunca é o único sinal de estado — sempre acompanha texto ou ícone.
7. Toda peça termina com "by lions intelligence" em letras miúdas.
8. Textos de autoria Lions em letras miúdas (minúsculas), prosa densa, sem emoji.
9. Sem gradiente arco-íris, stock photo tech genérica, ícone de lâmpada/cérebro/robô,
   nem "powered by AI" visível.
10. Produtos com público 55+ (Pastor.IA) precisam de controle de tamanho de texto
    visível na interface e modo noturno.

Tipografia: Poppins (display), Inter (corpo), JetBrains Mono (kicker e dado).
```

---

## depois de publicar

o design system aparece em **Design systems** para toda a organização, e passa a ser
aplicado automaticamente no que o Claude gerar.

### projeto novo

peça normalmente. o Claude puxa o sistema publicado — botão, card, campo, tabela e cores
já saem no padrão. quando quiser ser explícito, diga:

```
use o design system Lions Intelligence, pele 360 clara
```
ou
```
use o design system Lions Intelligence, pele Tekhelet noturna
```

### projeto antigo (migração)

abra o Claude Code na pasta do projeto e cole:

```
compare este projeto com o design system Lions Intelligence publicado.
1. liste todo hex hardcoded que não está nos tokens e todo nome de token que mente
   (nome que não corresponde ao valor)
2. proponha o de-para, arquivo por arquivo
3. NÃO faça find-replace em massa — o #0f172a também é o slate-900 do tailwind em
   projeto não-lions e quebra layout de terceiro
4. troque o tailwind.config pelo preset de lions-design-system/tokens/tailwind.lions.js
5. me mostre o diff antes de cada commit
```

### mantendo sincronizado

quando um componente novo nascer, ele entra em `componentes/componentes.html` **antes**
de entrar no projeto. depois, no terminal:

```bash
cd /Users/rodrigoribeiro/01_Dev_Rodrigo_Google_Appe/lions-design-system
claude
/design-sync
```

o `/design-sync` atualiza a versão publicada de forma incremental, componente por
componente. na primeira vez ele pede `/design-login`.

---

by lions intelligence
