---
name: maib.com.br
description: Hub de autoridade do Renan Mocelin + presença da MAIB. Dark anti-neon, tipografia de instrumento, vidro só no ⌘+K.
---

<!-- SEED: re-rode /impeccable document quando houver código (tokens em globals.css, componentes em components/ui) pra extrair os valores reais e gerar o sidecar .impeccable/design.json. -->

# Design System: maib.com.br

## 1. Overview

**Creative North Star: "A Oficina Noturna"**

A bancada de um engenheiro de precisão depois do expediente: luz baixa e quente, o
escuro do ambiente continuando dentro da tela, ferramentas exatas ao alcance da
mão. O brilho na sala é o _trabalho_ aceso, não decoração pregada na parede. Tudo
que está à vista foi medido e montado, porque aqui o craft é o argumento: um site
sobre engenharia de IA tem que ser, ele mesmo, precisamente engenheirado.

A densidade é generosa e o silêncio é proposital. O visitante é técnico, lê de
madrugada, escaneia rápido; cada elemento ganha o seu lugar ou sai de cena. A
vanguarda não vem de efeito, vem de execução: uma entrada coreografada por jornada,
uma paleta ⌘+K que materializa como instrumento, tipografia que corta com peso em
vez de gritar com cor. Experimentação, sempre controlada.

O sistema rejeita, por nome, dois reflexos: a **IA genérica** (neon, roxo,
gradiente cyberpunk, glow, dark-com-brilho, o visual "startup de IA 2023") e o
**SaaS corporativo frio com stock-IA** (hero-métrica, grade de cards idênticos,
cérebro-de-néon, robô, circuito azul). O dark aqui é instrumento de precisão, não
estética de ferramenta.

**Key Characteristics:**

- Dark anti-neon **quente**: carvão quente quase-preto, texto cor-de-papel, zero glow.
- **Mono + 1 sinal quente**: contraste e peso carregam; um acento ember ocupa ≤10%.
- **Dois registros tipográficos**: grotesca de precisão pra ler, mono de instrumento pra sinalizar.
- **Plano por padrão**; a única profundidade real é o vidro da paleta ⌘+K.
- **Uma entrada-assinatura por jornada**; o resto é resposta (exceção: chips mono entram em cascata ao rolar). `prefers-reduced-motion` respeitado.
- **Sinal sobre ruído**: densidade generosa, nada decorativo sobrevive.

**A Regra da Entrada Única.** Uma coreografia de entrada por jornada, deliberada:
na home, as Marcas de Registro desenham a moldura do hero; nas demais rotas, título
e lead sobem em dois passos (`enter-rise`). O h1 nunca leva delay (é o candidato a
LCP); no hero da home ele nem anima. Todo o resto é resposta: hover, foco, estado,
abrir/fechar ⌘+K. `prefers-reduced-motion` mata a entrada e entrega o estático. Sem
bounce, sem elástico; ease-out exponencial.

Uma exceção, e só uma: as listas de chips mono (`CascadeList`, via anime.js) entram
em cascata quando aparecem na tela. Cada chip acende e sobe 6px, um
`--cascade-stagger` (40ms) depois do anterior, com a mesma duração e curva da
entrada. Toca uma vez por lista. Nada mais se mexe ao rolar.

**As Marcas de Registro.** Os quatro Ls de canto do card OG (`/api/og`) são a
assinatura que o card e o site dividem: L de 2px em `--mark` (3.17:1 sobre o fundo;
em `--border`, a 1.5:1, o desenho sumia), cinza e nunca ember, porque emolduram com
precisão sem gastar o sinal. No site elas só existem no
hero da home, como a entrada: cada braço cresce a partir do vértice (`scale`,
compositado, `--duration-draw` de 900ms + `--ease-out-expo`; em 480ms a curva faz
quase todo o traço em 100ms e o desenho não se vê) e o par de baixo entra um
`--enter-stagger` depois. Ficam fora do texto (12px no mobile, 20px do `sm` pra
cima) e são `aria-hidden`. Não viram moldura de card nem enfeite de outra seção: uma
moldura só, onde a jornada começa.

## 2. Colors

Monocromático quente com um único sinal: a tela inteira vive numa faixa de carvão
quente a papel, e um acento ember aparece raro, só onde precisa apontar. _(Valores
exatos a resolver na implementação, em OKLCH; o projeto tem doutrina de tokens, sem
cor literal fora de `globals.css`.)_

### Primary

- **Sinal Ember** (`[a resolver na implementação — OKLCH, família quente: ember/âmbar/cobre]`): links, foco, estado ativo, item selecionado na ⌘+K. Fora desses usos, o único laranja é o da logo no header (a mesma do card OG; o favicon e o apple-icon levam só o símbolo). Restrito a ≤10% de qualquer tela. Nunca roxo, nunca azul-elétrico, nunca neon.
- **Cores da logo** (`--logo-orange`, `--logo-cream`): só a logo usa. O laranja dela é um pouco mais vermelho que o Sinal Ember e não entra na interface. O desenho mora em `components/maib-logo.tsx`: 120px de largura no mínimo, sempre piscando, nunca com "MAIB" escrito em outra fonte ao lado.

### Neutral

- **Carvão Quente** (`[a resolver — quase-preto com leve chroma quente]`): fundo base. Tintado na direção da marca, jamais `#000` puro.
- **Papel** (`[a resolver — off-white quente]`): texto de corpo e títulos. Jamais `#fff` puro.
- **Cinzas intermediários** (`[a resolver — rampa quente]`): texto secundário, bordas, divisores (dashed, herança daviaviss).

### Named Rules

**A Regra do Mono Quente.** O acento cromático ocupa ≤10% de qualquer tela e vive
só na família quente. A raridade é o ponto: quando tudo é sinal, nada é. Contraste
e peso fazem o trabalho pesado; a cor só aponta.

**A Regra da Luz, Não do Glow.** Ênfase e profundidade vêm de luminosidade (mais
claro = mais perto/ativo), nunca de brilho emissivo, halo ou sombra colorida. Se
parece que está aceso por dentro, está errado.

## 3. Typography

**Display / Headings:** Chivo (OFL, variável 100–900), peso 600–700, tracking apertado
**Body:** Chivo, peso regular, para leitura longa
**Label / Mono / Código / ⌘+K:** Martian Mono (OFL, variável 100–800)

**Character:** uma grotesca firme e sem maneirismo faz o trabalho de ler; um mono
largo, de instrumento, entra como sinal técnico, não como fantasia de terminal. Não
há terceira fonte: o display nasce de contraste brutal de peso e tamanho dentro da
grotesca, não de uma família decorativa. O par saiu de amostras lado a lado no
lugar da Geist (default do scaffold); a Chivo segura o tracking apertado dos
títulos sem colar as palavras.

**Métrica a lembrar:** a Martian Mono é 17% mais larga que uma mono comum (avanço
0.70em) e tem x-height alta (0.60). Texto mono longo quebra antes. Bloco de código
usa `text-xs`: com essa x-height, 12px parece uma mono comum em 14px e cabe ~68
colunas na coluna do post. O eixo `wdth` (75–112.5) estreitaria sem trocar de fonte,
mas fica fora: deixaria o arquivo pré-carregado 63% maior (23,5 → 38,5 KB). Os
glifos ▸ → ⌘ ↗ ↵ não estão no subset `latin` servido e vêm da fonte do sistema.

### Hierarchy

- **Display** (peso alto, `clamp()` generoso, line-height ~1): heros e marcos. Contraste de peso ≥1.25 entre passos.
- **Headline / Title**: seções e títulos de post.
- **Body** (peso regular): corpo. 65–75 caracteres por linha: no post, `max-w-measure` (token `--container-measure`, 34rem) dá 63–68 de média e nenhuma linha acima de 75. Medida em rem, não em `ch`: o `ch` mede o "0" da Chivo, um quarto mais largo que a letra média, e o `70ch` antigo passava de 80. Line-height folgado no dark quente (luz no escuro pede +0.05–0.1).
- **Label / Mono** (mono, tracking levemente aberto, caixa alta curta): metadados, kbd, código inline, comandos da ⌘+K.

### Named Rules

**A Regra dos Dois Registros.** Grotesca pra ler, mono pra sinalizar. O mono nunca
carrega corpo longo de blog (cansa, briga com a leitura AAA); a grotesca nunca
finge ser código. Cada uma no seu trabalho.

## 4. Elevation

Plano por padrão. O motion é "uma entrada + responsivo", não interface levitando:
superfícies descansam no plano, sem sombra decorativa, sem cards flutuando. A
profundidade é tonal (camadas de carvão), não projetada.

Há **uma** exceção, e só uma: o vidro da paleta **⌘+K**, frosted matte, flutuando
sobre a página com a metáfora Spotlight/Raycast. É o único lugar onde há blur e
profundidade real, porque é o único lugar com conteúdo atrás pra refratar.

### Named Rules

**A Regra do Plano com Uma Exceção de Vidro.** Superfícies são planas em repouso. O
único vidro do sistema é a ⌘+K; o vidro nunca toca o corpo do blog (blur atrás de
texto destrói o contraste AAA) e nunca vira material de card fixo. Glassmorphism
como default é proibido.

## 5. Components

_Modo seed: ainda não há biblioteca de componentes (só `LocaleSwitcher`, que é
plumbing de i18n). Toolkit travado: shadcn/ui sobre Tailwind v4. Quando os
primitivos existirem, re-rodar `/impeccable document` em scan mode preenche esta
seção e gera o sidecar._

**Componente-assinatura a construir: a paleta ⌘+K** (`cmdk`). Frosted matte sobre a
página, item ativo marcado pelo Sinal Ember, mono nos comandos. É o momento de
vanguarda do sistema e o único vidro. Tratar como peça de identidade, não como
busca genérica.

**Bloco "Trabalhar com a MAIB"** (`components/maib-block.tsx`). Fecho da home e do
About: a pessoa puxa, a oferta fecha quieta embaixo. Rótulo mono `▸` como as outras
seções e o mesmo `<dl>` dos valores do About (termo à esquerda, hairline tracejada
entre as linhas). "O que faz" é prosa, na grotesca; "Contato" é dado, no mono: email
por extenso no `mailto` e LinkedIn em nova aba. Sem card, sem botão de CTA, sem
formulário.

**Coluna de leitura.** Home, About, Experiência, Projetos, blog e post usam a mesma
coluna (`Container size="sm"`), então a borda esquerda não pula de uma rota pra
outra. No post, o texto corre na medida e o que é caixa (código, figura, citação)
ocupa a coluna inteira; o sumário (`xl`) fica fora dela, à direita.

**Seção** (`components/ui/section.tsx`). Todo h2 de página é o rótulo mono `▸`, quieto e
em muted. Quem faz a hierarquia é o conteúdo de dentro: nome de projeto em destaque em
`text-3xl`/`text-4xl` bold, título de lista em `text-lg`/`text-xl` semibold, corpo em
`text-base`. O `▸` marca só seção (e o ano no blog); subgrupo, como as categorias de
Tecnologias, vai sem ele.

**Coluna de datas.** Tudo que é cronológico (trajetória, Timeline, prêmios, palestras,
posts) usa a mesma grade: data em mono numa coluna de 9rem, `gap` de 2rem, conteúdo à
direita. No mobile a data sobe pra cima do título. O formato é um só, de `lib/dates.ts`:
`26 dez 2026`, `abr 2026`, `2026` (em inglês, `Dec 26, 2026`). Ano nunca se repete:
`abr → dez 2026` quando o período cabe num ano, `2025` quando começa e termina nele.

**Projeto** (`components/projects/project-card.tsx`). Aqui quem puxa é o nome, então ele
fica à esquerda e o ano à direita, na mesma linha de base, e o texto corre na coluna
inteira. Na home, o primeiro `featured` dos dados abre como manchete e os outros viram
chamadas em duas colunas que levam à âncora na `/projects`. Sem card e sem moldura.

**Header.** Do `md` pra cima, grid `1fr auto 1fr`: a logo completa à esquerda,
nav no eixo da página (o mesmo da coluna), idioma e ⌘+K à direita. Os controles
não encolhem (`w-max`): se faltar espaço, a nav sai uns px do eixo antes de qualquer
rótulo quebrar. No mobile a nav desce pra segunda linha, sem hambúrguer.

**Footer.** Quem é (nome, ofício, cidade) e as páginas do site em cima; copyright, sociais
e RSS embaixo. Serve a quem chegou direto num post e não passou pela home.

## 6. Do's and Don'ts

### Do:

- **Do** manter o acento Ember em ≤10% da tela; deixar contraste e peso carregarem o resto (A Regra do Mono Quente).
- **Do** tintar todo neutro na direção quente; jamais `#000` ou `#fff` puros.
- **Do** usar a grotesca pra ler e o mono só pra sinalizar (A Regra dos Dois Registros).
- **Do** segurar o corpo do blog em 65–75 caracteres por linha (`max-w-measure`), com line-height folgado e contraste AAA no dark quente.
- **Do** reservar uma única entrada coreografada por jornada; o resto responde (a cascata dos chips é a exceção registrada). Honrar `prefers-reduced-motion`.
- **Do** usar vidro só na ⌘+K, frosted matte, com conteúdo real atrás.
- **Do** transmitir significado sempre por cor + peso/ícone/texto, nunca por cor sozinha (daltônico-safe).

### Don't:

- **Don't** cair na **IA genérica**: neon, roxo/violeta/azul-elétrico, gradiente cyberpunk, glow, halo, "partículas de IA", dark-com-brilho. O visual "startup de IA 2023" é proibido.
- **Don't** usar **SaaS corporativo frio + stock-IA**: hero-métrica, grade de cards idênticos, imagem stock de IA (cérebro brilhante, robô, circuito azul).
- **Don't** fazer **cosplay de terminal/hacker**: chuva de Matrix, CLI falso, ">\_" decorativo, ASCII gratuito. Mono com precisão sim; fantasia não.
- **Don't** virar **dev-influencer / Linktree**: nome em gradiente, selos "building in public", grade de cards-link.
- **Don't** usar glassmorphism como default, gradient text (`background-clip: text`), side-stripe borders (`border-left` colorido > 1px), nem animar propriedades de layout.
- **Don't** deixar o vidro tocar o corpo do texto, nem pôr luz colorida atrás do vidro (vira o neon que a marca bane).
