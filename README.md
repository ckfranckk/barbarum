# Barbarum — site de apresentação

Página única, estática e em pt-BR para apresentar o **sérum fortalecedor de barba Barbarum**, projeto escolar do 3º trimestre. Todo o conteúdo vem do resumo expandido (`.docx`) e da apresentação (`.pptx`) do grupo; o site não acrescenta dados de produto.

## Como abrir

Não há build. Basta abrir `index.html` no navegador. Para servir localmente (recomendado, evita restrições de fonte no `file://`):

```powershell
cd 10-Projetos/sites/barbarum
python -m http.server 4173
# http://127.0.0.1:4173/
```

## Estrutura

```
index.html          conteúdo e SVG do frasco
styles.css          sistema visual e responsividade
script.js           menu, abas, barras, colmeia, progresso
favicon.svg         favo de mel
assets/fonts/       Fraunces + Inter (woff2 locais, subset latin/latin-ext)
assets/img/         logo, foto do produto (recorte) e ilustrações usadas
assets/source/      anexos originais, foto original e ilustrações não usadas
```

## Fontes do conteúdo

| Arquivo | Uso |
| --- | --- |
| `assets/source/resumo.docx` | Fonte primária: introdução, referencial, método, resultados, limitações, conclusão e referências |
| `assets/source/slides.pptx` | Identidade visual, sequência narrativa e slides de custo/tributos (13–15) |
| `assets/source/produto-original.png` | Foto real do frasco, cedida pelo grupo; o recorte transparente usado no hero é `assets/img/barbarum-produto.webp` |
| `assets/img/barbarum-logo.jpg` | Logo do slide 1, usada no projeto |
| `assets/img/plant-illustration.png`, `bee-illustration.png` | Ilustrações extraídas do deck |

## Dados exibidos

| Dado | Valor | Origem |
| --- | --- | --- |
| Produto | Sérum fortalecedor de barba, 100 mL | docx + slide 1 |
| pH final | 5,2 ± 0,1 (faixa fisiológica 5,0–5,5) | docx + slide 8 |
| Ativos | Mel, glicerina, jojoba, rícino, pantenol, niacinamida, biotina, alecrim, babosa | docx + slides 4–5 |
| Conservação | Fenoxietanol + etilhexilglicerina; ácido cítrico para pH | docx + slide 5 |
| Avaliação | 14 dias; 20 voluntários; escala de 1 a 5 | docx + slide 9 |
| Espalhabilidade | 4,8/5 | docx + slide 8 |
| Absorção | 4,6/5 | docx + slide 8 |
| Maciez | 4,7/5 | docx + slide 8 |
| Resíduo oleoso | Nenhum participante relatou | docx + slide 8 |
| Custo por frasco | R$ 11,19 | slides 13–15 |
| Preço simulado | R$ 20,00 | slides 13–15 |
| DAS estimado | R$ 0,90 | slides 13–15 |
| Saldo antes de outros custos | R$ 7,91 | slides 13–15 |

## Decisões e conflitos

- **14 dias e 20 voluntários.** O slide 7 diz “30 dias” e “5 voluntários”; o `.docx` e o slide 9 dizem 14 dias e 20 voluntários. O site adota 14/20, que é o dado sustentado pela fonte primária e pela conclusão do próprio deck.
- **Custo é simulação didática.** O valor de R$ 11,19 inclui o Polawax como hipótese de emulsificante e não cobre frete, mão de obra, energia, perdas, equipamentos nem análise laboratorial. A página traz as premissas e o tratamento de IBS/CBS em `<details>`.
- **“PEHG” não foi expandido.** O slide 13 abrevia o conservante; o site usa os nomes completos do `.docx` (fenoxietanol e etilhexilglicerina) em vez de equiparar a sigla.
- **Disciplinas.** O deck lista Química, Biologia, Matemática e Ciências; a página repete exatamente essas quatro áreas. A disciplina escolar única não é declarada nos documentos.
- **3º trimestre.** A informação vem do contexto do trabalho e do rodapé; não há data ou disciplina inventada.
- **Frasco.** A foto do hero é o registro real do protótipo (fundo removido, original em `assets/source/produto-original.png`). As demais ilustrações vêm do deck; nenhuma imagem gerada por IA ou de banco foi usada.
- **Números não arredondados.** Médias, pH e custos aparecem como nos documentos; a página não cria metas, comparativos ou claims clínicos.

## Sistema visual

- Cores: verde-floresta `#141C17` / `#22352B`, mel `#E3A63C` / `#F0C46E`, creme `#F7F1E3`, tinta `#1B211D`.
- Tipografia: **Fraunces** (títulos, serifada, com itálico de destaque) e **Inter** (texto), servidas localmente em `assets/fonts/`.
- Geometria hexagonal como motivo: fundo do hero, colmeia interativa e favicon.
- Seções: hero, problema, fórmula (abas de ingredientes), método, resultados, colmeia, projeto/viabilidade e conclusão.
- Movimento discreto: entrada do hero, barras de resultados, colmeia sincronizada com a lista, barra de progresso. Tudo desligado em `prefers-reduced-motion`.

## Acessibilidade e QA

- Skip link, marcos semânticos, `aria-labelledby` nas seções e alt em todas as imagens.
- Menu mobile em `role="dialog"` com `aria-modal`, foco preso, `Esc` para fechar e foco devolvido ao botão ou à seção de destino.
- Abas de ingredientes com `role="tablist"`, setas do teclado e painéis associados.
- Testado em Chrome headless nas larguras 1440, 1024, 768, 390 e 320 px: sem overflow horizontal, sem erros de console, âncoras válidas e menu/abas funcionando.

## Limitações

- O site é uma apresentação escolar: não substitui o resumo expandido nem o deck, e não deve ser lido como material de marketing ou alegação terapêutica.
- O teste sensorial tem amostra pequena e acompanhamento curto, como o próprio trabalho reconhece; a página explicita o que os resultados **não** permitem dizer.
- Custos e tributos são estimativas didáticas sujeitas a enquadramento, NCM, estado e mudanças de 2027.
