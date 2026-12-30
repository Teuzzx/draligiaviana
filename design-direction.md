# Direção visual — Clínica de Estética Lígia Viana

> Consulta de referências e catálogo: **29/12/2026**.
> `websearch` estava indisponível (HTTP 402); a pesquisa foi feita por `webfetch` direto nas URLs abaixo. As referências listadas foram abertas nesta data. Aesop e Crème de la Mer falharam no fetch e **não** foram usados.

## Decisão

**Principal: Biennale Yellow (HyperFrames) adaptado a “Ouro sobre Blush”** — bege rosado quase branco, ouro e tinta café, com display geométrico em negrito (Sora) no lugar da serifa itálica —, com uma camada autoral **Contorno Dourado** (linhas orgânicas animadas em canvas). **Secundário: Cartesian**, do qual emprestamos apenas o respiro, as réguas finas e a calma editorial.

Por que é o certo: o Biennale Yellow dá a base editorial (pergaminho, ouro, linhas de 1px) e o **Contorno Dourado** resolve o fundo animado como assinatura própria. Depois do feedback do cliente (29/12/2026), a base foi clareada para um bege rosado quase branco, a serifa itálica saiu de cena e entrou a **Sora** em peso 700 com acentos apenas em cor (sem itálico), e as fotos ganharam cantos arredondados. O Cartesian continua só para segurar o luxo silencioso e impedir que o ouro vire excesso.

### Brief decodificado

- **O que é**: site institucional de conversão para clínica de estética avançada, one-page com âncoras.
- **Negócio**: procedimentos faciais e corporais em Picos — PI; a promessa é realçar a beleza com naturalidade e cuidado individual.
- **Público**: mulheres de Picos e região que decidem pelo WhatsApp; já consomem estética, beleza e conteúdo de autocuidado no Instagram.
- **Tom**: editorial, caloroso, preciso e premium — não frio, não clínico-hospitalar, não “spa genérico”.
- **Restrições**: React 18 + Vite + TypeScript + Tailwind v4; sem bibliotecas novas; foto real da Dra. Lígia em `public/images/dra-ligia-viana.jpg`; fundo em `<canvas>` Vanilla JS; acessibilidade AA e `prefers-reduced-motion`; performance em 390/768/1440.
- **O que evitar**: hero centralizado com frases vagas, cartões brancos idênticos, vidro/blur em tudo, gradiente roxo/azul, sombras difusas sem função. O bege rosado claro é decisão explícita do cliente — o que impede a página de virar “clínica genérica” é o conjunto: Sora 700, ouro pontuando, canvas autoral, galeria escura e foto real.
- **Sucesso**: o visitante entende em 5 segundos quem é a Dra. Lígia, o que é feito, vê prova real e clica em “Agendar avaliação” no WhatsApp.

## Alternativas e por que perderam

Pesos: público 25% · posicionamento 20% · conteúdo 15% · assinatura 15% · motion 10% · acessibilidade 10% · custo 5%. Mantive os pesos padrão da skill porque o projeto depende de confiança (público/posicionamento) e de uma assinatura memorável, mas com custo baixo.

| Critério (peso) | Biennale Yellow + Contorno Dourado | Cartesian | Capsule | Editorial manifesto (OMR-like) |
| --- | --- | --- | --- | --- |
| Público (25%) | 5 | 5 | 4 | 4 |
| Posicionamento (20%) | 5 | 4 | 3 | 4 |
| Conteúdo (15%) | 4 | 4 | 4 | 3 |
| Assinatura (15%) | 5 | 2 | 3 | 3 |
| Motion (10%) | 4 | 2 | 3 | 4 |
| Acessibilidade (10%) | 4 | 5 | 4 | 3 |
| Custo (5%) | 4 | 5 | 4 | 3 |
| **Total ponderado** | **4,60** | **3,90** | **3,55** | **3,55** |

- **Escolhido**: Biennale Yellow adaptado a Ouro sobre Blush (papel `#FAF2EE`, blush `#F4E4DD`, tinta café `#2B1B10`, ouro `#D4AF37`/`#C5A059`, Sora 600/700 + Geist, hairline rules, fotos com raio de 24px) + Contorno Dourado. Trade-off: assumo o custo de um canvas próprio e de um sistema de reveal bidirecional; em troca, a página ganha assinatura que nenhum concorrente local tem.
- **Secundário**: Cartesian — só o respiro, a régua de 1px e a calma. Não usamos a paleta taupe nem o vazio radical.
- **Capsule perdeu**: a linguagem de pílula/candy e Bodoni puxa para lifestyle doce; o dourado e o café ficariam deslocados.
- **Editorial manifesto perdeu**: o contraste dark/copper funciona para uma marca de perfume, mas para uma clínica de Picos pesa e reduz a percepção de acolhimento.

## DNA visual

- **Paleta “Ouro sobre Blush”** (atualizada em 29/12/2026):
  - `#FAF2EE` — papel principal: bege rosado quase branco (fundo do `html`), com halos radiais de blush `rgba(233,190,176,.5)` e `rgba(244,214,203,.56)`.
  - `#F4E4DD` — blush de apoio (máscaras de imagem enquanto carregam, fundo do menu mobile, hover suave).
  - `#FFFCF9` — marfim rosado para cartões, textos sobre escuro e superfícies de leitura.
  - `#2B1B10` — tinta café profunda para texto, seção de Resultados e rodapé.
  - `#3D2818` — café secundário para hover e fundo de controles no escuro.
  - `#6B554A` — texto de apoio sobre papel/blush (6,28:1 no papel; 5,62:1 no blush; AA).
  - `#6B4A0E` — ouro-tinta para rótulos, links e acentos textuais sobre claro (7,28:1 no papel; 6,51:1 no blush).
  - `#D4AF37` — ouro principal (botões, linhas do canvas, detalhes); texto café sobre ele = 7,88:1.
  - `#C5A059` — ouro-bronze (segunda cor das linhas do canvas, gradientes e hover; texto sobre café = 6,75:1).
  - `#E9C977` — ouro suave para acentos e texto sobre fundo escuro (10,33:1 no café).
  - `#E7CEC4` — régua/linha rosada de 1px; `rgba(255,252,249,.16)` em superfícies escuras.
- **Tipografia** (atualizada em 29/12/2026):
  - Display: **Sora** (600 e 700, self-hosted via `@fontsource/sora`, licença OFL). Geométrica, larga, de peso alto, sem itálico em lugar nenhum; 1–2 palavras-chave por título recebem apenas **cor** de acento (ouro-tinta no claro, ouro suave no escuro). Nunca em caixa alta.
  - Texto/UI: **Geist** (300/400/500/600/700). Rótulos em caixa alta, 0,66rem, tracking 0,18–0,28em.
  - Escala: hero `clamp(2,3rem, 4rem)` / linha 1,04 / tracking −0,042em; seções `2,5rem → 3,2rem → 3,8rem` / linha 1,06 / tracking −0,038em; títulos de card 1,4–1,7rem (Sora 600); corpo 1rem–1,125rem / linha 1,7–1,8.
  - **Substituição da fonte do specimen**: a imagem enviada pelo cliente mostra a fonte “Stella” (Inksun Studio / Handpik, 2026). Não foi encontrada distribuição pública com licença verificável — não houve download de fonte pirata. A **Sora** foi a mais próxima entre 13 candidatas Google Fonts renderizadas lado a lado (geométrica, larga, “a” de dois andares, peso alto). Se o cliente tiver o arquivo/licença da Stella, basta trocar `--font-display` e os imports em `src/main.tsx`.
- **Grid e espaçamento**: container máximo 1320px, gutter 20px (mobile) / 32px (desktop); grade de 12 colunas no desktop; seções com 80px (mobile) a 112px (desktop) de respiro vertical. Muito espaço negativo; nada de blocos colados.
- **Bordas, raios e sombras**: **fotos sempre arredondadas** — token `--radius-photo: 1.5rem` (24px) em `.img-mask`, `.media-mat` (raio externo 30px, interno 24px) e `.result-stage`; moldura do hero com raio 32px e foto interna 21px, moldura deslocada acompanhando o raio. Badge sobre a foto do hero em pílula; cartão do Sobre com raio 16px. Cartões editoriais (avaliações) seguem retos para contrastar com as fotos; botões e chips em pílula (999px); réguas de 1px em ouro/linha rosada; sombras só em elementos flutuantes (header, CTA flutuante) e sempre direcionais e discretas. Sem glow difuso.
- **Iconografia e imagem**: ícones lineares de traço 1,8 herdados do projeto; nenhum ícone aleatório novo. Foto real da Dra. Lígia em destaque no hero com proporção original (~4:5), moldura fina deslocada e halo solar; reutilizada no Sobre com recorte mais fechado. Fotos de procedimentos com `object-fit: cover` dentro da moldura arredondada; galeria de Resultados em palco 3:2 com `object-fit: cover` (verificado slide a slide: nenhum corte compromete antes/depois ou área tratada) — sem tarjas e com os quatro cantos arredondados em todos os slides. Sem banco de imagens genérico.
- **Motion**:
  - **Fundo Contorno Dourado**: `<canvas>` fixo, `z-index:-1`, 12 linhas no desktop / 10 no tablet / 8 no mobile; 8–14 linhas curvas contínuas, espaçamento assimétrico, 1–1,5px, `#D4AF37` e `#C5A059` com alfa 0,08–0,18, fade nas bordas, ondas senoidais compostas com ciclo de 45–90s. `prefers-reduced-motion` desenha um quadro estático; pausa com aba oculta.
  - **Scroll bidirecional**: todo reveal re-arma ao sair do viewport e entra de novo na descida **e** na subida. A direção do movimento segue o scroll: descendo, o bloco sobe de baixo (+y → 0); subindo, desce de cima (−y → 0). Headlines entram palavra a palavra na mesma lógica; imagens revelam por máscara vertical na direção do scroll. Duração 700–950ms, `cubic-bezier(0.22, 1, 0.36, 1)`; stagger 50–90ms.
  - **Header fixo**: barra full-width fixa no topo com blur leve, fio dourado e linha de progresso de leitura de 2px; estado `scrolled` intensifica o fundo e a sombra. Link ativo acompanha a seção visível.
  - **Parallax**: só no retrato do hero (deslocamento máximo ~21px, via CSS var e rAF), desligado em reduced motion.
  - **Hover**: 250–350ms; setas giram/deslocam 2px; imagens fazem zoom de 1,01 → 1,045. Nada de animação contínua além do canvas e do fio de “role”.
  - **Reduced motion**: canvas estático, reveals e palavras já visíveis, sem parallax, sem autoplay de carrossel, scroll instantâneo.
- **Componentes-assinatura**:
  - **Contorno Dourado**: linhas orgânicas douradas que atravessam todas as seções claras, com fade nas bordas — o único efeito “espalhado” pela página.
  - **Header fixo editorial** com monograma LV em anel duplo, navegação com sublinhado dourado e fio de progresso.
  - **Botão-pílula dourado** com seta em círculo café; fotos em molduras arredondadas com passe marfim e fio dourado; numeração em Sora 600 (tabular) com losango dourado; títulos em Sora 700 com acento apenas de cor.

## Referências

- **URL**: https://hyperframes.studio/design
  - **Fonte**: HyperFrames Design (catálogo atualizado em 29/12/2026; 12 frames listados na página).
  - **O que extrair**: a lista de frames e o vocabulário de cada um; Biennale Yellow, Capsule e Cartesian são os candidatos do brief.
  - **O que NÃO copiar**: a função de vídeo 16:9, o chrome de editor e o tom de “template” — aqui o frame vira sistema de interface.
- **URL**: https://hyperframes.studio/design/biennale-yellow
  - **Fonte**: HyperFrames.
  - **O que extrair**: pergaminho quente + explosão solar, display robusto, tinta escura, linhas de 1px. É a base cromática e estrutural (o display serifado original foi trocado por Sora a pedido do cliente).
  - **O que NÃO copiar**: o azul índigo e o amarelo literal; trocamos por blush claro, café e ouro.
  - **Data**: 29/12/2026.
- **URL**: https://hyperframes.studio/design/cartesian
  - **Fonte**: HyperFrames.
  - **O que extrair**: espaço em branco como material, poucas linhas muito bem colocadas, calma.
  - **O que NÃO copiar**: a paleta taupe e a economia de conteúdo; a página precisa converter e informar.
  - **Data**: 29/12/2026.
- **URL**: https://hyperframes.studio/design/capsule
  - **Fonte**: HyperFrames.
  - **O que extrair**: somente a ideia de pílula como linguagem de CTA e a serifa editorial com fotografia.
  - **O que NÃO copiar**: paleta candy, Bodoni e o excesso de formas arredondadas.
  - **Data**: 29/12/2026.
- **URL**: https://augustinusbader.com/
  - **Fonte**: Augustinus Bader (skincare de luxo; página acessada em en-uk).
  - **O que extrair**: alternância de blocos editoriais com imagem grande, texto de autoridade e prova (prêmios/ciência) sem parecer catálogo; ritmo calmo entre conteúdo e produto.
  - **O que NÃO copiar**: a densidade de e-commerce, os carrosséis de produto e a estética farmacêutica fria.
  - **Data**: 29/12/2026.
- **URL**: https://www.laprairie.com/en-us/
  - **Fonte**: La Prairie (skincare de luxo suíço).
  - **O que extrair**: hierarquia de marca de luxo, taxonomia de cuidados organizada por categoria, uso de nomes editoriais curtos e navegação discreta.
  - **O que NÃO copiar**: a frieza azul/prateada e o excesso de linhas de produto; a Lígia Viana é calorosa e pessoal.
  - **Data**: 29/12/2026.
- **URL**: https://omrbeauty.com/
  - **Fonte**: OMR Beauty (beleza/autoral).
  - **O que extrair**: coragem de manifesto no hero (“Beyond the ordinary”), imagem em destaque e navegação enxuta; personalidade sem virar blog.
  - **O que NÃO copiar**: o dark/copper dominante, o tom de perfume e a escassez de informação clínica.
  - **Data**: 29/12/2026.
- **URL**: https://www.cartier.com/en-us/
  - **Fonte**: Cartier (joalheria — **fora da categoria de clínica de estética**).
  - **O que extrair**: ouro como pontuação e não como fundo inteiro; respiro de boutique; marca no topo com serviço (“Find a Boutique”) próximo da decisão; imagens tratadas como objetos editoriais.
  - **O que NÃO copiar**: o vermelho/vinho da marca, o layout de vitrine de produtos e a solenidade de joalheria.
  - **Data**: 29/12/2026.
- **URL**: https://tympanus.net/codrops/2022/06/08/how-to-animate-svg-shapes-on-scroll/
  - **Fonte**: Codrops (motion/interação — fora da categoria).
  - **O que extrair**: o princípio de formas orgânicas dirigidas pelo scroll (morph de path e clip-path em imagens) e a ideia de que a animação pode dar toque orgânico sem WebGL.
  - **O que NÃO copiar**: a dependência de GSAP/Lenis e o morph dramático de separadores; aqui tudo é Vanilla JS, canvas e menos é mais.
  - **Data**: 29/12/2026.

## O que NÃO copiar

- O azul índigo e o amarelo literal do Biennale Yellow; o taupe do Cartesian; o candy/Bodoni do Capsule.
- O dark/copper e o hero-manifesto do OMR; o vermelho e a vitrine de joias da Cartier; o e-commerce e a frieza da Augustinus Bader/La Prairie.
- GSAP, Lenis ou qualquer biblioteca de animação do tutorial da Codrops. O canvas é escrito à mão.
- Gradientes roxo/azul, glassmorphism em cartões, sombras difusas sem função, cards brancos idênticos, ícones decorativos aleatórios.
- Copiar texto, fotos ou números de qualquer referência. Todos os dados da página continuam vindo de `src/data/site.ts`.

## Anti-genérico

1. **Clínica de estética genérica**: creme rosado + rosa queimado + cartões brancos iguais + foto de banco de imagens. Aqui: bege rosado quase branco (escolha explícita do cliente), café profundo, ouro, Sora 700, canvas autoral e a foto real da Dra. Lígia.
2. **Hero centralizado com duas frases vagas**: o hero é editorial assimétrico (texto + retrato em coluna), com prova real (5,0 no Google / 156 avaliações), CTA dourado e microcopy de localização/horário.
3. **Efeito de IA**: gradiente roxo/azul, glass em tudo, ícones aleatórios, animação sem propósito. Aqui só existe uma assinatura (Contorno Dourado); o resto é disciplina tipográfica (Sora 600/700 + Geist), régua e espaço.

## Critérios de aceite

Verificado em 29/12/2026 no build de produção (`npm run build` + `npm run preview` em `localhost:4173`, Playwright/Chromium). Screenshots em `.validation/final-*.png`.

- [x] Foto `public/images/dra-ligia-viana.jpg` visível no hero (proporção preservada, rosto não cortado) e no Sobre com recorte intencional; ambas com cantos arredondados (hero: moldura 32px / foto 21px; Sobre: 24px).
- [x] Ordem narrativa: Hero → Sobre → Procedimentos faciais → Resultados → Corpo → Avaliações → Como funciona → FAQ → Contato (9 seções com id confirmadas no DOM).
- [x] Header `position: fixed` no topo em todos os breakpoints (85px em desktop, 73px em mobile), com CTA, nav ativa via `aria-current="location"`, menu mobile funcional e fio de progresso. Em 1024px: marca termina em 234px, nav 305–755px, CTA 827–992px — sem colisão.
- [x] Paleta “Ouro sobre Blush” (`#FAF2EE` / `#F4E4DD` / `#FFFCF9` / `#2B1B10` / `#D4AF37` / `#C5A059`) aplicada de forma consistente; `html` = `rgb(250,242,238)`, `body` transparente para o canvas; nenhum resquício de `rose`/`clay`/`#F1D7AC`/`#FFF6E6`.
- [x] Tipografia: Sora 600/700 carregadas (só os dois pesos), Geist no corpo; **0 elementos com `font-style: italic/oblique`**; títulos em Sora 700 com acento apenas de cor (`.sw-accent`); specimen “Stella” não usada por falta de licença pública verificável (substituída por Sora, OFL).
- [x] Cantos arredondados em todas as fotos: `.img-mask` 24px, `.media-mat` 30px/24px, `.hero__frame` 32px, `.hero__photo` 21px, `.result-stage` 24px (medido no DOM).
- [x] Resultados: palco 3:2 com `object-fit: cover` em todos os 6 slides (verificado slide a slide — nenhum corte compromete antes/depois), índice com os 6 procedimentos, legenda sincronizada, contador, setas, teclado (ArrowRight/Left) e swipe.
- [x] Canvas fixo `inset:0; width:100%; height:100%; z-index:-1; pointer-events:none`; 12 linhas no desktop / 10 em 768 / 8 em 390, 1–1,5px, `#D4AF37`/`#C5A059`, alfa 0,08–0,18, fade nas bordas; pausa com aba oculta (verificado: estático com `document.hidden = true`, volta a animar ao retornar); estático em `prefers-reduced-motion`.
- [x] Reveals (texto, palavras e imagens) re-disparam ao rolar para baixo **e** para cima, com direção coerente (`is-in` + `data-dir="down|up"` em Reveal, SplitWords e ImageFrame verificados em ciclo desce→sobe→desce); `prefers-reduced-motion` mostra tudo imediatamente (0 reveals/palavras/máscaras pendentes).
- [x] Contraste AA: ink/papel 15,00; mute/papel 6,28; gold-ink/papel 7,28; mute/blush 5,62; gold-ink/blush 6,51; ivory/ink 16,22; gold-soft/ink 10,33; gold-bronze/ink 6,75; ink/gold 7,88. Foco visível (outline 2px `#6B4A0E`), skip link é o primeiro Tab, menu mobile com foco no primeiro link, Esc devolve foco ao botão e aplica `inert` em main/footer.
- [x] Sem overflow horizontal em 360, 390, 768, 1024 e 1440 (`scrollWidth - clientWidth = 0` em todos); sem erros de console nem requisições falhas no build de produção; sem lorem ipsum.
- [x] `npm run build` passa (tsc + vite, 54 módulos, CSS 57,42 kB / JS 196,43 kB); screenshots finais em 1440, 1024, 768 e 390; rolagem para baixo/cima testada no navegador; autoplay do carrossel desligado em `prefers-reduced-motion` e setas seguem manuais.
