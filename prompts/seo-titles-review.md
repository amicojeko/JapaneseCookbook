# Revisione titoli SEO delle ricette

Proposte per la Fase 2 e 3 del piano «titoli SEO senza snaturare il sito» (branch `seo-titles`).
**Stato:** le proposte per ricette e categorie sono state approvate e applicate ai front matter. Restano da approvare solo i titoli delle regioni dei negozi (in fondo).

## Come rivedere

- Correggi direttamente le righe di questo file (seo_title, nome_giapponese, description, subtitle): dopo il tuo ok applico ai front matter esattamente quello che c'è scritto qui.
- Per lasciare un campo vuoto scrivi `—`. Per tenere la description attuale scrivi `invariata`.
- **seo_title** va solo in `<title>`, `og:title` e nello schema Recipe come `alternateName` (la parte prima dei due punti, se diversa dal nome). Il sito aggiunge « · Pagine Giappe» (16 caratteri).
- **nome_giapponese** compare sotto l'H1 insieme al subtitle, es. *餃子 · Ravioli giapponesi croccanti*. Dove non ero sicuro della grafia l'ho lasciato vuoto e l'ho scritto nelle note.
- **description**: riscritta solo dove era più corta di 70 caratteri o non conteneva «ricetta»; obiettivo 120–155 caratteri.
- ✅ = già applicato nel branch: i 17 titoli SEO esistenti spostati in `seo_title` (Fase 1.5) e il kanji di gyoza, misoshiru e dashi (esempi per la Fase 1).

## Priorità 1: pagine con impressioni ma titolo solo giapponese

### 1. Furikake

`docs/ricette/preparazioni_di_base/condimenti/furikake.md` · [/ricette/furikake/](https://paginegiappe.it/ricette/furikake/)

- **title** (H1, menu, card): Furikake
- **seo_title**: Furikake fatto in casa: ricetta del condimento per riso _(55 car., 71 col suffisso)_
- **nome_giapponese**: ふりかけ
- **subtitle**: Granella magica per riso
- **description attuale** (25 car.): Condimento secco per riso
- **description proposta** (140 car.): Ricetta del furikake fatto in casa con alga kombu, nori, katsuobushi e sesamo: il condimento secco giapponese da spolverare sul riso bianco.
- **note**: La pagina ingrediente /ingredienti/furikake/ resta «Furikake: cos'è e come si usa». Dopo l'ok aggiungo i link reciproci con testo descrittivo (2.6).

### 2. Mentsuyu

`docs/ricette/preparazioni_di_base/brodi/mentsuyu.md` · [/ricette/mentsuyu/](https://paginegiappe.it/ricette/mentsuyu/)

- **title** (H1, menu, card): Mentsuyu
- **seo_title**: Mentsuyu: ricetta del brodo per soba e udon _(43 car., 59 col suffisso)_
- **nome_giapponese**: めんつゆ
- **subtitle**: Il brodo per immergere soba e udon
- **description attuale** (34 car.): Il brodo per immergere soba e udon
- **description proposta** (152 car.): Ricetta della mentsuyu fatta in casa con salsa di soia, mirin, sake, kombu e katsuobushi: la base concentrata per soba, udon e somen, freddi o in brodo.

### 3. Nametake

`docs/ricette/tsukemono/nametake.md` · [/ricette/nametake/](https://paginegiappe.it/ricette/nametake/)

- **title** (H1, menu, card): Nametake
- **seo_title**: Nametake: ricetta dei funghi enoki in salsa di soia _(51 car., 67 col suffisso)_
- **nome_giapponese**: なめたけ
- **subtitle**: Funghi Enoki glassati in salsa di soia
- **description attuale** (124 car.): Una ricetta giapponese "casalinga" facilissima ed economica. Funghi Enoki cotti in salsa di soia e mirin, perfetti sul riso.
- **description proposta**: invariata

### 4. Kabocha no Nimono

`docs/ricette/nimono/kabocha_no_nimono.md` · [/ricette/kabocha-no-nimono/](https://paginegiappe.it/ricette/kabocha-no-nimono/)

- **title** (H1, menu, card): Kabocha no Nimono
- **seo_title**: Zucca giapponese stufata (kabocha no nimono): ricetta _(53 car., 69 col suffisso)_
- **nome_giapponese**: かぼちゃの煮物
- **subtitle**: Zucca giapponese stufata
- **description attuale** (66 car.): La zucca giapponese stufata, un classico contorno autunnale vegano
- **description proposta** (151 car.): Ricetta della kabocha no nimono, la zucca giapponese stufata nel dashi con salsa di soia, mirin e sake: un contorno autunnale vegano, dolce e semplice.

### 5. Tonjiru

`docs/ricette/shirumono/tonjiru.md` · [/ricette/tonjiru/](https://paginegiappe.it/ricette/tonjiru/)

- **title** (H1, menu, card): Tonjiru
- **seo_title**: Tonjiru: ricetta della zuppa di miso con maiale _(47 car., 63 col suffisso)_
- **nome_giapponese**: 豚汁
- **subtitle**: Zuppa di maiale e verdure di radice
- **description attuale** (95 car.): La zuppa giapponese più confortante, un "reset dell'anima" ricco di maiale e verdure di radice.
- **description proposta** (152 car.): Ricetta del tonjiru, la zuppa di miso giapponese con pancetta di maiale, daikon, carote, taro e konnyaku: un piatto unico invernale caldo e confortante.
- **note**: 豚汁 si legge sia tonjiru sia butajiru.

### 6. Takikomi Gohan

`docs/ricette/gohanmono/takikomi_gohan.md` · [/ricette/takikomi_gohan/](https://paginegiappe.it/ricette/takikomi_gohan/)

- **title** (H1, menu, card): Takikomi Gohan
- **seo_title**: Takikomi gohan: ricetta del riso misto giapponese _(49 car., 65 col suffisso)_
- **nome_giapponese**: 炊き込みご飯
- **subtitle**: Riso misto svuotafrigo
- **description attuale** (86 car.): Takikomi Gohan (Riso misto) 炊き込みご飯 - Riso svuotafrigo cotto direttamente nella risiera
- **description proposta** (150 car.): Ricetta del takikomi gohan, il riso giapponese cotto nel cuociriso insieme a pollo, shiitake, carote e dashi: un piatto svuotafrigo facile e saporito.
- **note**: Il piano proponeva «riso con verdure», ma questa versione ha pollo e tonno: ho scelto «riso misto», che è anche il sottotitolo.

### 7. Udon con Burro e Salsa di Soia

`docs/ricette/menrui/udon_burro_e_shoyu.md` · [/ricette/udon_burro_e_shoyu/](https://paginegiappe.it/ricette/udon_burro_e_shoyu/)

- **title** (H1, menu, card): Udon con Burro e Salsa di Soia
- **seo_title**: Udon con burro e salsa di soia: ricetta facile _(46 car., 62 col suffisso)_
- **nome_giapponese**: バター醤油うどん
- **subtitle**: Comfort food semplice giapponese
- **description attuale** (83 car.): Il comfort food perfetto, l'equivalente giapponese del nostro "burro e parmigiano".
- **description proposta** (151 car.): Ricetta degli udon con burro e salsa di soia, katsuobushi e nori: il comfort food giapponese più semplice, l'equivalente del nostro burro e parmigiano.

### 8. Unagi di melanzane

`docs/ricette/yakimono/unagi-di-melanzane.md` · [/ricette/unagi_di_melanzane/](https://paginegiappe.it/ricette/unagi_di_melanzane/)

- **title** (H1, menu, card): Unagi di melanzane
- **seo_title**: Unagi di melanzane: ricetta vegana della finta anguilla _(55 car., 71 col suffisso)_
- **nome_giapponese**: なすの蒲焼き
- **subtitle**: La melanzana che voleva essere un'anguilla
- **description attuale** (112 car.): La Melanzana che voleva essere un'Anguilla! Una ricetta vegana così buona che la sceglierebbe anche un onnivoro.
- **description proposta**: invariata
- **note**: In Giappone il piatto si chiama nasu no kabayaki (melanzana alla maniera dell'anguilla).

## Priorità 2: ricette non ancora indicizzate da Google

### 9. Tantanmen

`docs/ricette/menrui/tantanmen.md` · [/ricette/tantanmen/](https://paginegiappe.it/ricette/tantanmen/)

- **title** (H1, menu, card): Tantanmen
- **seo_title**: Tantanmen: ricetta del ramen piccante al sesamo _(47 car., 63 col suffisso)_
- **nome_giapponese**: 担々麺
- **subtitle**: Ramen piccante al sesamo con carne di maiale
- **description attuale** (157 car.): Tantanmen: il ramen giapponese nato dal dandanmian del Sichuan, con brodo cremoso al sesamo e latte di soia, carne di maiale piccante, bok choy e cipollotto.
- **description proposta** (144 car.): Ricetta del tantanmen, il ramen giapponese nato dal dandanmian del Sichuan: brodo cremoso al sesamo e latte di soia, maiale piccante e bok choy.
- **note**: Oggi questa pagina non ha lo schema Recipe: «Ingredienti per due persone» e la preparazione divisa in sottosezioni non vengono riconosciuti dal prebuild (problema a parte).

### 10. Zaru Udon

`docs/ricette/menrui/zaru_udon.md` · [/ricette/zaru-udon/](https://paginegiappe.it/ricette/zaru-udon/)

- **title** (H1, menu, card): Zaru Udon
- **seo_title**: Zaru udon: ricetta degli udon freddi con salsa tsuyu _(52 car., 68 col suffisso)_
- **nome_giapponese**: ざるうどん
- **subtitle**: La ricetta giapponese più veloce con udon freddi
- **description attuale** (123 car.): Un primo piatto estivo e freschissimo, servito sul classico vassoio di bambù con salsa tsuyu e un tocco pungente di wasabi.
- **description proposta** (147 car.): Ricetta degli zaru udon, gli udon freddi serviti sul vassoio di bambù con salsa tsuyu, nori e wasabi: il primo piatto estivo giapponese più veloce.

### 11. Kinpira Gobo

`docs/ricette/itamemono/kinpira_gobo.md` · [/ricette/kinpira_gobo/](https://paginegiappe.it/ricette/kinpira_gobo/)

- **title** (H1, menu, card): Kinpira Gobo
- **seo_title**: Kinpira gobo: ricetta della bardana e carote saltate _(52 car., 68 col suffisso)_
- **nome_giapponese**: きんぴらごぼう
- **subtitle**: Radici e carote croccanti saltate in padella
- **description attuale** (126 car.): Un contorno tradizionale giapponese a base di bardana e carote, famoso per la sua consistenza croccante e il sapore agrodolce.
- **description proposta** (152 car.): Ricetta della kinpira gobo, bardana e carote saltate in padella con salsa di soia, mirin e sesamo: un contorno giapponese vegano, croccante e agrodolce.

### 12. Chikuzenni

`docs/ricette/nimono/chikuzenni.md` · [/ricette/chikuzenni/](https://paginegiappe.it/ricette/chikuzenni/)

- **title** (H1, menu, card): Chikuzenni
- **seo_title**: Chikuzenni: ricetta dello stufato di pollo e verdure _(52 car., 68 col suffisso)_
- **nome_giapponese**: 筑前煮
- **subtitle**: Il tradizionale stufato di pollo, radici e verdure
- **description attuale** (135 car.): Un ricco e confortante stufato della tradizione giapponese originario di Fukuoka, preparato con pollo, gobo, radice di loto e shiitake.
- **description proposta** (147 car.): Ricetta del chikuzenni, lo stufato giapponese di Fukuoka con pollo, gobo, radice di loto, konnyaku e shiitake cotti nel dashi: ricco e confortante.

### 13. Daikon no Nimono

`docs/ricette/nimono/daikon_no_nimono.md` · [/ricette/daikon-no-nimono/](https://paginegiappe.it/ricette/daikon-no-nimono/)

- **title** (H1, menu, card): Daikon no Nimono
- **seo_title**: Daikon stufato (daikon no nimono): ricetta giapponese _(53 car., 69 col suffisso)_
- **nome_giapponese**: 大根の煮物
- **subtitle**: Daikon stufato alla maniera di Yoshihiro Murata
- **description attuale** (95 car.): Una ricetta gourmet per preparare il daikon stufato, rendendolo tenero, dolce e ricco di umami.
- **description proposta**: invariata

### 14. Oshiruko

`docs/ricette/okashi/oshiruko.md` · [/ricette/oshiruko/](https://paginegiappe.it/ricette/oshiruko/)

- **title** (H1, menu, card): Oshiruko
- **seo_title**: Oshiruko: ricetta della zuppa dolce di azuki e mochi _(52 car., 68 col suffisso)_
- **nome_giapponese**: お汁粉
- **subtitle**: Zuppa dolce di fagioli azuki e mochi
- **description attuale** (119 car.): Una vera e propria zuppa dolce giapponese a base di fagioli azuki e mochi grigliati, resa celebre dall'anime One Piece.
- **description proposta** (148 car.): Ricetta dell'oshiruko, la zuppa dolce giapponese di fagioli azuki con mochi grigliati: un dolce invernale vegano, reso celebre dall'anime One Piece.
- **note**: Si scrive anche おしるこ.

### 15. Sūpu Gyōza

`docs/ricette/shirumono/supu_gyoza.md` · [/ricette/supu_gyoza/](https://paginegiappe.it/ricette/supu_gyoza/)

- **title** (H1, menu, card): Sūpu Gyōza
- **seo_title**: Gyoza in brodo (supu gyoza): ricetta della zuppa _(48 car., 64 col suffisso)_
- **nome_giapponese**: スープ餃子
- **subtitle**: Gyoza in brodo con cavolo cinese
- **description attuale** (155 car.): Sūpu Gyōza: una variante calda e confortante dei classici gyoza, cotti direttamente in un saporito brodo di dashi, soia e mirin con cavolo cinese e carote.
- **description proposta** (144 car.): Ricetta dei sūpu gyōza, i gyoza cotti direttamente in un brodo di dashi, soia e mirin con cavolo cinese e carote: una zuppa calda e confortante.

### 16. Nama Harumaki

`docs/ricette/aemono/nama_harumaki.md` · [/ricette/nama-harumaki/](https://paginegiappe.it/ricette/nama-harumaki/)

- **title** (H1, menu, card): Nama Harumaki
- **seo_title**: Nama harumaki: ricetta degli involtini in carta di riso _(55 car., 71 col suffisso)_
- **nome_giapponese**: 生春巻き
- **subtitle**: Involtini primavera giapponesi in carta di riso
- **description attuale** (100 car.): Gli involtini primavera giapponesi in carta di riso, freschi e non fritti, ripieni di pollo teriyaki
- **description proposta** (155 car.): Ricetta dei nama harumaki, gli involtini primavera giapponesi in carta di riso, freschi e non fritti, con pollo teriyaki, carote, mizuna e maionese Kewpie.

### 17. Negi Shio Remon Chikin

`docs/ricette/yakimono/negi_shio_remon_chikin.md` · [/ricette/negi-shio-remon-chikin/](https://paginegiappe.it/ricette/negi-shio-remon-chikin/)

- **title** (H1, menu, card): Negi Shio Remon Chikin
- **seo_title**: Pollo al limone e cipollotto (negi shio): ricetta _(49 car., 65 col suffisso)_
- **nome_giapponese**: ねぎ塩レモンチキン
- **subtitle**: Pollo croccante con salsa al cipollotto e limone
- **description attuale** (138 car.): Una ricetta estiva semplice e deliziosa per preparare un pollo croccante in padella, guarnito con una fresca salsa di cipollotto e limone.
- **description proposta**: invariata

### 18. Isobeyaki

`docs/ricette/yakimono/isobeyaki.md` · [/ricette/isobeyaki/](https://paginegiappe.it/ricette/isobeyaki/)

- **title** (H1, menu, card): Isobeyaki
- **seo_title**: Isobeyaki: ricetta del mochi grigliato con alga nori _(52 car., 68 col suffisso)_
- **nome_giapponese**: 磯辺焼き
- **subtitle**: Mochi grigliato con nori
- **description attuale** (84 car.): Mochi grigliato avvolto nell'alga nori, uno snack semplice e "pericolosamente" buono
- **description proposta** (151 car.): Ricetta dell'isobeyaki, il mochi grigliato spennellato di salsa di soia e avvolto nell'alga nori: uno snack giapponese vegano semplice e irresistibile.

### 19. Harami Kushi

`docs/ricette/yakimono/harami_kushi.md` · [/ricette/harami_kushi/](https://paginegiappe.it/ricette/harami_kushi/)

- **title** (H1, menu, card): Harami Kushi
- **seo_title**: Spiedini di diaframma (harami kushi): ricetta _(45 car., 61 col suffisso)_
- **nome_giapponese**: ハラミ串
- **subtitle**: Spiedini di diaframma in tre varianti
- **description attuale** (199 car.): Harami Kushi: spiedini di diaframma di manzo cotti in padella di ferro e proposti in tre sfiziose varianti (sale e pepe, marinati, teriyaki e aceto). Un secondo saporito e tenace ideale con la birra.
- **description proposta** (142 car.): Ricetta degli harami kushi, spiedini di diaframma di manzo cotti in padella di ferro in tre varianti: sale e pepe, marinati, teriyaki e aceto.

### 20. Burokkori no okaka-ae

`docs/ricette/aemono/burokkori_no_okaka-ae.md` · [/ricette/burokkori-no-okaka-ae/](https://paginegiappe.it/ricette/burokkori-no-okaka-ae/)

- **title** (H1, menu, card): Burokkori no okaka-ae
- **seo_title**: Broccoli al katsuobushi (okaka-ae): ricetta giapponese _(54 car., 70 col suffisso)_
- **nome_giapponese**: ブロッコリーのおかか和え
- **subtitle**: Insalata di broccoli croccanti al katsuobushi
- **description attuale** (108 car.): Un contorno giapponese velocissimo, dal colore brillante e ricco di umami, perfetto per esaltare i broccoli.
- **description proposta** (154 car.): Ricetta dei broccoli okaka-ae, conditi con katsuobushi, salsa di soia e sesamo: un contorno giapponese velocissimo, dal colore brillante e ricco di umami.

### 21. Takenoko e Niku Miso

`docs/ricette/itamemono/takenoko_niku_miso.md` · [/ricette/takenoko-niku-miso/](https://paginegiappe.it/ricette/takenoko-niku-miso/)

- **title** (H1, menu, card): Takenoko e Niku Miso
- **seo_title**: Germogli di bambù con carne e miso: ricetta giapponese _(54 car., 70 col suffisso)_
- **nome_giapponese**: — _(vuoto, vedi note)_
- **subtitle**: Bambù spadellato con carne e miso
- **description attuale** (112 car.): Un secondo piatto ricco e saporito a base di germogli di bambù, carne trita, zenzero e una glassa umami al miso.
- **description proposta** (155 car.): Ricetta dei germogli di bambù saltati con carne trita, zenzero e glassa al miso: un secondo giapponese di primavera, ricco e saporito, da servire col riso.
- **note**: Kanji lasciato vuoto: «たけのこの肉味噌» o «たけのこの肉味噌炒め» a seconda di come lo chiami tu.

### 22. Tamago Ankake Udon

`docs/ricette/menrui/tamago_ankake_udon.md` · [/ricette/tamago_ankake_udon/](https://paginegiappe.it/ricette/tamago_ankake_udon/)

- **title** (H1, menu, card): Tamago Ankake Udon
- **seo_title**: Udon con uovo in brodo denso (ankake): ricetta _(46 car., 62 col suffisso)_
- **nome_giapponese**: 卵あんかけうどん
- **subtitle**: Udon con brodo denso e uovo
- **description attuale** (149 car.): Tamago Ankake Udon con uovo e zenzero: una ciotola calda, corroborante e confortante, ideale quando hai il raffreddore e cerchi un pasto sostanzioso.
- **description proposta** (150 car.): Ricetta dei tamago ankake udon: brodo addensato con fecola, uovo filante e zenzero. Una ciotola calda e confortante, ideale quando hai il raffreddore.

### 23. Udon fatti in casa

`docs/ricette/menrui/udon_fatti_in_casa.md` · [/ricette/udon_fatti_in_casa/](https://paginegiappe.it/ricette/udon_fatti_in_casa/)

- **title** (H1, menu, card): Udon fatti in casa
- **seo_title**: Udon fatti in casa: ricetta dell'impasto a mano _(47 car., 63 col suffisso)_
- **nome_giapponese**: 手打ちうどん
- **subtitle**: Noodle di frumento a mano, l'impasto base
- **description attuale** (152 car.): L'impasto base degli udon — farina, sale e acqua — preparato a mano. Da qui parti per ogni piatto di udon: in brodo, freddi, saltati o immersi in salsa.
- **description proposta** (151 car.): Ricetta degli udon fatti in casa con farina, sale e acqua, impastati a mano: la base per ogni piatto di udon, in brodo, freddi, saltati o con la salsa.

### 24. Tori dashi no nyūmen

`docs/ricette/menrui/tori_dashi_no_nyumen.md` · [/ricette/tori_dashi_no_nyumen/](https://paginegiappe.it/ricette/tori_dashi_no_nyumen/)

- **title** (H1, menu, card): Tori dashi no nyūmen
- **seo_title**: Nyumen: ricetta dei somen in brodo di pollo caldo _(49 car., 65 col suffisso)_
- **nome_giapponese**: 鶏だしのにゅうめん
- **subtitle**: Somen in brodo di pollo caldo
- **description attuale** (98 car.): Somen in brodo di pollo caldo, la versione confortante e super economica di un classico giapponese
- **description proposta** (147 car.): Ricetta del nyūmen, somen in un brodo caldo di ossa di pollo, zenzero e porro: la versione confortante e super economica di un classico giapponese.

### 25. Tomato to Tsuna no Hiyashi Somen

`docs/ricette/menrui/tomato_to_tsuna_no_hiyashi_somen.md` · [/ricette/tomato-tsuna-hiyashi-somen/](https://paginegiappe.it/ricette/tomato-tsuna-hiyashi-somen/)

- **title** (H1, menu, card): Tomato to Tsuna no Hiyashi Somen
- **seo_title**: Somen freddi con tonno e pomodoro: ricetta veloce _(49 car., 65 col suffisso)_
- **nome_giapponese**: トマトとツナの冷やしそうめん
- **subtitle**: Somen freddi con tonno e pomodoro
- **description attuale** (115 car.): Una ricetta estiva semplicissima e velocissima, un mix perfetto tra i sapori mediterranei e la dispensa giapponese.
- **description proposta**: invariata

### 26. Yurin Butakoma

`docs/ricette/yakimono/yurin_butakoma.md` · [/ricette/yurin_butakoma/](https://paginegiappe.it/ricette/yurin_butakoma/)

- **title** (H1, menu, card): Yurin Butakoma
- **seo_title**: Maiale croccante caramellato (yurin butakoma): ricetta _(54 car., 70 col suffisso)_
- **nome_giapponese**: — _(vuoto, vedi note)_
- **subtitle**: Maiale croccante e caramellato in padella
- **description attuale** (221 car.): Yurin Butakoma: fettine sottilissime di maiale infecolate, saltate in padella e glassate con ponzu, salsa di soia, zucchero, aglio e sake fino a diventare croccanti e caramellate. Pronto in 5 minuti, perfetto con il riso.
- **description proposta** (150 car.): Ricetta dello yurin butakoma: fettine di maiale passate nella fecola, saltate in padella e glassate con ponzu, soia, aglio e sake. Pronto in 5 minuti.
- **note**: Kanji lasciato vuoto: probabilmente «油淋豚こま» (come 油淋鶏), ma non sono sicuro della grafia che usi.

### 27. Nira shio kombu no maze onigiri

`docs/ricette/gohanmono/nira_shio_kombu_onigiri.md` · [/ricette/nira-shio-kombu-maze-onigiri/](https://paginegiappe.it/ricette/nira-shio-kombu-maze-onigiri/)

- **title** (H1, menu, card): Nira shio kombu no maze onigiri
- **seo_title**: Maze onigiri con nira e shio kombu: ricetta _(43 car., 59 col suffisso)_
- **nome_giapponese**: ニラ塩昆布の混ぜおにぎり
- **subtitle**: Onigiri misti con erba aglina e alga kombu
- **description attuale** (120 car.): Un onigiri ricco di umami, preparato mescolando il riso caldo con erba aglina, shio kombu, katsuobushi e olio di sesamo.
- **description proposta** (148 car.): Ricetta dei maze onigiri con erba aglina (nira), shio kombu, katsuobushi e olio di sesamo mescolati al riso caldo: polpette di riso ricche di umami.

### 28. Renkon no Misoshiru

`docs/ricette/shirumono/renkon_no_misoshiru.md` · [/ricette/renkon_no_misoshiru/](https://paginegiappe.it/ricette/renkon_no_misoshiru/)

- **title** (H1, menu, card): Renkon no Misoshiru
- **seo_title**: Zuppa di miso con radice di loto: ricetta di Halloween _(54 car., 70 col suffisso)_
- **nome_giapponese**: れんこんの味噌汁
- **subtitle**: La zuppa di teschi di Halloween
- **description attuale** (133 car.): Zuppa di miso vegana con fette di radice di loto intagliate a teschio: la ricetta di Halloween spaventosamente facile, bella e buona.
- **description proposta**: invariata

### 29. Wakatake

`docs/ricette/shirumono/wakatake.md` · [/ricette/wakatake/](https://paginegiappe.it/ricette/wakatake/)

- **title** (H1, menu, card): Wakatake
- **seo_title**: Wakatake: ricetta della zuppa di bambù e wakame _(47 car., 63 col suffisso)_
- **nome_giapponese**: 若竹汁
- **subtitle**: Zuppa di bambù e alga wakame
- **description attuale** (101 car.): Una zuppa giapponese facilissima, velocissima e buonissima a base di germogli di bambù e alga wakame.
- **description proposta** (148 car.): Ricetta della zuppa wakatake, con germogli di bambù e alga wakame in un brodo dashi leggero: una zuppa giapponese di primavera facile e velocissima.
- **note**: Il nome completo è wakatake-jiru (若竹汁); il titolo può restare «Wakatake».

## Priorità 3: tutte le altre

### 30. Bieta gialla ohitashi

`docs/ricette/aemono/bieta_gialla_ohitashi.md` · [/ricette/bieta-gialla-ohitashi/](https://paginegiappe.it/ricette/bieta-gialla-ohitashi/)

- **title** (H1, menu, card): Bieta gialla ohitashi
- **seo_title**: Bietola alla giapponese (ohitashi): ricetta al dashi _(52 car., 68 col suffisso)_
- **nome_giapponese**: — _(vuoto, vedi note)_
- **subtitle**: — _(manca)_ → **proposto:** Bieta sbollentata nel dashi
- **description attuale** (61 car.): Un contorno di verdure vegano, senza grassi e ricco di storia
- **description proposta** (151 car.): Ricetta dell'ohitashi di bieta gialla, sbollentata e lasciata insaporire in dashi, mirin e salsa di soia: un contorno giapponese vegano e senza grassi.
- **note**: Manca il subtitle: proposto. Kanji vuoto: «おひたし» da solo, oppure «フダンソウのおひたし» se la bieta la chiami fudansō.

### 31. Chūka-fū tataki kyūri

`docs/ricette/aemono/chuka_tataki_kyuri.md` · [/ricette/chuka_tataki_kyuri/](https://paginegiappe.it/ricette/chuka_tataki_kyuri/)

- **title** (H1, menu, card): Chūka-fū tataki kyūri
- **seo_title**: Tataki kyuri: ricetta dei cetrioli schiacciati _(46 car., 62 col suffisso)_
- **nome_giapponese**: 中華風たたききゅうり
- **subtitle**: Cetriolo schiacciato alla cinese
- **description attuale** (128 car.): Insalata estiva di cetriolo giapponese schiacciato e marinato con salsa di soia, aceto di riso, olio di sesamo e sesamo tostato.
- **description proposta** (155 car.): Ricetta del tataki kyuri alla cinese: cetriolo schiacciato e marinato con soia, aceto di riso e olio di sesamo. Un antipasto estivo pronto in pochi minuti.

### 32. Hiyayakko

`docs/ricette/aemono/hiyayakko.md` · [/ricette/hiyayakko/](https://paginegiappe.it/ricette/hiyayakko/)

- **title** (H1, menu, card): Hiyayakko
- **seo_title**: Hiyayakko: ricetta del tofu freddo giapponese _(45 car., 61 col suffisso)_
- **nome_giapponese**: 冷奴
- **subtitle**: Tofu freddo con condimento
- **description attuale** (26 car.): Tofu freddo con condimento
- **description proposta** (151 car.): Ricetta dell'hiyayakko, il tofu morbido servito freddo con zenzero, cipollina, katsuobushi e salsa ponzu: un antipasto estivo giapponese senza cottura.

### 33. Hōrensō no ohitashi

`docs/ricette/aemono/horenso_no_ohitashi.md` · [/ricette/horenso_no_ohitashi/](https://paginegiappe.it/ricette/horenso_no_ohitashi/)

- **title** (H1, menu, card): Hōrensō no ohitashi
- **seo_title**: Horenso no ohitashi: ricetta degli spinaci giapponesi _(53 car., 69 col suffisso)_
- **nome_giapponese**: ほうれん草のおひたし
- **subtitle**: Spinaci sbollentati e marinati
- **description attuale** (108 car.): Un contorno fondamentale della cucina giapponese: spinaci sbollentati e marinati in un brodo dashi delicato.
- **description proposta** (154 car.): Ricetta dell'ohitashi di spinaci, sbollentati e marinati in un dashi delicato con salsa di soia e mirin: un contorno fondamentale della cucina giapponese.

### 34. Mugen Pīman

`docs/ricette/aemono/mugen_piiman.md` · [/ricette/mugen-piiman/](https://paginegiappe.it/ricette/mugen-piiman/)

- **title** (H1, menu, card): Mugen Pīman
- **seo_title**: Mugen piiman: ricetta dei friggitelli al microonde _(50 car., 66 col suffisso)_
- **nome_giapponese**: 無限ピーマン
- **subtitle**: Peperoncini verdi veloci al microonde
- **description attuale** (127 car.): Una ricetta estiva veloce e senza fornelli per preparare i peperoncini verdi in stile giapponese, perfetti da gustare sul riso.
- **description proposta**: invariata
- **note**: La ricetta usa i friggitelli: li ho messi nel titolo perché sono la parola che si cerca in Italia.

### 35. Okura no shōga-jōyu ae

`docs/ricette/aemono/okura_no_shoga-joyu_ae.md` · [/ricette/okura-no-shoga-joyu-ae/](https://paginegiappe.it/ricette/okura-no-shoga-joyu-ae/)

- **title** (H1, menu, card): Okura no shōga-jōyu ae
- **seo_title**: Okra alla giapponese: ricetta con zenzero e soia _(48 car., 64 col suffisso)_
- **nome_giapponese**: オクラの生姜醤油和え
- **subtitle**: L'okra sbollentata con zenzero e soia
- **description attuale** (128 car.): Un contorno giapponese velocissimo e salutare a base di okra, condita con una semplice e gustosa salsa di soia e zenzero fresco.
- **description proposta** (144 car.): Ricetta dell'okra alla giapponese, sbollentata e condita con salsa di soia e zenzero fresco: un contorno vegano velocissimo, leggero e salutare.

### 36. Potetosarada

`docs/ricette/aemono/potetosarada.md` · [/ricette/potetosarada/](https://paginegiappe.it/ricette/potetosarada/)

- **title** (H1, menu, card): Potetosarada
- **seo_title**: Insalata di patate giapponese (potetosarada): ricetta _(53 car., 69 col suffisso)_
- **nome_giapponese**: ポテトサラダ
- **subtitle**: Insalata di patate giapponese
- **description attuale** (18 car.): Insalata di patate
- **description proposta** (148 car.): Ricetta della potetosarada, l'insalata di patate giapponese con cetriolo, carote, cipolla e maionese Kewpie: cremosa, perfetta per bento e contorni.

### 37. Sunomono di Cetrioli e Wakame (con variante al Polpo)

`docs/ricette/aemono/sunomono.md` · [/ricette/sunomono/](https://paginegiappe.it/ricette/sunomono/)

- **title** (H1, menu, card): Sunomono di Cetrioli e Wakame (con variante al Polpo)
- **seo_title**: Sunomono: ricetta dell'insalata di cetrioli e wakame _(52 car., 68 col suffisso)_
- **nome_giapponese**: 酢の物
- **subtitle**: Insalatine giapponesi rinfrescanti
- **description attuale** (76 car.): Insalatine giapponesi con condimento a base di aceto, perfette per l'estate.
- **description proposta** (155 car.): Ricetta del sunomono, l'insalata giapponese di cetrioli e alga wakame condita con aceto per sushi, anche nella variante con polpo: fresca, leggera, estiva.

### 38. Hiyayakko con Natto e Kimchi

`docs/ricette/aemono/tofu_natto_kimchi_ponzu.md` · [/ricette/tofu-natto-kimchi-ponzu/](https://paginegiappe.it/ricette/tofu-natto-kimchi-ponzu/)

- **title** (H1, menu, card): Hiyayakko con Natto e Kimchi
- **seo_title**: Hiyayakko con natto e kimchi: ricetta del tofu freddo _(53 car., 69 col suffisso)_
- **nome_giapponese**: 納豆キムチ冷奴
- **subtitle**: Tofu freddo con natto, kimchi e ponzu
- **description attuale** (128 car.): Tofu freddo caricato con natto, kimchi e salsa ponzu — un accostamento apparentemente caotico che regala un sapore sorprendente.
- **description proposta** (155 car.): Ricetta del tofu freddo con natto, kimchi e salsa ponzu: un hiyayakko senza cottura, dall'accostamento caotico solo in apparenza e dal sapore sorprendente.

### 39. Yamitsuki Kyabesu

`docs/ricette/aemono/yamitsuki_kyabesu.md` · [/ricette/yamitsuki_kyabesu/](https://paginegiappe.it/ricette/yamitsuki_kyabesu/)

- **title** (H1, menu, card): Yamitsuki Kyabesu
- **seo_title**: Yamitsuki kyabesu: ricetta del cavolo crudo condito _(51 car., 67 col suffisso)_
- **nome_giapponese**: やみつきキャベツ
- **subtitle**: Il cavolo che ti crea dipendenza
- **description attuale** (28 car.): Il cavolo che te da la rota!
- **description proposta** (150 car.): Ricetta della yamitsuki kyabesu, cavolo cappuccio crudo condito con olio di sesamo, sale e sesamo: un antipasto giapponese vegano che crea dipendenza.

### 40. Chicken Nanban

`docs/ricette/agemono/chicken_nanban.md` · [/ricette/chicken-nanban/](https://paginegiappe.it/ricette/chicken-nanban/)

- **title** (H1, menu, card): Chicken Nanban
- **seo_title**: Chicken nanban: ricetta del pollo fritto con tartara _(52 car., 68 col suffisso)_
- **nome_giapponese**: チキン南蛮
- **subtitle**: Pollo fritto di Miyazaki con salsa agrodolce e tartara
- **description attuale** (93 car.): Chicken Nanban, il pollo fritto di Miyazaki immerso nel Nanban-zu e servito con salsa tartara
- **description proposta** (154 car.): Ricetta del chicken nanban, il pollo fritto di Miyazaki passato nell'uovo, immerso nella salsa agrodolce nanban-zu e servito con salsa tartara giapponese.

### 41. Enoki Tatsuta-age

`docs/ricette/agemono/enoki_tatsuta-age.md` · [/ricette/enoki-tatsuta-age/](https://paginegiappe.it/ricette/enoki-tatsuta-age/)

- **title** (H1, menu, card): Enoki Tatsuta-age
- **seo_title**: Funghi enoki fritti (tatsuta-age): ricetta giapponese _(53 car., 69 col suffisso)_
- **nome_giapponese**: えのきの竜田揚げ
- **subtitle**: Funghi enoki fritti croccanti
- **description attuale** (71 car.): Funghi enoki croccanti e saporiti, il contorno perfetto "ladro di riso"
- **description proposta** (144 car.): Ricetta degli enoki tatsuta-age, funghi enoki marinati con aglio e zenzero, passati nella fecola e fritti: croccanti, saporiti, «ladri di riso».

### 42. Kara-Age

`docs/ricette/agemono/kara-age.md` · [/ricette/kara-age/](https://paginegiappe.it/ricette/kara-age/)

- **title** (H1, menu, card): Kara-Age
- **seo_title**: Kara-age: ricetta del pollo fritto giapponese _(45 car., 61 col suffisso)_ ✅ già applicato (Fase 1.5)
- **nome_giapponese**: 唐揚げ
- **subtitle**: Il pollo fritto giapponese
- **description attuale** (144 car.): Ricetta del kara-age, il pollo fritto giapponese con coscia e sottocoscia disossata: marinatura, panatura e frittura per un risultato croccante.
- **description proposta**: invariata
- **note**: Spesso anche から揚げ.

### 43. Riso giapponese in pentola

`docs/ricette/gohanmono/gohan.md` · [/ricette/riso-giapponese-in-pentola/](https://paginegiappe.it/ricette/riso-giapponese-in-pentola/)

- **title** (H1, menu, card): Riso giapponese in pentola
- **seo_title**: Come cuocere il riso giapponese in pentola: ricetta _(51 car., 67 col suffisso)_
- **nome_giapponese**: ご飯
- **subtitle**: La cottura del riso sul fornello
- **description attuale** (119 car.): Come cuocere il riso giapponese in pentola: una tecnica che richiede attenzione e precisione per un risultato perfetto.
- **description proposta** (150 car.): Come cuocere il riso giapponese in pentola sul fornello, senza cuociriso: la ricetta passo passo, con dosi di acqua e tempi per un risultato perfetto.

### 44. Gyudon

`docs/ricette/gohanmono/gyudon.md` · [/ricette/gyudon/](https://paginegiappe.it/ricette/gyudon/)

- **title** (H1, menu, card): Gyudon
- **seo_title**: Gyudon: ricetta del riso con manzo e cipolla _(44 car., 60 col suffisso)_
- **nome_giapponese**: 牛丼
- **subtitle**: Riso con manzo e cipolla
- **description attuale** (47 car.): La ciotola di riso con carne di manzo e cipolla
- **description proposta** (155 car.): Ricetta del gyudon, la ciotola di riso giapponese con manzo e cipolla cotti in dashi, salsa di soia, mirin e sake, servita con lo zenzero rosso beni shoga.

### 45. Hamburger Don

`docs/ricette/gohanmono/hamburger_don.md` · [/ricette/hamburger-donburi/](https://paginegiappe.it/ricette/hamburger-donburi/)

- **title** (H1, menu, card): Hamburger Don
- **seo_title**: Hamburger don: ricetta del donburi con carne e uova _(51 car., 67 col suffisso)_
- **nome_giapponese**: — _(vuoto, vedi note)_
- **subtitle**: Riso con carne e uova
- **description attuale** (72 car.): Una ciotola di riso (donburi) facile e veloce con carne macinata e uova.
- **description proposta** (145 car.): Ricetta dell'hamburger don, una ciotola di riso con carne macinata, uova e salsa al ketchup e Worcestershire: un donburi yoshoku facile e veloce.
- **note**: Kanji vuoto: «ハンバーグ丼» se nella ricetta la carne è una vera hambāgu (polpettone), altrimenti un altro nome.

### 46. Onigiri al Tonno e Maionese

`docs/ricette/gohanmono/onigiri.md` · [/ricette/onigiri/](https://paginegiappe.it/ricette/onigiri/)

- **title** (H1, menu, card): Onigiri al Tonno e Maionese
- **seo_title**: Onigiri: ricetta con tonno e maionese _(37 car., 53 col suffisso)_ ✅ già applicato (Fase 1.5)
- **nome_giapponese**: ツナマヨおにぎり
- **subtitle**: Polpette di riso ripiene
- **description attuale** (136 car.): Ricetta degli onigiri, le polpette di riso giapponesi: come modellarli, avvolgerli nel nori e farcirli con tonno e maionese (tsunamayo).
- **description proposta**: invariata

### 47. Onigiri Kimchi e Asiago

`docs/ricette/gohanmono/onigiri_kimchi_asiago.md` · [/ricette/onigiri-kimchi-asiago/](https://paginegiappe.it/ricette/onigiri-kimchi-asiago/)

- **title** (H1, menu, card): Onigiri Kimchi e Asiago
- **seo_title**: Onigiri con kimchi e asiago: ricetta in padella _(47 car., 63 col suffisso)_
- **nome_giapponese**: — _(vuoto, vedi note)_
- **subtitle**: Onigiri fusion croccanti in padella
- **description attuale** (90 car.): Una golosa contaminazione nippo-coreana-italiana per un onigiri croccante e saporitissimo.
- **description proposta** (155 car.): Ricetta degli onigiri con kimchi e formaggio asiago, rosolati in padella finché diventano croccanti: una contaminazione nippo-coreana-italiana golosissima.
- **note**: Piatto fusion, senza un nome giapponese: kanji lasciato vuoto.

### 48. Onigiri ai Sakura Ebi

`docs/ricette/gohanmono/onigiri_sakura_ebi.md` · [/ricette/onigiri-sakura-ebi/](https://paginegiappe.it/ricette/onigiri-sakura-ebi/)

- **title** (H1, menu, card): Onigiri ai Sakura Ebi
- **seo_title**: Onigiri ai sakura ebi: ricetta con gamberetti essiccati _(55 car., 71 col suffisso)_
- **nome_giapponese**: 桜えびの混ぜおにぎり
- **subtitle**: Onigiri con microgamberetti rosa e shiso
- **description attuale** (133 car.): Una ricetta deliziosa per preparare i "maze onigiri" con Sakura Ebi (microgamberetti rosa), erba cipollina, sesamo e alga shio kombu.
- **description proposta**: invariata

### 49. Oyakodon

`docs/ricette/gohanmono/oyakodon.md` · [/ricette/oyakodon/](https://paginegiappe.it/ricette/oyakodon/)

- **title** (H1, menu, card): Oyakodon
- **seo_title**: Oyakodon: ricetta del riso con pollo e uova _(43 car., 59 col suffisso)_
- **nome_giapponese**: 親子丼
- **subtitle**: Riso con pollo e uova
- **description attuale** (37 car.): L'Oyakodon e' la carbonara giapponese
- **description proposta** (140 car.): Ricetta dell'oyakodon: riso con pollo, cipolla e uova cotti nel dashi con salsa di soia e mirin. La «carbonara giapponese», facile e veloce.

### 50. Soboro Don

`docs/ricette/gohanmono/soborodon.md` · [/ricette/soboro-don/](https://paginegiappe.it/ricette/soboro-don/)

- **title** (H1, menu, card): Soboro Don
- **seo_title**: Soboro don: ricetta del riso con pollo macinato e uova _(54 car., 70 col suffisso)_
- **nome_giapponese**: そぼろ丼
- **subtitle**: Uova e pollo macinato su una ciotola di riso
- **description attuale** (125 car.): La colorata e sfiziosa ciotola di riso giapponese a base di pollo e uova strapazzate, perfetta per un pasto ricco di proteine
- **description proposta** (154 car.): Ricetta del soboro don, la ciotola di riso giapponese con pollo macinato allo zenzero, uova strapazzate e piselli: colorata, sfiziosa e ricca di proteine.

### 51. Takenoko Gohan

`docs/ricette/gohanmono/takenoko_gohan.md` · [/ricette/takenoko_gohan/](https://paginegiappe.it/ricette/takenoko_gohan/)

- **title** (H1, menu, card): Takenoko Gohan
- **seo_title**: Takenoko gohan: ricetta del riso con germogli di bambù _(54 car., 70 col suffisso)_
- **nome_giapponese**: たけのこご飯
- **subtitle**: Riso con germogli di bambù
- **description attuale** (107 car.): Un classico primaverile: riso condito (Takikomi Gohan) cotto con germogli di bambù, aburaage e brodo dashi.
- **description proposta** (145 car.): Ricetta del takenoko gohan, il riso giapponese di primavera cotto con germogli di bambù, aburaage e dashi, profumato con le foglioline di kinome.

### 52. Takenoko to Aburaage no Takikomi Gohan

`docs/ricette/gohanmono/takenoko_to_aburaage_takikomi_gohan.md` · [/ricette/takenoko_to_aburaage_no_takikomi_gohan/](https://paginegiappe.it/ricette/takenoko_to_aburaage_no_takikomi_gohan/)

- **title** (H1, menu, card): Takenoko to Aburaage no Takikomi Gohan
- **seo_title**: Takikomi gohan con bambù e aburaage: ricetta _(44 car., 60 col suffisso)_
- **nome_giapponese**: たけのこと油揚げの炊き込みご飯
- **subtitle**: Riso magico in cuociriso con bambù e tofu fritto
- **description attuale** (135 car.): Un classico piatto casalingo giapponese, il Takikomi Gohan è un riso magico cotto comodamente nel cuociriso insieme ai suoi condimenti.
- **description proposta** (146 car.): Ricetta del takikomi gohan con germogli di bambù e aburaage (tofu fritto): riso cotto nel cuociriso con dashi, soia e mirin. Facile e primaverile.

### 53. Kinpira di Daikon e Carote

`docs/ricette/itamemono/kinpira_di_daikon_e_carote.md` · [/ricette/kinpira-di-daikon-e-carote/](https://paginegiappe.it/ricette/kinpira-di-daikon-e-carote/)

- **title** (H1, menu, card): Kinpira di Daikon e Carote
- **seo_title**: Kinpira di bucce di daikon e carote: ricetta antispreco _(55 car., 71 col suffisso)_
- **nome_giapponese**: 大根と人参の皮のきんぴら
- **subtitle**: Recupero di bucce di verdure
- **description attuale** (145 car.): Il Kinpira è una ricetta tradizionale giapponese velocissima e vegana, perfetta per recuperare le bucce di daikon e carote saltandole in padella.
- **description proposta**: invariata
- **note**: Il kanji descrive le bucce (皮): verifica che corrisponda alla tua ricetta.

### 54. Mugen Oba Nasu

`docs/ricette/itamemono/mugen_oba_nasu.md` · [/ricette/mugen_oba_nasu/](https://paginegiappe.it/ricette/mugen_oba_nasu/)

- **title** (H1, menu, card): Mugen Oba Nasu
- **seo_title**: Melanzane allo shiso (mugen oba nasu): ricetta veloce _(53 car., 69 col suffisso)_
- **nome_giapponese**: 無限大葉なす
- **subtitle**: Melanzane infinite con shiso
- **description attuale** (120 car.): Un piatto velocissimo dove le melanzane tenere incontrano la freschezza dello shiso e una salsa agrodolce irresistibile.
- **description proposta** (153 car.): Ricetta delle mugen ōba nasu, melanzane saltate in padella con foglie di shiso e una salsa agrodolce di soia e aceto: un contorno giapponese velocissimo.

### 55. Nasu no Niku Miso

`docs/ricette/itamemono/nasu_niku_miso.md` · [/ricette/nasu-no-niku-miso/](https://paginegiappe.it/ricette/nasu-no-niku-miso/)

- **title** (H1, menu, card): Nasu no Niku Miso
- **seo_title**: Melanzane al miso con carne (nasu niku miso): ricetta _(53 car., 69 col suffisso)_
- **nome_giapponese**: なすの肉味噌
- **subtitle**: Il ragù giapponese di melanzane e carne
- **description attuale** (151 car.): Una ricetta velocissima che unisce la cucina giapponese a quella italiana: carne trita, melanzane e miso per un condimento perfetto per il riso bianco.
- **description proposta**: invariata

### 56. Shiitake no Miso Itame

`docs/ricette/itamemono/shiitake_no_miso_itame.md` · [/ricette/shiitake_no_miso_itame/](https://paginegiappe.it/ricette/shiitake_no_miso_itame/)

- **title** (H1, menu, card): Shiitake no Miso Itame
- **seo_title**: Funghi shiitake al miso saltati in padella: ricetta _(51 car., 67 col suffisso)_
- **nome_giapponese**: しいたけの味噌炒め
- **subtitle**: Funghi shiitake saltati con salsa al miso bianco
- **description attuale** (225 car.): Shiitake no Miso Itame: funghi shiitake freschi saltati velocemente in padella con olio all'aglio e mantecati fuori dal fuoco con una salsa a base di miso bianco, mirin e sake. Una ricetta vegana pronta in meno di due minuti.
- **description proposta**: invariata
- **note**: Description attuale di 225 caratteri: Google la taglierà, si può accorciare.

### 57. Bukkake Udon

`docs/ricette/menrui/bukkake_udon.md` · [/ricette/bukkake_udon/](https://paginegiappe.it/ricette/bukkake_udon/)

- **title** (H1, menu, card): Bukkake Udon
- **seo_title**: Bukkake udon: ricetta degli udon freddi con salsa _(49 car., 65 col suffisso)_
- **nome_giapponese**: ぶっかけうどん
- **subtitle**: Udon freddi con condimento versato sopra
- **description attuale** (41 car.): Udon freddi con condimento versato sopra.
- **description proposta** (146 car.): Ricetta dei bukkake udon, udon freddi con la salsa versata sopra, daikon grattugiato, zenzero e cipolline: un primo piatto estivo facile e fresco.

### 58. Hiyashi Tori Dashi Somen

`docs/ricette/menrui/hiyashi_tori_dashi_somen.md` · [/ricette/hiyashi_tori_dashi_somen/](https://paginegiappe.it/ricette/hiyashi_tori_dashi_somen/)

- **title** (H1, menu, card): Hiyashi Tori Dashi Somen
- **seo_title**: Somen freddi in brodo di pollo (hiyashi somen): ricetta _(55 car., 71 col suffisso)_
- **nome_giapponese**: 冷やし鶏だしそうめん
- **subtitle**: Somen freddi con brodo di pollo e aceto
- **description attuale** (110 car.): Un piatto di noodles freddi rinfrescante e saporito, con un tocco di aceto che lo rende perfetto per l'estate.
- **description proposta** (144 car.): Ricetta dei somen freddi in brodo di pollo e kombu con un tocco di aceto, myoga e shiso: noodles giapponesi rinfrescanti, perfetti per l'estate.

### 59. Natto Soba

`docs/ricette/menrui/natto_soba.md` · [/ricette/natto_soba/](https://paginegiappe.it/ricette/natto_soba/)

- **title** (H1, menu, card): Natto Soba
- **seo_title**: Natto soba: ricetta dei soba freddi con natto _(45 car., 61 col suffisso)_
- **nome_giapponese**: 納豆そば
- **subtitle**: Soba freddi con natto
- **description attuale** (82 car.): Spaghetti di grano saraceno freddi con natto, cipolline, alga nori e altre delizie
- **description proposta** (155 car.): Ricetta dei natto soba, spaghetti di grano saraceno freddi con natto, uovo, cipolline, alga nori e katsuobushi: un primo piatto giapponese estivo e veloce.

### 60. Niku Udon

`docs/ricette/menrui/niku_udon.md` · [/ricette/niku_udon/](https://paginegiappe.it/ricette/niku_udon/)

- **title** (H1, menu, card): Niku Udon
- **seo_title**: Niku udon: ricetta degli udon con carne in brodo _(48 car., 64 col suffisso)_
- **nome_giapponese**: 肉うどん
- **subtitle**: Udon con straccetti di carne
- **description attuale** (131 car.): Una ricetta velocissima e gustosa per preparare i Niku Udon, un piatto a base di noodles, carne e cipolla pronto in soli 10 minuti.
- **description proposta**: invariata

### 61. Somen Freddi con Tororo e Lime

`docs/ricette/menrui/somen_tororo_lime.md` · [/ricette/somen-tororo-lime/](https://paginegiappe.it/ricette/somen-tororo-lime/)

- **title** (H1, menu, card): Somen Freddi con Tororo e Lime
- **seo_title**: Somen freddi con tororo e lime: ricetta estiva _(46 car., 62 col suffisso)_
- **nome_giapponese**: とろろそうめん
- **subtitle**: Noodles freddi effetto carbocrema
- **description attuale** (116 car.): Una ricetta estiva freschissima e "neba neba", a base di somen ghiacciati, nagaimo grattugiato, tuorlo crudo e lime.
- **description proposta**: invariata
- **note**: とろろそうめん è il nome del piatto base, senza il lime.

### 62. Tōfu remon kurīmu sōmen

`docs/ricette/menrui/tofu_remon_kurimu_somen.md` · [/ricette/tofu-remon-kurimu-somen/](https://paginegiappe.it/ricette/tofu-remon-kurimu-somen/)

- **title** (H1, menu, card): Tōfu remon kurīmu sōmen
- **seo_title**: Somen con crema di tofu e limone: ricetta vegana _(48 car., 64 col suffisso)_
- **nome_giapponese**: 豆腐レモンクリームそうめん
- **subtitle**: Somen estivi con crema fredda di tofu e limone
- **description attuale** (140 car.): Una ricetta vegana fresca e avvolgente, dove i classici somen giapponesi vengono serviti con una ricca crema fredda a base di tofu e limone.
- **description proposta**: invariata

### 63. Tororo Natto Shiso Udon

`docs/ricette/menrui/tororo_natto_shiso_udon.md` · [/ricette/tororo-natto-shiso-udon/](https://paginegiappe.it/ricette/tororo-natto-shiso-udon/)

- **title** (H1, menu, card): Tororo Natto Shiso Udon
- **seo_title**: Udon freddi con tororo, natto e shiso: ricetta _(46 car., 62 col suffisso)_
- **nome_giapponese**: とろろ納豆しそうどん
- **subtitle**: Udon freddi con igname, natto e shiso
- **description attuale** (120 car.): Una ricetta estiva veloce, nutriente e ricca di consistenze uniche grazie al contrasto tra il cremoso tororo e il natto.
- **description proposta**: invariata

### 64. Yaki Udon

`docs/ricette/menrui/yaki_udon.md` · [/ricette/yaki-udon/](https://paginegiappe.it/ricette/yaki-udon/)

- **title** (H1, menu, card): Yaki Udon
- **seo_title**: Yaki udon: ricetta degli udon saltati in padella _(48 car., 64 col suffisso)_
- **nome_giapponese**: 焼きうどん
- **subtitle**: Udon saltati in padella
- **description attuale** (98 car.): Un piatto giapponese completo, economico e velocissimo da preparare, nato per caso nel dopoguerra.
- **description proposta** (153 car.): Ricetta degli yaki udon, saltati in padella con maiale, cavolo, carote e salsa di soia e finiti con katsuobushi: un piatto unico economico e velocissimo.

### 65. Yakisoba

`docs/ricette/menrui/yakisoba.md` · [/ricette/yakisoba/](https://paginegiappe.it/ricette/yakisoba/)

- **title** (H1, menu, card): Yakisoba
- **seo_title**: Yakisoba: ricetta dei noodles saltati giapponesi _(48 car., 64 col suffisso)_ ✅ già applicato (Fase 1.5)
- **nome_giapponese**: 焼きそば
- **subtitle**: Noodles saltati in padella
- **description attuale** (140 car.): Ricetta degli yakisoba, i noodles saltati alla giapponese con la loro salsa agrodolce e umami: ingredienti, dosi e preparazione passo passo.
- **description proposta**: invariata

### 66. Zaru Soba

`docs/ricette/menrui/zaru_soba.md` · [/ricette/zaru_soba/](https://paginegiappe.it/ricette/zaru_soba/)

- **title** (H1, menu, card): Zaru Soba
- **seo_title**: Zaru soba: ricetta dei noodles di grano saraceno freddi _(55 car., 71 col suffisso)_
- **nome_giapponese**: ざるそば
- **subtitle**: Soba freddi da intingere nel mentsuyu
- **description attuale** (34 car.): Spaghetti di grano saraceno freddi
- **description proposta** (145 car.): Ricetta degli zaru soba, spaghetti di grano saraceno freddi da intingere nella mentsuyu con nori, cipolline, wasabi e daikon: un classico estivo.

### 67. Chawanmushi

`docs/ricette/mushimono/chawanmushi.md` · [/ricette/chawanmushi/](https://paginegiappe.it/ricette/chawanmushi/)

- **title** (H1, menu, card): Chawanmushi
- **seo_title**: Chawanmushi: ricetta delle uova al vapore giapponesi _(52 car., 68 col suffisso)_
- **nome_giapponese**: 茶碗蒸し
- **subtitle**: Budino di uova cotto al vapore
- **description attuale** (30 car.): Budino di uova cotto al vapore
- **description proposta** (146 car.): Ricetta del chawanmushi, il budino salato di uova e dashi cotto al vapore con gamberi, shiitake, ginnan ed edamame: delicato, setoso, un classico.

### 68. Hiyashi Nasu

`docs/ricette/mushimono/hiyashi_nasu.md` · [/ricette/hiyashi_nasu/](https://paginegiappe.it/ricette/hiyashi_nasu/)

- **title** (H1, menu, card): Hiyashi Nasu
- **seo_title**: Melanzane al vapore fredde (hiyashi nasu): ricetta _(50 car., 66 col suffisso)_
- **nome_giapponese**: 冷やしなす
- **subtitle**: Melanzane fredde con salsa di soia
- **description attuale** (81 car.): Un piatto tipico degli Izakaya giapponesi, semplicissimo e incredibilmente buono.
- **description proposta** (150 car.): Ricetta delle hiyashi nasu, melanzane cotte al vapore e servite fredde con salsa di soia, katsuobushi e cipolline: un piatto da izakaya semplicissimo.

### 69. Sudako con Negi al Vapore

`docs/ricette/mushimono/sudako_negi_vapore.md` · [/ricette/sudako_negi_vapore/](https://paginegiappe.it/ricette/sudako_negi_vapore/)

- **title** (H1, menu, card): Sudako con Negi al Vapore
- **seo_title**: Moscardini al vapore con cipollotto: ricetta giapponese _(55 car., 71 col suffisso)_
- **nome_giapponese**: — _(vuoto, vedi note)_
- **subtitle**: Moscardini e cipollotti al vapore
- **description attuale** (95 car.): Moscardini bolliti e cipollotti al vapore conditi con una salsa agrodolce all'aceto e pepe nero
- **description proposta** (144 car.): Ricetta dei moscardini con negi al vapore, conditi con una salsa agrodolce di aceto, soia e pepe nero: un antipasto giapponese di mare semplice.
- **note**: Kanji vuoto: «sudako» di solito è 酢だこ (polpo all'aceto), ma non so che nome giapponese dai al piatto intero.

### 70. Buta Kaku-ni

`docs/ricette/nimono/kakuni.md` · [/ricette/buta_kakuni/](https://paginegiappe.it/ricette/buta_kakuni/)

- **title** (H1, menu, card): Buta Kaku-ni
- **seo_title**: Buta kakuni: ricetta della pancia di maiale brasata _(51 car., 67 col suffisso)_
- **nome_giapponese**: 豚の角煮
- **subtitle**: Pancia di maiale stufata
- **description attuale** (50 car.): Pancia di maiale cotta lentamente in salsa di soia
- **description proposta** (149 car.): Ricetta del buta kakuni, pancia di maiale cotta lentamente in salsa di soia, sake, mirin e zenzero, servita con uova sode e daikon: tenera e laccata.

### 71. Nikujaga

`docs/ricette/nimono/nikujaga.md` · [/ricette/nikujaga/](https://paginegiappe.it/ricette/nikujaga/)

- **title** (H1, menu, card): Nikujaga
- **seo_title**: Nikujaga: ricetta dello stufato di carne e patate _(49 car., 65 col suffisso)_
- **nome_giapponese**: 肉じゃが
- **subtitle**: Stufato di carne e patate
- **description attuale** (80 car.): Carne e patate, il comfort food per eccellenza della cucina casalinga giapponese
- **description proposta** (150 car.): Ricetta del nikujaga, lo stufato giapponese di manzo, patate, carote e cipolle cotti nel dashi con soia e mirin: il comfort food della cucina di casa.

### 72. Shogayu

`docs/ricette/nomimono/shogayu.md` · [/ricette/shogayu/](https://paginegiappe.it/ricette/shogayu/)

- **title** (H1, menu, card): Shogayu
- **seo_title**: Shogayu: ricetta della bevanda calda allo zenzero _(49 car., 65 col suffisso)_
- **nome_giapponese**: 生姜湯
- **subtitle**: Acqua calda allo zenzero con miele e limone
- **description attuale** (152 car.): Shogayu: bevanda calda giapponese a base di zenzero fresco grattugiato, amido di patate, miele e una fettina di limone, ideale per scaldarsi in inverno.
- **description proposta** (148 car.): Ricetta dello shogayu, la bevanda calda giapponese con zenzero fresco grattugiato, amido di patate, miele e limone: ideale per scaldarsi in inverno.

### 73. Warabi Mochi

`docs/ricette/okashi/warabi_mochi.md` · [/ricette/warabi-mochi/](https://paginegiappe.it/ricette/warabi-mochi/)

- **title** (H1, menu, card): Warabi Mochi
- **seo_title**: Warabi mochi: ricetta del dolce giapponese con kinako _(53 car., 69 col suffisso)_
- **nome_giapponese**: わらび餅
- **subtitle**: Mochi gelatinosi estivi con kinako e sciroppo
- **description attuale** (115 car.): Il warabi mochi è il dolce estivo giapponese gelatinoso e quasi trasparente, servito freddo con kinako e kuromitsu.
- **description proposta** (152 car.): Ricetta del warabi mochi, il dolce estivo giapponese gelatinoso e quasi trasparente, fatto con fecola di patate e servito freddo con kinako e kuromitsu.

### 74. Dashi

`docs/ricette/preparazioni_di_base/brodi/dashi.md` · [/ricette/dashi/](https://paginegiappe.it/ricette/dashi/)

- **title** (H1, menu, card): Dashi
- **seo_title**: Dashi: ricetta del brodo base giapponese _(40 car., 56 col suffisso)_ ✅ già applicato (Fase 1.5)
- **nome_giapponese**: 出汁 ✅ già applicato come esempio
- **subtitle**: Il brodo base giapponese
- **description attuale** (145 car.): Ricetta del dashi, il brodo base giapponese con acqua, kombu e katsuobushi: come prepararlo, conservarlo e usarlo per zuppa di miso, udon e oden.
- **description proposta**: invariata
- **note**: Spesso scritto anche だし.

### 75. Dashi Vegano

`docs/ricette/preparazioni_di_base/brodi/vegan_dashi.md` · [/ricette/dashi_vegan/](https://paginegiappe.it/ricette/dashi_vegan/)

- **title** (H1, menu, card): Dashi Vegano
- **seo_title**: Dashi vegano: ricetta del brodo con kombu e shiitake _(52 car., 68 col suffisso)_
- **nome_giapponese**: 精進だし
- **subtitle**: Brodo vegetale giapponese
- **description attuale** (132 car.): La base fondamentale della cucina giapponese in versione vegana. Un brodo ricco di umami preparato con alga kombu e funghi shiitake.
- **description proposta** (152 car.): Ricetta del dashi vegano con alga kombu e funghi shiitake: il brodo base della cucina giapponese in versione vegetale, ricco di umami per zuppe e salse.
- **note**: 精進だし (shōjin dashi) è il nome tradizionale del dashi senza pesce.

### 76. Kinako

`docs/ricette/preparazioni_di_base/condimenti/kinako.md` · [/ricette/kinako/](https://paginegiappe.it/ricette/kinako/)

- **title** (H1, menu, card): Kinako
- **seo_title**: Kinako: ricetta della farina di soia tostata in casa _(52 car., 68 col suffisso)_
- **nome_giapponese**: きな粉
- **subtitle**: Farina di soia tostata, per dolci
- **description attuale** (142 car.): Il kinako è la farina di soia tostata giallo dorata dei dolci giapponesi: come prepararla in casa con soia secca, una padella e un tritatutto.
- **description proposta** (152 car.): Ricetta del kinako fatto in casa: la farina di soia tostata, giallo dorata, dei dolci giapponesi, preparata con soia secca, una padella e un tritatutto.

### 77. Nikiri Sauce

`docs/ricette/preparazioni_di_base/salse/nikiri.md` · [/ricette/salsa_nikiri/](https://paginegiappe.it/ricette/salsa_nikiri/)

- **title** (H1, menu, card): Nikiri Sauce
- **seo_title**: Salsa nikiri: ricetta per sushi e nigiri _(40 car., 56 col suffisso)_ ✅ già applicato (Fase 1.5)
- **nome_giapponese**: 煮切り醤油
- **subtitle**: Salsa glassante per sushi
- **description attuale** (142 car.): Ricetta della salsa nikiri, la glassa densa di sake, mirin e salsa di soia da spennellare su nigiri e sushi. Ingredienti, dosi e preparazione.
- **description proposta**: invariata
- **note**: Il title migrato dal sidebar_label è «Nikiri Sauce» (in inglese): vuoi «Salsa Nikiri» come le altre salse?

### 78. Salsa Okonomiyaki

`docs/ricette/preparazioni_di_base/salse/okonomiyaki.md` · [/ricette/salsa_okonomiyaki/](https://paginegiappe.it/ricette/salsa_okonomiyaki/)

- **title** (H1, menu, card): Salsa Okonomiyaki
- **seo_title**: Salsa okonomiyaki: ricetta fatta in casa _(40 car., 56 col suffisso)_ ✅ già applicato (Fase 1.5)
- **nome_giapponese**: お好み焼きソース
- **subtitle**: Salsa densa e agrodolce
- **description attuale** (150 car.): Ricetta della salsa okonomiyaki fatta in casa con ketchup, Worcestershire e salsa di ostriche: si prepara in pochi minuti, ingredienti e dosi precise.
- **description proposta**: invariata

### 79. Salsa Ponzu

`docs/ricette/preparazioni_di_base/salse/ponzu.md` · [/ricette/salsa_ponzu/](https://paginegiappe.it/ricette/salsa_ponzu/)

- **title** (H1, menu, card): Salsa Ponzu
- **seo_title**: Salsa ponzu: ricetta fatta in casa _(34 car., 50 col suffisso)_ ✅ già applicato (Fase 1.5)
- **nome_giapponese**: ポン酢
- **subtitle**: Salsa agrumata fresca
- **description attuale** (132 car.): Ricetta della salsa ponzu fatta in casa: fresca, sapida e agrumata, con yuzu o limone. Ingredienti, dosi e usi in cucina giapponese.
- **description proposta**: invariata

### 80. Salsa Takoyaki

`docs/ricette/preparazioni_di_base/salse/takoyaki.md` · [/ricette/salsa_takoyaki/](https://paginegiappe.it/ricette/salsa_takoyaki/)

- **title** (H1, menu, card): Salsa Takoyaki
- **seo_title**: Salsa takoyaki: ricetta fatta in casa _(37 car., 53 col suffisso)_
- **nome_giapponese**: たこ焼きソース
- **subtitle**: Salsa densa per takoyaki
- **description attuale** (20 car.): Salsa per i takoyaki
- **description proposta** (141 car.): Ricetta della salsa takoyaki fatta in casa con ketchup, salsa Worcestershire, mentsuyu e zucchero: densa e agrodolce, pronta in pochi minuti.

### 81. Salsa Tentsuyu

`docs/ricette/preparazioni_di_base/salse/tentsuyu.md` · [/ricette/tentsuyu/](https://paginegiappe.it/ricette/tentsuyu/)

- **title** (H1, menu, card): Salsa Tentsuyu
- **seo_title**: Salsa tentsuyu: ricetta per tempura _(35 car., 51 col suffisso)_
- **nome_giapponese**: 天つゆ
- **subtitle**: Salsa per tempura
- **description attuale** (143 car.): Ricetta della salsa tentsuyu, il condimento giapponese per il tempura a base di dashi, mirin e salsa di soia. Ingredienti, dosi e preparazione.
- **description proposta**: invariata
- **note**: Già spostato in seo_title come «Salsa Tentsuyu: ricetta per tempura» (non aveva sidebar_label, il title ora è «Salsa Tentsuyu»). Propongo solo «tentsuyu» minuscolo, come le altre salse.

### 82. Salsa Teriyaki

`docs/ricette/preparazioni_di_base/salse/teriyaki.md` · [/ricette/salsa_teriyaki/](https://paginegiappe.it/ricette/salsa_teriyaki/)

- **title** (H1, menu, card): Salsa Teriyaki
- **seo_title**: Salsa teriyaki: ricetta giapponese fatta in casa _(48 car., 64 col suffisso)_ ✅ già applicato (Fase 1.5)
- **nome_giapponese**: 照り焼きのたれ
- **subtitle**: Salsa dolce e glassante
- **description attuale** (152 car.): Ricetta della salsa teriyaki fatta in casa con sake, mirin e salsa di soia: la glassa lucida giapponese per pollo, salmone e carne. Dosi e preparazione.
- **description proposta**: invariata

### 83. Salsa Tonkatsu

`docs/ricette/preparazioni_di_base/salse/tonkatsu.md` · [/ricette/salsa_tonkatsu/](https://paginegiappe.it/ricette/salsa_tonkatsu/)

- **title** (H1, menu, card): Salsa Tonkatsu
- **seo_title**: Salsa tonkatsu: ricetta fatta in casa _(37 car., 53 col suffisso)_ ✅ già applicato (Fase 1.5)
- **nome_giapponese**: とんかつソース
- **subtitle**: Salsa per il tonkatsu
- **description attuale** (156 car.): Ricetta della salsa tonkatsu fatta in casa con ketchup e salsa Worcestershire: la salsa agrodolce giapponese per accompagnare la cotoletta. Dosi e consigli.
- **description proposta**: invariata

### 84. Salsa Yakisoba

`docs/ricette/preparazioni_di_base/salse/yakisoba_sauce.md` · [/ricette/salsa_yakisoba/](https://paginegiappe.it/ricette/salsa_yakisoba/)

- **title** (H1, menu, card): Salsa Yakisoba
- **seo_title**: Salsa yakisoba: ricetta fatta in casa _(37 car., 53 col suffisso)_ ✅ già applicato (Fase 1.5)
- **nome_giapponese**: 焼きそばソース
- **subtitle**: Salsa per yakisoba fatta in casa
- **description attuale** (151 car.): Ricetta della salsa yakisoba fatta in casa: agrodolce e umami, si prepara a freddo in pochi minuti. Ingredienti, dosi e consigli per i noodles saltati.
- **description proposta**: invariata

### 85. Yakitori Tare

`docs/ricette/preparazioni_di_base/salse/yakitori.md` · [/ricette/salsa_yakitori/](https://paginegiappe.it/ricette/salsa_yakitori/)

- **title** (H1, menu, card): Yakitori Tare
- **seo_title**: Salsa tare per yakitori: ricetta fatta in casa _(46 car., 62 col suffisso)_ ✅ già applicato (Fase 1.5)
- **nome_giapponese**: 焼き鳥のたれ
- **subtitle**: Salsa glassante per yakitori
- **description attuale** (140 car.): Ricetta della salsa tare per yakitori a base di salsa di soia e mirin: la glassa dolce e sapida per spiedini di pollo, da preparare in casa.
- **description proposta**: invariata

### 86. Prepare il pesce per sushi e sashimi

`docs/ricette/preparazioni_di_base/sushi_and_sashimi/fish_preparation.md` · [/ricette/preparazione_pesce_sushi_sashimi/](https://paginegiappe.it/ricette/preparazione_pesce_sushi_sashimi/)

- **title** (H1, menu, card): Prepare il pesce per sushi e sashimi
- **seo_title**: Come preparare il pesce per sushi e sashimi in casa _(51 car., 67 col suffisso)_
- **nome_giapponese**: — _(vuoto, vedi note)_
- **subtitle**: Tecniche di preparazione pesce
- **description attuale** (43 car.): Come preparare il pesce per sushi e sashimi
- **description proposta** (148 car.): Come preparare in casa il pesce per sushi e sashimi: salmone e sgombro sotto sale, sciacquati, marinati nell'aceto di riso e congelati, passo passo.
- **note**: Il title ha un refuso: «Prepare» → «Preparare». Pagina senza lista ingredients: niente riga sotto l'H1.

### 87. Sushisu

`docs/ricette/preparazioni_di_base/sushi_and_sashimi/sushi_vinegar.md` · [/ricette/sushisu/](https://paginegiappe.it/ricette/sushisu/)

- **title** (H1, menu, card): Sushisu
- **seo_title**: Condimento per riso da sushi (sushisu): ricetta _(47 car., 63 col suffisso)_
- **nome_giapponese**: 寿司酢
- **subtitle**: Il condimento per il riso per il sushi
- **description attuale** (38 car.): Il condimento per il riso per il sushi
- **description proposta** (151 car.): Ricetta del sushisu, il condimento per il riso del sushi: aceto di riso, zucchero, sale e un pezzetto di kombu lasciati riposare 24 ore in frigorifero.
- **note**: Pagina senza lista ingredients nel frontmatter: niente riga sotto l'H1 finché non la si aggiunge.

### 88. Misoshiru

`docs/ricette/shirumono/misoshiru.md` · [/ricette/zuppa_di_miso/](https://paginegiappe.it/ricette/zuppa_di_miso/)

- **title** (H1, menu, card): Misoshiru
- **seo_title**: Zuppa di miso (misoshiru): ricetta classica _(43 car., 59 col suffisso)_ ✅ già applicato (Fase 1.5)
- **nome_giapponese**: 味噌汁 ✅ già applicato come esempio
- **subtitle**: La zuppa di miso
- **description attuale** (139 car.): Ricetta della zuppa di miso (misoshiru) con dashi e miso: la versione base e tante varianti con verdure, funghi, tofu e alghe, passo passo.
- **description proposta**: invariata

### 89. Osuimono Vegano

`docs/ricette/shirumono/osuimono.md` · [/ricette/osuimono/](https://paginegiappe.it/ricette/osuimono/)

- **title** (H1, menu, card): Osuimono Vegano
- **seo_title**: Osuimono: ricetta della zuppa chiara giapponese vegana _(54 car., 70 col suffisso)_
- **nome_giapponese**: お吸い物
- **subtitle**: Zuppa trasparente delicata
- **description attuale** (69 car.): Zuppa trasparente e delicatissima, una versione vegana facile facile.
- **description proposta** (143 car.): Ricetta dell'osuimono vegano, la zuppa giapponese trasparente e delicatissima a base di dashi con daikon, carota e cipolline: leggera e facile.

### 90. Tofu in "stracciatella" con verdure

`docs/ricette/shirumono/tofu_and_eggs.md` · [/ricette/zuppa_di_tofu_e_uova/](https://paginegiappe.it/ricette/zuppa_di_tofu_e_uova/)

- **title** (H1, menu, card): Tofu in "stracciatella" con verdure
- **seo_title**: Zuppa giapponese di tofu e uova: ricetta facile _(47 car., 63 col suffisso)_
- **nome_giapponese**: — _(vuoto, vedi note)_
- **subtitle**: Zuppa con tofu e uova
- **description attuale** (62 car.): Una ricetta buona, economica, sana, proteica e facile da fare.
- **description proposta** (142 car.): Ricetta della zuppa di tofu e uova in «stracciatella» con carote, shiitake e cipolline in dashi addensato: economica, sana, proteica e facile.
- **note**: Titolo italiano, nessun nome giapponese certo: kanji vuoto.

### 91. Zuppa di Miso Vegana

`docs/ricette/shirumono/vegan-misoshiru.md` · [/ricette/zuppa_di_miso_vegana/](https://paginegiappe.it/ricette/zuppa_di_miso_vegana/)

- **title** (H1, menu, card): Zuppa di Miso Vegana
- **seo_title**: Zuppa di miso vegana con wakame: ricetta facile _(47 car., 63 col suffisso)_
- **nome_giapponese**: — _(vuoto, vedi note)_
- **subtitle**: Miso vegano con wakame
- **description attuale** (39 car.): La versione vegana della zuppa di miso.
- **description proposta** (144 car.): Ricetta della zuppa di miso vegana con dashi vegetale, alga wakame, tofu e cipolline: il misoshiru senza pesce, facile e pronto in pochi minuti.
- **note**: Kanji vuoto: sarebbe un generico 味噌汁, già usato dalla pagina misoshiru.

### 92. Zuppa di Miso e Funghi Vegana

`docs/ricette/shirumono/zuppa_di_miso_e_funghi.md` · [/ricette/zuppa-miso-funghi-vegana/](https://paginegiappe.it/ricette/zuppa-miso-funghi-vegana/)

- **title** (H1, menu, card): Zuppa di Miso e Funghi Vegana
- **seo_title**: Zuppa di miso ai funghi: ricetta vegana d'autunno _(49 car., 65 col suffisso)_
- **nome_giapponese**: きのこの味噌汁
- **subtitle**: con shiitake, enoki e miso rosso
- **description attuale** (83 car.): Una zuppa di miso vegana, perfetta per l'autunno, con shiitake, enoki e miso rosso.
- **description proposta** (148 car.): Ricetta della zuppa di miso vegana ai funghi, con shiitake secchi, enoki, alga kombu e miso rosso: calda, profonda di umami, perfetta per l'autunno.

### 93. Daikon-dzuke (大根の漬物)

`docs/ricette/tsukemono/daikon.md` · [/ricette/daikon_dzuke/](https://paginegiappe.it/ricette/daikon_dzuke/)

- **title** (H1, menu, card): Daikon-dzuke (大根の漬物)
- **seo_title**: Daikon sottaceto piccante: ricetta giapponese _(45 car., 61 col suffisso)_
- **nome_giapponese**: 大根の漬物
- **subtitle**: Daikon marinato piccante
- **description attuale** (26 car.): Daikon piccante sott'aceto
- **description proposta** (148 car.): Ricetta del daikon sottaceto piccante giapponese con aceto di riso, sake, sale e peperoncino: uno tsukemono vegano e croccante da preparare in casa.
- **note**: Il title contiene già il kanji, «Daikon-dzuke (大根の漬物)»: con la riga sotto l'H1 si ripeterebbe. Propongo title «Daikon-dzuke».

### 94. Daikon Shiokombuzuke

`docs/ricette/tsukemono/daikon_shiokombuzuke.md` · [/ricette/daikon_shiokombuzuke/](https://paginegiappe.it/ricette/daikon_shiokombuzuke/)

- **title** (H1, menu, card): Daikon Shiokombuzuke
- **seo_title**: Daikon marinato con shio kombu: ricetta veloce _(46 car., 62 col suffisso)_
- **nome_giapponese**: 大根の塩昆布漬け
- **subtitle**: Daikon marinato con kombu
- **description attuale** (67 car.): Daikon marinato con shio kombu, sesamo e shoyu. Una bomba di umami!
- **description proposta** (149 car.): Ricetta del daikon marinato con shio kombu, sesamo, olio di sesamo e salsa di soia: uno tsukemono vegano veloce, croccante e una vera bomba di umami.

### 95. Gari

`docs/ricette/tsukemono/gari.md` · [/ricette/gari/](https://paginegiappe.it/ricette/gari/)

- **title** (H1, menu, card): Gari
- **seo_title**: Gari: ricetta dello zenzero sottaceto per sushi _(47 car., 63 col suffisso)_
- **nome_giapponese**: ガリ
- **subtitle**: Zenzero sottaceto per sushi
- **description attuale** (16 car.): Zenzero marinato
- **description proposta** (150 car.): Ricetta del gari, lo zenzero sottaceto che accompagna il sushi: fettine sottili di zenzero fresco salate, sbollentate e marinate nell'amazu agrodolce.

### 96. Kyuri no Tsukemono

`docs/ricette/tsukemono/kyuri-no-tsukemono.md` · [/ricette/kyuri_no_tsukemono/](https://paginegiappe.it/ricette/kyuri_no_tsukemono/)

- **title** (H1, menu, card): Kyuri no Tsukemono
- **seo_title**: Cetrioli sottaceto giapponesi: ricetta veloce _(45 car., 61 col suffisso)_
- **nome_giapponese**: きゅうりの漬物
- **subtitle**: Cetrioli sottaceto veloci
- **description attuale** (25 car.): Cetrioli sottaceto veloci
- **description proposta** (146 car.): Ricetta dei kyuri no tsukemono, cetrioli giapponesi sottaceto veloci con sale, aceto per sushi e senape karashi: croccanti e pronti in poco tempo.

### 97. Ninniku no Misozuke

`docs/ricette/tsukemono/ninniku-no-misozuke.md` · [/ricette/ninniku_no_misozuke/](https://paginegiappe.it/ricette/ninniku_no_misozuke/)

- **title** (H1, menu, card): Ninniku no Misozuke
- **seo_title**: Aglio sotto miso (ninniku no misozuke): ricetta _(47 car., 63 col suffisso)_
- **nome_giapponese**: にんにくの味噌漬け
- **subtitle**: Aglio fermentato nel miso
- **description attuale** (27 car.): Aglio conservato sotto miso
- **description proposta** (147 car.): Ricetta del ninniku no misozuke, spicchi d'aglio conservati nel miso chiaro con mirin e sake: un condimento giapponese vegano da preparare in casa.

### 98. Ninniku Shoyuzuke (ニンニク醤油漬け)

`docs/ricette/tsukemono/ninniku-shoyuzuke.md` · [/ricette/ninniku_shoyuzuke/](https://paginegiappe.it/ricette/ninniku_shoyuzuke/)

- **title** (H1, menu, card): Ninniku Shoyuzuke (ニンニク醤油漬け)
- **seo_title**: Aglio in salsa di soia (ninniku shoyuzuke): ricetta _(51 car., 67 col suffisso)_
- **nome_giapponese**: にんにく醤油漬け
- **subtitle**: Aglio marinato in shoyu
- **description attuale** (33 car.): Aglio conservato in salsa di soia
- **description proposta** (153 car.): Ricetta del ninniku shoyuzuke, aglio conservato in salsa di soia con aceto di riso e zucchero: un condimento vegano e una salsa all'aglio pronta all'uso.
- **note**: Il title contiene già il kanji, «Ninniku Shoyuzuke (ニンニク醤油漬け)»: propongo title «Ninniku Shoyuzuke». Nel title è scritto ニンニク in katakana: scegli tu la grafia.

### 99. Gyoza

`docs/ricette/yakimono/gyoza.md` · [/ricette/gyoza/](https://paginegiappe.it/ricette/gyoza/)

- **title** (H1, menu, card): Gyoza
- **seo_title**: Gyoza: ricetta dei ravioli giapponesi alla piastra _(50 car., 66 col suffisso)_ ✅ già applicato (Fase 1.5)
- **nome_giapponese**: 餃子 ✅ già applicato come esempio
- **subtitle**: Ravioli giapponesi croccanti
- **description attuale** (142 car.): Ricetta dei gyoza, i ravioli giapponesi alla piastra: ripieno, piegatura e cottura, anche con la pasta per gyoza già pronta dei negozi etnici.
- **description proposta**: invariata

### 100. Nasu Dengaku

`docs/ricette/yakimono/nasu_dengaku.md` · [/ricette/nasu_dengaku/](https://paginegiappe.it/ricette/nasu_dengaku/)

- **title** (H1, menu, card): Nasu Dengaku
- **seo_title**: Nasu dengaku: ricetta delle melanzane al miso _(45 car., 61 col suffisso)_
- **nome_giapponese**: なす田楽
- **subtitle**: Melanzane glassate al miso
- **description attuale** (17 car.): Melanzane al miso
- **description proposta** (155 car.): Ricetta del nasu dengaku, le melanzane giapponesi rosolate in padella e glassate al grill con una crema di miso, mirin e sake: un contorno vegano semplice.
- **note**: Pagina senza lista ingredients nel frontmatter: niente riga sotto l'H1 finché non la si aggiunge.

### 101. Nasu no Yaki-bitashi

`docs/ricette/yakimono/nasu_no_yaki-bitashi.md` · [/ricette/nasu_no_yaki-bitashi/](https://paginegiappe.it/ricette/nasu_no_yaki-bitashi/)

- **title** (H1, menu, card): Nasu no Yaki-bitashi
- **seo_title**: Melanzane grigliate in brodo (yakibitashi): ricetta _(51 car., 67 col suffisso)_
- **nome_giapponese**: なすの焼きびたし
- **subtitle**: Melanzane grigliate in brodo
- **description attuale** (233 car.): Nasu no Yaki-bitashi, ovvero melanzane grigliate in brodo - Un'alternativa più leggera e salutare alle classiche melanzane fritte (Agebitashi), che richiede solo due cucchiai d'olio per un risultato tenero, succoso e pieno di sapore.
- **description proposta** (153 car.): Ricetta delle nasu no yaki-bitashi, melanzane grigliate con due cucchiai d'olio e lasciate in un brodo di dashi, soia e mirin: tenere, succose e leggere.

### 102. Shogayaki

`docs/ricette/yakimono/shogayaki.md` · [/ricette/shogayaki/](https://paginegiappe.it/ricette/shogayaki/)

- **title** (H1, menu, card): Shogayaki
- **seo_title**: Shogayaki: ricetta del maiale allo zenzero _(42 car., 58 col suffisso)_ ✅ già applicato (Fase 1.5)
- **nome_giapponese**: 生姜焼き
- **subtitle**: Scaloppine di maiale allo zenzero
- **description attuale** (153 car.): Ricetta dello shogayaki, le scaloppine di maiale allo zenzero giapponesi: veloci da preparare in padella, da servire con riso bianco e cavolo a julienne.
- **description proposta**: invariata
- **note**: Più preciso: 豚の生姜焼き.

### 103. Pollo Teriyaki

`docs/ricette/yakimono/teriyaki_chicken.md` · [/ricette/pollo_teriyaki/](https://paginegiappe.it/ricette/pollo_teriyaki/)

- **title** (H1, menu, card): Pollo Teriyaki
- **seo_title**: Pollo teriyaki: ricetta giapponese originale _(44 car., 60 col suffisso)_ ✅ già applicato (Fase 1.5)
- **nome_giapponese**: 照り焼きチキン
- **subtitle**: — _(manca)_ → **proposto:** Pollo glassato in padella
- **description attuale** (143 car.): Ricetta del pollo teriyaki giapponese: pelle dorata, carne tenera e glassa lucida con il metodo tradizionale. Ingredienti, dosi e preparazione.
- **description proposta**: invariata
- **note**: Manca il subtitle: proposto.

### 104. Salmone Teriyaki

`docs/ricette/yakimono/teriyaki_salmon.md` · [/ricette/salmone_teriyaki/](https://paginegiappe.it/ricette/salmone_teriyaki/)

- **title** (H1, menu, card): Salmone Teriyaki
- **seo_title**: Salmone teriyaki: ricetta in padella _(36 car., 52 col suffisso)_ ✅ già applicato (Fase 1.5)
- **nome_giapponese**: 鮭の照り焼き
- **subtitle**: Salmone glassato al teriyaki
- **description attuale** (149 car.): Ricetta del salmone teriyaki in padella: filetti glassati con salsa teriyaki fatta in casa, pronti in pochi minuti. Ingredienti, dosi e preparazione.
- **description proposta**: invariata

### 105. Yakitori

`docs/ricette/yakimono/yakitori.md` · [/ricette/yakitori/](https://paginegiappe.it/ricette/yakitori/)

- **title** (H1, menu, card): Yakitori
- **seo_title**: Yakitori: ricetta degli spiedini di pollo giapponesi _(52 car., 68 col suffisso)_
- **nome_giapponese**: 焼き鳥
- **subtitle**: Spiedini giapponesi
- **description attuale** (19 car.): Spiedini giapponesi
- **description proposta** (146 car.): Ricetta degli yakitori, gli spiedini di pollo grigliati dello street food giapponese: i tagli più usati, dalla coscia alla pelle, con sale o tare.
- **note**: Pagina senza lista ingredients: niente riga sotto l'H1. Nel testo c'è un refuso «stret food».

## Pagine di categoria e raccolte (Fase 3)

Il title in pagina resta com'è. Il meccanismo `seo_title` funziona già anche qui (sono doc normali). `—` = il title attuale va già bene per Google, nessun seo_title.

| Pagina | title attuale (resta) | seo_title proposto | car. |
|---|---|---|---|
| [/ricette/menrui/](https://paginegiappe.it/ricette/menrui/) | Menrui 麺類 – noodles giapponesi | Noodles giapponesi: ricette di udon, soba e ramen | 49 |
| [/ricette/gohanmono/](https://paginegiappe.it/ricette/gohanmono/) | Gohanmono ご飯物 – piatti di riso giapponesi | Ricette giapponesi con il riso: onigiri e donburi | 49 |
| [/ricette/shirumono/](https://paginegiappe.it/ricette/shirumono/) | Shirumono 汁物 – zuppe giapponesi | Zuppe giapponesi: ricette di zuppa di miso e brodi | 50 |
| [/ricette/okashi/](https://paginegiappe.it/ricette/okashi/) | Okashi お菓子 – dolci giapponesi | Dolci giapponesi tradizionali (okashi): ricette | 47 |
| [/ricette/yakimono/](https://paginegiappe.it/ricette/yakimono/) | Yakimono 焼き物 – grigliati e piastra | Ricette giapponesi alla griglia e in padella | 44 |
| [/ricette/itamemono/](https://paginegiappe.it/ricette/itamemono/) | Itamemono 炒め物 – saltati in padella | Saltati in padella giapponesi: ricette facili | 45 |
| [/ricette/nimono/](https://paginegiappe.it/ricette/nimono/) | Nimono 煮物 – stufati e brasati giapponesi | Stufati giapponesi (nimono): ricette casalinghe | 47 |
| [/ricette/mushimono/](https://paginegiappe.it/ricette/mushimono/) | Mushimono 蒸し物 – cotture al vapore | Ricette giapponesi al vapore: chawanmushi e altro | 49 |
| [/ricette/agemono/](https://paginegiappe.it/ricette/agemono/) | Agemono 揚げ物 – fritti giapponesi | Fritti giapponesi: ricette di kara-age e tempura | 48 |
| [/ricette/aemono/](https://paginegiappe.it/ricette/aemono/) | Aemono 和え物 – insalate e piatti conditi | Insalate giapponesi e verdure condite: ricette | 46 |
| [/ricette/tsukemono/](https://paginegiappe.it/ricette/tsukemono/) | Tsukemono 漬物 – sottaceti e conserve giapponesi | Sottaceti giapponesi (tsukemono): ricette fatte in casa | 55 |
| [/ricette/nomimono/](https://paginegiappe.it/ricette/nomimono/) | Nomimono 飲み物 – bevande giapponesi | Bevande giapponesi da fare in casa: ricette | 43 |
| [/ricette/preparazioni_di_base/](https://paginegiappe.it/ricette/preparazioni_di_base/) | 👨🏻‍🍳 Preparazioni di base | Basi della cucina giapponese: brodi, salse e condimenti | 55 |
| [/ricette/preparazioni_di_base/salse/](https://paginegiappe.it/ricette/preparazioni_di_base/salse/) | 🧉 Salse | Salse giapponesi fatte in casa: ricette | 39 |
| [/ricette/preparazioni_di_base/brodi/](https://paginegiappe.it/ricette/preparazioni_di_base/brodi/) | 🍲 Brodi | Brodi giapponesi: ricette di dashi e mentsuyu | 45 |
| [/ricette/preparazioni_di_base/condimenti/](https://paginegiappe.it/ricette/preparazioni_di_base/condimenti/) | 🧂 Condimenti | Condimenti giapponesi fatti in casa: ricette | 44 |
| [/ricette/preparazioni_di_base/sushi_and_sashimi/](https://paginegiappe.it/ricette/preparazioni_di_base/sushi_and_sashimi/) | 🍣 Sushi e sashimi | Sushi e sashimi in casa: riso, condimento e pesce | 49 |
| [/ricette/carne/](https://paginegiappe.it/ricette/carne/) | Ricette giapponesi di carne: pollo, maiale e manzo | — | |
| [/ricette/fish/](https://paginegiappe.it/ricette/fish/) | Ricette giapponesi di pesce | Ricette giapponesi di pesce e frutti di mare | 44 |
| [/ricette/tofu-e-uova/](https://paginegiappe.it/ricette/tofu-e-uova/) | Ricette giapponesi con tofu e uova | — | |
| [/ricette/verdure/](https://paginegiappe.it/ricette/verdure/) | Ricette giapponesi di verdure | Ricette giapponesi di verdure facili e casalinghe | 49 |
| [/ricette/per-portata/](https://paginegiappe.it/ricette/per-portata/) | Ricette giapponesi per portata: antipasti, primi, secondi, contorni e dolci | — | |
| [/ricette/antipasti/](https://paginegiappe.it/ricette/antipasti/) | Antipasti giapponesi e stuzzichini da izakaya | — | |
| [/ricette/primi/](https://paginegiappe.it/ricette/primi/) | Primi giapponesi: donburi, riso e noodles | — | |
| [/ricette/secondi/](https://paginegiappe.it/ricette/secondi/) | Secondi giapponesi di pesce, carne e tofu | — | |
| [/ricette/sides/](https://paginegiappe.it/ricette/sides/) | Contorni giapponesi | Contorni giapponesi di verdure: ricette facili | 46 |
| [/ricette/dolci/](https://paginegiappe.it/ricette/dolci/) | Dolci giapponesi: wagashi e dessert | Dolci giapponesi fatti in casa: ricette | 39 |
| [/ricette/vegane/](https://paginegiappe.it/ricette/vegane/) | Ricette giapponesi vegane e vegetariane | Ricette giapponesi vegane e vegetariane | 39 |
| [/ricette/chuka/](https://paginegiappe.it/ricette/chuka/) | Chūka ryōri 中華料理 – la cucina cinese alla giapponese | Cucina cinese alla giapponese (chuka): ricette | 46 |
| [/ricette/yoshoku/](https://paginegiappe.it/ricette/yoshoku/) | Yōshoku 洋食 – la cucina occidentale alla giapponese | Cucina occidentale alla giapponese (yoshoku): ricette | 53 |
## Da approvare: titoli delle regioni dei negozi (Fase 5)

Il title in pagina (H1) resta com'è; il seo_title va solo in `<title>` e `og:title`. Formato del piano: città principali + «cinesi», perché circa metà delle impressioni contiene «cinese/cinesi» e si cerca per città, non per regione. Nulla di questa tabella è applicato.

| Pagina | title attuale (resta) | seo_title proposto | car. | note |
|---|---|---|---|---|
| [/negozi_orientali/abruzzo/](https://paginegiappe.it/negozi_orientali/abruzzo/) | Negozi asiatici e giapponesi in Abruzzo | Supermercati asiatici e cinesi a Pescara e in Abruzzo | 53 |  |
| [/negozi_orientali/calabria/](https://paginegiappe.it/negozi_orientali/calabria/) | Negozi asiatici e giapponesi in Calabria | Supermercati asiatici e cinesi a Cosenza e in Calabria | 54 |  |
| [/negozi_orientali/campania/](https://paginegiappe.it/negozi_orientali/campania/) | Negozi asiatici e giapponesi in Campania | Supermercati asiatici e cinesi a Napoli e in Campania | 53 |  |
| [/negozi_orientali/emilia_romagna/](https://paginegiappe.it/negozi_orientali/emilia_romagna/) | Negozi asiatici a Bologna, Modena e in Emilia-Romagna | Supermercati asiatici e cinesi a Bologna e in Emilia-Romagna | 60 | La versione del piano con anche Modena fa 68 caratteri e Google la taglierebbe. |
| [/negozi_orientali/friuli-venezia_giulia/](https://paginegiappe.it/negozi_orientali/friuli-venezia_giulia/) | Negozi asiatici in Friuli-Venezia Giulia: Udine, Trieste | Supermercati asiatici e cinesi a Udine, Trieste e in Friuli | 59 |  |
| [/negozi_orientali/lazio/](https://paginegiappe.it/negozi_orientali/lazio/) | Negozi asiatici e giapponesi a Roma e nel Lazio | Supermercati asiatici e cinesi a Roma e nel Lazio | 49 |  |
| [/negozi_orientali/liguria/](https://paginegiappe.it/negozi_orientali/liguria/) | Negozi asiatici e giapponesi in Liguria | Supermercati asiatici e cinesi a Genova e in Liguria | 52 |  |
| [/negozi_orientali/lombardia/](https://paginegiappe.it/negozi_orientali/lombardia/) | Negozi asiatici a Milano, Pavia, Brescia e in Lombardia | Supermercati asiatici e cinesi a Milano, Pavia e in Lombardia | 61 |  |
| [/negozi_orientali/marche/](https://paginegiappe.it/negozi_orientali/marche/) | Negozi asiatici e giapponesi in Marche | Supermercati asiatici e cinesi ad Ancona e nelle Marche | 55 | Corregge anche «in Marche» del title attuale. |
| [/negozi_orientali/piemonte/](https://paginegiappe.it/negozi_orientali/piemonte/) | Negozi asiatici a Torino, Alessandria e in Piemonte | Supermercati asiatici e cinesi a Torino e in Piemonte | 53 |  |
| [/negozi_orientali/puglia/](https://paginegiappe.it/negozi_orientali/puglia/) | Negozi asiatici e giapponesi in Puglia | Supermercati asiatici e cinesi a Bari e in Puglia | 49 |  |
| [/negozi_orientali/sardegna/](https://paginegiappe.it/negozi_orientali/sardegna/) | Negozi asiatici e giapponesi in Sardegna | Supermercati asiatici e cinesi a Cagliari e in Sardegna | 55 |  |
| [/negozi_orientali/sicilia/](https://paginegiappe.it/negozi_orientali/sicilia/) | Negozi asiatici a Palermo, Catania, Messina e in Sicilia | Supermercati asiatici e cinesi a Palermo, Catania e in Sicilia | 62 |  |
| [/negozi_orientali/toscana/](https://paginegiappe.it/negozi_orientali/toscana/) | Negozi asiatici a Firenze, Pisa e in Toscana | Supermercati asiatici e cinesi a Firenze, Prato e in Toscana | 60 | Prato al posto di Pisa: stesso numero di negozi (2) e la comunità cinese più grande d'Italia. |
| [/negozi_orientali/trentino-alto_adige/](https://paginegiappe.it/negozi_orientali/trentino-alto_adige/) | Negozi asiatici e giapponesi in Trentino-Alto Adige | Supermercati asiatici e cinesi a Trento, Bolzano e in Trentino | 62 |  |
| [/negozi_orientali/umbria/](https://paginegiappe.it/negozi_orientali/umbria/) | Negozi asiatici e giapponesi in Umbria | Supermercati asiatici e cinesi a Perugia e in Umbria | 52 |  |
| [/negozi_orientali/valle_d_aosta/](https://paginegiappe.it/negozi_orientali/valle_d_aosta/) | Negozi asiatici e giapponesi in Valle d'Aosta | Supermercati asiatici e cinesi ad Aosta e in Valle d'Aosta | 58 | L'unico negozio è a Saint-Christophe, appena fuori Aosta. |
| [/negozi_orientali/veneto/](https://paginegiappe.it/negozi_orientali/veneto/) | Negozi asiatici a Padova, Verona, Vicenza e in Veneto | Supermercati asiatici e cinesi a Padova, Verona e in Veneto | 59 | Il title attuale cita Verona: tenuta. Per numero di negozi verrebbero prima Vicenza e Treviso. |

## Altre note

- **Schema Recipe mancante su alcune ricette (problema già esistente).** Il prebuild crea lo schema Recipe solo se trova un titolo esattamente «Ingredienti» o una sezione «Preparazione» con testo diretto. Tantanmen, per esempio, ha «Ingredienti per due persone» e la preparazione divisa in sottosezioni, quindi oggi non ha JSON-LD Recipe. Va sistemato a parte.
- **Doppio H1.** Molte ricette hanno `# Video` nel corpo: è un secondo H1 nella pagina. Meglio `## Video`. Non l'ho toccato.
- **Title con proposte solo nelle note, non applicate:** «Nikiri Sauce» → «Salsa Nikiri»?, «Daikon-dzuke (大根の漬物)» → «Daikon-dzuke», «Ninniku Shoyuzuke (ニンニク醤油漬け)» → «Ninniku Shoyuzuke», refuso «Prepare il pesce…» → «Preparare il pesce…».
- **Zaru:** `/strumenti/zaru` risponde già 301 verso `/strumenti/zaru/`. Niente da fare.
- **lastmod della sitemap:** viene dalla storia git ed è stabile tra le build. Le 114 pagine «modificate» il 7-8 dicembre corrispondono ai commit reali della nuova tassonomia (PR #62). Anche questa PR aggiornerà il lastmod delle ~130 pagine che tocca, perché le modifica davvero.
- **Ricette facili e veloci:** non esiste un tag per questa raccolta, quindi la pagina /ricette/ non ha quella sezione. Servirebbe un tag `facile`/`veloce` assegnato ricetta per ricetta.
