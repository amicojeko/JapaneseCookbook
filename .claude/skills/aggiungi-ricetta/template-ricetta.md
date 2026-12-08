---
title: NomeRomanji                        # es. Dashi, Oyakodon — romanji del nome giapponese (H1, menu, card)
seo_title: "Nome: ricetta di cosa è in italiano"   # OBBLIGATORIO — solo <title>/og:title, max 55 caratteri
nome_giapponese: 漢字                       # OPZIONALE — kanji/kana confermati dall'utente, sotto l'H1
sidebar_custom_props:
  subtitle: Sottotitolo breve in italiano  # OBBLIGATORIO — es. "Il brodo base giapponese"
description: "Ricetta di …"                 # 120-155 caratteri, con «ricetta»: snippet e OG description
slug: /ricette/nome-ricetta                 # OBBLIGATORIO — assoluto, derivato dal titolo
image: /img/ricette/nome-ricetta.jpg        # OBBLIGATORIO — master; il resto lo genera husky
ingredients:                                # OBBLIGATORIO — collega alle pagine ingrediente
  - ingrediente uno
  - ingrediente due
  - ingrediente tre
tags:                                       # OBBLIGATORIO — riusa i tag esistenti quando puoi
  - tag1                                    # tag degli ingredienti (mirin, shoyu, miso…)
  - tag2
  - pollo                                   # RACCOLTA ingrediente principale: pesce, pollo, maiale, manzo, carne, verdure, tofu, uova (solo se protagonista)
  - secondi                                 # RACCOLTA portata: antipasti, primi, secondi, contorni, dolci (nessuna per riso bianco, onigiri, zuppe, tsukemono, bevande, preparazioni di base)
  - yoshoku                                 # RACCOLTA stile: vegan, vegetarian, yoshoku, chuka (solo se pertinente)
also_in: [aemono]                           # OPZIONALE — cartella di una seconda categoria per tecnica; altrimenti cancella la riga
recipeYield: 2 persone                      # opzionale ma consigliato (scaling dosi MCP)
---
<!-- Il file va nella cartella della categoria per tecnica (gohanmono, yakimono, agemono…),
     che deve esistere in src/data/recipe-categories.json. Le pagine raccolta si riempiono SOLO
     dai tag RACCOLTA qui sopra: vedi il punto 6 di SKILL.md. -->

Paragrafo introduttivo: cos'e' il piatto, da dove viene, perche' vale la pena farlo, quanto e'
semplice, come si conserva. 2-5 frasi. Cita qui, con link interni, le ricette collegate (es. la
[zuppa di miso](/ricette/...)) se ha senso. Nessun heading prima di questo paragrafo.

<ImageComponent />

## Ingredienti per 2 persone

- quantita' metrica di [ingrediente uno](/ingredienti/ingrediente-uno)
- quantita' metrica di [ingrediente due](/ingredienti/ingrediente-due)
- quantita' metrica di ingrediente senza pagina (lascia testo semplice, niente link morto)

<!-- Verifica ogni slug su build/sitemap.xml: gli slug NON coincidono col path cartelle.
     Il titolo deve INIZIARE con "Ingredienti"; le dosi nel titolo vanno bene.
     Ingredienti divisi per parte della ricetta: sottotitoli ### DENTRO questa sezione,
     ognuno con il suo ELENCO (niente prosa né tabelle, o restano fuori dallo schema Recipe):
### Per il brodo
- 600 ml di [dashi](/ricette/dashi)
### Per la salsa
- 2 cucchiai di [salsa di soia](/ingredienti/shoyu)
-->


## Attrezzature necessarie

<!-- Sezione opzionale: includila solo se serve un attrezzo particolare. -->

- attrezzo eventuale (es. padellina monoporzione, termometro)

## Preparazione

Procedimento fedele al testo dell'utente, un passaggio per paragrafo.

:::note
Informazione di contesto o dettaglio importante (es. qualita' dell'acqua, riposo, temperatura).
:::

Altro passaggio del procedimento.

:::warning
Errore da evitare / rischio (es. "non deve bollire", "non strizzare"). Usala dove c'e' un rischio reale.
:::

Passaggio finale.

:::tip
Trucco, riutilizzo o alternativa (es. seconda preparazione, come riciclare gli scarti, variante vegana
con [link interno](/ricette/...)).
:::

<!-- Procedimento diviso in fasi: sottotitoli ### DENTRO "## Preparazione" (ognuno diventa
     uno step dello schema Recipe con il titolo come nome):
### Il brodo
...
### Servizio
...
     NON usare "## Servizio" / "## Assemblaggio" accanto a "## Preparazione": restano fuori
     dallo schema. Un ## a parte solo per una ricetta davvero alternativa (Ichiban / Niban
     dashi), e solo se presente nel contenuto. Altrimenti rimuovi questo blocco. -->

## Video

<!-- SEZIONE OPZIONALE: includila SOLO se l'utente ha fornito almeno un videoId.
     Se non te lo ha dato, cancella tutta questa sezione. -->

<YouTubeVideo videoId="ID_FORNITO_DALL_UTENTE" />

<!-- Piu' video con ruoli diversi: mettili sotto ### con etichetta, come nel dashi:
### Prima preparazione
<YouTubeVideo videoId="..." />
### Seconda preparazione
<YouTubeVideo videoId="..." />
-->

<!-- FIRMA OPZIONALE: aggiungila come ULTIMA riga SOLO se l'utente ha chiesto di firmare.
     <chiave> = chiave autore in blog/authors.yml (Aki -> aki). Altrimenti cancella questa riga. -->

— [Aki](/blog/authors/aki)
