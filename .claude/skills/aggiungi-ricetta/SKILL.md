---
name: aggiungi-ricetta
description: Crea una nuova ricetta per paginegiappe.it partendo dal contenuto fornito dall'utente, seguendo tutte le convenzioni del progetto (frontmatter completo, immagine obbligatoria, link interni, admonition). Usala quando l'utente dice cose come "aggiungi una ricetta", "crea la ricetta per X", "facciamo la pagina del piatto Y", oppure passa direttamente il testo/procedimento di una ricetta da pubblicare.
---

# Aggiungi una ricetta a paginegiappe.it

Trasforma il contenuto di una ricetta fornito dall'utente in una pagina Markdown/MDX completa dentro `docs/ricette/`, rispettando tutte le convenzioni del progetto. Prendi come modello di riferimento di "ricetta complessa e ben fatta" `docs/ricette/preparazioni_di_base/brodi/dashi.md` e usa `template-ricetta.md` (in questa cartella) come scheletro.

**Regola d'oro:** posiziona il contenuto dell'utente il più fedelmente possibile. Aggiungi struttura (heading, admonition, link interni, ImageComponent) ma non stravolgere il testo. Se pensi serva un'edit di sostanza, proponila in chat e aspetta l'OK.


## Preferenze editoriali dell'utente

Per il sito rivedi sempre l'italiano del materiale parlato: correggi grammatica,
sintassi e colloquialismi poco adatti a una pagina scritta, preservando significato,
dosi e voce dell'autore. Usa formulazioni come "gustare fino all'ultima goccia"
al posto di "slurpare fino all'ultima goccia". Questo adattamento editoriale è
autorizzato; le modifiche di sostanza restano da proporre all'utente.
La sezione degli strumenti si chiama **Attrezzature necessarie**. Collega gli
strumenti alle pagine pertinenti del sito quando esistono, verificando gli URL
tramite sitemap o frontmatter, come per gli ingredienti. Le dosi e le correzioni
fornite successivamente dall'utente prevalgono sull'estrazione dal video. Se sono
note le porzioni, dichiarale nell'intestazione Ingredienti e in `recipeYield`.

## Cosa raccogliere prima di scrivere

Prima di generare il file, assicurati di avere queste cose. Se manca qualcosa di **bloccante**, chiedila e fermati.

1. **Contenuto della ricetta** (ingredienti + procedimento). Bloccante: senza non si scrive.

2. **Immagine (OBBLIGATORIA).** Ogni ricetta deve avere un'immagine.
   - Cercala **prima** tra i file non committati/non tracciati: `git status --short` e guarda in `static/img/ricette/`. Spesso l'immagine master (`nome.jpg`) è già lì, appena aggiunta.
   - Se non la trovi, **chiedila all'utente** ("Mi passi l'immagine per la ricetta?") e fermati finché non te la mette lui. Non inventare un path e non usare un placeholder.
   - Nel frontmatter va il path del master: `image: /img/ricette/<slug-o-nome>.jpg`. Le varianti responsive (`-320w`/`-640w`… `.webp`/`.jpg`) le genera l'hook husky in fase di commit — non le crei tu.

3. **Video YouTube (opzionale).** Molte ricette hanno uno o più video.
   - **Chiedi sempre all'utente l'ID (o gli ID) del video** ("Hai un video YouTube per questa ricetta? Se sì passami l'ID").
   - Se l'utente **non** te lo dà, **non** aggiungere la sezione `## Video`. Non cercarlo tu su YouTube, non inventarlo.

4. **Titolo (romanji) e sottotitolo.** Il `title:` deve **richiamare una ricetta giapponese nota**: usa la versione **romanji** del nome del piatto (es. `Oyakodon`, `Tonjiru`, `Dashi`), non la traduzione italiana. Per un piatto-fusione o una variante, aggancialo alla ricetta canonica più vicina invece di inventare un nome descrittivo (es. un tofu freddo caricato con natto e kimchi → `Hiyayakko con Natto e Kimchi`, non `Tofu, natto, kimchi e ponzu`). Il `sidebar_custom_props.subtitle` **spiega in poche parole di che si tratta** in italiano (es. `Tofu freddo con natto, kimchi e ponzu`); la traduzione/descrizione più estesa va nel `description:`.

   **Titolo per Google: `seo_title` (OBBLIGATORIO) e `nome_giapponese`.** Il `title` resta il nome originale (H1, menu, card, breadcrumb). Il `seo_title` va **solo** in `<title>`/`og:title` ed è scritto con le parole che gli italiani cercano. Regole:
   - Struttura `[nome che la gente cerca]: ricetta [cosa è, in italiano]`, es. `Tantanmen: ricetta del ramen piccante al sesamo`. Se il nome giapponese non lo cerca nessuno, apri con la descrizione italiana e metti il nome tra parentesi: `Zucca giapponese stufata (kabocha no nimono): ricetta`.
   - Massimo **55 caratteri** (il sito aggiunge « · Pagine Giappe»). «ricetta» una volta sola, niente elenchi di parole chiave né maiuscole su ogni parola, niente cliché da ristorante.
   - Parole italiane reali: zucca giapponese, ravioli giapponesi, uova al vapore, spaghetti di grano saraceno, noodles, zuppa, stufato, sottaceti. «Fatto in casa», «facile», «veloce» solo dove è vero, variando le formule.
   - `nome_giapponese`: il nome in kanji/kana (es. `担々麺`), mostrato sotto l'H1 insieme al subtitle. **Proponilo all'utente e fattelo confermare**; se non sei sicuro della grafia lascialo fuori e diglielo.
   - `description`: 120–155 caratteri, contiene «ricetta», dice cos'è il piatto, l'ingrediente principale e cosa lo rende speciale.

5. **Categoria.** Scegli la sottocartella sotto `docs/ricette/` in base alla **tecnica di cottura** (tassonomia giapponese): `gohanmono` (riso: donburi, onigiri, takikomi gohan), `shirumono` (zuppe), `yakimono` (griglia, piastra, padella con glassa), `itamemono` (saltati in padella), `nimono` (stufati nel dashi), `mushimono` (vapore), `agemono` (fritti), `aemono` (conditi a freddo: ohitashi, sunomono, insalate), `nabemono` (hot pot), `menrui` (noodles), `tsukemono` (sottaceti e conserve), `okashi` (dolci), `nomimono` (bevande), `preparazioni_di_base/{brodi,salse,condimenti,sushi_and_sashimi}`. Se la ricetta sta bene in due categorie, mettila nella principale e aggiungi `also_in: [<altra cartella>]` nel frontmatter. Se serve una categoria che non ha ancora una cartella (`namamono` per sashimi/tataki, `sushimono`, `osake`), creala con il suo `index.md` sul modello delle altre e aggiungila a `src/data/recipe-categories.json`: una cartella che non è lì lascia la ricetta senza categoria, e la build non se ne accorge. Se la cartella ha `draft: true` nel suo `index.md` (oggi `nabemono`) e la ricetta che pubblichi è la prima non in bozza, togli il flag. In dubbio, chiedi all'utente.
6. **Tag di raccolta (OBBLIGATORIO valutarli).** Le pagine raccolta si riempiono **solo** dai tag: una ricetta senza il tag giusto non compare in Pesce, Primi, Vegane… e nessun controllo lo segnala. Per ogni ricetta decidi esplicitamente queste tre famiglie:
   - **Ingrediente principale** (pagine Per ingrediente): `pesce` (anche molluschi e frutti di mare), `pollo`, `maiale`, `manzo`, `carne` (carne trita o mista; con pollo/maiale/manzo non serve), `verdure` (quando le verdure sono protagoniste), `tofu`, `uova`. Solo se è davvero il protagonista: il tonno in scatola in un onigiri non fa di una ricetta un piatto di pesce.
   - **Portata** (pagine Per portata, un adattamento all'italiana): `antipasti` (stuzzichini da izakaya, piatti freddi da aprire il pasto), `primi` (donburi, riso cotto coi condimenti come il takikomi gohan, noodles), `secondi` (piatto principale di pesce, carne, uova o tofu: lo shusai), `contorni` (piccoli piatti di verdure: i fukusai), `dolci` (okashi e wagashi). Più di una se serve (il kara-age è `antipasti` e `secondi`). **Restano senza portata**, per coerenza con quelle già pubblicate: riso bianco, onigiri, zuppe (shirumono), tsukemono, bevande e preparazioni di base.
   - **Stile** (pagine Per stile): `vegan` (niente prodotti animali, dashi compreso: se usa katsuobushi non è vegana), `vegetarian` (senza carne né pesce ma con uova, latticini o miele; una ricetta vegana può non averlo), `yoshoku` (cucina occidentale alla giapponese: cotolette, hamburg, curry, potetosarada), `chuka` (cucina cinese alla giapponese: gyoza, tantanmen, mabo).

   Quando presenti la ricetta all'utente, **elenca le raccolte in cui comparirà** (es. "Pesce, Secondi") e quelle in cui volutamente no, così può correggere prima del commit.

7. **Firma (opzionale).** Se l'utente ti chiede di **firmare** la ricetta (es. "firmala Aki", "mettici la firma di Aki come sugli udon"), aggiungi la firma dell'autore come **ultima riga** del corpo (vedi sotto). Se non te lo chiede, non firmare.

## Firma dell'autore

Quando l'utente chiede di firmare la ricetta, chiudi il corpo — **dopo ogni altra sezione, `## Video` compresa** — con una riga em-dash + link alla pagina autore:

```markdown
— [Aki](/blog/authors/aki)
```

- Il testo del link è il **nome** dell'autore; l'URL è `/blog/authors/<chiave>`, dove `<chiave>` è la chiave dell'autore in [`blog/authors.yml`](../../../blog/authors.yml) (per Aki: `aki` → `/blog/authors/aki`). Verifica la chiave lì, non inventarla.
- È lo stesso formato usato in fondo a `docs/ricette/menrui/udon_fatti_in_casa.md` (la ricetta di riferimento per la firma).
- Separala dal resto con una riga vuota; nessun heading sopra.

## Frontmatter (sempre completo)

```yaml
---
title: Oyakodon                         # romanji del nome giapponese (H1, menu, card)
seo_title: "Oyakodon: ricetta del riso con pollo e uova"   # OBBLIGATORIO: solo <title>/og:title, max 55 caratteri
nome_giapponese: 親子丼                 # kanji/kana, confermato dall'utente; omettilo se incerto
sidebar_custom_props:
  subtitle: Riso con pollo e uova       # OBBLIGATORIO: sottotitolo breve in italiano
description: "Ricetta dell'oyakodon: riso con pollo, cipolla e uova cotti nel dashi con salsa di soia e mirin. La «carbonara giapponese», facile e veloce."   # 120-155 caratteri, con «ricetta»
slug: /ricette/oyakodon                 # significativo, derivato dal titolo
image: /img/ricette/oyakodon.jpg        # OBBLIGATORIO
ingredients:                            # OBBLIGATORIO: collega la ricetta agli ingredienti
  - cipolla bianca
  - cosce di pollo
  - dashi
  - mirin
tags:                                   # OBBLIGATORIO
  - mirin
  - rice
recipeYield: 1 persona                  # opzionale ma consigliato (abilita lo scaling dosi via MCP)
---
```

Regole sul frontmatter:
- **`sidebar_custom_props.subtitle`**: sempre presente. È il sottotitolo che compare in sidebar e nelle card.
- **`slug`**: sempre assoluto, forma `/ricette/<slug>`, derivato dal titolo (romanji, minuscolo, con underscore se serve — guarda gli slug esistenti). Deve essere significativo, **non** ricalcare per forza il path delle cartelle.
- **`ingredients`** e **`tags`**: sempre presenti. Servono a collegare la ricetta alle pagine ingrediente (`IngredientRecipeList`) e ai tag. Elenca gli ingredienti in italiano; i tag pescali tra quelli già usati quando possibile.

## Struttura del corpo (in quest'ordine)

1. **Paragrafo introduttivo** — 2-5 frasi che raccontano cos'è il piatto, da dove viene, perché farlo. Come nel dashi. Niente heading prima di questo.
2. **`<ImageComponent />`** — subito dopo l'intro, senza props (legge `image` dal frontmatter e renderizza l'hero). Registrato globalmente, nessun import.
3. **`## Ingredienti`** (o `## Ingredienti per 2 persone`) — **elenco puntato** con le quantità in **sistema metrico**. Se gli ingredienti sono divisi per parte della ricetta, usa sottotitoli `###` **dentro** la sezione (`### Per il brodo`, `### Per la salsa`), ognuno col suo elenco. Metti i **link interni** sugli ingredienti che hanno una pagina (vedi sotto).
4. **`## Attrezzature necessarie`** — solo se rilevante (es. padellina monoporzione per l'oyakodon).
5. **`## Preparazione`** — il procedimento, fedele al testo dell'utente. Se è diviso in fasi, usa sottotitoli `###` **dentro** la sezione (`### Il brodo`, `### La tare`, `### Servizio`).
6. **Varianti / sotto-preparazioni** — se la ricetta ne ha: una fase del procedimento va come `###` sotto `## Preparazione`; solo una ricetta davvero alternativa (come Ichiban/Niban dashi) può stare in un `##` a parte, sapendo che resta fuori dallo schema. Solo se presenti nel contenuto.
7. **`## Video`** — **solo se** l'utente ha fornito almeno un ID. Un `<YouTubeVideo videoId="..." />` per video; se ce ne sono più con ruoli diversi, mettili sotto `###` con etichetta (come nel dashi).
8. **Firma** — **solo se** l'utente l'ha chiesta. Ultima riga in assoluto: `— [Nome](/blog/authors/<chiave>)` (vedi "Firma dell'autore").

## Struttura e schema Recipe (OBBLIGATORIO)

Lo schema JSON-LD `Recipe` (rich result di Google) viene generato dal prebuild (`scripts/generate-recipe-data.js`) leggendo **i titoli** del corpo. Una ricetta scritta fuori da queste regole viene pubblicata lo stesso, ma senza ingredienti o istruzioni nello schema:

- **Ingredienti**: il titolo `##` deve **iniziare** con «Ingredienti». Le dosi nel titolo vanno bene («Ingredienti per due persone»): se il frontmatter non ha `recipeYield`, diventano il `recipeYield`. Gli ingredienti devono essere **voci di elenco** (`- …`, anche `1. …`), sia nella sezione sia nei suoi `###`. Niente prosa né tabelle: quello che non è in un elenco non entra nello schema. Le note vanno in un'admonition o in un paragrafo, accanto all'elenco.
- **Preparazione**: il titolo `##` è esattamente «Preparazione». Ogni `###` al suo interno diventa uno step dello schema col titolo come nome: dai alle fasi titoli brevi e chiari («La tare», «Cottura dei noodles»). L'eventuale testo prima del primo `###` è lo step «Preparazione».
- **Le fasi stanno sotto `## Preparazione`, non accanto.** Un `## Servizio` o `## Assemblaggio` allo stesso livello di `## Preparazione` resta **fuori** dallo schema: scrivilo come `### Servizio` dentro la Preparazione.
- `## Attrezzature necessarie` e `## Video` restano `##` a sé, fuori da Ingredienti e Preparazione.
- Una sezione «chiude» quando arriva un titolo dello stesso livello o di livello superiore: non mettere un `##` estraneo in mezzo tra `## Ingredienti` e i suoi `###`.

Se qualcosa resta fuori, `npm run build` stampa un avviso **`⚠️  Schema Recipe incompleto — docs/ricette/…: …`** con il motivo. L'avviso vale per le pagine con `ingredients` nel frontmatter, cioè tutte quelle create con questa skill.

## Link interni (OBBLIGATORIO, vedi CLAUDE.md)

Sia nel testo che nella lista ingredienti, collega **sempre** ingredienti e altre ricette citate alle loro pagine interne.

- Dentro liste/testo Markdown puoi usare la sintassi `[testo](/percorso)`: es. `[dashi](/ricette/dashi)`, `[mirin](/ingredienti/mirin)`, `[salsa di soia](/ingredienti/shoyu)`, `[negi](/ingredienti/negi)`.
- **Non inventare le URL.** Ricava lo slug corretto dal `build/sitemap.xml` (`grep <parola> build/sitemap.xml` → prendi il `<loc>`, togli `https://paginegiappe.it`). Se il sitemap è stale/assente, leggi il `slug:` dal frontmatter della pagina di destinazione. Attenzione: lo slug spesso **non** coincide col path delle cartelle (es. il dashi è a `/ricette/dashi`).
- Per gli ingredienti, la pagina è tipicamente `/ingredienti/<nome>`; verifica in `docs/ingredienti/` che esista. Se un ingrediente citato **non** ha ancora una pagina, lascialo come testo semplice (niente link morto).
- Nota di CLAUDE.md: dentro `.md`/`.mdx` per link SPA interni si può anche usare `<Link to="/path">` (import `@docusaurus/Link`); la sintassi Markdown `[](…)` è comunque accettata negli elenchi come fanno le ricette esistenti. I link esterni restano `<a target="_blank" rel="noopener noreferrer">`.

## Admonition (usale quando servono)

Usa i callout di Docusaurus per i consigli e gli avvertimenti, come nel dashi:
- `:::note` — informazioni di contesto / dettagli importanti (es. qualità dell'acqua).
- `:::tip` — trucchi, riutilizzi, alternative (es. fare il niban dashi, il furikake, la versione vegana).
- Inserisci ogni suggerimento subito dopo il passaggio a cui si riferisce. Se riguarda operazioni diverse, usa riquadri separati invece di raccoglierli tutti in fondo.
- `:::warning` — errori da evitare (es. "non deve bollire", "non strizzare il katsuobushi").

Non forzarle: mettile solo dove il contenuto lo giustifica, ma quando c'è un rischio o un consiglio chiave, usale.

## Dopo aver scritto il file

1. **Verifica gli slug dei link** contro `build/sitemap.xml` (o i frontmatter di destinazione).
2. **`npm run build`** — obbligatorio (via WSL: `wsl.exe -d ubuntu-20.04 -- bash -c "cd … && npm run build"`). Il prebuild rigenera `src/data/recipe-data.ts`, `ingredient-recipes.ts` e `paginegiappe-knowledge.json`, altrimenti la ricetta non compare in home, nelle card ingrediente né nell'export AI. I file `src/data/*.ts` rigenerati vanno **nello stesso commit** della ricetta.
   - Dopo la build controlla in `src/data/recipe-data.ts` che la voce della ricetta in `RECIPE_INDEX` abbia `categoryId` valorizzato (non `null`) e i tag di raccolta che hai scelto.
   - **Schema Recipe**: nell'output della build non deve esserci nessun `⚠️  Schema Recipe incompleto` per il file nuovo. Se c'è, sistema la struttura (vedi «Struttura e schema Recipe») senza cambiare il testo dell'utente e rilancia la build. Poi controlla la voce della ricetta in `RECIPE_DATA` (stesso file): `recipeIngredient` deve contenere tutti gli ingredienti, compresi quelli dei `###`; `instructionSteps` deve avere uno step per fase; `recipeYield` deve essere valorizzato se le porzioni sono note.
   - Se ottieni `npm: command not found`, node è gestito da nvm e non è sul PATH della shell non interattiva. Anteponi il bin di node 20: `bash -c 'export PATH="/home/jeko/.nvm/versions/node/v20.19.5/bin:$PATH"; cd /home/jeko/Workspace/JapaneseCookbook && npm run build'`.
3. **Avvia sempre il dev server per l'anteprima.** Dopo la build, avvia il server con `preview_start` usando la configurazione `docusaurus` di `.claude/launch.json` (porta 3000; non lanciare `npm start` da Bash). Apri la pagina della ricetta e dai all'utente il link cliccabile, ad esempio `http://localhost:3000/ricette/<slug>/`.
4. **Spegni il server quando l'utente ha finito.** Lascialo acceso mentre l'utente rivede la pagina e chiede correzioni (l'hot-reload le mostra subito). Quando ti dice che ha finito ("ho fatto", "ok, va bene", "committa"…), fermalo con `preview_stop`.
5. **Controlla il conteggio ricette nella descrizione della home.** `docs/index.md` ha nel `description:` un numero arrotondato («100+ ricette…»). Conta le ricette pubblicate (`docs/ricette/**` con `ingredients:`, escluse quelle con `draft: true`; al 2026-12-09 sono 103) e, se hai superato la soglia (o il numero scritto è rimasto indietro), aggiorna il «N+» al multiplo di 10 inferiore. Cerca anche altri «N+ ricette» con `grep -rn "+ ricette" docs src static/llms.txt`.
6. Ricorda all'utente che l'immagine master, al commit, farà scattare l'hook husky che genera le varianti responsive.
7. Non committare a meno che l'utente non lo chieda.

## Checklist finale

- [ ] `title` = romanji del nome giapponese
- [ ] `seo_title` presente, ≤ 55 caratteri, con «ricetta» una volta
- [ ] `nome_giapponese` confermato dall'utente (o omesso se incerto)
- [ ] `description` di 120–155 caratteri con «ricetta»
- [ ] `sidebar_custom_props.subtitle` presente
- [ ] `slug` significativo, assoluto, derivato dal titolo
- [ ] `image` presente e il master esiste in `static/img/ricette/`
- [ ] `ingredients` e `tags` popolati
- [ ] Cartella = categoria per tecnica presente in `src/data/recipe-categories.json`; `also_in` se sta bene anche in un'altra
- [ ] Tag di raccolta valutati: ingrediente principale, portata (o volutamente nessuna), stile; raccolte elencate all'utente
- [ ] Intro → `<ImageComponent />` → Ingredienti → Preparazione → (Varianti) → (Video)
- [ ] Ingredienti in elenchi (anche nei `###`), fasi della preparazione come `###` **dentro** `## Preparazione`
- [ ] Build senza `⚠️  Schema Recipe incompleto`; in `RECIPE_DATA` ingredienti e step completi
- [ ] Numero «N+ ricette» in `docs/index.md` ancora corretto
- [ ] Link interni su ingredienti/ricette citati, slug verificati sul sitemap
- [ ] `:::note` / `:::tip` / `:::warning` dove servono
- [ ] Sezione `## Video` **solo** se l'utente ha dato l'ID
- [ ] Firma `— [Nome](/blog/authors/<chiave>)` in ultima riga **solo** se l'utente l'ha chiesta
- [ ] `npm run build` eseguito
- [ ] Dev server avviato e link di anteprima dato all'utente; server spento quando l'utente ha finito
