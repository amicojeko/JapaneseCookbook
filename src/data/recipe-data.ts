// AUTO-GENERATED da scripts/generate-recipe-data.js — non editare a mano.
// Estratto da docs/ricette/**/*.md. Rigenerato dal prebuild.

export interface RecipeData {
  docId: string;
  title: string;
  seoTitle: string | null;
  nomeGiapponese: string | null;
  subtitle: string | null;
  description: string;
  image: string | null;
  categoryId: string | null;
  permalink: string | null;
  recipeCategory: string | null;
  recipeKeywords: string[];
  recipeYield: string | null;
  recipeIngredient: string[];
  /** Uno step per la sezione Preparazione e uno per ogni sua sottosezione; anchor = id del titolo. */
  instructionSteps: {name: string; text: string; anchor: string}[];
  videoIds: string[];
  datePublished: string | null;
}

export interface RecipeIndexEntry {
  docId: string;
  title: string;
  description: string;
  permalink: string | null;
  categoryId: string | null;
  tags: string[];
}

export interface RecipeCategory {
  id: string;
  name: string;
  kanji: string;
  label: string;
}

export const RECIPE_DATA: Record<string, RecipeData> = {
  "ricette/aemono/bieta_gialla_ohitashi": {
    "docId": "ricette/aemono/bieta_gialla_ohitashi",
    "title": "Bieta gialla ohitashi",
    "seoTitle": "Bietola alla giapponese (ohitashi): ricetta al dashi",
    "nomeGiapponese": null,
    "subtitle": "Bieta sbollentata nel dashi",
    "description": "Ricetta dell'ohitashi di bieta gialla, sbollentata e lasciata insaporire in dashi, mirin e salsa di soia: un contorno giapponese vegano e senza grassi.",
    "image": "/img/ricette/bieta-ohitashi.jpg",
    "categoryId": "aemono",
    "permalink": "/ricette/bieta-gialla-ohitashi/",
    "recipeCategory": "Piatti conditi",
    "recipeKeywords": [
      "verdure",
      "contorni"
    ],
    "recipeYield": null,
    "recipeIngredient": [
      "1 mazzo di bieta gialla (facilmente reperibile anche in Italia)",
      "120 ml di Dashi (anche in versione vegana)",
      "1 cucchiaio di Mirin",
      "1 cucchiaio di Salsa di soia (Shoyu)",
      "Sale q.b."
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "Per prima cosa, portiamo a bollore abbondante acqua e la saliamo generosamente. La bieta ha consistenze diverse tra gambo e foglia, quindi richiede una cottura scaglionata. Immergiamo prima i gambi nell'acqua bollente tenendo le foglie fuori, calcolando circa 30-40 secondi. Trascorso questo tempo, spingiamo sotto anche tutta la parte fogliare e proseguiamo la cottura per altri 30 secondi. La verdura deve rimanere croccante e \"al dente\". Scoliamo la bieta e la tuffiamo immediatamente in una ciotola piena di acqua e ghiaccio. Questo passaggio fondamentale serve a fermare la cottura e a far raffreddare benissimo le foglie, fissando un colore verde brillante (e un giallo acceso per i gambi). Una volta fredda, allineiamo le foglie in modo ordinato e procediamo a strizzarle con molta cura. Partendo dai gambi e scendendo verso le punte, applichiamo un movimento \"strizzatorio\" deciso per eliminare tutta l'acqua in eccesso, che altrimenti annacquerebbe il condimento. Disponiamo la bieta compatta su un tagliere e la tagliamo in porzioni uguali, calcolando la misura in base al contenitore di vetro in cui la faremo riposare. Adagiamo i mazzetti tagliati nel contenitore con delicatezza e ordine. A parte, prepariamo la marinatura unendo il dashi, il mirin e la salsa di soia, assaggiando e correggendo le dosi a seconda del proprio gusto. Versiamo questo liquido sulle verdure in modo da coprirle. Per assicurarci che tutta la bieta resti uniformemente a contatto con il liquido, copriamo la superficie con un panno di carta da cucina, che si inzupperà fungendo da coperchio a contatto. Chiudiamo il contenitore e lasciamo riposare in frigorifero per qualche ora. Al momento di servire, con la pazienza di un giocatore di shangai, preleviamo i mazzetti e li disponiamo in maniera fotogenica in una ciotolina, ricordandoci di versare sopra qualche cucchiaio del loro squisito brodino freddo.",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [
      "GSGDzrBpbUQ"
    ],
    "datePublished": "2026-03-15T20:04:18+01:00"
  },
  "ricette/aemono/burokkori_no_okaka-ae": {
    "docId": "ricette/aemono/burokkori_no_okaka-ae",
    "title": "Burokkori no okaka-ae",
    "seoTitle": "Broccoli al katsuobushi (okaka-ae): ricetta giapponese",
    "nomeGiapponese": "ブロッコリーのおかか和え",
    "subtitle": "Insalata di broccoli croccanti al katsuobushi",
    "description": "Ricetta dei broccoli okaka-ae, conditi con katsuobushi, salsa di soia e sesamo: un contorno giapponese velocissimo, dal colore brillante e ricco di umami.",
    "image": "/img/ricette/burokkori_no_okaka-ae.png",
    "categoryId": "aemono",
    "permalink": "/ricette/burokkori-no-okaka-ae/",
    "recipeCategory": "Piatti conditi",
    "recipeKeywords": [
      "verdure",
      "contorni",
      "katsuobushi",
      "sesamo",
      "shoyu"
    ],
    "recipeYield": null,
    "recipeIngredient": [
      "1 testa di broccoli",
      "1 cucchiaio di olio di sesamo (facoltativo ma consigliato)",
      "1 cucchiaio di salsa di soia (shoyu)",
      "Sesamo tostato q.b.",
      "Katsuobushi (fiocchi di tonnetto essiccato) in abbondanza"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "Iniziamo dividendo i broccoli in cimette di dimensioni omogenee. Per la cottura tradizionale, sbollentiamo i broccoli in acqua per un paio di minuti: l'obiettivo è ammorbidirli leggermente mantenendoli però ben croccanti e tenaci al morso. Il passaggio fondamentale arriva subito dopo la scolatura: i broccoli caldi vanno letteralmente fiondati in una ciotola con acqua e ghiaccio. Questo shock termico serve a fermare immediatamente la cottura, fissare la loro naturale croccantezza e, soprattutto, a preservare quella meravigliosa \"verdosità\" e brillantezza che rende il piatto appagante anche alla vista. Una volta ben freddi, scoliamoli accuratamente e trasferiamoli in una ciotola capiente. Passiamo al condimento: aggiungiamo un cucchiaio di salsa di soia e un cucchiaio di olio di sesamo. Quest'ultimo non fa parte della ricetta canonica e tradizionale, ma regala una spinta aromatica che si sposa divinamente con gli altri sapori. Sgrattugiamo abbondante sesamo tostato direttamente sui broccoli e, infine, aggiungiamo il vero protagonista del piatto: una generosa manciata di katsuobushi. Diamo una bella mescolata per distribuire uniformemente i sapori e serviamo su un bel piatto di portata.",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [
      "gCil7EuAVMU"
    ],
    "datePublished": "2026-03-03T08:21:17+01:00"
  },
  "ricette/aemono/chuka_tataki_kyuri": {
    "docId": "ricette/aemono/chuka_tataki_kyuri",
    "title": "Chūka-fū tataki kyūri",
    "seoTitle": "Tataki kyuri: ricetta dei cetrioli schiacciati",
    "nomeGiapponese": "中華風たたききゅうり",
    "subtitle": "Cetriolo schiacciato alla cinese",
    "description": "Ricetta del tataki kyuri alla cinese: cetriolo schiacciato e marinato con soia, aceto di riso e olio di sesamo. Un antipasto estivo pronto in pochi minuti.",
    "image": "/img/ricette/chuka_tataki_kyuri.jpg",
    "categoryId": "aemono",
    "permalink": "/ricette/chuka_tataki_kyuri/",
    "recipeCategory": "Piatti conditi",
    "recipeKeywords": [
      "antipasti",
      "sesamo",
      "verdure",
      "chuka"
    ],
    "recipeYield": "1 persona",
    "recipeIngredient": [
      "1 Cetriolo (meglio di varieta' persiana o giapponese, lunga e sottile)",
      "1 cucchiaio di Salsa di soia (Shoyu)",
      "1 cucchiaio di Aceto di riso",
      "1 cucchiaio di Olio di sesamo",
      "1 cucchiaio di Zucchero",
      "1 cucchiaino di Brodo di pollo in polvere",
      "Sesamo tostato abbondante"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "Per prima cosa, prendete il vostro cetriolo giapponese (quello lungo, fino e \"sbruzzoloso\") e inseritelo all'interno di un sacchetto di plastica resistente (come quelli per il congelatore). Questo eviterà di \"trovare cetriolini per tutta casa\". Ora, armatevi di matterello e andate a colpire il cetriolo a mazzaroccate fino a quando non si sarà rotto in tanti pezzi irregolari. È proprio questa la tecnica del tataki kyūri: la rottura irregolare permette alla marinatura di entrare bene in profondità all'interno della polpa. A questo punto, con i pezzi di cetriolo ancora all'interno della busta, aggiungiamo tutti i condimenti in egual misura: un cucchiaio di salsa di soia, uno di aceto di riso, uno di olio di sesamo e uno di zucchero. Aggiungete poi un cucchiaino di brodo di pollo in polvere e un'abbondante pioggia di sesamo tostato. Sigillate il sacchetto e dategli \"una bella shakerata\": in questo, la busta aiuta tantissimo a far amalgamare tutti i sapori in modo omogeneo. Non vi resta che versare il contenuto in una ciotolina e servire. Avrete ottenuto un'insalata freschissima e saporita che sarà una grande compagna per la vostra estate!",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [
      "R5SFTwKcVTU"
    ],
    "datePublished": "2026-07-10T15:49:56+02:00"
  },
  "ricette/aemono/hiyayakko": {
    "docId": "ricette/aemono/hiyayakko",
    "title": "Hiyayakko",
    "seoTitle": "Hiyayakko: ricetta del tofu freddo giapponese",
    "nomeGiapponese": "冷奴",
    "subtitle": "Tofu freddo con condimento",
    "description": "Ricetta dell'hiyayakko, il tofu morbido servito freddo con zenzero, cipollina, katsuobushi e salsa ponzu: un antipasto estivo giapponese senza cottura.",
    "image": "/img/ricette/hiyayakko.jpg",
    "categoryId": "aemono",
    "permalink": "/ricette/hiyayakko/",
    "recipeCategory": "Piatti conditi",
    "recipeKeywords": [
      "katsuobushi",
      "negi",
      "estivo",
      "tofu",
      "antipasti"
    ],
    "recipeYield": null,
    "recipeIngredient": [
      "1 panetto di tofu morbido (meglio se silken tofu)",
      "2-3 cucchiai di salsa ponzu",
      "Katsuobushi, una manciatina",
      "Zenzero, grattugiato fresco",
      "Cipollina verde o negi affettata sottilmente"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "Togli il tofu dalla confezione e scolalo delicatamente. Se ha molta acqua, lascialo riposare qualche minuto su carta da cucina per farlo asciugare leggermente, senza romperlo. Taglialo in 2 o 4 pezzi, oppure lascialo intero se lo servi in una sola porzione, e mettilo in una ciotolina o piattino fondo. Versa sopra la salsa ponzu, quanto basta per condirlo ma senza affogarlo. Guarnisci con una grattugiata di zenzero fresco, katsuobushi a piacere, e cipollina verde affettata.",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [
      "LkaGIe4oocQ"
    ],
    "datePublished": "2025-02-15T15:15:08+01:00"
  },
  "ricette/aemono/horenso_no_ohitashi": {
    "docId": "ricette/aemono/horenso_no_ohitashi",
    "title": "Hōrensō no ohitashi",
    "seoTitle": "Horenso no ohitashi: ricetta degli spinaci giapponesi",
    "nomeGiapponese": "ほうれん草のおひたし",
    "subtitle": "Spinaci sbollentati e marinati",
    "description": "Ricetta dell'ohitashi di spinaci, sbollentati e marinati in un dashi delicato con salsa di soia e mirin: un contorno fondamentale della cucina giapponese.",
    "image": "/img/ricette/horenso_no_ohitashi.jpg",
    "categoryId": "aemono",
    "permalink": "/ricette/horenso_no_ohitashi/",
    "recipeCategory": "Piatti conditi",
    "recipeKeywords": [
      "vegan",
      "mirin",
      "shoyu",
      "verdure",
      "contorni"
    ],
    "recipeYield": null,
    "recipeIngredient": [
      "2 mazzi di Spinaci",
      "1 cucchiaino colmo di Sale (per la bollitura)",
      "200ml di Dashi o di Dashi Vegano",
      "25ml di Salsa di soia",
      "25ml di Mirin"
    ],
    "instructionSteps": [
      {
        "name": "1. Preparazione e cottura degli spinaci",
        "text": "Lava accuratamente gli spinaci per rimuovere la terra. Porta a bollore abbondante acqua in una pentola e aggiungi il sale. Immergi prima i gambi e lasciali cuocere per circa 30 secondi, poi spingi giù anche le foglie e cuoci tutto insieme per altri 30-45 secondi. Non stracuocerli: devono rimanere di un verde brillante e croccanti.",
        "anchor": "1-preparazione-e-cottura-degli-spinaci"
      },
      {
        "name": "2. Raffreddamento",
        "text": "Scola immediatamente gli spinaci e trasferiscili in una ciotola con acqua ghiacciata per fermare la cottura e fissare il colore verde. Quando sono freddi, strizzali leggermente con le mani per togliere l'acqua in eccesso.",
        "anchor": "2-raffreddamento"
      },
      {
        "name": "3. Taglio",
        "text": "Trasferisci gli spinaci su un tagliere e tagliali a pezzi lunghi circa 4-5 cm. Passaggio fondamentale: Dopo averli tagliati, strizzali nuovamente con forza. Rimuovere l'acqua in eccesso ora è cruciale per evitare che il piatto risulti annacquato e per permettere al condimento di penetrare bene.",
        "anchor": "3-taglio"
      },
      {
        "name": "4. Marinatura",
        "text": "Metti gli spinaci strizzati in un contenitore. Unisci il dashi, la salsa di soia e il mirin. Mescola delicatamente con le bacchette per far penetrare il condimento tra le foglie. Servi gli spinaci in una ciotolina, versandoci sopra abbondante brodo di marinatura.",
        "anchor": "4-marinatura"
      }
    ],
    "videoIds": [],
    "datePublished": "2026-01-01T20:10:53+01:00"
  },
  "ricette/aemono/mugen_piiman": {
    "docId": "ricette/aemono/mugen_piiman",
    "title": "Mugen Pīman",
    "seoTitle": "Mugen piiman: ricetta dei friggitelli al microonde",
    "nomeGiapponese": "無限ピーマン",
    "subtitle": "Peperoncini verdi veloci al microonde",
    "description": "Una ricetta estiva veloce e senza fornelli per preparare i peperoncini verdi in stile giapponese, perfetti da gustare sul riso.",
    "image": "/img/ricette/mugen_piiman.jpg",
    "categoryId": "aemono",
    "permalink": "/ricette/mugen-piiman/",
    "recipeCategory": "Piatti conditi",
    "recipeKeywords": [
      "contorni",
      "estivo",
      "microonde",
      "katsuobushi",
      "sesame_oil",
      "verdure"
    ],
    "recipeYield": "1-2 persone",
    "recipeIngredient": [
      "250 g di friggitelli",
      "1 cucchiaio di salsa di soia",
      "1 cucchiaio di mirin",
      "1 cucchiaio di sake",
      "1 cucchiaio di olio di sesamo tostato",
      "1 cucchiaino di dashi in polvere",
      "1 pizzico di peperoncino secco tritato",
      "q.b. di sakura ebi (gamberetti essiccati)",
      "q.b. di katsuobushi",
      "q.b. di semi di sesamo"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "Iniziate lavando accuratamente i friggitelli. Rimuovete il picciolo, aprite il peperoncino per estrarre i semi interni e tagliate il tutto a rondelle piuttosto sottili. Trasferite i peperoncini appena tagliati all'interno di una ciotola di vetro. Aggiungete la salsa di soia, il mirin, il sake, l'olio di sesamo tostato, il dashi in polvere e il pizzico di peperoncino secco, mescolando bene per distribuire uniformemente i sapori. Infornate la ciotola nel forno a microonde e cuocete per 4 minuti a 600 watt. Una volta terminata la cottura, rimuovete il coperchio facendo attenzione al vapore caldo. Mescolate bene i friggitelli nel loro condimento e trasferiteli su un piatto da portata, magari adagiandoli su una foglia fresca di shiso per guarnizione. Completate il piatto condendo la superficie con i sakura ebi, una spolverata di semi di sesamo e una manciata generosa di katsuobushi.",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [
      "ulksO-vcJdA"
    ],
    "datePublished": "2026-08-03T16:57:46+02:00"
  },
  "ricette/aemono/nama_harumaki": {
    "docId": "ricette/aemono/nama_harumaki",
    "title": "Nama Harumaki",
    "seoTitle": "Nama harumaki: ricetta degli involtini in carta di riso",
    "nomeGiapponese": "生春巻き",
    "subtitle": "Involtini primavera giapponesi in carta di riso",
    "description": "Ricetta dei nama harumaki, gli involtini primavera giapponesi in carta di riso, freschi e non fritti, con pollo teriyaki, carote, mizuna e maionese Kewpie.",
    "image": "/img/ricette/nama_harumaki.jpg",
    "categoryId": "aemono",
    "permalink": "/ricette/nama-harumaki/",
    "recipeCategory": "Piatti conditi",
    "recipeKeywords": [
      "kewpie",
      "teriyaki",
      "estivo",
      "pollo",
      "antipasti"
    ],
    "recipeYield": null,
    "recipeIngredient": [
      "Fogli di carta di riso rotondi",
      "Alette di pollo (o avanzi di pollo arrosto/sfilacciato)",
      "Salsa Teriyaki (preparata in casa o pronta)",
      "Mezza carota",
      "Foglie di senape Mizuna (o in alternativa della comune insalata riccia)",
      "Maionese Kewpie"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "Per il ripieno, iniziamo dalla preparazione del pollo. In questa ricetta utilizziamo delle alette, pre-cuocendole per una decina di minuti in friggitrice ad aria a 160 gradi. Una volta cotte, priviamole delle ossa sfilacciando la carne grossolanamente con le mani. Trasferiamo il pollo sfilacciato in una padella ben calda e versiamo la nostra salsa teriyaki, lasciando sfrigolare e caramellare i pezzetti di carne fino a renderli lucidi, appiccicosi e irresistibili. Passiamo alle verdure. Mondiamo la carota e la tagliamo a bastoncini sottili e regolari (hosogiri). Laviamo accuratamente le foglie di mizuna, una senape giapponese dal sapore leggermente pungente; se non riuscite a trovarla, una normalissima insalata riccia andrà benissimo per replicare la croccantezza necessaria. A questo punto prepariamo la postazione per l'assemblaggio. Prendiamo un foglio di carta di riso e lo inumidiamo delicatamente su ambo i lati con dell'acqua per farlo ammorbidire. Lo stendiamo sul tagliere e iniziamo a comporre il nostro involtino: posizioniamo prima un letto di foglie di mizuna, aggiungiamo una generosa e voluttuosa striscia di maionese Kewpie, adagiamo il pollo teriyaki caramellato e completiamo con i bastoncini di carota. Ora arriva il momento di mettere in pratica la memoria muscolare per chiudere l'involtino. Solleviamo il lembo inferiore della carta di riso coprendo il ripieno e stringendo bene con le dita. Ripieghiamo i bordi laterali verso l'interno per sigillare i lati, dopodiché continuiamo ad arrotolare l'involtino su se stesso esercitando una leggera pressione, fino a chiuderlo completamente in un cilindro compatto. I nostri Nama Harumaki sono pronti da tagliare a metà e gustare, tanto belli da vedere quanto buoni da mangiare.",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [
      "Ls_tcuHzqkQ"
    ],
    "datePublished": "2026-03-26T20:17:13+01:00"
  },
  "ricette/aemono/okura_no_shoga-joyu_ae": {
    "docId": "ricette/aemono/okura_no_shoga-joyu_ae",
    "title": "Okura no shōga-jōyu ae",
    "seoTitle": "Okra alla giapponese: ricetta con zenzero e soia",
    "nomeGiapponese": "オクラの生姜醤油和え",
    "subtitle": "L'okra sbollentata con zenzero e soia",
    "description": "Ricetta dell'okra alla giapponese, sbollentata e condita con salsa di soia e zenzero fresco: un contorno vegano velocissimo, leggero e salutare.",
    "image": "/img/ricette/okura-no-shoga-joyu-ae.jpg",
    "categoryId": "aemono",
    "permalink": "/ricette/okura-no-shoga-joyu-ae/",
    "recipeCategory": "Piatti conditi",
    "recipeKeywords": [
      "shoyu",
      "verdure",
      "estivo",
      "vegan",
      "contorni"
    ],
    "recipeYield": "1-2 persone",
    "recipeIngredient": [
      "7-8 baccelli di okra (okura)",
      "1 cucchiaio di sale fino",
      "1 pezzetto di zenzero fresco",
      "1 cucchiaio di salsa di soia",
      "acqua e ghiaccio (per raffreddare)"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "Iniziate la preparazione pulendo l'okra: con un coltellino smussate la parte superiore e rimuovete il picciolo. Cospargete gli ortaggi con il sale e massaggiateli delicatamente con le mani per pulirli e levigarli, prestando molta attenzione a non ammaccarli. Tuffate l'okra in una pentola con acqua bollente e lasciatela cuocere per circa 2-3 minuti. Una volta pronta, scolatela e trasferitela immediatamente in una ciotola ricolma di acqua e ghiaccio per arrestare la cottura e preservarne il colore verde brillante. Nel frattempo, preparate la salsina di condimento grattugiando lo zenzero fresco con una grattugia giapponese e mescolandolo in una ciotolina insieme a un generoso cucchiaio di salsa di soia. Recuperate l'okra ormai fredda e tagliatela applicando il tradizionale taglio obliquo giapponese, chiamato naname-giri. Trasferite i pezzetti di okra nella ciotola con la salsa di zenzero e soia, mescolate bene per ricoprire ogni fetta e servite questo delizioso e velocissimo contorno in tavola.",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [
      "7STd-nEVRLg"
    ],
    "datePublished": "2026-09-26T18:54:25+02:00"
  },
  "ricette/aemono/potetosarada": {
    "docId": "ricette/aemono/potetosarada",
    "title": "Potetosarada",
    "seoTitle": "Insalata di patate giapponese (potetosarada): ricetta",
    "nomeGiapponese": "ポテトサラダ",
    "subtitle": "Insalata di patate giapponese",
    "description": "Ricetta della potetosarada, l'insalata di patate giapponese con cetriolo, carote, cipolla e maionese Kewpie: cremosa, perfetta per bento e contorni.",
    "image": "/img/ricette/potetosarada.jpg",
    "categoryId": "aemono",
    "permalink": "/ricette/potetosarada/",
    "recipeCategory": "Piatti conditi",
    "recipeKeywords": [
      "contorni",
      "vegetarian",
      "kewpie",
      "mirin",
      "rice",
      "verdure",
      "yoshoku"
    ],
    "recipeYield": null,
    "recipeIngredient": [
      "Patate a pasta gialla 1 kg",
      "Maionese Kewpie 250 ml circa (regolabili a piacere)",
      "Cetriolo 1 grande",
      "1 Cipolla media",
      "2 Carote medie",
      "1 cucchiaio di mirin",
      "Aceto di riso 1 cucchiaio",
      "Zucchero 2 cucchiaini circa",
      "Sale qb",
      "Pepe qb"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "Mettere a bollire le patate. Tagliare il cetriolo e la cipolla sottilissimi, metterli in uno scolapasta con un po' di sale e metterci sopra un canovaccio con un peso. Far drenare per 15-20 minuti. Dopo, eliminare il sale in eccesso (anche con una sciaquata veloce) e strizzare bene con un canovaccio (mi raccomando bene) Sbollentare le carota sbucciate per qualche minuto, poi tagliarle a fettine o cubetti (come prederite) Una volta che le patate sono pronte, sbucciarle senza scottarsi, metterle in una terrina e schiacciarle con una forchetta come per fare il pure', lasciando dei pezzetti per avere una consistenza piu' varia (aho poi a me piacciono cosi poi voi fate come vi pare) Aggiungere cetriolo, cipolla, carota, la maionese, il mirin e l'aceto di riso, lo zucchero, il sale e il pepe e mescolare. I condimenti finali vanno un po' a piacere, soprattutto per quanto riguarda lo zucchero.",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [],
    "datePublished": "2021-08-04T12:25:47+02:00"
  },
  "ricette/aemono/sunomono": {
    "docId": "ricette/aemono/sunomono",
    "title": "Sunomono di Cetrioli e Wakame (con variante al Polpo)",
    "seoTitle": "Sunomono: ricetta dell'insalata di cetrioli e wakame",
    "nomeGiapponese": "酢の物",
    "subtitle": "Insalatine giapponesi rinfrescanti",
    "description": "Ricetta del sunomono, l'insalata giapponese di cetrioli e alga wakame condita con aceto per sushi, anche nella variante con polpo: fresca, leggera, estiva.",
    "image": "/img/ricette/sunomono.jpg",
    "categoryId": "aemono",
    "permalink": "/ricette/sunomono/",
    "recipeCategory": "Piatti conditi",
    "recipeKeywords": [
      "sesame_oil",
      "sesamo",
      "wakame",
      "estivo",
      "verdure",
      "antipasti",
      "contorni"
    ],
    "recipeYield": null,
    "recipeIngredient": [
      "1 Cetriolo (se lo trovate, è molto meglio quello giapponese: stretto, lungo e sbruzzoloso)",
      "Alghe Wakame essiccate",
      "Polpo già lessato (per la versione \"super lusso\")",
      "Sushisu (l'aceto per sushi)",
      "Salsa di soia (Shoyu)",
      "Olio di sesamo (qualche goccia, volendo)",
      "Semi di sesamo tostati",
      "Sale fino"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione delle verdure",
        "text": "Per prima cosa, facciamo rinvenire le alghe wakame in abbondante acqua fredda per una decina di minuti. Nel frattempo, tagliamo il cetriolo a fette sottilissime. Mettiamo le fette in un colino, le saliamo leggermente, diamo una bella mescolata e le lasciamo riposare per fargli perdere un po' d'acqua. Strizziamo tutto: Una volta che le wakame si sono riprese, diamo una bella sciacquata sotto l'acqua corrente e poi una bella strizzata con le mani per rimuovere l'eccesso d'acqua. Facciamo lo stesso con i cetrioli: una rapidissima sciacquata per togliere il sale e un'altra bella strizzata.",
        "anchor": "preparazione-delle-verdure"
      },
      {
        "name": "Assemblaggio (Versione 1: Kyuri to Wakame no Sunomono)",
        "text": "Adesso che tutti gli ingredienti sono pronti, procediamo all'assemblaggio. In una ciotola uniamo le alghe wakame e una parte dei cetrioli. Condiamo con: - 2 cucchiai di sushisu - 1 cucchiaio di shoyu (salsa di soia) - Un goccino di olio di sesamo Mescoliamo bene e serviamo su un bel piattino da portata. Una generosa spolverata di sesamo tostato a guarnire e la nostra prima insalatina è pronta!",
        "anchor": "assemblaggio-versione-1-kyuri-to-wakame-no-sunomono"
      },
      {
        "name": "Assemblaggio (Versione 2: con il Polpo)",
        "text": "Siccome oggi non ci accontentiamo, passiamo alla seconda versione! In un'altra ciotola mettiamo altre wakame, il nostro bel polpo tagliato a pezzetti e, perché no, i cetrioli rimasti. Condiamo di nuovo: - 2 cucchiai abbondanti di sushisu - 1 cucchiaio di salsa di soia Una bella mescolata e serviamo. Anche qui, semi di sesamo a guarnire e anche questa è pronta!",
        "anchor": "assemblaggio-versione-2-con-il-polpo"
      }
    ],
    "videoIds": [],
    "datePublished": "2025-09-03T20:09:44+02:00"
  },
  "ricette/aemono/tofu_natto_kimchi_ponzu": {
    "docId": "ricette/aemono/tofu_natto_kimchi_ponzu",
    "title": "Hiyayakko con Natto e Kimchi",
    "seoTitle": "Hiyayakko con natto e kimchi: ricetta del tofu freddo",
    "nomeGiapponese": "納豆キムチ冷奴",
    "subtitle": "Tofu freddo con natto, kimchi e ponzu",
    "description": "Ricetta del tofu freddo con natto, kimchi e salsa ponzu: un hiyayakko senza cottura, dall'accostamento caotico solo in apparenza e dal sapore sorprendente.",
    "image": "/img/ricette/tofu_natto_kimchi_ponzu.jpg",
    "categoryId": "aemono",
    "permalink": "/ricette/tofu-natto-kimchi-ponzu/",
    "recipeCategory": "Piatti conditi",
    "recipeKeywords": [
      "antipasti",
      "natto",
      "tofu",
      "kimchi",
      "salsa ponzu"
    ],
    "recipeYield": "1 persona",
    "recipeIngredient": [
      "1 panetto di Tofu",
      "1 confezione di Natto (con le sue bustine di senape e salsa incluse)",
      "Kimchi",
      "Salsa Ponzu"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "1. Posizionate il panetto di tofu in un piattino fondo e praticate una leggera incisione sulla superficie con un coltello. 2. Aprite la confezione di natto, aggiungete la senape e la salsina contenute all'interno, e mescolate vigorosamente con le bacchette finché i fagioli non diventano belli filanti e collosi. 3. Versate il natto appena mescolato direttamente sopra il panetto di tofu. 4. Aggiungete una bella porzione di kimchi sopra il natto. 5. Irrorate il tutto con abbondante salsa ponzu. 6. Il vostro piatto è pronto. Se \"v'aregge\", rifatela e assaggiatela, altrimenti mangiatevi \"una rosetta cor salame\"!",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [
      "Z123fdzaRXU"
    ],
    "datePublished": "2026-07-13T12:48:06+02:00"
  },
  "ricette/aemono/yamitsuki_kyabesu": {
    "docId": "ricette/aemono/yamitsuki_kyabesu",
    "title": "Yamitsuki Kyabesu",
    "seoTitle": "Yamitsuki kyabesu: ricetta del cavolo crudo condito",
    "nomeGiapponese": "やみつきキャベツ",
    "subtitle": "Il cavolo che ti crea dipendenza",
    "description": "Ricetta della yamitsuki kyabesu, cavolo cappuccio crudo condito con olio di sesamo, sale e sesamo: un antipasto giapponese vegano che crea dipendenza.",
    "image": "/img/ricette/yamitsuki_kyabesu.jpg",
    "categoryId": "aemono",
    "permalink": "/ricette/yamitsuki_kyabesu/",
    "recipeCategory": "Piatti conditi",
    "recipeKeywords": [
      "vegan",
      "sesame_oil",
      "sesamo",
      "verdure",
      "antipasti"
    ],
    "recipeYield": null,
    "recipeIngredient": [
      "Un quarto abbondante di Cavolo cappuccio",
      "1 cucchiaio di Olio di sesamo",
      "Una manciata di Semi di sesamo tostati",
      "1 cucchiaino di Sale",
      "1 cucchiaino di Brodo vegetale in polvere (in sostituzione del Kombucha in polvere)"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "Prendere un contenitore di plastica con coperchio. Tagliare il cavolo cappuccio a quadratoni grossolani, senza essere troppo precisi, e separare le foglie con le mani. Mettere il cavolo tagliato nel contenitore. Aggiungere direttamente sul cavolo un cucchiaio di olio di sesamo, il brodo granulare, il sale e una generosa manciata di semi di sesamo. Chiudere il contenitore con il suo coperchio. Adesso arriva la parte divertente: shakerare fortissimo per qualche secondo, in modo da distribuire uniformemente il condimento e ammorbidire leggermente il cavolo. Aprire, trasferire in una ciotola e servire subito. È già pronta.",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [],
    "datePublished": "2025-10-01T15:36:23+02:00"
  },
  "ricette/agemono/chicken_nanban": {
    "docId": "ricette/agemono/chicken_nanban",
    "title": "Chicken Nanban",
    "seoTitle": "Chicken nanban: ricetta del pollo fritto con tartara",
    "nomeGiapponese": "チキン南蛮",
    "subtitle": "Pollo fritto di Miyazaki con salsa agrodolce e tartara",
    "description": "Ricetta del chicken nanban, il pollo fritto di Miyazaki passato nell'uovo, immerso nella salsa agrodolce nanban-zu e servito con salsa tartara giapponese.",
    "image": "/img/ricette/chicken_nanban.jpg",
    "categoryId": "agemono",
    "permalink": "/ricette/chicken-nanban/",
    "recipeCategory": "Fritti",
    "recipeKeywords": [
      "mirin",
      "kewpie",
      "pollo",
      "yoshoku",
      "secondi"
    ],
    "recipeYield": "2 persone",
    "recipeIngredient": [
      "250-300 g di petto di pollo",
      "20-25 g di farina 00",
      "1 uovo",
      "sale",
      "pepe",
      "olio per friggere",
      "18 g di salsa di soia Koikuchi",
      "18 g di salsa di soia Usukuchi",
      "9 g di mirin",
      "30 g di aceto di riso",
      "30 g di zucchero",
      "poco shichimi togarashi"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "Preparare innanzitutto il Nanban-zu. Mettere in un pentolino la salsa di soia Koikuchi, la Usukuchi, il mirin, l'aceto e lo zucchero. Portare brevemente a bollore, mescolando finché lo zucchero non sarà completamente sciolto. Togliere dal fuoco e aggiungere un poco di shichimi togarashi. Versare la salsa in un recipiente abbastanza largo da poterci immergere successivamente il pollo. Preparare quindi una delle due salse tartare e conservarla in frigorifero mentre si frigge il pollo. Eliminare l'eventuale pelle dal petto di pollo. Se il petto è particolarmente spesso, aprirlo oppure tagliarlo in modo da ottenere pezzi di spessore abbastanza uniforme. Non devono essere troppo sottili: il pollo deve rimanere succoso all'interno. Condire leggermente con sale e pepe. Passare il pollo nella farina, ricoprendolo completamente con uno strato sottile, ed eliminare bene quella in eccesso. Sbattere l'uovo in una ciotola. Immergere il pollo infarinato nell'uovo sbattuto, ricoprendolo molto bene. Scaldare l'olio a circa 170 °C. Immergere il pollo ricoperto di uovo e friggerlo fino a completa cottura e a una leggera doratura. La ricetta di Ogura indica indicativamente 5-7 minuti, ma il tempo dipende naturalmente dallo spessore della carne. Appena tolto il pollo dall'olio, immergerlo ancora caldo nel Nanban-zu. Nella ricetta di Ogura viene lasciato nella salsa per circa 30 secondi. Rigirarlo in modo che tutta la superficie assorba uniformemente la salsa, quindi scolarlo. Tagliare il pollo trasversalmente a fette, sistemarlo nel piatto e ricoprirlo generosamente con la salsa tartara scelta. Servire con cavolo cappuccio tagliato finemente, insalata e riso bianco.",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [],
    "datePublished": "2026-09-01T15:01:48+02:00"
  },
  "ricette/agemono/enoki_tatsuta-age": {
    "docId": "ricette/agemono/enoki_tatsuta-age",
    "title": "Enoki Tatsuta-age",
    "seoTitle": "Funghi enoki fritti (tatsuta-age): ricetta giapponese",
    "nomeGiapponese": "えのきの竜田揚げ",
    "subtitle": "Funghi enoki fritti croccanti",
    "description": "Ricetta degli enoki tatsuta-age, funghi enoki marinati con aglio e zenzero, passati nella fecola e fritti: croccanti, saporiti, «ladri di riso».",
    "image": "/img/ricette/enoki-tatsuta-age.jpg",
    "categoryId": "agemono",
    "permalink": "/ricette/enoki-tatsuta-age/",
    "recipeCategory": "Fritti",
    "recipeKeywords": [
      "enoki",
      "shoyu",
      "sesamo",
      "potato_starch",
      "verdure",
      "antipasti"
    ],
    "recipeYield": null,
    "recipeIngredient": [
      "1 confezione di funghi enoki",
      "2 cucchiai di salsa di soia o salsa yakiniku",
      "½ cucchiaio di maionese tipo Kewpie",
      "2 cm di pasta di zenzero fresco",
      "2 cm di pasta d'aglio",
      "1 cucchiaio di semi di sesamo",
      "3 cucchiai di fecola di patate (katakuriko)",
      "Olio di semi per friggere q.b."
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "Iniziamo preparando i funghi enoki. È importante rimuovere la base (la parte terrosa), ma fate attenzione a non tagliare troppo in alto: i funghi devono rimanere uniti alla base per facilitare la frittura e mantenere la forma a ventaglio. Una volta puliti, dividete il mazzo in circa 8 piccoli mazzetti. Prendete un sacchetto per alimenti in plastica (tipo quelli per il gelo) e inserite i mazzetti di enoki insieme alla salsa di soia (o yakiniku), alla maionese, allo zenzero e all'aglio. Chiudete il sacchetto e massaggiate delicatamente affinché la marinatura penetri bene tra le fibre dei funghi. Lasciate riposare per circa 10 minuti in modo che i sapori vengano assorbiti. Passato il tempo di marinatura, scolate i funghi dal liquido in eccesso e trasferiteli in un nuovo sacchetto pulito. Aggiungete i semi di sesamo e la fecola di patate. Il segreto per una panatura perfetta è aggiungere la fecola un cucchiaio alla volta, scuotendo bene il sacchetto per distribuirla uniformemente su ogni mazzetto. In una padella antiaderente, scaldate una piccola quantità di olio di semi a fuoco medio. Quando l'olio è ben caldo, adagiate i mazzetti di enoki ben distanziati tra loro. Friggete finché non raggiungono un bel colore dorato e una consistenza croccante su entrambi i lati.",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [
      "uK4SKPruJSI"
    ],
    "datePublished": "2026-02-07T20:14:52+01:00"
  },
  "ricette/agemono/kara-age": {
    "docId": "ricette/agemono/kara-age",
    "title": "Kara-Age",
    "seoTitle": "Kara-age: ricetta del pollo fritto giapponese",
    "nomeGiapponese": "唐揚げ",
    "subtitle": "Il pollo fritto giapponese",
    "description": "Ricetta del kara-age, il pollo fritto giapponese con coscia e sottocoscia disossata: marinatura, panatura e frittura per un risultato croccante.",
    "image": "/img/ricette/karaage.jpg",
    "categoryId": "agemono",
    "permalink": "/ricette/kara-age/",
    "recipeCategory": "Fritti",
    "recipeKeywords": [
      "mirin",
      "potato_starch",
      "kewpie",
      "sake",
      "pollo",
      "antipasti",
      "secondi"
    ],
    "recipeYield": null,
    "recipeIngredient": [
      "Coscia e sottocoscia di pollo disossata, con la pelle",
      "1 cucchiaio di salsa di soia",
      "1 cucchiaio di mirin",
      "1 cucchiaio di sake",
      "1 spicchio d'aglio",
      "1 pezzetto di zenzero, grande piu' o meno come l'aglio",
      "Fecola di patate per infarinare",
      "Olio per friggere (arachide o girasole o canola)",
      "Maionese Kewpie",
      "Shichimi togarashi",
      "oppure una fettina di limone da spremere sopra"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "Tagliare il pollo in cubetti di circa 4 centimetri di lato, l'importante è che siano tutti più o meno delle stesse dimensioni, così che si cuociano uniformemente, meglio pezzi un po' piu cicciottelli che restano piu' umidi e danno piu' gusto. Preparare la marinatura, unendo mirin, sake, salsa di soia, e zenzero e aglio grattugiati (o spremuti brutalmente con uno schiaccia aglio). Mettere tutto in una ciotola, coprire con la pellicola e lasciar marinare in frigo per minimo 2 ore, anche se 24 ore e' l'ideale. Dopo la marinatura, infarinare il pollo nella fecola di patate, senza lasciare zone scoperte. Cercare di rimuovere tutta la farina in eccesso, facendo una infarinatura uniforme e leggera. Scaldare l’olio a 160 gradi e friggere una volta (4-5 pezzetti di pollo alla volta, in modo che non si attacchino tra di loro) per circa 90-120 secondi a seconda delle dimensioni del pollo. Lasciare scolare e riposare il pollo per qualche minuto, poi friggere nuovamente, questa volta a 180 gradi per circa 45 secondi - 1 minuto. Di nuovo far asciugare su una griglia, e gustare con la salsa (io uso Maionese Kewpie condita con lo shichimi togarashi). In alternativa, come facciamo anche noi con i fritti, potete gustarlo con una fettina di limone spremuta.",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [
      "7VbEkKBAs-g"
    ],
    "datePublished": "2021-08-12T12:23:31+02:00"
  },
  "ricette/gohanmono/gohan": {
    "docId": "ricette/gohanmono/gohan",
    "title": "Riso giapponese in pentola",
    "seoTitle": "Come cuocere il riso giapponese in pentola: ricetta",
    "nomeGiapponese": "ご飯",
    "subtitle": "La cottura del riso sul fornello",
    "description": "Come cuocere il riso giapponese in pentola sul fornello, senza cuociriso: la ricetta passo passo, con dosi di acqua e tempi per un risultato perfetto.",
    "image": "/img/ricette/ciotola-di-riso.jpg",
    "categoryId": "gohanmono",
    "permalink": "/ricette/riso-giapponese-in-pentola/",
    "recipeCategory": "Riso",
    "recipeKeywords": [
      "rice",
      "vegan"
    ],
    "recipeYield": null,
    "recipeIngredient": [
      "1 misurino preciso di Riso giapponese (varietà Japonica o Originario)",
      "1 misurino (più mezzo centimetro) di acqua fredda"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "Il primo passo fondamentale è la scelta del riso. Dimenticate le varietà nostrane come Carnaroli o Arborio, e anche quelle orientali come Basmati o Jasmine (che si cuociono per assorbimento ma non sono adatte alla cucina giapponese). Orientatevi su varietà Japonica o, più semplicemente, sul comunissimo riso Originario, che si trova in ogni supermercato. È essenziale misurare la quantità di riso con estrema precisione: anche pochi millimetri in più o in meno nel misurino possono alterare il risultato finale. Una volta misurato, il riso va lavato accuratamente. Questo passaggio è cruciale e richiede delicatezza: non dovete assolutamente sfregare i chicchi tra loro, altrimenti si romperanno. Utilizzate la mano \"a rastrellino\", muovendola circolarmente nell'acqua, poi scolate e ripetete l'operazione dalle 3 alle 10 volte, finché l'acqua di risciacquo non risulterà quasi trasparente. Dopo l'ultimo risciacquo, scolate il riso senza lasciarlo in ammollo, per limitare di introdurre altre variabili. La scelta della pentola è altrettanto importante. Evitate pentole in alluminio (sia normali che smaltate); l'ideale è una pentola in acciaio con il fondo molto spesso o una cocotte in ghisa. Versate il riso lavato nella pentola e aggiungete un misurino pieno d'acqua, più circa mezzo centimetro aggiuntivo (questa è la quantità ideale, ma dovrete imparare a conoscere il vostro riso per affinare la dose). Mettete il coperchio, che non dovrà mai essere tolto per tutta la durata della cottura. Accendete il fuoco al massimo. Dovrete fare affidamento al vostro udito e alla vista: quando sentirete il rumore dell'acqua in ebollizione e vedrete uscire un po' di vapore dal coperchio, abbassate immediatamente la fiamma al minimo. A partire da questo momento, lasciate cuocere per esattamente 10 minuti. Trascorsi i 10 minuti, spegnete il fuoco e, sempre senza aprire il coperchio, lasciate riposare il riso per altri 15 minuti: questo tempo è necessario per completare la cottura a vapore. Finalmente potete togliere il coperchio. Se avete seguito tutti i passaggi, il riso sarà sgranato, lucido e non si sarà incollato o bruciato sul fondo. Tuttavia, come abbiamo visto, questo metodo richiede attenzione costante; se volete un risultato garantito e meno stress, il consiglio è sempre quello di affidarsi a una cuociriso!",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [
      "Dwru1wxbBek"
    ],
    "datePublished": "2026-05-18T12:11:41+02:00"
  },
  "ricette/gohanmono/gyudon": {
    "docId": "ricette/gohanmono/gyudon",
    "title": "Gyudon",
    "seoTitle": "Gyudon: ricetta del riso con manzo e cipolla",
    "nomeGiapponese": "牛丼",
    "subtitle": "Riso con manzo e cipolla",
    "description": "Ricetta del gyudon, la ciotola di riso giapponese con manzo e cipolla cotti in dashi, salsa di soia, mirin e sake, servita con lo zenzero rosso beni shoga.",
    "image": "/img/ricette/gyudon.jpg",
    "categoryId": "gohanmono",
    "permalink": "/ricette/gyudon/",
    "recipeCategory": "Riso",
    "recipeKeywords": [
      "beni_shoga",
      "mirin",
      "rice",
      "sake",
      "manzo",
      "primi"
    ],
    "recipeYield": "2 persone",
    "recipeIngredient": [
      "riso bianco",
      "300 g di manzo, io uso il cappello del prete tagliato a macchina, e' meglio usare un taglio molto grasso",
      "1/2 cipolla gialla",
      "1 cipollina verde",
      "Beni shoga per guarnire",
      "150 ml di dashi",
      "3-4 cucchiai di salsa di soia",
      "2 cucchiai di mirin",
      "2 cucchiai di sake"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "Taglia la cipolla a fettine sottili per il lungo, e la cipollina verde a rondelle sottili. In una padella mmetti il dashi, la salsa di soia, il mirin e il sake e le cipolle, fai cuocere a fuoco medio fino a che le cipolle non si ammorbidiscono. Usa un coperchio per non far evaporare il brodo. Dopo 2-3 minuti aggiungi la carne e fai cuocere finche' la carne non e' piu' rosa. Quando la carne e' cotta, spegni il fuoco e aggiungi la cipollina verde. Versa il tutto sopra il riso caldo e guarnisci con beni shoga.",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [
      "KYZHouOLnr4"
    ],
    "datePublished": "2024-05-01T10:21:45+02:00"
  },
  "ricette/gohanmono/hamburger_don": {
    "docId": "ricette/gohanmono/hamburger_don",
    "title": "Hamburger Don",
    "seoTitle": "Hamburger don: ricetta del donburi con carne e uova",
    "nomeGiapponese": null,
    "subtitle": "Riso con carne e uova",
    "description": "Ricetta dell'hamburger don, una ciotola di riso con carne macinata, uova e salsa al ketchup e Worcestershire: un donburi yoshoku facile e veloce.",
    "image": "/img/ricette/hamburger_don.jpg",
    "categoryId": "gohanmono",
    "permalink": "/ricette/hamburger-donburi/",
    "recipeCategory": "Riso",
    "recipeKeywords": [
      "rice",
      "carne",
      "uova",
      "yoshoku",
      "primi"
    ],
    "recipeYield": "1 persona",
    "recipeIngredient": [
      "Una ciotola di Riso caldo",
      "150g di Carne macinata a piacere (manzo, maiale o mista)",
      "1 Uovo",
      "1/2 Cipolla",
      "Sale e pepe q.b.",
      "1 cucchiaio di Olio di semi",
      "1 cucchiaio di Ketchup",
      "1 cucchiaio di Salsa Worcestershire",
      "2 cucchiai di Salsa Tonkatsu"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "Tritare finemente la cipolla. Scaldare l'olio di semi in una padella a fuoco medio. Aggiungere la cipolla e soffriggere finché non appassisce. Aggiungere la carne macinata mista, condire con sale e pepe. Continuare a cuocere, premendo la carne per rosolarla e sgranarla, finché non è ben cotta. Aggiungere il ketchup e la salsa Worcestershire e saltare per 1-2 minuti finché il liquido in eccesso non evapora. Creare tre incavi nel composto di carne. Rompere un uovo in ciascun incavo. Abbassare la fiamma e cuocere per circa 5 minuti, o finché le uova non raggiungono la cottura desiderata. Mettere il riso caldo nelle ciotole individuali e adagiarvi sopra il composto di carne e uova.",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [
      "SJweMEALMks"
    ],
    "datePublished": "2025-10-30T12:42:13+01:00"
  },
  "ricette/gohanmono/nira_shio_kombu_onigiri": {
    "docId": "ricette/gohanmono/nira_shio_kombu_onigiri",
    "title": "Nira shio kombu no maze onigiri",
    "seoTitle": "Maze onigiri con nira e shio kombu: ricetta",
    "nomeGiapponese": "ニラ塩昆布の混ぜおにぎり",
    "subtitle": "Onigiri misti con erba aglina e alga kombu",
    "description": "Ricetta dei maze onigiri con erba aglina (nira), shio kombu, katsuobushi e olio di sesamo mescolati al riso caldo: polpette di riso ricche di umami.",
    "image": "/img/ricette/nira_shio_kombu_onigiri.jpg",
    "categoryId": "gohanmono",
    "permalink": "/ricette/nira-shio-kombu-maze-onigiri/",
    "recipeCategory": "Riso",
    "recipeKeywords": [
      "rice",
      "sesamo",
      "sesame_oil",
      "kombu",
      "katsuobushi",
      "nori",
      "nira"
    ],
    "recipeYield": null,
    "recipeIngredient": [
      "Riso bianco (ben caldo)",
      "Nira (erba aglina)",
      "Sesamo",
      "Olio di sesamo",
      "Shio kombu (striscioline di alga kombu salata)",
      "Katsuobushi",
      "Alga Nori",
      "Sale q.b."
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "Iniziamo tritando finemente l'erba aglina (nira) al coltello. In una ciotola capiente, disponiamo il riso cotto, che per questa preparazione deve essere rigorosamente ben caldo. Aggiungiamo in grande abbondanza la nira, il sesamo, un bel giro di olio di sesamo, lo shio kombu e il katsuobushi. Con l'aiuto di una spatola, mischiamo bene tutto il composto. Passiamo ora alla formatura delle nostre magiche polpette di riso giapponesi. È fondamentale avere le mani bagnate e ben salate per evitare che il riso si attacchi e per dare sapidità all'esterno. L'arte dell'onigiri sta nell'appallottolare e \"striangolare\" il composto con delicatezza: non dobbiamo fare una palla appiccicosa, ma dobbiamo assicurarci di mantenerlo arioso e \"fluffoso\" all'interno. Per aiutare gli onigiri a mantenere perfettamente la forma, è consentito e suggerito avvilupparli strettamente nella pellicola da cucina. Li lasciamo riposare così finché non si potranno raffreddare e solidificare a dovere. Il tocco finale è l'alga. Prendiamo un foglio di alga nori e, prestando attenzione, lo passiamo direttamente sopra la fiamma viva del fornello per averla bella croccante. Liberiamo gli onigiri dalla pellicola, li avvolgiamo nella nori appena tostata e la magia è servita.",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [
      "wEFtXLWRuTQ"
    ],
    "datePublished": "2026-04-27T08:56:46+02:00"
  },
  "ricette/gohanmono/onigiri": {
    "docId": "ricette/gohanmono/onigiri",
    "title": "Onigiri al Tonno e Maionese",
    "seoTitle": "Onigiri: ricetta con tonno e maionese",
    "nomeGiapponese": "ツナマヨおにぎり",
    "subtitle": "Polpette di riso ripiene",
    "description": "Ricetta degli onigiri, le polpette di riso giapponesi: come modellarli, avvolgerli nel nori e farcirli con tonno e maionese (tsunamayo).",
    "image": null,
    "categoryId": "gohanmono",
    "permalink": "/ricette/onigiri/",
    "recipeCategory": "Riso",
    "recipeKeywords": [
      "nori",
      "rice"
    ],
    "recipeYield": "2 onigiri",
    "recipeIngredient": [
      "1 tazza di Riso per sushi",
      "1 tazza e un cicinino di più di acqua",
      "120g di Tonno sott'olio (o al naturale)",
      "3-4 cucchiai di Maionese (meglio la Kewpie)",
      "Sale fino",
      "2 Fogli di Alga Nori"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "Sciacqua il riso sotto acqua fredda fino a che l'acqua non risulta limpida. Cuoci il riso con la quantità di acqua indicata, utilizzando una pentola con coperchio o una cuociriso. Una volta cotto, lascia riposare coperto per 10 minuti. Mentre il riso cuoce, prepariamo il ripieno. Scola il tonno molto accuratamente. In una ciotola, mescola il tonno con la maionese fino a ottenere un composto omogeneo e cremoso, ma non eccessivamente liquido. Puoi aggiungere un pizzico di pepe nero o meglio ancora di shichimi togarashi). Tieni una piccola ciotola d'acqua con un pizzico di sale. Bagna le mani con l'acqua salata: questo aiuterà a non far attaccare il riso e a condire l'esterno dell'onigiri. Prendi una porzione di riso cotto, grande piu o meno come una palla da tennis, e appiattiscila nel palmo della mano, creando una conca al centro. Metti un cucchiaio abbondante di ripieno di tonno e maionese nella conca. Copri il ripieno con il riso circostante e sigillalo completamente, poi modella il tutto con entrambe le mani nella classica forma triangolare, premendo delicatamente per compattare. Taglia i fogli di alga nori a strisce (circa 3-4 cm di larghezza). Avvolgi una striscia alla base dell'onigiri, lasciando le estremità rivolte verso l'esterno, per creare un pratico punto in cui afferrare lo snack senza toccare il riso.",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [
      "okzY1FVMwDg"
    ],
    "datePublished": "2021-05-23T18:10:27+02:00"
  },
  "ricette/gohanmono/onigiri_kimchi_asiago": {
    "docId": "ricette/gohanmono/onigiri_kimchi_asiago",
    "title": "Onigiri Kimchi e Asiago",
    "seoTitle": "Onigiri con kimchi e asiago: ricetta in padella",
    "nomeGiapponese": null,
    "subtitle": "Onigiri fusion croccanti in padella",
    "description": "Ricetta degli onigiri con kimchi e formaggio asiago, rosolati in padella finché diventano croccanti: una contaminazione nippo-coreana-italiana golosissima.",
    "image": "/img/ricette/onigiri_kimchi_asiago.jpg",
    "categoryId": "gohanmono",
    "permalink": "/ricette/onigiri-kimchi-asiago/",
    "recipeCategory": "Riso",
    "recipeKeywords": [
      "rice",
      "nori"
    ],
    "recipeYield": null,
    "recipeIngredient": [
      "Riso bianco cotto al vapore (deve essere bello fumante)",
      "Kimchi",
      "Formaggio Asiago",
      "Alga Nori",
      "Olio di semi q.b."
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "Iniziamo la preparazione tritando finemente al coltello il kimchi e grattugiando il formaggio Asiago. In una ciotola capiente, uniamo questi due ingredienti al riso. È fondamentale che il riso sia ancora ben caldo, mi raccomando bello fumante, affinché i sapori si amalgamino perfettamente e il formaggio inizi a sciogliersi. Mescoliamo il composto con gran delicatezza: non vogliamo fare un pappone. Passiamo ora alla formatura. Ci bagniamo ben bene le mani con l'acqua per impedire al riso di appiccicarsi e iniziamo a striangolare il composto, compattandolo fino a dargli la classica forma a triangolo. Non preoccupatevi se all'inizio non vengono dei bellissimi onigiri. Un trucco professionale per assicurarci che tengano bene la forma è avvolgere ogni onigiri con della pellicola da cucina e farli riposare per una mezz'oretta, affinché si compattino bene. Trascorso il tempo di riposo, ungiamo una padella con un po' di olio di semi e la scaldiamo a fuoco basso. Adagiamo delicatamente i nostri onigiri e li facciamo croccare a fiamma bassa da tutti i lati, ma proprio tutti. Per completare, come dei veri professionisti, facciamo croccare la nostra alga nori passandola rapidamente a fiamma viva sul fornello. Capirete che è bella secca quando si spezzerà da sola. Aggiungiamo l'alga all'ultimo momento, a mo' di tovagliolino edibile, in maniera che rimanga bella croccante mentre addentiamo il nostro onigiri filante e saporito.",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [
      "KNOLKWzaFMs"
    ],
    "datePublished": "2026-04-01T19:49:18+02:00"
  },
  "ricette/gohanmono/onigiri_sakura_ebi": {
    "docId": "ricette/gohanmono/onigiri_sakura_ebi",
    "title": "Onigiri ai Sakura Ebi",
    "seoTitle": "Onigiri ai sakura ebi: ricetta con gamberetti essiccati",
    "nomeGiapponese": "桜えびの混ぜおにぎり",
    "subtitle": "Onigiri con microgamberetti rosa e shiso",
    "description": "Una ricetta deliziosa per preparare i \"maze onigiri\" con Sakura Ebi (microgamberetti rosa), erba cipollina, sesamo e alga shio kombu.",
    "image": "/img/ricette/onigiri_sakura_ebi.jpg",
    "categoryId": "gohanmono",
    "permalink": "/ricette/onigiri-sakura-ebi/",
    "recipeCategory": "Riso",
    "recipeKeywords": [
      "rice",
      "sesamo",
      "shoyu",
      "kombu",
      "sakura ebi"
    ],
    "recipeYield": null,
    "recipeIngredient": [
      "Riso bianco caldo per onigiri",
      "Sakura Ebi (microgamberetti rosa secchi)",
      "Erba cipollina fresca tritata",
      "Semi di Sesamo",
      "Salsa di soia (Shoyu)",
      "Shio Kombu (alga kombu sotto sale)",
      "Acqua e sale per la formatura"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "Per iniziare, versate il riso caldo appena cotto in una ciotola capiente. Aggiungete i delicati Sakura Ebi, l'erba cipollina fresca tritata, una spolverata di semi di sesamo e un filo di salsa di soia. Con l'aiuto di una spatola (shamoji), mescolate il tutto con cura. È fondamentale utilizzare un movimento \"convettivo\", dal basso verso l'alto, per non schiacciare i chicchi di riso. Aggiungete anche lo shio kombu, che agirà da vero e proprio \"turbo\" per il sapore, donando una spinta di umami incredibile. Mescolate nuovamente fino a distribuire tutti gli ingredienti in modo uniforme. Ora è il momento di formare gli onigiri. Bagnatevi le mani con dell'acqua e salatele abbondantemente. Prelevate una porzione di riso condito (se lo desiderate, potete aggiungere un cuore di prugna umeboshi al centro) e chiudetela delicatamente. Iniziate a \"striangolare\" la polpetta tra i palmi delle mani per darle la classica forma. I vostri onigiri ai Sakura Ebi sono pronti per essere gustati o confezionati per un pranzo fuori casa!",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [
      "3kV_q6itqko"
    ],
    "datePublished": "2026-07-02T19:26:45+02:00"
  },
  "ricette/gohanmono/oyakodon": {
    "docId": "ricette/gohanmono/oyakodon",
    "title": "Oyakodon",
    "seoTitle": "Oyakodon: ricetta del riso con pollo e uova",
    "nomeGiapponese": "親子丼",
    "subtitle": "Riso con pollo e uova",
    "description": "Ricetta dell'oyakodon: riso con pollo, cipolla e uova cotti nel dashi con salsa di soia e mirin. La «carbonara giapponese», facile e veloce.",
    "image": "/img/ricette/oyakodon.jpg",
    "categoryId": "gohanmono",
    "permalink": "/ricette/oyakodon/",
    "recipeCategory": "Riso",
    "recipeKeywords": [
      "mirin",
      "negi",
      "rice",
      "sake",
      "pollo",
      "uova",
      "primi"
    ],
    "recipeYield": "1 persona",
    "recipeIngredient": [
      "riso bianco",
      "2 uova grandi",
      "60 ml dashi",
      "30 ml di salsa di soia",
      "60 ml di mirin",
      "mezza cipolla bianca",
      "2 cosce di pollo o quantita' equivalente del taglio che preferite",
      "cipolline o negi o prezzemolo (meglio quello giapponese) per decorare",
      "2 cucchiai di sake",
      "olio di semi di arachide"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "L'Oyakodon va fatto su una padellina monoporzione, perche' poi lo fai scivolare tutto direttamente sulla ciotola di riso (caldo) Taglia la cipolla a fettine secondo la lunghezza della cipolla, il pollo a cubetti, e le cipolline a rondelle o losanghe. Rompi le uova in una ciotolina, e mescolale delicatamente (senza sbatterle) con le bacchette. Marina il pollo nel sake per 20 minuti. Asciuga bene il pollo e fallo rosolare a fuoco basso girandolo una sola volta quando si e' dorato. Quando e' dorato da entrambi i lati, toglierlo dalla padellina e metterlo da parte. Versa il dashi, il mirin e la salsa di soia nel pentolino, accendi il fuoco, aggiungi le cipolle e fai sobollire a fuoco medio-basso per 4 minuti. A questo punto abbassa la fiamma, e aggiungi il pollo. Fai sobollire per altri 2 minuti, fin quando il pollo non e' completamente cotto e il brodo non si e' ristretto un po'. Alza il fuoco a medio, versa delicatamente 2/3 dell'uovo cercando di coprire tutto. Mischia il resto dell'uovo alle cipolline e mettilo da parte. Fai andare 30-40 secondi a fuoco medio, poi abbassa la fiamma e cuoci un altro minuto, il brodo non si deve essere asciugato. Mischia molto delicatamente, e versa il restante uovo con le cipolline. A questo punto, spegni pure la fiamma e fai cuocere con il calore residuo per un altro minuto. La ricetta originale (come piace a me) prevede che l'uovo resti mezzo crudo e bello bavoso. Trasferisci il contenuto del pentolino direttamente sul riso facendocelo scivolare sopra. Servire caldo.",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [],
    "datePublished": "2021-10-12T12:10:43+02:00"
  },
  "ricette/gohanmono/soborodon": {
    "docId": "ricette/gohanmono/soborodon",
    "title": "Soboro Don",
    "seoTitle": "Soboro don: ricetta del riso con pollo macinato e uova",
    "nomeGiapponese": "そぼろ丼",
    "subtitle": "Uova e pollo macinato su una ciotola di riso",
    "description": "Ricetta del soboro don, la ciotola di riso giapponese con pollo macinato allo zenzero, uova strapazzate e piselli: colorata, sfiziosa e ricca di proteine.",
    "image": "/img/ricette/soboro_don.jpg",
    "categoryId": "gohanmono",
    "permalink": "/ricette/soboro-don/",
    "recipeCategory": "Riso",
    "recipeKeywords": [
      "beni_shoga",
      "mirin",
      "shoyu",
      "rice",
      "sake",
      "pollo",
      "uova",
      "primi"
    ],
    "recipeYield": "2 persone",
    "recipeIngredient": [
      "Riso bianco cotto al vapore q.b.",
      "2 uova",
      "200g di carne macinata di pollo",
      "1 cucchiaio di Mirin",
      "1 cucchiaio di Sake",
      "2 cucchiai di Salsa di soia (Shoyu)",
      "Zenzero fresco (una piccola noce)",
      "Piselli sbollentati (per guarnire)",
      "Beni Shoga (zenzero rosso marinato) q.b.",
      "Olio di semi q.b."
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "Iniziamo occupandoci delle uova, che andranno a formare la prima metà del nostro colorato mosaico. Rompiamo le uova in una ciotola, sbattiamole leggermente con le bacchette e versiamole in una padella scaldata con un filo d'olio. Dobbiamo strapazzarle in modo continuo e veloce, cercando di creare dei grumi piccoli e soffici, senza seccarle troppo. Una volta pronte, trasferiamole su un piatto e teniamole da parte. Nella stessa padella (non serve lavarla), inseriamo la carne macinata di pollo cruda. Aggiungiamo subito i condimenti: il mirin, il sake, la salsa di soia e lo zenzero fresco grattugiato. Accendiamo il fuoco e iniziamo a cuocere sgranando la carne in continuazione con una spatola di legno. Questo passaggio è fondamentale: la carne deve cuocersi sminuzzandosi il più possibile, assorbendo tutti i liquidi della marinatura. Continuiamo la cottura fino a quando il sughetto sul fondo non si sarà quasi completamente asciugato, lasciando il macinato saporito e ben sgranato. Ora arriva il momento più divertente: l'assemblaggio. Prepariamo una ciotola capiente creando una base soffice di riso bianco. Disponiamo le uova strapazzate su una metà della ciotola e il macinato di pollo sull'altra metà. Per separare queste due \"tifoserie\", creiamo una coreografica linea di demarcazione centrale utilizzando i piselli sbollentati. Infine, per dare un tocco di acidità che pulisce il palato e un accento di colore rosso vivo, adagiamo al centro un ciuffetto di beni shoga. Il vostro Soboro Don è pronto per essere ammirato e, soprattutto, divorato!",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [
      "K7zTH4QJgds"
    ],
    "datePublished": "2026-03-20T08:32:38+01:00"
  },
  "ricette/gohanmono/takenoko_gohan": {
    "docId": "ricette/gohanmono/takenoko_gohan",
    "title": "Takenoko Gohan",
    "seoTitle": "Takenoko gohan: ricetta del riso con germogli di bambù",
    "nomeGiapponese": "たけのこご飯",
    "subtitle": "Riso con germogli di bambù",
    "description": "Ricetta del takenoko gohan, il riso giapponese di primavera cotto con germogli di bambù, aburaage e dashi, profumato con le foglioline di kinome.",
    "image": "/img/ricette/takenoko_gohan.jpg",
    "categoryId": "gohanmono",
    "permalink": "/ricette/takenoko_gohan/",
    "recipeCategory": "Riso",
    "recipeKeywords": [
      "takenoko",
      "mirin",
      "rice",
      "shoyu",
      "primaverile",
      "verdure",
      "primi"
    ],
    "recipeYield": "2 persone",
    "recipeIngredient": [
      "2 misurini di Riso (circa 300g)",
      "120-150g di Germogli di bambù già bolliti",
      "1 foglio piccolo di Aburaage (tofu fritto sottile)",
      "Qualche foglia di Kinome (germogli di pepe sansho) per guarnire (opzionale)",
      "Circa 300ml di Dashi",
      "2 cucchiai e mezzo di Shoyu (salsa di soia)",
      "2 cucchiai e mezzo di Mirin"
    ],
    "instructionSteps": [
      {
        "name": "1. Preparazione degli ingredienti",
        "text": "Prima di tutto, lava il riso e lascialo in ammollo in acqua per circa 30 minuti - 1 ora. L'ammollo è fondamentale per ottenere un riso soffice e ben cotto. Taglia i germogli di bambù: per la punta morbida, taglia a fettine sottili seguendo le fibre; per la parte della radice più dura, taglia \"a ventaglio\" o a cubetti, tagliando contro fibra. Se vuoi che il bambù si amalgami meglio al riso, puoi tagliare tutto a cubetti di circa 1 cm. Taglia l'aburaage a dadini fini (circa 5-6 mm).",
        "anchor": "1-preparazione-degli-ingredienti"
      },
      {
        "name": "2. Preparazione per la cottura",
        "text": "Scola bene il riso che hai lasciato in ammollo e mettilo nel cestello del cuociriso (o nella pentola se cuoci sul gas). Aggiungi prima i condimenti liquidi: la salsa di soia e il mirin. Successivamente, aggiungi il dashi fino a raggiungere il livello indicato per 2 misurini (\"go\") nel cuociriso (che corrisponde a circa 300ml di liquido totale, ma affidati alla tacca del cuociriso se presente).",
        "anchor": "2-preparazione-per-la-cottura"
      },
      {
        "name": "3. Cottura",
        "text": "Mescola leggermente il riso con il condimento. Posiziona sopra il riso i germogli di bambù e l'aburaage, distribuendoli uniformemente senza mescolare (lasciali in superficie). Avvia la cottura del riso in modalità normale.",
        "anchor": "3-cottura"
      },
      {
        "name": "4. Servizio",
        "text": "Una volta cotto, mescola delicatamente il riso dal basso verso l'alto per distribuire gli ingredienti. Servi in una ciotola e guarnisci con una fogliolina di Kinome fresca (o battuta leggermente tra le mani per sprigionare l'aroma).",
        "anchor": "4-servizio"
      }
    ],
    "videoIds": [],
    "datePublished": "2026-01-01T16:54:52+01:00"
  },
  "ricette/gohanmono/takenoko_to_aburaage_takikomi_gohan": {
    "docId": "ricette/gohanmono/takenoko_to_aburaage_takikomi_gohan",
    "title": "Takenoko to Aburaage no Takikomi Gohan",
    "seoTitle": "Takikomi gohan con bambù e aburaage: ricetta",
    "nomeGiapponese": "たけのこと油揚げの炊き込みご飯",
    "subtitle": "Riso magico in cuociriso con bambù e tofu fritto",
    "description": "Ricetta del takikomi gohan con germogli di bambù e aburaage (tofu fritto): riso cotto nel cuociriso con dashi, soia e mirin. Facile e primaverile.",
    "image": "/img/ricette/takenoko_to_aburaage_no_takikomi_gohan.jpg",
    "categoryId": "gohanmono",
    "permalink": "/ricette/takenoko_to_aburaage_no_takikomi_gohan/",
    "recipeCategory": "Riso",
    "recipeKeywords": [
      "takenoko",
      "rice",
      "shoyu",
      "mirin",
      "sake",
      "negi",
      "primaverile",
      "verdure",
      "primi"
    ],
    "recipeYield": null,
    "recipeIngredient": [
      "1 misurino di Riso bianco varietà originario",
      "Tofu fritto (Aburaage)",
      "Germogli di bambù (Takenoko)",
      "1 cucchiaio di Salsa di soia (Shoyu)",
      "1 cucchiaio di Mirin",
      "1 cucchiaio di Sake",
      "1 cucchiaino di Dashi in polvere",
      "Acqua q.b.",
      "Cipollotto verde (Negi)"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "Per prima cosa ci occupiamo del tofu fritto, che necessita di un passaggio specifico: va lavato abbondantemente con acqua bollente, poi va strizzato con le mani e ben asciugato con della carta assorbente per fargli perdere tutto l'olio in eccesso. Una volta sgrassato, lo tagliamo a fettine sottili. Procediamo tagliando a fette anche il germoglio di bambù e immergiamo la parte verde del cipollotto tagliata a rondelle in una ciotola con acqua e ghiaccio. Passiamo alla preparazione del riso: utilizziamo un misurino preciso di varietà originario e lo laviamo più volte, scolandolo e massaggiandolo sotto l'acqua, finché l'acqua di risciacquo non diventerà completamente trasparente. Quando siamo soddisfatti del risultato, scoliamo bene il riso. Nello stesso misurino del riso uniamo la salsa di soia, il mirin, il sake e il dashi in polvere. A questa miscela di sapori aggiungiamo dell'acqua fresca fino a raggiungere lo stesso esatto volume del riso utilizzato in partenza. Se vogliamo fare più porzioni, basta moltiplicare tutto per il numero di misurini di riso che vogliamo cuocere. A questo punto componiamo il piatto direttamente nel cestello del cuociriso: inseriamo sul fondo il riso pulito, versiamo tutto il liquido e disponiamo sulla superficie i pezzetti di bambù e tofu fritto. Avviamo la cottura e lasciamo compiere la magia. Una volta terminata la cottura, apriamo il coperchio e diamo una bella mescolata al riso, portando in superficie la crosticina che si sarà formata sul fondo. Non ci resta che impiattare in una ciotola, guarnire con le magiche cipolline scolate dall'acqua e ghiaccio, e gustare.",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [
      "2_bqX5GQij0"
    ],
    "datePublished": "2026-04-14T15:33:39+02:00"
  },
  "ricette/gohanmono/takikomi_gohan": {
    "docId": "ricette/gohanmono/takikomi_gohan",
    "title": "Takikomi Gohan",
    "seoTitle": "Takikomi gohan: ricetta del riso misto giapponese",
    "nomeGiapponese": "炊き込みご飯",
    "subtitle": "Riso misto svuotafrigo",
    "description": "Ricetta del takikomi gohan, il riso giapponese cotto nel cuociriso insieme a pollo, shiitake, carote e dashi: un piatto svuotafrigo facile e saporito.",
    "image": null,
    "categoryId": "gohanmono",
    "permalink": "/ricette/takikomi_gohan/",
    "recipeCategory": "Riso",
    "recipeKeywords": [
      "mirin",
      "rice",
      "shiitake",
      "primi"
    ],
    "recipeYield": "1 persona",
    "recipeIngredient": [
      "1 tazza di riso",
      "1 cucchiaio di salsa di soia",
      "1 cucchiaio di mirin",
      "1 tazza di dashi",
      "1 pizzico di sale (un cucchiaino piccolo? Da misurare)",
      "3-4 shiitake",
      "Mezza carota a julienne",
      "pollo/tonno in scatola/varie ed eventuali"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "Quando lavi il riso poi lascialo a bagno una mezz’ora e poi un quarto d’ora ad asciugare: assorbira’ meglio il condimento Metti gli shiitake a mollo nel dashi tiepido, dopo mezz’ora filtra il tutto, otterrai lo shiitake dashi. Nella risiera metti il riso, il sale (non te lo scordare, molto poco ma ci vuole) la soia e il mirin, lo shiitake dashi (deve essere della stessa quantita’ in volume del riso) e mischia bene, fai depositare il riso e poi sopra metti, a strati, gli ingredienti, dal più duro al piu’ morbido. Accendi la risiera e non toccare, gira solo quando ha finito, e vedrai che ti mangi.",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [],
    "datePublished": "2021-12-09T14:08:28+01:00"
  },
  "ricette/itamemono/kinpira_di_daikon_e_carote": {
    "docId": "ricette/itamemono/kinpira_di_daikon_e_carote",
    "title": "Kinpira di Daikon e Carote",
    "seoTitle": "Kinpira di bucce di daikon e carote: ricetta antispreco",
    "nomeGiapponese": "大根と人参の皮のきんぴら",
    "subtitle": "Recupero di bucce di verdure",
    "description": "Il Kinpira è una ricetta tradizionale giapponese velocissima e vegana, perfetta per recuperare le bucce di daikon e carote saltandole in padella.",
    "image": "/img/ricette/daikon_kinpira.jpg",
    "categoryId": "itamemono",
    "permalink": "/ricette/kinpira-di-daikon-e-carote/",
    "recipeCategory": "Saltati in padella",
    "recipeKeywords": [
      "daikon",
      "sesame_oil",
      "sake",
      "mirin",
      "shoyu",
      "sesamo",
      "verdure",
      "contorni",
      "vegan"
    ],
    "recipeYield": null,
    "recipeIngredient": [
      "Bucce di daikon",
      "Bucce di carota",
      "Olio di sesamo",
      "Un goccio di Sake",
      "Mirin",
      "Salsa di soia (Shoyu)",
      "1 cucchiaio di zucchero (opzionale)",
      "Sesamo tostato"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "Per cominciare, prendete le bucce del daikon e della carota che vi sono avanzate e tagliatele a julienne. In una padella, versate un filo di olio di sesamo e fatelo scaldare. Aggiungete le vostre verdure a julienne e spadellate fino a farle appassire per bene. A questo punto, sfumate con un goccio di sake, dopodiché aggiungete il mirin e la salsa di soia. Se vi piace un contrasto più agrodolce, potete aggiungere anche un bel cucchiaio di zucchero. Continuate a cuocere dando un paio di spadellate finché i liquidi non si saranno assorbiti quasi completamente. Quando la salsa si è assorbita, aggiungete una pioggia di sesamo tostato e mescolate. Trasferite il Kinpira in una bella ciotolina, dategli \"un'acchittata\" e completate con un altro po' di sesamo in superficie. Il vostro piatto antispreco è pronto per essere gustato! Se ti piace il kinpira, prova anche la versione classica, il kinpira di gobo.",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [
      "yO20Egoclpw"
    ],
    "datePublished": "2026-06-21T22:45:09+02:00"
  },
  "ricette/itamemono/kinpira_gobo": {
    "docId": "ricette/itamemono/kinpira_gobo",
    "title": "Kinpira Gobo",
    "seoTitle": "Kinpira gobo: ricetta della bardana e carote saltate",
    "nomeGiapponese": "きんぴらごぼう",
    "subtitle": "Radici e carote croccanti saltate in padella",
    "description": "Ricetta della kinpira gobo, bardana e carote saltate in padella con salsa di soia, mirin e sesamo: un contorno giapponese vegano, croccante e agrodolce.",
    "image": "/img/ricette/kinpira_gobo.jpg",
    "categoryId": "itamemono",
    "permalink": "/ricette/kinpira_gobo/",
    "recipeCategory": "Saltati in padella",
    "recipeKeywords": [
      "gobo",
      "sesame_oil",
      "shoyu",
      "mirin",
      "sesamo",
      "verdure",
      "vegan",
      "contorni"
    ],
    "recipeYield": "2 persone",
    "recipeIngredient": [
      "1/4 di radice di gobo (bardana)",
      "1 carota",
      "1 cucchiaio di olio di sesamo",
      "1 cucchiaio e ½ di salsa di soia",
      "1 cucchiaino di zucchero",
      "1 cucchiaio di mirin",
      "q.b. di peperoncino rosso secco a rondelle (opzionale)",
      "1 cucchiaio di semi di sesamo"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "Iniziate la preparazione pulendo le verdure e tagliandole in modo molto sottile, ricavando una julienne sia dalla carota che dalla radice di gobo. Mettete una padella sul fuoco, versate un bel giro di olio di sesamo e fatevi saltare le verdure tagliate a julienne. Una volta che avranno iniziato ad ammorbidirsi, insaporite il tutto aggiungendo la salsa di soia, lo zucchero e il mirin. Fate saltare bene il tutto in padella per far assorbire i condimenti alle verdure. Se lo desiderate, potete aggiungere alla preparazione del peperoncino rosso, che conferirà una nota piccante al piatto. Una volta pronte e ben caramellate, trasferite le verdure in una piccola ciotola e completate il vostro Kinpira con una bella spolverata di semi di sesamo prima di servire.",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [
      "YX9zj6b2YR0"
    ],
    "datePublished": "2026-09-21T14:56:29+02:00"
  },
  "ricette/itamemono/mugen_oba_nasu": {
    "docId": "ricette/itamemono/mugen_oba_nasu",
    "title": "Mugen Oba Nasu",
    "seoTitle": "Melanzane allo shiso (mugen oba nasu): ricetta veloce",
    "nomeGiapponese": "無限大葉なす",
    "subtitle": "Melanzane infinite con shiso",
    "description": "Ricetta delle mugen ōba nasu, melanzane saltate in padella con foglie di shiso e una salsa agrodolce di soia e aceto: un contorno giapponese velocissimo.",
    "image": null,
    "categoryId": "itamemono",
    "permalink": "/ricette/mugen_oba_nasu/",
    "recipeCategory": "Saltati in padella",
    "recipeKeywords": [
      "sesamo",
      "shiso",
      "verdure",
      "contorni"
    ],
    "recipeYield": null,
    "recipeIngredient": [
      "2 Melanzane grandi (circa 300g)",
      "5 foglie di Shiso",
      "1 cucchiaio di Olio vegetale",
      "1 cucchiaio di Salsa di soia",
      "½ cucchiaio di Aceto (preferibilmente di riso)",
      "½ cucchiaio di Zucchero",
      "½ cucchiaino di Brodo di pollo granulare",
      "1 cucchiaino di Aglio grattugiato",
      "1 cucchiaino di Zenzero grattugiato",
      "1 cucchiaino di Semi di sesamo tostati"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "In una ciotola capiente, unire tutti gli ingredienti per la salsa: salsa di soia, aceto, zucchero, brodo granulare, aglio, zenzero e semi di sesamo. Mescolare bene e mettere da parte. Rimuovere il gambo dalle foglie di shiso e tagliarle a julienne. Tagliare le melanzane: rimuovere il picciolo, dividerle a metà per il lungo e poi tagliare ogni metà in 3 o 4 spicchi a forma di ventaglio. Immergere gli spicchi in acqua per 5-10 minuti per eliminare l'amaro, quindi scolarli e asciugarli molto bene. Mettere le melanzane asciutte in una padella, aggiungere l'olio e mescolare per ungerle uniformemente. Cuocere a fuoco medio, prima dal lato della buccia e poi su tutti i lati, finché non saranno tenere e ben dorate. Trasferire le melanzane ancora calde direttamente nella ciotola con la salsa. Aggiungere la maggior parte dello shiso (tenendone un po' da parte per la guarnizione) e mescolare bene il tutto. Impiattare subito e guarnire con lo shiso rimasto.",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [],
    "datePublished": "2025-10-27T22:43:02+01:00"
  },
  "ricette/itamemono/nasu_niku_miso": {
    "docId": "ricette/itamemono/nasu_niku_miso",
    "title": "Nasu no Niku Miso",
    "seoTitle": "Melanzane al miso con carne (nasu niku miso): ricetta",
    "nomeGiapponese": "なすの肉味噌",
    "subtitle": "Il ragù giapponese di melanzane e carne",
    "description": "Una ricetta velocissima che unisce la cucina giapponese a quella italiana: carne trita, melanzane e miso per un condimento perfetto per il riso bianco.",
    "image": "/img/ricette/nasu_niku_miso.jpg",
    "categoryId": "itamemono",
    "permalink": "/ricette/nasu-no-niku-miso/",
    "recipeCategory": "Saltati in padella",
    "recipeKeywords": [
      "nasu",
      "miso",
      "shiso",
      "sesamo",
      "shoyu",
      "mirin",
      "sake",
      "carne",
      "verdure",
      "secondi"
    ],
    "recipeYield": null,
    "recipeIngredient": [
      "1 Melanzana",
      "Carne macinata (di maiale o mista)",
      "Mirin",
      "Sake",
      "Salsa di soia (Shoyu)",
      "Aglio tritato",
      "Zenzero tritato",
      "1 cucchiaio di Miso",
      "Foglie di Shiso",
      "Sesamo tostato"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "Per prima cosa, tagliate la melanzana in pezzi irregolari (taglio rangiri) e mettetela a cuocere in una padella con un filo di olio di semi. Quando i pezzi si saranno ammorbiditi e dorati, toglieteli dal fuoco e teneteli da parte. Nella stessa padella, mettete a cuocere la carne macinata. Conditela con con mirin, sake e salsa di soia, ed aggiungiamo un trito di aglio e zenzero. Aggiungiamo un bel cucchiaio di miso, aiutandoci con un po' d'acqua per farlo sciogliere bene. Spadellate vigorosamente fino a quando la carne sarà ben rosolata e saporita. A questo punto, riunite le melanzane cotte in precedenza alla carne e saltate tutto insieme per far amalgamare i sapori. Ed ecco pronto il vostro Nasu no niku miso, una preparazione tipica di carne macinata al miso e melanzane. Guarnite con delle foglie di shiso tagliate finemente e concludete con una bella grattata di sesamo tostato, e gustatela con una bella ciotola di riso bianco!",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [
      "oMWKn_h63x4"
    ],
    "datePublished": "2026-07-30T18:00:47+02:00"
  },
  "ricette/itamemono/shiitake_no_miso_itame": {
    "docId": "ricette/itamemono/shiitake_no_miso_itame",
    "title": "Shiitake no Miso Itame",
    "seoTitle": "Funghi shiitake al miso saltati in padella: ricetta",
    "nomeGiapponese": "しいたけの味噌炒め",
    "subtitle": "Funghi shiitake saltati con salsa al miso bianco",
    "description": "Shiitake no Miso Itame: funghi shiitake freschi saltati velocemente in padella con olio all'aglio e mantecati fuori dal fuoco con una salsa a base di miso bianco, mirin e sake. Una ricetta vegana pronta in meno di due minuti.",
    "image": "/img/ricette/shiitake_no_miso_itame.jpg",
    "categoryId": "itamemono",
    "permalink": "/ricette/shiitake_no_miso_itame/",
    "recipeCategory": "Saltati in padella",
    "recipeKeywords": [
      "shiitake",
      "miso",
      "mirin",
      "sake",
      "vegan",
      "verdure",
      "contorni"
    ],
    "recipeYield": null,
    "recipeIngredient": [
      "Funghi shiitake freschi q.b.",
      "1 spicchio d'aglio",
      "Olio di semi q.b.",
      "Sake q.b. (per sfumare)",
      "Cipollotto tritato finemente q.b. (per guarnire)",
      "2 parti di miso bianco",
      "1 parte di mirin",
      "1 parte di sake"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "Pulisci i funghi shiitake freschi eliminando il gambo e tagliali a fette piuttosto spesse. In una ciotolina mescola con una frusta 2 parti di miso bianco, 1 parte di mirin e 1 parte di sake fino a ottenere una salsa liscia e omogenea. Schiaccia lo spicchio d'aglio, mettilo in una padella con un filo di olio di semi e scalda a fuoco bassissimo per ottenere un olio aromatizzato istantaneo. Aggiungi i funghi shiitake in padella e mescola per ungerli bene su tutti i lati. Alza la fiamma al massimo e salta i funghi per circa 40 secondi, quindi sfuma con un goccio di sake e lascia cuocere per altri 20 secondi. Spegni il fuoco, versa la salsa al miso nella padella e manteca rapidamente sfruttando il calore residuo finché i funghi non risultano ben glassati. Impiatta i funghi ben caldi e completa con una manciata di cipollotto fresco tritato.",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [
      "bvqFXW57a9E"
    ],
    "datePublished": "2026-11-30T17:52:13+01:00"
  },
  "ricette/itamemono/takenoko_niku_miso": {
    "docId": "ricette/itamemono/takenoko_niku_miso",
    "title": "Takenoko e Niku Miso",
    "seoTitle": "Germogli di bambù con carne e miso: ricetta giapponese",
    "nomeGiapponese": null,
    "subtitle": "Bambù spadellato con carne e miso",
    "description": "Ricetta dei germogli di bambù saltati con carne trita, zenzero e glassa al miso: un secondo giapponese di primavera, ricco e saporito, da servire col riso.",
    "image": "/img/ricette/takenoko_niku_miso.jpg",
    "categoryId": "itamemono",
    "permalink": "/ricette/takenoko-niku-miso/",
    "recipeCategory": "Saltati in padella",
    "recipeKeywords": [
      "takenoko",
      "sesame_oil",
      "miso",
      "negi",
      "primaverile",
      "carne",
      "verdure",
      "secondi"
    ],
    "recipeYield": null,
    "recipeIngredient": [
      "Germoglio di bambù (Takenoko) precotto e tagliato a fette",
      "Carne trita di pollo o di maiale",
      "1 spicchio d'aglio",
      "Un pezzo di zenzero fresco",
      "Olio di sesamo",
      "1 cucchiaio di Miso",
      "1 cucchiaio di salsa Tonkatsu (sostituibile con un sacco di altre salse)",
      "Cipolline (Negi)",
      "Olio al sesamo piccante (Raiu)"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "Per iniziare, sgrattugiamo finemente uno spicchio d'aglio e un pezzetto di zenzero fresco per creare la nostra base aromatica. In un padellino, scaldiamo dolcemente un po' di olio di sesamo e uniamo la nostra base di aglio e zenzero. Aggiungiamo la carne trita (che può essere di pollo o di maiale, a vostra scelta) e le fettine di takenoko. : A questo punto inseriamo i condimenti principali: un cucchiaio di miso e un cucchiaio di salsa tonkatsu. Procediamo con delle spadellate vigorose nel movimento ma sempre a fiamma dolce, lasciando che i liquidi si restringano piano e vengano assorbiti dalla carne e dal bambù. Una volta che il piatto è ben caramellato e ristretto, lo trasferiamo in una ciotola per servirlo. Per completare l'opera, guarniamo con le immancabili cipolline fresche tritate e aggiungiamo qualche goccia di raiu, l'olio al sesamo piccante che farà impazzire le vostre papille gustative. Buon appetito, o per meglio dire, Itadakimasu!",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [
      "0CdyqA8cCfQ"
    ],
    "datePublished": "2026-06-08T12:56:37+02:00"
  },
  "ricette/menrui/bukkake_udon": {
    "docId": "ricette/menrui/bukkake_udon",
    "title": "Bukkake Udon",
    "seoTitle": "Bukkake udon: ricetta degli udon freddi con salsa",
    "nomeGiapponese": "ぶっかけうどん",
    "subtitle": "Udon freddi con condimento versato sopra",
    "description": "Ricetta dei bukkake udon, udon freddi con la salsa versata sopra, daikon grattugiato, zenzero e cipolline: un primo piatto estivo facile e fresco.",
    "image": "/img/ricette/bukkake_udon.jpg",
    "categoryId": "menrui",
    "permalink": "/ricette/bukkake_udon/",
    "recipeCategory": "Noodles",
    "recipeKeywords": [
      "udon",
      "daikon",
      "estivo",
      "primi"
    ],
    "recipeYield": null,
    "recipeIngredient": [
      "Udon confezionati (quelli freschi vanno benissimo, ma anche quelli secchi andranno bene)",
      "Un pezzo di 5cm di Daikon",
      "Cipolline fresche",
      "Un pezzetto di zenzero fresco",
      "1 tazza di Dashi freddo",
      "1 cucchiaio di Mentsuyu",
      "Un paio di cucchiaini di Salsa di Soia",
      "Acqua e ghiaccio"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "I Condimenti: Per prima cosa prepariamo i topping. Prendiamo il nostro Daikon, lo spelliamo e lo grattugiamo. Strizziamolo leggermente per fargli perdere l'acqua in eccesso e teniamolo da parte. Già che ci siamo, andiamo ad affettare finemente anche qualche cipollina. Lo Zenzero: Dopodiché, peliamo un po' di zenzero con il metodo del cucchiaio (che è infallibile), lo grattugiamo e lo mettiamo da parte. Il Brodo (la parte \"Bukkake\"): \"Sì, ma in tutto questo bukkake che c'entra?\" direte voi. Tranquilli, ci arriveremo. In una ciotola mescoliamo il Dashi, un cucchiaio di Mentsuyu e un paio di cucchiaini di salsa di soia. Cottura degli Udon: Nel frattempo, mettiamo a bollire un pentolino d'acqua e, quando bolle, plop, ci mettiamo dentro i nostri udon preconfezionati. Basterà un paio di minuti di cottura. Raffreddamento: Appena cotti, li scoliamo e li facciamo raffreddare direttamente in una ciotola con acqua e ghiaccio. Poi, mi raccomando, scolateli molto bene.",
        "anchor": "preparazione"
      },
      {
        "name": "Assemblaggio",
        "text": "A questo punto il gioco è fatto. Mettiamo gli udon scolati in una ciotola e ci mettiamo sopra il Daikon grattugiato, le cipolline e lo zenzero. Il Gran Finale: E vai col bukkake! Versiamo il brodo freddo direttamente sopra gli udon e i condimenti. Gli udon con il condimento versato sopra sono pronti.",
        "anchor": "assemblaggio"
      }
    ],
    "videoIds": [],
    "datePublished": "2025-09-03T20:09:44+02:00"
  },
  "ricette/menrui/hiyashi_tori_dashi_somen": {
    "docId": "ricette/menrui/hiyashi_tori_dashi_somen",
    "title": "Hiyashi Tori Dashi Somen",
    "seoTitle": "Somen freddi in brodo di pollo (hiyashi somen): ricetta",
    "nomeGiapponese": "冷やし鶏だしそうめん",
    "subtitle": "Somen freddi con brodo di pollo e aceto",
    "description": "Ricetta dei somen freddi in brodo di pollo e kombu con un tocco di aceto, myoga e shiso: noodles giapponesi rinfrescanti, perfetti per l'estate.",
    "image": null,
    "categoryId": "menrui",
    "permalink": "/ricette/hiyashi_tori_dashi_somen/",
    "recipeCategory": "Noodles",
    "recipeKeywords": [
      "kombu",
      "mirin",
      "sake",
      "shiso",
      "estivo",
      "pollo",
      "primi"
    ],
    "recipeYield": null,
    "recipeIngredient": [
      "1 Sovraccoscia di pollo",
      "10g di Alga Kombu",
      "600ml di Acqua",
      "100ml di Sakè da cucina",
      "2 cucchiai di Salsa di soia",
      "1 cucchiaio di Mirin",
      "2 cucchiai di Zucchero",
      "Somen noodles (una porzione)",
      "2 cucchiai di Aceto (preferibilmente di riso)",
      "Sale q.b.",
      "Myoga (zenzero giapponese)",
      "Foglie di Shiso",
      "Germogli di ravanello (Kaiware daikon)"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "Sbollentare la sovraccoscia di pollo in acqua bollente per un minuto, quindi scolarla e gettare l'acqua. Questo passaggio serve a pulire il pollo e a garantire un brodo più limpido. In una pentola, unire l'alga kombu, il pollo sbollentato, l'acqua, il sakè, la salsa di soia, il mirin e lo zucchero. Portare a leggero bollore. Cuocere a fuoco basso per 25 minuti, schiumando di tanto in tanto le impurità che affiorano in superficie. A metà cottura, dopo circa 12 minuti, girare il pollo. Al termine della cottura, togliere il pollo e l'alga kombu dalla pentola. Lasciare raffreddare il pollo e il brodo separatamente, poi trasferire il brodo in frigorifero per farlo diventare ben freddo. Preparare i condimenti: tagliare il pollo cotto a fettine sottili e condirlo con un pizzico di sale. Tritare finemente il myoga e le foglie di shiso. Cuocere i somen seguendo le istruzioni sulla confezione. Scolarli e passarli immediatamente in una ciotola con acqua fredda e ghiaccio per bloccare la cottura e renderli più sodi. Scolarli di nuovo molto bene. Prendere il brodo freddo dal frigorifero, aggiungere l'aceto e mescolare. Mettere i somen in una ciotola, versarvi sopra il brodo freddo e guarnire con il trito di myoga e shiso, le fettine di pollo e i germogli di ravanello. Per un altro piatto freddo con i somen, prova i somen con tororo e lime.",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [],
    "datePublished": "2025-10-27T22:43:02+01:00"
  },
  "ricette/menrui/natto_soba": {
    "docId": "ricette/menrui/natto_soba",
    "title": "Natto Soba",
    "seoTitle": "Natto soba: ricetta dei soba freddi con natto",
    "nomeGiapponese": "納豆そば",
    "subtitle": "Soba freddi con natto",
    "description": "Ricetta dei natto soba, spaghetti di grano saraceno freddi con natto, uovo, cipolline, alga nori e katsuobushi: un primo piatto giapponese estivo e veloce.",
    "image": "/img/ricette/natto_soba.jpg",
    "categoryId": "menrui",
    "permalink": "/ricette/natto_soba/",
    "recipeCategory": "Noodles",
    "recipeKeywords": [
      "katsuobushi",
      "kizami_nori",
      "natto",
      "negi",
      "nori",
      "soba",
      "estivo",
      "primi"
    ],
    "recipeYield": "2 persone",
    "recipeIngredient": [
      "200g di soba",
      "Cipolline verdi o negi",
      "1 confezione di natto",
      "katsuobushi",
      "Kizami nori",
      "1 uovo fresco che si possa mangiare crudo (opzionale)",
      "mezza tazza di mentsuyu",
      "mezza tazza di dashi"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "Bolli i soba in abbondante acqua (io non metto sale), sciacquali sotto l'acqua fredda, trasferiscili in una ciotola con acqua e ghiaccio per raffreddarli, scolali e asciugali bene, e mettili in una ciotola facendo una fossetta al centro, dove metterai il rosso dell'uovo. Aggiungi ai lati il natto, le cipolline tagliate sottili, il katsuobushi, il kizami nori, e il rosso dell'uovo al centro. Opzionale, come in foto, puoi aggiungere un paio di foglie di shiso fresco per guarnire. Mischia il mentsuyu e il dashi, per ottenere lo tsuyu, che verserai al lato della ciotola, per fare un fondo di circa 1 cm di altezza. E ora non ti resta che mangiare! Itadakimasu!",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [],
    "datePublished": "2024-07-19T10:04:20+02:00"
  },
  "ricette/menrui/niku_udon": {
    "docId": "ricette/menrui/niku_udon",
    "title": "Niku Udon",
    "seoTitle": "Niku udon: ricetta degli udon con carne in brodo",
    "nomeGiapponese": "肉うどん",
    "subtitle": "Udon con straccetti di carne",
    "description": "Una ricetta velocissima e gustosa per preparare i Niku Udon, un piatto a base di noodles, carne e cipolla pronto in soli 10 minuti.",
    "image": "/img/ricette/niku_udon.jpg",
    "categoryId": "menrui",
    "permalink": "/ricette/niku_udon/",
    "recipeCategory": "Noodles",
    "recipeKeywords": [
      "udon",
      "shoyu",
      "tsuyu",
      "sesame_oil",
      "negi",
      "manzo",
      "primi"
    ],
    "recipeYield": "1 persona",
    "recipeIngredient": [
      "Udon",
      "100 g di straccetti di carne di manzo",
      "Un quarto di cipolla tagliata fina",
      "Uno spicchio di aglio",
      "1 cucchiaio di Salsa di soia (Shoyu)",
      "1 cucchiaino di zucchero",
      "Olio di sesamo",
      "Tsuyu",
      "Cipolline verdi (Negi)"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "Per cominciare, tagliate la cipolla e l'aglio. In una ciotola, inserite gli straccetti di carne e amalgamateli con la cipolla tagliata, l'aglio schiacciato, la salsa di soia e lo zucchero. Date al tutto una bella ammischiata. A parte, tritate anche le cipolline verdi che vi serviranno per la guarnizione finale. In una padella, versate un filo di olio di sesamo e, a fuoco basso, fate cuocere la carne marinata con le cipolle per 2-3 minuti, mescolando gentilmente. Nel frattempo, mettete a bollire i vostri udon. Preparate il brodo diluendo lo tsuyu con l'acqua in proporzione 5 a 1. Come detto, il brodo può essere tenuto freddo, caldo o tiepido come più vi piace. Una volta cotti gli udon, scolateli e metteteli nella ciotola con il brodo tsuyu. Adagiatevi sopra la carne appena spadellata (magari aiutandovi con delle bellissime pinzette a forma di zampa di gatto!) e chiudete il piatto con una pioggia di cipolline tritate. I vostri Niku Udon sono pronti da gustare!",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [
      "85Qst4TolyM"
    ],
    "datePublished": "2026-07-23T23:44:01+02:00"
  },
  "ricette/menrui/somen_tororo_lime": {
    "docId": "ricette/menrui/somen_tororo_lime",
    "title": "Somen Freddi con Tororo e Lime",
    "seoTitle": "Somen freddi con tororo e lime: ricetta estiva",
    "nomeGiapponese": "とろろそうめん",
    "subtitle": "Noodles freddi effetto carbocrema",
    "description": "Una ricetta estiva freschissima e \"neba neba\", a base di somen ghiacciati, nagaimo grattugiato, tuorlo crudo e lime.",
    "image": "/img/ricette/somen_tororo_lime.jpg",
    "categoryId": "menrui",
    "permalink": "/ricette/somen-tororo-lime/",
    "recipeCategory": "Noodles",
    "recipeKeywords": [
      "somen",
      "tororo",
      "nagaimo",
      "ponzu",
      "primi"
    ],
    "recipeYield": null,
    "recipeIngredient": [
      "Somen",
      "Nagaimo (tubero giapponese)",
      "1 Tuorlo d'uovo freschissimo",
      "Cipolline verdi",
      "1 Lime",
      "Salsa Ponzu",
      "Acqua e ghiaccio"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "La ricetta è semplicissima. Iniziate cuocendo i somen in acqua bollente. Una volta cotti, scolateli e sciacquateli immediatamente sotto l'acqua corrente, per poi tuffarli in una ciotola piena di acqua e ghiaccio per farli raffreddare del tutto. Prendete il vostro Nagaimo e grattugiatelo finemente fino a ottenere il Tororo, una crema viscosa e super rinfrescante. A questo punto passiamo all'impiattamento: adagiate i somen ghiacciati sul fondo di una ciotola e versateci sopra abbondante Tororo. Posizionate al centro un tuorlo d'uovo freschissimo, aggiungete le cipolline verdi tagliate fini e decorate con qualche fettina di lime. Per concludere, irrorate tutto con la salsa ponzu e date una freschissima spremutina di succo di lime. Mescolate bene il tutto per ottenere un piatto mega avvolgente e super confortante!",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [
      "PjykDwvUW6g"
    ],
    "datePublished": "2026-07-20T14:37:17+02:00"
  },
  "ricette/menrui/tamago_ankake_udon": {
    "docId": "ricette/menrui/tamago_ankake_udon",
    "title": "Tamago Ankake Udon",
    "seoTitle": "Udon con uovo in brodo denso (ankake): ricetta",
    "nomeGiapponese": "卵あんかけうどん",
    "subtitle": "Udon con brodo denso e uovo",
    "description": "Ricetta dei tamago ankake udon: brodo addensato con fecola, uovo filante e zenzero. Una ciotola calda e confortante, ideale quando hai il raffreddore.",
    "image": "/img/ricette/tamago_ankake_udon.jpg",
    "categoryId": "menrui",
    "permalink": "/ricette/tamago_ankake_udon/",
    "recipeCategory": "Noodles",
    "recipeKeywords": [
      "udon",
      "shoyu",
      "mirin",
      "dashi",
      "potato_starch",
      "negi",
      "uova",
      "primi"
    ],
    "recipeYield": "1 persona",
    "recipeIngredient": [
      "1 confezione di udon congelati o freschi",
      "1 uovo",
      "15-20 g di zenzero grattugiato",
      "2 cipolline verdi intere, sia la parte bianca sia quella verde",
      "300 ml d'acqua",
      "1 cucchiaio di salsa di soia",
      "1 cucchiaio di mirin",
      "1 cucchiaino di dashi in polvere",
      "1 cucchiaio di fecola di patate",
      "2 cucchiai d'acqua fredda per sciogliere la fecola"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "Grattugia lo zenzero. Rompi l'uovo in una ciotolina e sbattilo bene con le bacchette. Sciogli la fecola di patate nei 2 cucchiai d'acqua fredda e taglia finemente le cipolline, tenendo separate la parte bianca e quella verde. In un pentolino versa i 300 ml d'acqua, la salsa di soia, il mirin e il dashi in polvere. Aggiungi lo zenzero grattugiato e la parte bianca delle cipolline, poi scalda il brodo. Nel frattempo, cuoci gli udon in un altro pentolino. Quando il brodo sobbolle, abbassa il fuoco. Mescola di nuovo la miscela di acqua e fecola, poi incorporala al brodo continuando a mescolare. Rialza la fiamma e porta a bollore fino a ottenere una consistenza densa. Versa l'uovo sbattuto molto lentamente. A fuoco bassissimo, lascialo cuocere fino a formare una stracciatella soffice nel brodo addensato. Metti gli udon nella ciotola, ricoprili con il brodo e la stracciatella, poi guarnisci con la parte verde delle cipolline. Servi il piatto caldo.",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [
      "2EIm1NEfSYo"
    ],
    "datePublished": "2026-10-04T21:55:58+02:00"
  },
  "ricette/menrui/tantanmen": {
    "docId": "ricette/menrui/tantanmen",
    "title": "Tantanmen",
    "seoTitle": "Tantanmen: ricetta del ramen piccante al sesamo",
    "nomeGiapponese": "担々麺",
    "subtitle": "Ramen piccante al sesamo con carne di maiale",
    "description": "Ricetta del tantanmen, il ramen giapponese nato dal dandanmian del Sichuan: brodo cremoso al sesamo e latte di soia, maiale piccante e bok choy.",
    "image": "/img/ricette/tantanmen.jpg",
    "categoryId": "menrui",
    "permalink": "/ricette/tantanmen/",
    "recipeCategory": "Noodles",
    "recipeKeywords": [
      "ramen",
      "sesamo",
      "miso",
      "shoyu",
      "layu",
      "sake",
      "negi",
      "maiale",
      "chuka",
      "primi"
    ],
    "recipeYield": "2 persone",
    "recipeIngredient": [
      "circa 250 g di noodles per ramen (dipende dalla fame!)",
      "200 g di carne di maiale tritata",
      "1 pezzo di zenzero",
      "2 spicchi d'aglio",
      "1 cucchiaio di olio di semi",
      "1 cucchiaio di sake",
      "1 cucchiaio di doubanjiang",
      "2 cucchiai di salsa di soia",
      "2 cucchiai di nerigoma (pasta di sesamo)",
      "1 cucchiaio di miso",
      "1 cucchiaio di shoyu",
      "1 cucchiaio di aceto di riso",
      "1 cucchiaio di rayu",
      "300 ml di brodo di pollo",
      "300 ml di latte di soia",
      "metà della carne trita",
      "1 bok choy",
      "la parte verde dei cipollotti, tagliata finemente a rondelle",
      "la parte bianca del cipollotto o del porro, tagliata a julienne molto sottile",
      "rayu a piacere"
    ],
    "instructionSteps": [
      {
        "name": "La carne trita",
        "text": "Grattugia finemente lo zenzero e l'aglio. Scalda il cucchiaio di olio in un pentolino o in una piccola padella e aggiungi i 200 g di carne di maiale. A fuoco medio-basso, lascia che la carne si sgrani. Quando si è separata e non è più rosa, aggiungi il cucchiaio di sake e lascialo evaporare. Aggiungi lo zenzero, l'aglio, il doubanjiang e la salsa di soia, poi mescola. A fuoco molto basso, lascia asciugare bene la carne. Quando è ben asciutta, spegni il fuoco.",
        "anchor": "la-carne-trita"
      },
      {
        "name": "La tare",
        "text": "Mescola molto bene i due cucchiai di nerigoma, il miso, lo shoyu, l'aceto di riso e il rayu.",
        "anchor": "la-tare"
      },
      {
        "name": "Il brodo",
        "text": "Unisci i 300 ml di brodo di pollo e i 300 ml di latte di soia. Normalmente nel ramen la tare e il brodo si uniscono al momento del servizio. Questa tare, però, è molto densa e il brodo si insaporisce meglio in questo modo, quindi preferisco fare così: metto la tare in una ciotola capiente e inizio ad aggiungere il brodo lentamente, mescolando costantemente, fino a sciogliere completamente la tare nel brodo. Aggiungi metà della carne trita preparata prima e trasferisci tutto in un pentolino. Scalda il brodo fino a portarlo quasi a ebollizione, in modo che i sapori si amalgamino bene.",
        "anchor": "il-brodo"
      },
      {
        "name": "I topping",
        "text": "Bok choy. Sbollenta il bok choy partendo dalla parte bianca: tienilo per le foglie e lascia immersa la parte più coriacea per un minuto. Poi cala tutto nell'acqua e fai bollire per 30 secondi, non di più. Scolalo e mettilo subito in acqua e ghiaccio per fermare la cottura e fissare il colore. Cipollotto. Taglia la parte verde del cipollotto a rondelle sottili e la parte bianca a julienne. Puoi usare anche la parte bianca del porro. Taglia un pezzo lungo tra i 5 e i 7 cm, incidilo sul lato e sfoglialo in modo da ricavarne una specie di foglio. Taglialo poi a julienne nel senso della lunghezza e mettilo in acqua ghiacciata, così si arriccia. Metti nell'acqua ghiacciata anche la parte verde del cipollotto.",
        "anchor": "i-topping"
      },
      {
        "name": "I noodles",
        "text": "Per ultimi, cuoci i noodles. Lessali, scolali e immergili in acqua e ghiaccio per fermarne la cottura e sciacquarli dall'amido.",
        "anchor": "i-noodles"
      }
    ],
    "videoIds": [],
    "datePublished": "2026-10-23T09:33:13+02:00"
  },
  "ricette/menrui/tofu_remon_kurimu_somen": {
    "docId": "ricette/menrui/tofu_remon_kurimu_somen",
    "title": "Tōfu remon kurīmu sōmen",
    "seoTitle": "Somen con crema di tofu e limone: ricetta vegana",
    "nomeGiapponese": "豆腐レモンクリームそうめん",
    "subtitle": "Somen estivi con crema fredda di tofu e limone",
    "description": "Una ricetta vegana fresca e avvolgente, dove i classici somen giapponesi vengono serviti con una ricca crema fredda a base di tofu e limone.",
    "image": "/img/ricette/tofu_remon_kurimu_somen.jpg",
    "categoryId": "menrui",
    "permalink": "/ricette/tofu-remon-kurimu-somen/",
    "recipeCategory": "Noodles",
    "recipeKeywords": [
      "tofu",
      "shoyu",
      "limone",
      "somen",
      "vegan",
      "primi"
    ],
    "recipeYield": "1 persona",
    "recipeIngredient": [
      "1/2 panetto di tofu",
      "q.b. di latte di soia (meg)",
      "1 cucchiaio di salsa di soia - meglio la usukuchi",
      "1 cucchiaino di brodo vegetale in polvere",
      "1/2 limone (succo) e q.b. di scorza",
      "1 cucchiaino di zucchero",
      "1 porzione di somen (o udon)",
      "1 pezzetto di cetriolo",
      "q.b. di cipolline (cipollotto verde)"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "Iniziate prendendo il panetto di tofu e asciugatelo con premura utilizzando della carta assorbente per rimuovere l'acqua in eccesso. Con un coltello, rifilate la scorza del panetto (la parte piu' secca che e' stata a contatto con il panno per asciugarlo) e tenetela da parte: vi basterà tagliarla a striscioline per utilizzarla successivamente come gustosa guarnizione. All'interno di un frullatore, inserite la parte centrale del tofu, un generoso goccio di latte di soia, la salsa di soia, il brodo vegetale in polvere, il succo di mezzo limone, una grattugiata di scorza e, infine, un cucchiaino di zucchero. Lo zucchero è un elemento fondamentale per bilanciare l'acidità e rendere il tutto più rotondo e saporito. Frullate fino a ottenere una crema liscia, vellutata e dal profumo irresistibile. In una pentola con acqua bollente, cuocete i somen seguendo i tempi indicati sulla confezione. Una volta cotti, scolateli e sciacquateli immediatamente sotto l'acqua corrente, per poi tuffarli in una ciotola ricolma di acqua e ghiaccio. Questo passaggio termico è vitale per arrestare la cottura e garantire ai noodles la perfetta consistenza al morso. Nel frattempo, preparate gli ultimi ingredienti per l'impiattamento affettando finemente il cetriolo a julienne e tritando le cipolline. Scolate molto bene i somen dall'acqua ghiacciata e adagiateli sul fondo di una bella ciotola capiente. Versatevi sopra un'abbondante dose di crema al limone e completate l'assemblaggio guarnendo con il cetriolo a julienne, le striscioline di tofu tenute da parte, le cipolline tritate e un'ultima, generosa spolverata di scorza di limone.",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [
      "_QqKN-8I6y4"
    ],
    "datePublished": "2026-08-10T09:00:19+02:00"
  },
  "ricette/menrui/tomato_to_tsuna_no_hiyashi_somen": {
    "docId": "ricette/menrui/tomato_to_tsuna_no_hiyashi_somen",
    "title": "Tomato to Tsuna no Hiyashi Somen",
    "seoTitle": "Somen freddi con tonno e pomodoro: ricetta veloce",
    "nomeGiapponese": "トマトとツナの冷やしそうめん",
    "subtitle": "Somen freddi con tonno e pomodoro",
    "description": "Una ricetta estiva semplicissima e velocissima, un mix perfetto tra i sapori mediterranei e la dispensa giapponese.",
    "image": "/img/ricette/somen_freddi_tonno_pomodoro.jpg",
    "categoryId": "menrui",
    "permalink": "/ricette/tomato-tsuna-hiyashi-somen/",
    "recipeCategory": "Noodles",
    "recipeKeywords": [
      "somen",
      "tsuyu",
      "shiso",
      "kombu",
      "estivo",
      "primi"
    ],
    "recipeYield": "1 persona",
    "recipeIngredient": [
      "80g di Somen",
      "1 pomodoro maturo",
      "1 scatoletta di tonno",
      "Foglie fresche di Shiso",
      "Shio Kombu",
      "Tsuyu concentrato multiuso",
      "Acqua e ghiaccio"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "Iniziamo preparando il condimento per la nostra pasta: tagliamo i pomodori a cubetti e lo shiso a striscioline sottili. In una ciotola, uniamo i pomodori, il tonno in scatola sbriciolato con le mani, lo shiso e un'aggiunta di shio kombu, che darà a tutto il piatto \"quel calcetto di umami in più\". Prepariamo ora il brodo ghiacciato che andrà a condire il piatto: in una ciotolina mettiamo dei cubetti di ghiaccio e versiamo lo tsuyu, diluendolo con l'acqua in proporzione 5 a 1. Passiamo alla cottura della pasta. Facciamo bollire i somen in acqua: ci vorrà pochissimo tempo. Una volta pronti, li scoliamo e li laviamo molto bene sotto l'acqua corrente, dopodiché facciamo fare loro un tuffo immediato in una ciotola con acqua e ghiaccio. Questo shock termico farà in modo che i somen rimangano belli al dente. Non ci resta che \"urlare all'assemblaggio\" e mettere tutto insieme in un piatto fondo o in una ciotola: disponiamo i somen ben scolati, aggiungiamo sopra il nostro condimento di tonno e verdure e, soprattutto, inondiamo il tutto con il brodo ghiacciato. La vostra pasta fredda giapponese è pronta: una vera bomba da accompagnare con una birra fredda!",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [
      "jkbb8aukEuk"
    ],
    "datePublished": "2026-06-02T16:16:13+02:00"
  },
  "ricette/menrui/tori_dashi_no_nyumen": {
    "docId": "ricette/menrui/tori_dashi_no_nyumen",
    "title": "Tori dashi no nyūmen",
    "seoTitle": "Nyumen: ricetta dei somen in brodo di pollo caldo",
    "nomeGiapponese": "鶏だしのにゅうめん",
    "subtitle": "Somen in brodo di pollo caldo",
    "description": "Ricetta del nyūmen, somen in un brodo caldo di ossa di pollo, zenzero e porro: la versione confortante e super economica di un classico giapponese.",
    "image": "/img/ricette/tori-dashi-nyumen.jpg",
    "categoryId": "menrui",
    "permalink": "/ricette/tori_dashi_no_nyumen/",
    "recipeCategory": "Noodles",
    "recipeKeywords": [
      "pollo",
      "primi"
    ],
    "recipeYield": "2 persone",
    "recipeIngredient": [
      "Ossa di pollo (circa 300-400g, come ali o carcasse)",
      "3 litri d'acqua (divisi in due fasi)",
      "Un pezzetto di zenzero fresco",
      "Uno scarto di porro (parte verde o cuore)",
      "30-40 ml di salsa di soia (shoyu)",
      "1 cucchiaio di zucchero (opzionale)",
      "Sale q.b.",
      "2 porzioni di Somen",
      "Cipollotto (negi) per guarnire"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "Il segreto di questo piatto risiede nella pulizia accurata della materia prima. Iniziamo mettendo le ossa di pollo, preferibilmente spezzate per rilasciare più sapore, in una pentola con un litro e mezzo d'acqua. Portiamo a bollore e lasciamo cuocere per pochi minuti finché non affiorano tutte le impurità in superficie; a questo punto gettiamo l'acqua e sciacquiamo bene le ossa sotto acqua corrente. Rimettiamo le ossa pulite nella pentola con il restante litro e mezzo d'acqua fresca, aggiungendo lo zenzero, lo scarto del porro, la salsa di soia, un pizzico di sale e lo zucchero. Copriamo e lasciamo sobbollire a fiamma bassa per circa un'ora, filtrando poi il brodo ottenuto con un colino a maglie fini per renderlo limpido. Mentre il brodo riposa, cuociamo i somen in acqua bollente per circa 3 minuti. Una volta pronti, è fondamentale scolarli e sciacquarli immediatamente sotto acqua corrente fredda, strofinandoli per rimuovere l'amido, e concludere con un breve bagno in acqua e ghiaccio per fermare la cottura. Per servire, disponiamo i somen in una ciotola, versiamo il brodo di pollo bollente e completiamo con il cipollotto tritato finemente.",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [
      "aQ8tXgcNsLM"
    ],
    "datePublished": "2026-02-28T17:25:02+01:00"
  },
  "ricette/menrui/tororo_natto_shiso_udon": {
    "docId": "ricette/menrui/tororo_natto_shiso_udon",
    "title": "Tororo Natto Shiso Udon",
    "seoTitle": "Udon freddi con tororo, natto e shiso: ricetta",
    "nomeGiapponese": "とろろ納豆しそうどん",
    "subtitle": "Udon freddi con igname, natto e shiso",
    "description": "Una ricetta estiva veloce, nutriente e ricca di consistenze uniche grazie al contrasto tra il cremoso tororo e il natto.",
    "image": "/img/ricette/tororo-natto-shiso-udon.jpg",
    "categoryId": "menrui",
    "permalink": "/ricette/tororo-natto-shiso-udon/",
    "recipeCategory": "Noodles",
    "recipeKeywords": [
      "udon",
      "yamaimo",
      "natto",
      "shiso",
      "negi",
      "shoyu",
      "estivo",
      "primi"
    ],
    "recipeYield": null,
    "recipeIngredient": [
      "Udon precotti",
      "1 confezione di Natto",
      "Yamaimo (igname montano)",
      "Foglie fresche di Shiso",
      "Cipollotto (Negi)",
      "Salsa di soia (Shoyu) di ottima qualità"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "Partiamo dal natto: è sempre un'ottima abitudine tenerne una scorta nel freezer. Quando lo prelevate, togliete la pellicola protettiva mentre è ancora congelato per evitare disastri appiccicosi, dopodiché scongelatelo rapidamente utilizzando il microonde. Una volta rinvenuto, conditelo con la sua salsina e la senape fornite nella confezione, e mescolatelo energicamente con le bacchette; più lo girate, più diventerà filante e \"sbavoso\", proprio come deve essere. Mentre l'acqua per la pasta arriva a bollore, occupiamoci del resto dei condimenti. Tritiamo finemente un po' di cipollotto verde e tagliamo a listarelle sottili le profumate foglie di shiso. A questo punto prendiamo il nostro yamaimo e lo sgrattugiamo vigorosamente fino a trasformarlo in tororo: una crema bianca, morbida, \"fluffosa\" e leggermente gelatinosa. Immergiamo gli udon nell'acqua bollente per un paio di minuti, giusto il tempo necessario affinché i noodles si separino e si ammorbidiscano. Li scoliamo e li laviamo accuratamente sotto l'acqua corrente, tuffandoli immediatamente in una ciotola di acqua e ghiaccio. Questo shock termico è vitale per fermare la cottura e ottenere una consistenza soda, elastica e perfettamente ghiacciata. Diamo un'ultima scolata rigorosa per non annacquare il piatto. È arrivato il momento dell'assemblaggio, la parte più divertente. In una bella ciotola capiente, posizioniamo gli udon ghiacciati sul fondo. Copriamo i noodles con una generosa cascata di tororo cremoso, adagiamo il natto filante al centro e circondiamo il tutto con lo shiso tritato. Facciamo cadere qualche goccia di salsa di soia di ottima qualità per dare la giusta sapidità, e concludiamo l'opera con il cipollotto.",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [
      "fI0etHpnak8"
    ],
    "datePublished": "2026-05-05T14:02:10+02:00"
  },
  "ricette/menrui/udon_burro_e_shoyu": {
    "docId": "ricette/menrui/udon_burro_e_shoyu",
    "title": "Udon con Burro e Salsa di Soia",
    "seoTitle": "Udon con burro e salsa di soia: ricetta facile",
    "nomeGiapponese": "バター醤油うどん",
    "subtitle": "Comfort food semplice giapponese",
    "description": "Ricetta degli udon con burro e salsa di soia, katsuobushi e nori: il comfort food giapponese più semplice, l'equivalente del nostro burro e parmigiano.",
    "image": "/img/ricette/udon_burro_e_shoyu.jpg",
    "categoryId": "menrui",
    "permalink": "/ricette/udon_burro_e_shoyu/",
    "recipeCategory": "Noodles",
    "recipeKeywords": [
      "udon",
      "katsuobushi",
      "kizami_nori",
      "nori",
      "primi"
    ],
    "recipeYield": null,
    "recipeIngredient": [
      "1 confezione di Udon precotti",
      "Una noce di Burro",
      "1 cucchiaio di Salsa di Soia",
      "Katsuobushi in abbondanza",
      "Kizami Nori (alga nori a striscioline) per guarnire"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "Cuocere gli udon in abbondante acqua bollente per circa due minuti, o seguendo le istruzioni riportate sulla confezione. Scolare gli udon e trasferirli direttamente in una padella calda. Aggiungere subito la noce di burro e il cucchiaio di salsa di soia. Mantecare a fuoco vivo per circa un minuto, saltando gli udon come si farebbe con la pasta, finché il condimento non si sarà amalgamato creando una salsa cremosa. Impiattare immediatamente. Cospargere con abbondante katsuobushi (usandolo proprio come se fosse parmigiano) e guarnire con una manciata di kizami nori. È una soddisfazione unica, con un rapporto bontà-fatica imbattibile. Itadakimasu!",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [],
    "datePublished": "2025-10-01T14:54:45+02:00"
  },
  "ricette/menrui/udon_fatti_in_casa": {
    "docId": "ricette/menrui/udon_fatti_in_casa",
    "title": "Udon fatti in casa",
    "seoTitle": "Udon fatti in casa: ricetta dell'impasto a mano",
    "nomeGiapponese": "手打ちうどん",
    "subtitle": "Noodle di frumento a mano, l'impasto base",
    "description": "Ricetta degli udon fatti in casa con farina, sale e acqua, impastati a mano: la base per ogni piatto di udon, in brodo, freddi, saltati o con la salsa.",
    "image": "/img/ricette/udon_fatti_in_casa.jpg",
    "categoryId": "menrui",
    "permalink": "/ricette/udon_fatti_in_casa/",
    "recipeCategory": "Noodles",
    "recipeKeywords": [
      "udon",
      "vegan",
      "primi"
    ],
    "recipeYield": "3 porzioni",
    "recipeIngredient": [
      "Farina 00: 150 g (più altra per spolverare)",
      "Farina manitoba: 150 g",
      "Sale: 15 g",
      "Acqua: 150 ml"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "Iniziate unendo le farine in una ciotola e mescolate accuratamente per rimuovere eventuali grumi. In un recipiente piccolo mescolate l'acqua e il sale, sciogliendolo bene perché non rimangano parti dell'impasto più salate. Aggiungete 2/3 dell'acqua e sale alla farina e mescolate con movimenti ampi e rapidi per 1 minuto. Poi aggiungete il resto poco alla volta e mescolate per circa 5 minuti senza fermarvi, fino a ottenere un composto unico e leggermente umido. Unito l'impasto in un unico blocco, premete 20-30 volte sul piano di lavoro esercitando pressione con il peso del corpo, poi impastate ripiegandolo in 3 parti portando i bordi verso l'interno. Ripetete più volte.",
        "anchor": "preparazione"
      },
      {
        "name": "Prima lievitazione",
        "text": "Mettete l'impasto in un sacchetto di plastica e lasciatelo riposare a temperatura ambiente per almeno 30 minuti. Toglietelo dal sacchetto e premete con un dito: l'impronta sull'impasto dovrebbe richiudersi di 2/3. Impastate ripiegando i bordi verso l'interno ma senza applicare tanta forza. Create una palla, lisciatene la superficie, poi rimettetela nel sacchetto e lasciate riposare per almeno 20 minuti.",
        "anchor": "prima-lievitazione"
      },
      {
        "name": "Stesura e taglio",
        "text": "Su un piano infarinato, stendete la pasta usando un mattarello finché non diventa un rettangolo uniforme dello spessore di circa 3 mm. Una volta stesa, spolveratela abbondantemente con la farina. Prima di tagliare gli udon, la pasta va ripiegata dal lato più lungo su sé stessa 2 volte: le proporzioni delle pieghe dovrebbero essere 8 cm, 6 cm e 4 cm. In questo modo sarà più facile tagliare dritto. Procedete a tagliare a fettine sottili per ottenere gli udon.",
        "anchor": "stesura-e-taglio"
      },
      {
        "name": "Cottura",
        "text": "Immergete gli udon in abbondante acqua bollente e cuoceteli a fuoco basso per circa 10 minuti. Non mescolate molto o rischierete di spezzare gli udon. Da qui, gli udon sono pronti per qualsiasi versione: in brodo caldo kake, freddi sullo zaru con tsuyu, saltati come yaki udon o conditi con burro e salsa di soia. Itadakimasu! — Aki",
        "anchor": "cottura"
      }
    ],
    "videoIds": [],
    "datePublished": "2026-05-26T15:55:53+02:00"
  },
  "ricette/menrui/yaki_udon": {
    "docId": "ricette/menrui/yaki_udon",
    "title": "Yaki Udon",
    "seoTitle": "Yaki udon: ricetta degli udon saltati in padella",
    "nomeGiapponese": "焼きうどん",
    "subtitle": "Udon saltati in padella",
    "description": "Ricetta degli yaki udon, saltati in padella con maiale, cavolo, carote e salsa di soia e finiti con katsuobushi: un piatto unico economico e velocissimo.",
    "image": "/img/ricette/yaki_udon.jpg",
    "categoryId": "menrui",
    "permalink": "/ricette/yaki-udon/",
    "recipeCategory": "Noodles",
    "recipeKeywords": [
      "shoyu",
      "mirin",
      "katsuobushi",
      "beni_shoga",
      "maiale",
      "primi"
    ],
    "recipeYield": null,
    "recipeIngredient": [
      "Udon precotti",
      "80g di fettine di maiale (preferibilmente una parte grassa; i vegetariani possono sostituirlo con dei funghi shiitake)",
      "1 cipolla",
      "150g di cavolo cappuccio",
      "1/2 carota",
      "Salsa di soia (Shoyu) 1 cucchiaio",
      "Mirin 1 cucchiaio",
      "Dashi in polvere 1 cucchiaino",
      "Katsuobushi per guarnire",
      "Beni Shoga (zenzero rosso) per guarnire",
      "Olio di semi per la cottura"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "Iniziamo la preparazione tagliando le verdure che formeranno la base del piatto. Tagliamo la carota a listarelle sottili e il cavolo cappuccio a pezzi grossolani. Un trucco importante riguarda la cipolla: va tagliata rigorosamente per il lungo; in questo modo manterrà la sua struttura e non si sfalderà durante la cottura. Tagliamo anche la fettina di carne di maiale a piccoli quadrotti. A parte, prepariamo una salsa mescolando in una ciotolina la salsa di soia, il mirin e il dashi in polvere. Questa e' una versione super semplificata della classica salsa per yakisoba, ma è perfetta per esaltare il sapore degli udon senza sovrastarli. Se volete fare la salda per yakisoba, trovate la ricetta completa qui. Scaldiamo bene una padella capiente (o un wok) con un cucchiaino di olio di semi e iniziamo rosolando i pezzetti di maiale. Una volta che la carne si e' dorata, inseriamo la cipolla, seguita dal cavolo cappuccio e dalle carote, saltando il tutto a fiamma vivace per farle ammorbidire ma preservandone la croccantezza. A questo punto, tuffiamo in padella i nostri udon e versiamo la salsa preparata precedentemente. Diamo una bella mescolata vigorosa saltando la pasta per distribuire i sapori in modo uniforme. Trasferiamo i nostri Yaki Udon ancora fumanti su un piatto da portata e arricchiamo il tutto con l'immancabile katsuobushi, che danzerà con il calore, e un tocco di beni shoga, lo zenzero rosso che aggiunge il perfetto contrasto acido. In soli 10 minuti e con pochissimi ingredienti, avrete portato in tavola l'autentico sapore del Giappone.",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [
      "7CIiq2RuUtc"
    ],
    "datePublished": "2026-04-19T19:34:56+02:00"
  },
  "ricette/menrui/yakisoba": {
    "docId": "ricette/menrui/yakisoba",
    "title": "Yakisoba",
    "seoTitle": "Yakisoba: ricetta dei noodles saltati giapponesi",
    "nomeGiapponese": "焼きそば",
    "subtitle": "Noodles saltati in padella",
    "description": "Ricetta degli yakisoba, i noodles saltati alla giapponese con la loro salsa agrodolce e umami: ingredienti, dosi e preparazione passo passo.",
    "image": "/img/ricette/yakisoba.jpg",
    "categoryId": "menrui",
    "permalink": "/ricette/yakisoba/",
    "recipeCategory": "Noodles",
    "recipeKeywords": [
      "aonori",
      "katsuobushi",
      "shiitake",
      "maiale",
      "primi"
    ],
    "recipeYield": null,
    "recipeIngredient": [
      "Pasta precotta a temperatura ambiente (ramen noodles o altra pasta)",
      "Salsa yakisoba circa 3-4 cucchiai",
      "Cipolla",
      "Cavolo cappuccio",
      "Benishoga",
      "Pancetta (opzionale)",
      "Funghi shiitake (opzionale)",
      "Aonori",
      "Katsuobushi"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "Preparare la pasta qualche ora prima, facendola super al dente (gli date giusto una sbollentata), scolate e sciaquatela bene sotto l'acqua fredda, scolatela di nuovo e conditela con un filo d'olio per evitare che si attacchi. Lasciatela a temperatura ambiente fino al momento di usarla. Potete metterla in un sacchetto di plastica ben chiuso, in modo che non si secchi, o in un contenitore ermetico. Taglia la cipolla a fette sottili, il cavolo cappuccio a quadratini, i funghi shiitake a fettine e la pancetta a striscioline. In una padella capiente o wok, scalda un po' d'olio e metti la panctta a rosolare. Quando inizia a rilasciare il grasso, aggiungi la cipolla, cuocendo fino a quando diventa trasparente. Aggiungi il cavolo cappuccio e i funghi shiitake, cuocendo fino a quando il cavolo inizia ad appassire. Aggiungi la pasta e mescola bene per amalgamare gli ingredienti. Versa la salsa yakisoba, dai una bella mescolata e cuoci per qualche minuto senza mescolare, in modo che la pasta faccia tutta una crosticina croccante. All'ultimo aggiungi il benishoga, mescola e servi con una spolverata di aonori e katsuobushi.",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [],
    "datePublished": "2025-10-27T22:43:02+01:00"
  },
  "ricette/menrui/zaru_soba": {
    "docId": "ricette/menrui/zaru_soba",
    "title": "Zaru Soba",
    "seoTitle": "Zaru soba: ricetta dei noodles di grano saraceno freddi",
    "nomeGiapponese": "ざるそば",
    "subtitle": "Soba freddi da intingere nel mentsuyu",
    "description": "Ricetta degli zaru soba, spaghetti di grano saraceno freddi da intingere nella mentsuyu con nori, cipolline, wasabi e daikon: un classico estivo.",
    "image": "/img/ricette/zaru_soba.jpg",
    "categoryId": "menrui",
    "permalink": "/ricette/zaru_soba/",
    "recipeCategory": "Noodles",
    "recipeKeywords": [
      "daikon",
      "kizami_nori",
      "nori",
      "estivo",
      "primi"
    ],
    "recipeYield": "2 persone",
    "recipeIngredient": [
      "200g di spaghetti di grano saraceno",
      "1/2 tazza di mentsuyu",
      "1/2 tazza di acqua",
      "alga nori a striscioline (kizami nori)",
      "cipolline verdi",
      "wasabi",
      "daikon grattugiato",
      "zenzero grattugiato"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "Bollire gli spaghetti in abbondante acqua senza sale per la durata suggerita sulla confezione. Scolarli conservando una tazza dell'acqua di cottura (sobayu). Usare un colino e sciacquarli sotto acqua corrente fredda con le mani per eliminare l'amido in eccesso. Trasferirli in una ciotola con acqua e ghiaccio per raffreddarli per circa 30 secondi, poi scolarli bene e metterli da parte.",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [
      "P1P7Ff26jQ0"
    ],
    "datePublished": "2024-03-10T17:50:10+01:00"
  },
  "ricette/menrui/zaru_udon": {
    "docId": "ricette/menrui/zaru_udon",
    "title": "Zaru Udon",
    "seoTitle": "Zaru udon: ricetta degli udon freddi con salsa tsuyu",
    "nomeGiapponese": "ざるうどん",
    "subtitle": "La ricetta giapponese più veloce con udon freddi",
    "description": "Ricetta degli zaru udon, gli udon freddi serviti sul vassoio di bambù con salsa tsuyu, nori e wasabi: il primo piatto estivo giapponese più veloce.",
    "image": "/img/ricette/zaru_udon.jpg",
    "categoryId": "menrui",
    "permalink": "/ricette/zaru-udon/",
    "recipeCategory": "Noodles",
    "recipeKeywords": [
      "udon",
      "estivo",
      "kizami_nori",
      "nori",
      "primi"
    ],
    "recipeYield": "1 persona",
    "recipeIngredient": [
      "1 porzione di udon (freschi o secchi)",
      "q.b. di tsuyu (o mentsuyu)",
      "q.b. di kizami nori",
      "q.b. di wasabi in pasta"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "Iniziate sbollentando gli udon in abbondante acqua, seguendo i tempi di cottura indicati sulla confezione. Non appena sono pronti, scolateli, sciacquateli immediatamente sotto l'acqua corrente e buttateli subito in una ciotola ricolma di acqua e ghiaccio. Nel frattempo, prendete dello tsuyu e versatelo all'interno di una piccola ciotola. Se state utilizzando un prodotto commerciale, potete versarlo in purezza. Prendete la vostra ciotolina con la salsa e aggiungete sul bordo interno un generoso baffo di wasabi, che andrete a sciogliere a piacere durante il pasto. Scolate molto bene gli udon dall'acqua ghiacciata e adagiateli sul vostro zaru in bambù, che aiuterà a far drenare l'eventuale umidità residua. Completate il piatto spolverando sulla superficie della pasta una piccola manciata di alga kizami nori.",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [
      "RdXbG3nq7hY"
    ],
    "datePublished": "2026-08-09T14:15:07+02:00"
  },
  "ricette/mushimono/chawanmushi": {
    "docId": "ricette/mushimono/chawanmushi",
    "title": "Chawanmushi",
    "seoTitle": "Chawanmushi: ricetta delle uova al vapore giapponesi",
    "nomeGiapponese": "茶碗蒸し",
    "subtitle": "Budino di uova cotto al vapore",
    "description": "Ricetta del chawanmushi, il budino salato di uova e dashi cotto al vapore con gamberi, shiitake, ginnan ed edamame: delicato, setoso, un classico.",
    "image": "/img/ricette/chawanmushi.jpg",
    "categoryId": "mushimono",
    "permalink": "/ricette/chawanmushi/",
    "recipeCategory": "Al vapore",
    "recipeKeywords": [
      "ginnan",
      "mirin",
      "sake",
      "shiitake",
      "uova",
      "antipasti"
    ],
    "recipeYield": "4 persone",
    "recipeIngredient": [
      "120 ml di uovo, io uso 3 rossi e bianchi q.b. per arrivare a 120 ml",
      "360 ml di dashi (rapporto di 3:1 con le uova)",
      "30 ml di salsa di soia (meglio se chiara)",
      "20 ml di mirin",
      "20 ml di sake (opzionale)",
      "un pizzico di sale",
      "4-8 gamberi",
      "ginnan",
      "edamame",
      "3 shiitake",
      "cipolline o prezzemolo (meglio quello giapponese) per decorare"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "Unire in una ciotola le uova, con il dashi, il mirin, la salsa di soia (se si vuole, il sake) e il sale. Mescolare bene con luna frusta, cercando di non incorporare aria. Setacciare il composto con un colino a maglie strette in un'altra ciotola, e versare il composto nelle ciotoline di ceramica. Mettere nelle ciotoline uno o due gamberi, un paio di ginnan, e un fungo shiitake fatto a fettine. Versare il composto nelle ciotoline, e coprire con un foglio di alluminio. Mettere le ciotoline nella pentola per il vapore, e cuocere a circa 90 gradi per 10 minuti. La cosa piu' semplice per mantenere la temperatura é mettere una bacchetta tra il coperchio e la pentola, per tenere il coperchio socchiuso. Tenere la fiamma appena sufficiente a far sobbollire l'acqua. A questo punto si possono aggiungere altre decorazioni, come l'edamame, o un gambero o delle capesante fatte a fettine, e cuocere per altri 2 minuti. Altrimenti, si puo' cuocere per 12-13 minuti senza aggiungere nulla. Spegnere il fuoco, e lasciare riposare per 7-8 minuti. A questo punto aggiungere un po' di prezzemolo o cipolline, e servire caldo. Alternativamente, si puo' mettere in frigorifero e gustare freddo, con del buon vino bianco o del sake.",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [
      "koIokEwbbMQ"
    ],
    "datePublished": "2025-10-27T22:43:02+01:00"
  },
  "ricette/mushimono/hiyashi_nasu": {
    "docId": "ricette/mushimono/hiyashi_nasu",
    "title": "Hiyashi Nasu",
    "seoTitle": "Melanzane al vapore fredde (hiyashi nasu): ricetta",
    "nomeGiapponese": "冷やしなす",
    "subtitle": "Melanzane fredde con salsa di soia",
    "description": "Ricetta delle hiyashi nasu, melanzane cotte al vapore e servite fredde con salsa di soia, katsuobushi e cipolline: un piatto da izakaya semplicissimo.",
    "image": "/img/ricette/hiyashi_nasu.jpg",
    "categoryId": "mushimono",
    "permalink": "/ricette/hiyashi_nasu/",
    "recipeCategory": "Al vapore",
    "recipeKeywords": [
      "katsuobushi",
      "estivo",
      "verdure",
      "antipasti"
    ],
    "recipeYield": null,
    "recipeIngredient": [
      "1 o 2 Melanzane piccole e sode",
      "Cipolline verdi",
      "Salsa di soia",
      "Katsuobushi"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "Sbucciare completamente la melanzana con un pelapatate. Avvolgerla poi molto stretta in un foglio di carta da cucina. Passare la melanzana avvolta sotto l'acqua corrente, bagnando uniformemente la carta. Strizzarla bene per eliminare l'acqua in eccesso. Avvolgere nuovamente il tutto, ben stretto, con della pellicola per alimenti adatta al microonde. Cuocere la melanzana nel microonde per 3 minuti alla massima potenza. Questo metodo è una scorciatoia per la classica cottura al vapore. Appena finita la cottura, scartare immediatamente la melanzana dalla pellicola e dalla carta. Lasciarla raffreddare prima a temperatura ambiente, poi metterla in un contenitore e trasferirla in frigorifero finché non sarà completamente fredda. Prendere la melanzana fredda dal frigo e tagliarla a fette o a tocchetti. Disporla su un piattino. Guarnire con le cipolline affettate finemente, condire con un po' di salsa di soia e completare con una generosa manciata di katsuobushi. Provate assolutamente a rifarlo perché è veramente buono, buono, buono. Itadakimasu!",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [],
    "datePublished": "2025-08-04T10:18:26+02:00"
  },
  "ricette/mushimono/sudako_negi_vapore": {
    "docId": "ricette/mushimono/sudako_negi_vapore",
    "title": "Sudako con Negi al Vapore",
    "seoTitle": "Moscardini al vapore con cipollotto: ricetta giapponese",
    "nomeGiapponese": null,
    "subtitle": "Moscardini e cipollotti al vapore",
    "description": "Ricetta dei moscardini con negi al vapore, conditi con una salsa agrodolce di aceto, soia e pepe nero: un antipasto giapponese di mare semplice.",
    "image": null,
    "categoryId": "mushimono",
    "permalink": "/ricette/sudako_negi_vapore/",
    "recipeCategory": "Al vapore",
    "recipeKeywords": [
      "negi",
      "shoyu",
      "pesce",
      "antipasti"
    ],
    "recipeYield": null,
    "recipeIngredient": [
      "Moscardini (Iidako)",
      "Negi (cipollotti lunghi o porri giapponesi)",
      "Sale abbondante per la pulizia",
      "Pepe nero",
      "1 cucchiaio di Zucchero",
      "2 cucchiai di Aceto (il doppio della quantità di zucchero)",
      "Una goccia di Shoyu (salsa di soia)"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "Metti i moscardini in una ciotola di terracotta (o una ciotola capiente). Aggiungi abbondante sale e massaggiali con cura ed energia. Fallo finché non ti sembra di star esagerando: quella è la quantità giusta di frizione. Sciacquali molto bene sotto l'acqua corrente per rimuovere tutto il sale e le impurità. Porta a bollore una pentola d'acqua e aggiungi sale. Immergi i moscardini tenendoli per la testa e bagnando prima solo le punte dei tentacoli ripetutamente (\"choi choi\"). Facendo così, i tentacoli si arricceranno verso l'esterno e prenderanno una bella forma una volta cotti. Quando la testa diventa dura e compatta al tatto, sono pronti. Scolali. Prendi il negi e taglialo diagonalmente a pezzi grossolani. Mettili in un cestello per la cottura al vapore e cuocili finché non diventano teneri e dolci. Nel frattempo prepara la salsa: in un pentolino metti un cucchiaio di zucchero e il doppio della quantità di aceto. Scalda leggermente solo per far sciogliere lo zucchero. Lascia raffreddare e aggiungi una piccolissima quantità di shoyu. Taglia i moscardini bolliti a pezzi facili da mangiare (la tecnica di taglio dipende dai gusti). Impiattamento: disponi il negi cotto al vapore sul fondo del piatto, spargi sopra i pezzi di moscardino. Condisci versando la salsa agrodolce (amazu) e completa con una spolverata di pepe nero. Itadakimasu!",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [],
    "datePublished": "2025-12-14T11:29:36+01:00"
  },
  "ricette/nimono/chikuzenni": {
    "docId": "ricette/nimono/chikuzenni",
    "title": "Chikuzenni",
    "seoTitle": "Chikuzenni: ricetta dello stufato di pollo e verdure",
    "nomeGiapponese": "筑前煮",
    "subtitle": "Il tradizionale stufato di pollo, radici e verdure",
    "description": "Ricetta del chikuzenni, lo stufato giapponese di Fukuoka con pollo, gobo, radice di loto, konnyaku e shiitake cotti nel dashi: ricco e confortante.",
    "image": "/img/ricette/chikuzenni.jpg",
    "categoryId": "nimono",
    "permalink": "/ricette/chikuzenni/",
    "recipeCategory": "Stufati",
    "recipeKeywords": [
      "secondi",
      "pollo",
      "verdure",
      "tradizionale",
      "stufato",
      "gobo",
      "konnyaku",
      "shiitake",
      "sake"
    ],
    "recipeYield": "2-3 persone",
    "recipeIngredient": [
      "1 sottocoscia di pollo disossata (250g circa), sostituibile con tofu o seitan per una versione vegana",
      "1 radice di gobo (bardana)",
      "1 panetto di konnyaku (250g)",
      "1 carota",
      "q.b. di radice di loto",
      "q.b. di funghi shiitake secchi (fatti rinvenire in acqua)",
      "100 ml di sake",
      "100 ml di dashi",
      "50 ml di salsa di soia",
      "1 cucchiaino di zucchero (opzionale)",
      "q.b. di taccole giapponesi (kinusaya) per guarnire",
      "q.b. di olio di semi"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "Iniziate occupandovi del konnyaku. Questa gelatina di tubero va stracciata grossolanamente a pezzi con le mani, poi accuratamente lavata e sbollentata in acqua per almeno 5 minuti; questo passaggio è fondamentale per eliminare il suo odore sgradevole. Passate poi alle verdure. Tagliate la carota utilizzando l'antica tecnica del \"rangiri\" (tagliando in diagonale e ruotando la verdura a ogni taglio), in modo da ottenere pezzi irregolari ma uniformi nella dimensione. Tagliate a rangiri anche il gobo. Prendete gli shiitake ormai rinvenuti e privateli del gambo, che risulterebbe troppo duro; tagliate poi i cappelli in quarti, così da ottenere pezzi belli consistenti, in linea con il taglio grossolano di tutte le altre verdure. Affettate la radice di loto a rondelle spesse circa 1 cm e tagliate ogni rondella in quarti. A parte, sbollentate rapidamente in acqua le piccole taccole giapponesi (kinusaya) e tenetele da parte per la guarnizione finale. Raccogliete tutte le verdure pronte all'interno di uno zaru e mettetele da parte. Tagliate ora il pollo a tocchetti di dimensioni regolari. In un pentolino, versate il sake senza farne evaporare l'alcol, aggiungete il dashi e, se lo desiderate, il cucchiaino di zucchero per arrotondare i sapori. Portate sul fuoco e tuffatevi il pollo non appena il brodo sfiora il bollore, poi abbassate subito la fiamma. Durante questa cottura abbiate cura di schiumare la superficie per rimuovere le impurità. Aggiungete la salsa di soia e lasciate cuocere a fiamma molto dolce per 5-6 minuti. Una volta pronto, separate temporaneamente il pollo dal suo liquido di cottura. In un'altra pentola capiente, versate un giro di olio di semi e fate rosolare molto bene tutto il vostro mix di verdure e radici. A questo punto, versate all'interno della pentola il brodo di cottura del pollo, assicurandovi di filtrarlo. Lasciate stufare dolcemente. Quando le verdure saranno diventate tenere, reinserite il pollo nella pentola e lasciate insaporire il tutto per un paio di minuti finali. Spegnete il fuoco, trasferite il vostro delizioso Chikuzenni nei piatti e guarnite con le taccole sbollentate per dare un bel tocco di colore.",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [
      "ag2sijcrXb8"
    ],
    "datePublished": "2026-09-07T08:12:26+02:00"
  },
  "ricette/nimono/daikon_no_nimono": {
    "docId": "ricette/nimono/daikon_no_nimono",
    "title": "Daikon no Nimono",
    "seoTitle": "Daikon stufato (daikon no nimono): ricetta giapponese",
    "nomeGiapponese": "大根の煮物",
    "subtitle": "Daikon stufato alla maniera di Yoshihiro Murata",
    "description": "Una ricetta gourmet per preparare il daikon stufato, rendendolo tenero, dolce e ricco di umami.",
    "image": "/img/ricette/daikon_no_nimono.jpg",
    "categoryId": "nimono",
    "permalink": "/ricette/daikon-no-nimono/",
    "recipeCategory": "Stufati",
    "recipeKeywords": [
      "daikon",
      "nimono",
      "verdure",
      "stufati",
      "vegan",
      "vegetarian",
      "contorni"
    ],
    "recipeYield": null,
    "recipeIngredient": [
      "1 grosso daikon",
      "Acqua di lavaggio del riso q.b.",
      "Dashi (o Dashi Vegano) q.b.",
      "1 cucchiaio di mirin",
      "2 cucchiai di salsa di soia (shoyu)",
      "Scorza di limone (solo la parte gialla)"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "Per iniziare, prendete un grosso daikon e privatelo delle estremità. Anche se la buccia può sembrare sottile, lo strato esterno è in realtà piuttosto coriaceo, quindi è fondamentale rimuoverlo interamente utilizzando la tecnica del katsuramuki, effettuando un taglio rotatorio con il coltello. Una volta pelato, tagliate il tubero in fette spesse circa 3-4 cm. Per evitare che le fette si sfaldino durante la lunga cottura, rifilate accuratamente gli spigoli di ogni disco seguendo la tecnica del mentori. Per favorire la penetrazione del calore e degli aromi, incidete una croce profonda un paio di centimetri su una delle basi di ogni fetta di daikon. Passate quindi alla fase di pre-cottura: mettete il daikon in una pentola e copritelo con l'acqua recuperata dal lavaggio del riso. Coprite con un otoshibuta e fate bollire per circa un'ora; l'amido contenuto nell'acqua del riso aiuterà a rimuovere l'amaro naturale della radice, rendendola dolcissima. Verificate la cottura con uno stuzzicandente: quando penetra la polpa senza resistenza, scolate il daikon e lavatelo delicatamente sotto acqua corrente. Rimettetelo sul fuoco coprendolo con acqua fresca, portate a bollore e sciacquatelo nuovamente. Questa doppia pulizia assicura un sapore pulito e delicato. Per la cottura finale, disponete le fette in una pentola e ricopritele interamente con del dashi. Aggiungete un cucchiaio di mirin e un paio di cucchiai di salsa di soia (shoyu). Posizionate nuovamente l'otoshibuta e lasciate sobbollire a fuoco dolce per circa mezz'ora. Al termine, spegnete la fiamma e lasciate riposare il daikon nel suo brodo fino a quando non si sarà raffreddato; questo passaggio è fondamentale affinché la radice assorba tutto l'umami del liquido. Mentre il daikon riposa, preparate il guarnimento affettando molto finemente della scorza di limone, avendo cura di prelevare solo la parte gialla. Potete servire il piatto sia freddo che caldo, accompagnandolo con il suo brodo di cottura e completando con le striscioline di limone. Se eseguito correttamente, il daikon risulterà così tenero da poter essere tagliato facilmente con le bacchette.",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [
      "W1llNvmnKHY"
    ],
    "datePublished": "2026-05-01T12:12:00+02:00"
  },
  "ricette/nimono/kabocha_no_nimono": {
    "docId": "ricette/nimono/kabocha_no_nimono",
    "title": "Kabocha no Nimono",
    "seoTitle": "Zucca giapponese stufata (kabocha no nimono): ricetta",
    "nomeGiapponese": "かぼちゃの煮物",
    "subtitle": "Zucca giapponese stufata",
    "description": "Ricetta della kabocha no nimono, la zucca giapponese stufata nel dashi con salsa di soia, mirin e sake: un contorno autunnale vegano, dolce e semplice.",
    "image": "/img/ricette/kabocha_no_nimono.jpg",
    "categoryId": "nimono",
    "permalink": "/ricette/kabocha-no-nimono/",
    "recipeCategory": "Stufati",
    "recipeKeywords": [
      "vegan",
      "mirin",
      "sake",
      "autunnale",
      "verdure",
      "contorni"
    ],
    "recipeYield": null,
    "recipeIngredient": [
      "Zucca (varietà Kabocha o Mantovana)",
      "Dashi (o Dashi Vegano) q.b.",
      "Salsa di soia (Shoyu)",
      "Mirin",
      "Sake",
      "Zucchero (opzionale)"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "Per questa ricetta l'ideale è utilizzare la zucca Mantovana, che è un sostituto perfetto per le zucche giapponesi, ed è facilmente reperibile. Iniziamo tagliando la zucca a pezzetti più o meno uguali, cercando di mantenere la buccia che in cottura diventerà tenera ed aiuterà i pezzi a non sfaldarsi. Prendiamo una pentola e disponiamo i pezzi di zucca sul fondo creando un vero e proprio mosaico, con la buccia preferibilmente rivolta verso l'alto o il basso in modo ordinato, cercando di non sovrapporli troppo. Copriamo il tutto con il dashi (usando il dashi vegano per mantenere la ricetta 100% vegetale) fino a coprire appena la zucca, e accendiamo il fuoco. Appena il liquido raggiunge il bollore, abbassiamo la fiamma al minimo e procediamo con il condimento. Aggiungiamo un paio di cucchiai di salsa di soia, un paio di mirin e un paio di sake, regolando le quantità in base a quanta zucca state cucinando. Se volete un sapore più dolce e glassato, potete aggiungere anche un cucchiaio di zucchero in questa fase. A questo punto copriamo con un otoshibuta, il tipico coperchio più piccolo della pentola che poggia direttamente sugli alimenti. Questo strumento è fondamentale nei nimono perché permette di usare meno brodo, diffonde il calore uniformemente e tiene fermi gli ingredienti evitando che si rompano col bollore. Se non lo avete, potete realizzarlo facilmente con un foglio di carta forno ritagliato a misura e bucato al centro. Lasciamo stufare per circa 10 minuti. Per verificare la cottura, facciamo la prova con uno stuzzicadenti: se entra facilmente nella polpa, la zucca è pronta.",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [
      "usKM2qSpBQs"
    ],
    "datePublished": "2026-01-21T15:13:46+01:00"
  },
  "ricette/nimono/kakuni": {
    "docId": "ricette/nimono/kakuni",
    "title": "Buta Kaku-ni",
    "seoTitle": "Buta kakuni: ricetta della pancia di maiale brasata",
    "nomeGiapponese": "豚の角煮",
    "subtitle": "Pancia di maiale stufata",
    "description": "Ricetta del buta kakuni, pancia di maiale cotta lentamente in salsa di soia, sake, mirin e zenzero, servita con uova sode e daikon: tenera e laccata.",
    "image": "/img/ricette/kakuni.jpg",
    "categoryId": "nimono",
    "permalink": "/ricette/buta_kakuni/",
    "recipeCategory": "Stufati",
    "recipeKeywords": [
      "daikon",
      "kombu",
      "mirin",
      "negi",
      "sake",
      "invernale",
      "maiale",
      "secondi"
    ],
    "recipeYield": null,
    "recipeIngredient": [
      "1 kg di pancetta di maiale",
      "1 Cipolla verde o un negi",
      "1 pezzo di zenzero",
      "1/2 tazza di salsa di soia",
      "1/2 tazza di mirin",
      "1/4 tazza di zucchero",
      "1/4 tazza di sake",
      "1 pezzo di alga kombu",
      "4 uova",
      "4 fette di daikon",
      "4 bok choy o equivalente in peso di spinaci"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "Prima di tutto una premessa: questo è il metodo \"veloce\" per la preparazione del buta kaku-ni. Secondo il metodo tradizionale, spiegato ottimamente da Shizuo Tsuji nel suo libro \"Japanese Cooking: A Simple Art\" (praticamente la bibbia della cucina giapponese), ci vogliono due giorni per preparare il kakuni. Giuro che un giorno ci proverò, ma per ora mi accontento di questa versione. Tagliare la pancetta in pezzi di 5 cm di lato, e rosolare i cubi in una padella antiederente, 2 minuti per lato (12 minuti in totale). Asciugarli con un panno o dei fazzoletti di carta per eliminare il grasso in eccesso. Mettere i cubi di pancetta rosolata in una pentola a pressione, con il lato della pelle rivolto verso il basso. Aggiungere acqua tiepida ed un bicchiere di sake, fino a coprire la pancetta. Aggiungere la parte verde della cipolla e lo zenzero tagliato a fette. Chiudere la pentola a pressione e cuocere per mezz'ora. Scolare la pancetta e metterla da parte. Filtrare il brodo di cottura, facendolo freddare per poi togliere il grasso. Cuocere le uova in acqua bollente per 6 minuti e 30 secondi (prendendole dal frigo così partono sempre dalla stessa temperatura), in modo che restino liquide al centro, raffreddarle in acqua ghiacciata e sbucciarle. Sbollentare il bok choi in acqua bollente per 1 minuto, o saltarlo in padella con aglio e zenzero, e metterlo da parte. In una casseruola, mettere il brodo, la salsa di soia, il mirin, lo zucchero e il sake. Aggiungere la pancetta e il daikon tagliato a fette, e cuocere a fuoco basso facendo sobbollire per per 30 minuti. Negli ultimi 10 minuti aggiungere le uova e togliere il coperchio in modo che si ritiri un po' la salsa. Servire il kakuni con il bok choy e il daikon, e un po' di salsa. Guarnire a piacere con senape karashi, shichimi togarashi, e la parte bianca della cipolla verde tagliata a julienne e immersa in acqua fredda per arricciarla.",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [],
    "datePublished": "2024-06-27T13:47:56+02:00"
  },
  "ricette/nimono/nikujaga": {
    "docId": "ricette/nimono/nikujaga",
    "title": "Nikujaga",
    "seoTitle": "Nikujaga: ricetta dello stufato di carne e patate",
    "nomeGiapponese": "肉じゃが",
    "subtitle": "Stufato di carne e patate",
    "description": "Ricetta del nikujaga, lo stufato giapponese di manzo, patate, carote e cipolle cotti nel dashi con soia e mirin: il comfort food della cucina di casa.",
    "image": "/img/ricette/nikujaga.jpg",
    "categoryId": "nimono",
    "permalink": "/ricette/nikujaga/",
    "recipeCategory": "Stufati",
    "recipeKeywords": [
      "mirin",
      "invernale",
      "manzo",
      "secondi"
    ],
    "recipeYield": "4 persone",
    "recipeIngredient": [
      "300g di manzo (taglio sottile o straccetti)",
      "2 patate grandi",
      "1 carota grande",
      "1 cipolla grande",
      "Olio di semi q.b.",
      "Dashi q.b. (circa 400-500ml, per coprire)",
      "Mirin 3 cucchiai",
      "Salsa di soia (Shoyu) 3 cucchiai",
      "Taccole (opzionali, per guarnizione)"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "La preparazione inizia con il taglio delle verdure, che in questo piatto deve essere piuttosto rustico ma curato. Tagliamo la carota e la cipolla a pezzettoni grossolani. La carne di manzo deve essere tagliata a straccetti o fettine sottili, ideali per una cottura in umido veloce che la mantenga morbida. Passiamo alle patate: dopo averle tagliate a pezzi grandi, è fondamentale eseguire il mentori. Con un pelapatate, rifiliamo tutti gli spigoli vivi di ogni pezzo di patata, smussandoli. Questa tecnica serve a evitare che la patata si sfaldi e si rompa durante la cottura nel liquido, mantenendo il brodo limpido e i pezzi integri. Per la cottura, l'ordine di inserimento degli ingredienti è importante. Scaldiamo un filo di olio di semi in una pentola capiente (o un tegame di ghisa) e inseriamo prima le patate, poi le cipolle. Rosoliamo le verdure insieme per qualche minuto per insaporirle. Solo a questo punto aggiungiamo la carne. Non cerchiamo una rosolatura aggressiva della carne, ma vogliamo cuocerla dolcemente affinché si sfaldi e diventi tenerissima in cottura. Una volta che la carne ha cambiato colore, uniamo le carote e copriamo tutto a filo con il dashi. Alziamo la fiamma al massimo e portiamo a bollore. Appena il liquido bolle, utilizziamo un colino a maglia fine per \"schiumare\" il brodo, rimuovendo tutte le impurità che affiorano in superficie. A questo punto condiamo aggiungendo un giro di mirin e di salsa di soia. Abbassiamo la fiamma al minimo e copriamo con un otoshibuta. Lasciamo cuocere dolcemente per circa 15 minuti. Trascorso questo tempo, spegniamo il fuoco e lasciamo riposare: è in questa fase che i sapori si amalgamano e le verdure assorbono il condimento. Mentre il Nikujaga riposa, possiamo sbollentare brevemente delle taccole in acqua salata: useremo il loro verde brillante come guarnizione decorativa per dare un tocco di colore al piatto finito.",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [
      "yNDVtIMAxtY"
    ],
    "datePublished": "2026-01-21T15:12:45+01:00"
  },
  "ricette/nomimono/shogayu": {
    "docId": "ricette/nomimono/shogayu",
    "title": "Shogayu",
    "seoTitle": "Shogayu: ricetta della bevanda calda allo zenzero",
    "nomeGiapponese": "生姜湯",
    "subtitle": "Acqua calda allo zenzero con miele e limone",
    "description": "Ricetta dello shogayu, la bevanda calda giapponese con zenzero fresco grattugiato, amido di patate, miele e limone: ideale per scaldarsi in inverno.",
    "image": "/img/ricette/shogayu.jpg",
    "categoryId": "nomimono",
    "permalink": "/ricette/shogayu/",
    "recipeCategory": "Bevande",
    "recipeKeywords": [
      "invernale",
      "tradizionale",
      "vegetarian"
    ],
    "recipeYield": "2 persone",
    "recipeIngredient": [
      "1 pezzo di zenzero fresco",
      "2 tazze d'acqua",
      "1 cucchiaio di amido di patate",
      "acqua fredda q.b.",
      "2 cucchiai di miele",
      "1 fettina di limone"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "Pela un pezzo generoso di zenzero fresco e grattugialo finemente con l'oroshigane, poi trasferiscilo in un pentolino raccogliendo anche tutto il succo rilasciato. Unisci le due tazze d'acqua nel pentolino e scalda a fuoco dolce. Nel frattempo sciogli il cucchiaio di fecola di patate in poca acqua fredda in una ciotolina, mescolando fino a ottenere un composto liscio. Appena l'acqua nel pentolino inizia a sobbollire, versa a filo il composto di fecola di patate mescolando in modo che la bevanda diventi leggermente vellutata. Aggiungi i due cucchiai di miele, dai un'ultima mescolata, versa nelle tazze e completa ciascuna con una fettina di limone prima di servire.",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [
      "5G_gZjRIQqg"
    ],
    "datePublished": "2026-12-07T18:34:08+01:00"
  },
  "ricette/okashi/oshiruko": {
    "docId": "ricette/okashi/oshiruko",
    "title": "Oshiruko",
    "seoTitle": "Oshiruko: ricetta della zuppa dolce di azuki e mochi",
    "nomeGiapponese": "お汁粉",
    "subtitle": "Zuppa dolce di fagioli azuki e mochi",
    "description": "Ricetta dell'oshiruko, la zuppa dolce giapponese di fagioli azuki con mochi grigliati: un dolce invernale vegano, reso celebre dall'anime One Piece.",
    "image": "/img/ricette/oshiruko.jpg",
    "categoryId": "okashi",
    "permalink": "/ricette/oshiruko/",
    "recipeCategory": "Dolci",
    "recipeKeywords": [
      "azuki",
      "mochi",
      "vegan",
      "dolci"
    ],
    "recipeYield": "4 persone",
    "recipeIngredient": [
      "150 grammi di fagioli azuki secchi",
      "120 grammi di zucchero di canna",
      "Un pizzico di sale",
      "1 litro d'acqua fresca (più altra per la prima sbollentata)",
      "4 panetti di mochi"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "Per iniziare, dobbiamo applicare una tecnica giapponese chiamata shibunuki, che serve per levare il sapore amaro dai fagioli. Facciamo bollire gli azuki in acqua per un paio di minuti, dopodiché scartiamo completamente quest'acqua. A questo punto, rimettiamo i fagioli in pentola e aggiungiamo il nostro litro di acqua fresca. Lasciamo sobbollire il tutto per 30-40 minuti, finché i fagioli non diventano così teneri da potersi schiacciare facilmente tra le dita. Solo ora possiamo aggiungere i condimenti: versiamo lo zucchero di canna e il pizzico di sale. Lasciamo restringere la zuppa sul fuoco, prendendocela comoda e schiumando le impurità in superficie, fino a farle assumere la consistenza densa che desideriamo. Ora arriva il momento preferito: grigliare i mochi! Posizioniamo questi panetti dall'apparenza innocua su una griglia rovente. Vedrete che si gonfieranno, diventando mortalmente tenerosi e acquisendo una consistenza collosa e tenace, molto simile a quella del formaggio fuso. Non ci resta che servire: versiamo la zuppa di azuki caldissima in una ciotola di legno e vi adagiamo dentro il mochi grigliato. Attenzione a masticarlo molto bene prima di deglutire!",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [
      "0Mcg9AhAKbQ"
    ],
    "datePublished": "2026-05-21T14:55:29+02:00"
  },
  "ricette/okashi/warabi_mochi": {
    "docId": "ricette/okashi/warabi_mochi",
    "title": "Warabi Mochi",
    "seoTitle": "Warabi mochi: ricetta del dolce giapponese con kinako",
    "nomeGiapponese": "わらび餅",
    "subtitle": "Mochi gelatinosi estivi con kinako e sciroppo",
    "description": "Ricetta del warabi mochi, il dolce estivo giapponese gelatinoso e quasi trasparente, fatto con fecola di patate e servito freddo con kinako e kuromitsu.",
    "image": "/img/ricette/warabi_mochi.jpg",
    "categoryId": "okashi",
    "permalink": "/ricette/warabi-mochi/",
    "recipeCategory": "Dolci",
    "recipeKeywords": [
      "wagashi",
      "potato_starch",
      "vegan",
      "dolci"
    ],
    "recipeYield": "circa 15 mochi",
    "recipeIngredient": [
      "50 g di fecola di patate o farina di tapioca",
      "40 g di zucchero",
      "350 g di acqua"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "Versate tutti gli ingredienti direttamente in una padella e mescolate per sciogliere eventuali grumi. Accendete il fuoco e, a fuoco basso, fate addensare lentamente mescolando costantemente. Quando diventa denso e inizia a solidificarsi, spegnete il fuoco e continuate a mescolare per circa 30 secondi. Preparate una ciotola con acqua e ghiaccio e trasferiteci dentro il composto. Aspettate che si raffreddi per poterlo toccare senza scottarvi. Da dentro l'acqua staccate i mochi della dimensione che preferite con le mani e riponeteli in un vassoio o piatto. Fateli raffreddare in frigo per almeno 10 minuti. Spolverateli con del kinako o del matcha, versateci sopra abbondante kuromitsu o sciroppo d'acero e gustateli freddi in una calda giornata estiva. — Aki",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [],
    "datePublished": "2026-07-24T17:48:00+02:00"
  },
  "ricette/preparazioni_di_base/brodi/dashi": {
    "docId": "ricette/preparazioni_di_base/brodi/dashi",
    "title": "Dashi",
    "seoTitle": "Dashi: ricetta del brodo base giapponese",
    "nomeGiapponese": "出汁",
    "subtitle": "Il brodo base giapponese",
    "description": "Ricetta del dashi, il brodo base giapponese con acqua, kombu e katsuobushi: come prepararlo, conservarlo e usarlo per zuppa di miso, udon e oden.",
    "image": "/img/ricette/dashi.jpg",
    "categoryId": "brodi",
    "permalink": "/ricette/dashi/",
    "recipeCategory": "Brodi",
    "recipeKeywords": [
      "katsuobushi",
      "kombu"
    ],
    "recipeYield": null,
    "recipeIngredient": [
      "1.8 litri di acqua fredda",
      "30 grammi di alga kombu",
      "35 grammi di katsuobushi"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "Non togliere la polvere bianca dall'alga Kombu: quello è il glutammato naturalmente presente nell'alga, fonte di umami, ed è esattamente il motivo per cui usiamo la kombu. Versare l'acqua in una pentola, mettere l'alga kombu a bagno e lasciar riposare per almeno 1 ora (l'alga kombu deve reidratarsi completamente) Coprire con un coperchio e portare a 70 gradi a fiamma bassa (più ci mette, meglio è). Conviene usare un termometro, quando l’acqua raggiunge la temperatura spegnere la fiamma, e lasciare in infusione per altri 20 minuti. Togliere l’alga kombu, rialzare la fiamma e portare a 90 gradi, ed eliminare la schiuma con una schiumarola a setaccio fino. Spegnare la fiamma, e mettere il katsuobushi. Tenere il katsuobushi da 10-15 secondi per un dashi piu delicato, fino a 20-30 minuti per un dashi piu intenso. Togliere il katsuobushi e, e filtrare il brodo ottenuto con un panno fino. Complimenti avete appena fatto il dashi!",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [
      "SQjoBpeNOhg",
      "JzrHdn_lr-I"
    ],
    "datePublished": "2025-10-27T22:43:02+01:00"
  },
  "ricette/preparazioni_di_base/brodi/mentsuyu": {
    "docId": "ricette/preparazioni_di_base/brodi/mentsuyu",
    "title": "Mentsuyu",
    "seoTitle": "Mentsuyu: ricetta del brodo per soba e udon",
    "nomeGiapponese": "めんつゆ",
    "subtitle": "Il brodo per immergere soba e udon",
    "description": "Ricetta della mentsuyu fatta in casa con salsa di soia, mirin, sake, kombu e katsuobushi: la base concentrata per soba, udon e somen, freddi o in brodo.",
    "image": "/img/ricette/mentsuyu.jpg",
    "categoryId": "brodi",
    "permalink": "/ricette/mentsuyu/",
    "recipeCategory": "Brodi",
    "recipeKeywords": [
      "katsuobushi",
      "kombu",
      "mirin",
      "sake",
      "shiitake"
    ],
    "recipeYield": null,
    "recipeIngredient": [
      "100 ml di Sake da cucina",
      "200 ml di Mirin",
      "300 ml di Salsa di soia (Shoyu)",
      "10 g di Alga kombu",
      "2 funghi Shiitake secchi",
      "Un bel manciatone di Katsuobushi (anche in scaglie grosse)"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "Iniziate versando in un pentolino i 100 ml di sake e i 200 ml di mirin. Accendete il fuoco e, appena i liquidi iniziano a sobbollire, dategli fuoco (flambé) per far bruciare ed evaporare l'alcol. Aspettate che la fiamma si spenga da sola; se vi spaventate o se temete di dar fuoco alla cucina, vi basterà mettere un coperchio sopra la pentola per soffocare la fiamma senza farvi prendere dal panico. Quando la fiamma si è spenta ed è rimasto il liquido caldo, aggiungete i 300 ml di salsa di soia, l'alga kombu e i funghi shiitake secchi. Regolate il fuoco al minimo e portate il liquido appena a bollore. Non appena compaiono le primissime bollicine, spegnete immediatamente il fornello e lasciate il tutto in infusione fino a quando non si sarà quasi raffreddato. Questo processo lento serve a estrarre tutto l'umami dall'alga kombu, evitando però di farla diventare amara. Dopo un paio d'ore, l'alga si sarà gonfiata e avrà dato tutto ciò che poteva dare, quindi toglietela dalla pentola. Riaccendete il fuoco e fate sobbollire dolcemente per 5-10 minuti: questo passaggio serve a restringere e concentrare il sapore, poiché questo condimento andrà poi diluito. Spegnete nuovamente il fuoco e aggiungete una bella manciata abbondante di katsuobushi. Lasciate riposare finché il liquido non si sarà raffreddato. Infine, filtrate il tutto con un colino a maglie strette e imbottigliate il vostro prezioso Mentsuyu.",
        "anchor": "preparazione"
      },
      {
        "name": "Kaketsuyu e Tsuketsuyu",
        "text": "Diluisci con acqua o dashi e scalda, la proporzione della diluizione dipende da quanto era concentrato il Mentsuyu e da che sapore si gradisce, io inizio con il 30% di acqua circa, poi in caso correggo. Il Kaketsuyu va scaldato e versato caldo sui noodles, mentre il tsuketsuyu va messo freddo in una ciotolina a parte, e ci si immergono i noodles (tipicamente zaru soba)",
        "anchor": "kaketsuyu-e-tsuketsuyu"
      }
    ],
    "videoIds": [
      "gXeX1rC_YTs"
    ],
    "datePublished": "2021-07-07T13:43:12+02:00"
  },
  "ricette/preparazioni_di_base/brodi/vegan_dashi": {
    "docId": "ricette/preparazioni_di_base/brodi/vegan_dashi",
    "title": "Dashi Vegano",
    "seoTitle": "Dashi vegano: ricetta del brodo con kombu e shiitake",
    "nomeGiapponese": "精進だし",
    "subtitle": "Brodo vegetale giapponese",
    "description": "Ricetta del dashi vegano con alga kombu e funghi shiitake: il brodo base della cucina giapponese in versione vegetale, ricco di umami per zuppe e salse.",
    "image": null,
    "categoryId": "brodi",
    "permalink": "/ricette/dashi_vegan/",
    "recipeCategory": "Brodi",
    "recipeKeywords": [
      "dashi",
      "vegan",
      "kombu",
      "shiitake"
    ],
    "recipeYield": "circa 2 litri",
    "recipeIngredient": [
      "2 litri di Acqua",
      "20-30g di Alga Kombu",
      "5 Funghi Shiitake disidratati (secchi)"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "La preparazione richiede tempo e pazienza per estrarre al meglio i sapori in modo delicato (infusione a freddo).",
        "anchor": "preparazione"
      },
      {
        "name": "1. Preparazione del Kombu Dashi (Base)",
        "text": "1. Ammollo: Mettere l'alga Kombu in una pentola con i 2 litri d'acqua. Lasciare in ammollo per circa 30 minuti finché non si è ben reidratata e gonfiata. 2. Cottura controllata: Accendere il fuoco a fiamma alta 3. Monitoraggio della temperatura: Usare un termometro da cucina. L'acqua non deve mai bollire. Quando la temperatura raggiunge i 60-70°C, spegnere immediatamente il fuoco. 4. Infusione: Coprire la pentola con un coperchio e lasciare riposare per 20 minuti. 5. Filtrare: Rimuovere l'alga Kombu e filtrare il brodo con un colino per eliminare eventuali impurità. Nota: A questo punto avete ottenuto il Kombu Dashi* base.",
        "anchor": "1-preparazione-del-kombu-dashi-base"
      },
      {
        "name": "2. Infusione con Shiitake (Finitura)",
        "text": "1. Raffreddamento: È fondamentale far raffreddare il Kombu Dashi a temperatura ambiente prima di procedere. 2. Aggiunta dei funghi: Una volta freddo, trasferire il brodo in un contenitore capiente e immergervi i funghi Shiitake secchi (potrebbero galleggiare inizialmente, cercate di spingerli giù). 3. Riposo in frigo: Coprire il contenitore e riporlo in frigorifero per tutta la notte (circa 12 ore). Più l'infusione è lenta e lunga, migliore sarà il risultato. 4. Risultato: Dopo 12 ore, il brodo avrà assunto un meraviglioso colore ambrato. Rimuovere i funghi (che ora saranno reidratati e possono essere usati per altre ricette, come la Zuppa di Miso e Funghi). Il vostro Dashi Vegano è pronto per essere usato come base per zuppe di Miso, noodle in brodo come Udon o Soba, e piatti stufati.",
        "anchor": "2-infusione-con-shiitake-finitura"
      }
    ],
    "videoIds": [],
    "datePublished": "2025-09-05T10:46:48+02:00"
  },
  "ricette/preparazioni_di_base/condimenti/furikake": {
    "docId": "ricette/preparazioni_di_base/condimenti/furikake",
    "title": "Furikake",
    "seoTitle": "Furikake fatto in casa: ricetta del condimento per riso",
    "nomeGiapponese": "ふりかけ",
    "subtitle": "Granella magica per riso",
    "description": "Ricetta del furikake fatto in casa con alga kombu, nori, katsuobushi e sesamo: il condimento secco giapponese da spolverare sul riso bianco.",
    "image": "/img/ricette/furikake.jpg",
    "categoryId": "condimenti",
    "permalink": "/ricette/furikake/",
    "recipeCategory": "Condimenti",
    "recipeKeywords": [
      "katsuobushi",
      "kombu",
      "nori",
      "sesamo"
    ],
    "recipeYield": null,
    "recipeIngredient": [
      "Katsuobushi",
      "Alga Kombu (anche recuperati dal dashi)",
      "Semi di Sesamo",
      "Alga nori",
      "1 parte di zucchero",
      "2 parti di aceto di riso (devo provare a sostituirlo con il sake)",
      "2 parti di mirin",
      "2.5 parti di salsa di soia",
      "1 parte di acqua"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "Se il Katsuobushi e' nuovo, prendetene una bella manciata e tostatelo in padella, come si fa col sesamo (ovvero a fuoco medio, senza coperchio, muovendolo spesso e togliendolo quando inizia a imbrunire) Se invece e' usato, strizzatelo benissimo, e cercate di sfilacciarlo il piu' possibile prima di metterlo in padella. Poi mettetelo in una padella bella ampia, in modo che non tenda ad appallottolarsi, e fare come sopra, ma con molto piu' tempo ed attenzione. Quando il Katsuobushi e' bello tostato, sbriciolatelo senza pieta' (si ma fate pezzetti, non sabbia...) L'alga kombu, se e' nuova ed essiccata, mettetela a bagno un po' per ammorbidirla, senno' finisce che ci rompete il coltello. E poi, nuova o usata che sia, fatela a quadratini di mezzo centimetro di lato. Tostate i semi di sesamo (come se fosse Katsuobushi), senza distrarvi e a fuoco medio-basso, perche' come vi distraete si carbonizzano immediatamente. Sbriciolate l'alga nori con le mani, da molta soddisfazione. Anche qui attenti a non fare l'Aonori per sbaglio. Comunque, siccome la kombu, cosi come e', e' dura da morire, mettetela in una padella, e metteteci tutto il condimento. Fate andare a fuoco basso, finche' il liquido non si sara' ritirato, e l'alga kombu ammorbidita. Se l'alga kombu e' ancora dura, aggiungete un po' di acqua e fate andare ancora. Quando il liquido avra' raggiunto la densita' della salsa Teriyaki quando e' pronta (ho imparato da mia madre a dare sempre istruzioni utilissime), spegnete il fuoco e aggiungete il katsuobushi, i semi di sesamo e l'alga nori, e mescolate bene. Alla fine vengono tutte palline ammappazzate ma non vi preccupate. Mettete tutto in forno su un bel foglio di carta da forno, a bassa temperatura (70-75 gradi), e ogni tanto aprite il forno, mescolate, sfragnate, e richiudete, finche' non sara' tutto bello secco e croccante. A questo punto dategli un'ultima sfragnata e mettete in un barattolo, e ciaone dal Giappone.",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [],
    "datePublished": "2022-01-05T17:58:24+01:00"
  },
  "ricette/preparazioni_di_base/condimenti/kinako": {
    "docId": "ricette/preparazioni_di_base/condimenti/kinako",
    "title": "Kinako",
    "seoTitle": "Kinako: ricetta della farina di soia tostata in casa",
    "nomeGiapponese": "きな粉",
    "subtitle": "Farina di soia tostata, per dolci",
    "description": "Ricetta del kinako fatto in casa: la farina di soia tostata, giallo dorata, dei dolci giapponesi, preparata con soia secca, una padella e un tritatutto.",
    "image": "/img/ricette/kinako.jpg",
    "categoryId": "condimenti",
    "permalink": "/ricette/kinako/",
    "recipeCategory": "Condimenti",
    "recipeKeywords": [
      "soia",
      "wagashi"
    ],
    "recipeYield": null,
    "recipeIngredient": [
      "Fagioli di soia essiccati"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "Versate i semi di soia secchi in una padella e tostateli a fuoco basso, senza aggiungere olio, per circa 10 minuti. Mescolate spesso, in modo che tostino in maniera uniforme e non brucino. Quando il rumore di scoppiettio diminuisce e sentite un profumo tostato e fragrante, spegnete il fuoco. Lasciate intiepidire la soia, poi avvolgetela in un canovaccio pulito o in un panno resistente. Picchiettate delicatamente con un mattarello o un pestello per rompere i semi in pezzi più piccoli. Trasferite la soia spezzata in un tritatutto o in un robot da cucina. Frullate a intervalli, fino a ottenere una farina il più possibile fine. Passate la farina attraverso un setaccio. La polvere più fine è il kinako.",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [],
    "datePublished": "2026-07-08T19:12:41+02:00"
  },
  "ricette/preparazioni_di_base/salse/nikiri": {
    "docId": "ricette/preparazioni_di_base/salse/nikiri",
    "title": "Nikiri Sauce",
    "seoTitle": "Salsa nikiri: ricetta per sushi e nigiri",
    "nomeGiapponese": "煮切り醤油",
    "subtitle": "Salsa glassante per sushi",
    "description": "Ricetta della salsa nikiri, la glassa densa di sake, mirin e salsa di soia da spennellare su nigiri e sushi. Ingredienti, dosi e preparazione.",
    "image": null,
    "categoryId": "salse",
    "permalink": "/ricette/salsa_nikiri/",
    "recipeCategory": "Salse",
    "recipeKeywords": [
      "mirin",
      "sake"
    ],
    "recipeYield": null,
    "recipeIngredient": [
      "1 tazza e 1/2 di salsa di soia",
      "1 tazza di mirin",
      "1/2 tazza di sake",
      "1/2 tazza di dashi"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "Metti il mirin e il sake in un pentolino a scaldare, e fai evaporare tutto l'alcol. Aggiungi la salsa di soia e il dashi, e fai sobbollire a fuoco basso fino a ridurre della metà il volume. Fai raffreddare e metti in frigo.",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [],
    "datePublished": "2024-07-22T14:49:54+02:00"
  },
  "ricette/preparazioni_di_base/salse/okonomiyaki": {
    "docId": "ricette/preparazioni_di_base/salse/okonomiyaki",
    "title": "Salsa Okonomiyaki",
    "seoTitle": "Salsa okonomiyaki: ricetta fatta in casa",
    "nomeGiapponese": "お好み焼きソース",
    "subtitle": "Salsa densa e agrodolce",
    "description": "Ricetta della salsa okonomiyaki fatta in casa con ketchup, Worcestershire e salsa di ostriche: si prepara in pochi minuti, ingredienti e dosi precise.",
    "image": null,
    "categoryId": "salse",
    "permalink": "/ricette/salsa_okonomiyaki/",
    "recipeCategory": "Salse",
    "recipeKeywords": [
      "rice"
    ],
    "recipeYield": null,
    "recipeIngredient": [
      "3 cucchiai di ketchup",
      "2 cucchiai di salsa Worcestershire",
      "2 cucchiai di salsa di ostriche (oyster sauce)",
      "1 cucchiaio di zucchero (oppure miele, per un gusto più morbido)",
      "1 cucchiaio di salsa di soia (shoyu), meglio se koikuchi (scura e saporita)",
      "1 cucchiaino di aceto di mele o aceto di riso (opzionale, se preferisci un tocco acidulo)"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "In una ciotolina, unisci ketchup, salsa Worcestershire e salsa di ostriche. Aiutati con una piccola frusta per amalgamare bene il composto. Aggiungi lo zucchero (o il miele) e gira finché si scioglie del tutto, dando alla salsa la dolcezza tipica per l’okonomiyaki. Versa la salsa di soia e, se desideri una punta di acidità in più, un cucchiaino di aceto (di mele o di riso). Continua a mescolare finché il tutto non risulta ben omogeneo. Prova la salsa e, se occorre, aggiungi un pizzico di zucchero o qualche goccia di soia in più, per bilanciare dolce, salato e acidulo secondo il tuo gusto.",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [],
    "datePublished": "2021-08-13T18:10:22+02:00"
  },
  "ricette/preparazioni_di_base/salse/ponzu": {
    "docId": "ricette/preparazioni_di_base/salse/ponzu",
    "title": "Salsa Ponzu",
    "seoTitle": "Salsa ponzu: ricetta fatta in casa",
    "nomeGiapponese": "ポン酢",
    "subtitle": "Salsa agrumata fresca",
    "description": "Ricetta della salsa ponzu fatta in casa: fresca, sapida e agrumata, con yuzu o limone. Ingredienti, dosi e usi in cucina giapponese.",
    "image": "/img/ricette/ponzu.jpg",
    "categoryId": "salse",
    "permalink": "/ricette/salsa_ponzu/",
    "recipeCategory": "Salse",
    "recipeKeywords": [
      "mirin",
      "yuzu",
      "shoyu",
      "dashi"
    ],
    "recipeYield": null,
    "recipeIngredient": [
      "2 parti di salsa di soia",
      "1 parte e ½ di dashi",
      "1 parte di succo di limone (come alternativa allo yuzu)",
      "½ parte di aceto di riso",
      "1 parte di mirin"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "Preparare la salsa ponzu è semplicissimo, anche perché non richiede alcuna cottura. Il segreto di questa ricetta risiede tutto nel rispetto delle proporzioni tra gli ingredienti. Per misurare i liquidi in modo rapido e preciso, è utilissimo l'impiego di un misurino da cocktail (jigger). In una ciotola, versate per prima cosa le due parti di salsa di soia e la parte e mezza di brodo dashi. Aggiungete successivamente la parte di succo di limone, la mezza parte di aceto di riso e la parte di mirin. A questo punto, utilizzate un paio di bacchette (o un cucchiaio) per mescolare accuratamente tutti i liquidi. Una volta amalgamato il tutto, filtrate il composto aiutandovi con un colino a maglie strette per rimuovere eventuali impurità o residui del limone. Non vi resta che imbottigliare la vostra salsa ponzu. È subito pronta per insaporire i vostri piatti!",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [
      "nfS6pnLkvMU"
    ],
    "datePublished": "2021-08-13T18:10:22+02:00"
  },
  "ricette/preparazioni_di_base/salse/takoyaki": {
    "docId": "ricette/preparazioni_di_base/salse/takoyaki",
    "title": "Salsa Takoyaki",
    "seoTitle": "Salsa takoyaki: ricetta fatta in casa",
    "nomeGiapponese": "たこ焼きソース",
    "subtitle": "Salsa densa per takoyaki",
    "description": "Ricetta della salsa takoyaki fatta in casa con ketchup, salsa Worcestershire, mentsuyu e zucchero: densa e agrodolce, pronta in pochi minuti.",
    "image": null,
    "categoryId": "salse",
    "permalink": "/ricette/salsa_takoyaki/",
    "recipeCategory": "Salse",
    "recipeKeywords": [],
    "recipeYield": null,
    "recipeIngredient": [
      "3 cucchiai di salsa worcestershire",
      "1 cucchiaio di mentsuyu",
      "¾ cucchiaio di zucchero",
      "½ cucchiaio di ketchup"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "Mescolare a freddo - e regolare lo zucchero in base alla dolcezza del ketchup",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [],
    "datePublished": "2021-08-13T18:10:22+02:00"
  },
  "ricette/preparazioni_di_base/salse/tentsuyu": {
    "docId": "ricette/preparazioni_di_base/salse/tentsuyu",
    "title": "Salsa Tentsuyu",
    "seoTitle": "Salsa tentsuyu: ricetta per tempura",
    "nomeGiapponese": "天つゆ",
    "subtitle": "Salsa per tempura",
    "description": "Ricetta della salsa tentsuyu, il condimento giapponese per il tempura a base di dashi, mirin e salsa di soia. Ingredienti, dosi e preparazione.",
    "image": null,
    "categoryId": "salse",
    "permalink": "/ricette/tentsuyu/",
    "recipeCategory": "Salse",
    "recipeKeywords": [
      "daikon",
      "mirin"
    ],
    "recipeYield": null,
    "recipeIngredient": [
      "3 parti dashi",
      "1 parte mirin",
      "1 parte salsa di soia",
      "Daikon grattugiato"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "Versare tutti gli ingredienti in un pentolino, e scaldare fino a sobbollire (se c'e' lo zucchero, controllare che sia completamente dissolto), far freddare e conservare in un barattolo in frigorifero (2-3 settimane max) Quando si serve, mischiare con daikon grattugiato",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [],
    "datePublished": "2025-02-15T15:15:08+01:00"
  },
  "ricette/preparazioni_di_base/salse/teriyaki": {
    "docId": "ricette/preparazioni_di_base/salse/teriyaki",
    "title": "Salsa Teriyaki",
    "seoTitle": "Salsa teriyaki: ricetta giapponese fatta in casa",
    "nomeGiapponese": "照り焼きのたれ",
    "subtitle": "Salsa dolce e glassante",
    "description": "Ricetta della salsa teriyaki fatta in casa con sake, mirin e salsa di soia: la glassa lucida giapponese per pollo, salmone e carne. Dosi e preparazione.",
    "image": null,
    "categoryId": "salse",
    "permalink": "/ricette/salsa_teriyaki/",
    "recipeCategory": "Salse",
    "recipeKeywords": [
      "mirin",
      "potato_starch",
      "sake"
    ],
    "recipeYield": null,
    "recipeIngredient": [
      "1 parte di sake",
      "1 parte di mirin",
      "1 parte di salsa di soia",
      "½ parte di zucchero (opzionale, o anche meno)",
      "fecola di patate o amido di mais (maizena) q.b."
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "In un piccolo tegame, riscaldare il sake e il mirin fino al lieve bollore. Utilizzando un accendino con punta lunga, incendiare l'alcool in eccesso. Successivamente, incorporare la salsa di soia e lo zucchero, mescolando a fuoco bassissimo fino a ottenere un leggero sobbollimento. Questo processo conferisce alla salsa di soia una nota più profonda e favorisce una leggera caramellizzazione. È possibile arricchire il sapore aggiungendo la parte verde dei porri, fettine di zenzero o aglio tritato, a seconda delle preferenze o del piatto a cui è destinata. Io continuo la cottura fino a che non si riduce di circa la metà del suo volume, ma potete proseguire fino a raggiungere l'intensità di sapore desiderata. A parte, diluire la fecola di patate in un po' d'acqua fredda, poi versarla nel tegame, mescolando accuratamente, e lasciar sobbollire per altri 5 minuti. La salsa si addensa e diventa liscia e lucida.",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [
      "zQowDw_-cOo"
    ],
    "datePublished": "2021-05-23T18:10:27+02:00"
  },
  "ricette/preparazioni_di_base/salse/tonkatsu": {
    "docId": "ricette/preparazioni_di_base/salse/tonkatsu",
    "title": "Salsa Tonkatsu",
    "seoTitle": "Salsa tonkatsu: ricetta fatta in casa",
    "nomeGiapponese": "とんかつソース",
    "subtitle": "Salsa per il tonkatsu",
    "description": "Ricetta della salsa tonkatsu fatta in casa con ketchup e salsa Worcestershire: la salsa agrodolce giapponese per accompagnare la cotoletta. Dosi e consigli.",
    "image": null,
    "categoryId": "salse",
    "permalink": "/ricette/salsa_tonkatsu/",
    "recipeCategory": "Salse",
    "recipeKeywords": [],
    "recipeYield": null,
    "recipeIngredient": [
      "4 cucchiai di ketchup (preferibilmente uno dal sapore poco zuccherino)",
      "4 cucchiai di salsa Worcestershire (in Giappone si usa una salsa simile, più fruttata, ma la Worcestershire classica è un’ottima alternativa)",
      "1 cucchiaio di salsa di soia (shoyu), meglio se koikuchi (scura e saporita)",
      "1 cucchiaio di zucchero (o 1 cucchiaio di mirin per un tocco più giapponese)",
      "1 cucchiaino di senape giapponese (karashi) o, in mancanza, di senape delicata/dijon",
      "1 cucchiaio di aceto di mele (opzionale, se desideri una nota più acidula)"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "In una ciotolina, unisci ketchup, salsa Worcestershire e salsa di soia. Aggiungi lo zucchero (o il mirin) e mescola con una piccola frusta o un cucchiaio fino a farlo sciogliere completamente. Se preferisci un tocco più delicato, usa il mirin al posto dello zucchero. Incorpora il cucchiaino di senape (karashi o dijon) e, se gradisci una punta di acidità in più, un cucchiaio di aceto di mele. Continua a mescolare finché il composto non risulta omogeneo. Prova la salsa e, se necessario, modifica il bilanciamento dolce-salato-agro, regolando con un pizzico di zucchero o qualche goccia in più di salsa di soia.",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [],
    "datePublished": "2021-08-13T18:10:22+02:00"
  },
  "ricette/preparazioni_di_base/salse/yakisoba_sauce": {
    "docId": "ricette/preparazioni_di_base/salse/yakisoba_sauce",
    "title": "Salsa Yakisoba",
    "seoTitle": "Salsa yakisoba: ricetta fatta in casa",
    "nomeGiapponese": "焼きそばソース",
    "subtitle": "Salsa per yakisoba fatta in casa",
    "description": "Ricetta della salsa yakisoba fatta in casa: agrodolce e umami, si prepara a freddo in pochi minuti. Ingredienti, dosi e consigli per i noodles saltati.",
    "image": null,
    "categoryId": "salse",
    "permalink": "/ricette/salsa_yakisoba/",
    "recipeCategory": "Salse",
    "recipeKeywords": [],
    "recipeYield": null,
    "recipeIngredient": [
      "2 cucchiai di Zucchero",
      "2 cucchiai di Ketchup",
      "3 cucchiai di Salsa di ostriche",
      "1 cucchiaio e mezzo di Salsa di soia",
      "4 cucchiai di Salsa worcestershire"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "In una ciotola, versare per primo lo zucchero. Questo è il passaggio più importante per assicurarsi che si sciolga bene. Aggiungere le salse procedendo dalla più densa alla più liquida per facilitare la miscelazione. Iniziare quindi con il ketchup, seguito dalla salsa di ostriche. Versare infine la salsa di soia e la salsa worcestershire. Mescolare energicamente con un cucchiaio o una piccola frusta finché lo zucchero non sarà completamente disciolto e la salsa non risulterà omogenea. La salsa è pronta per essere usata, ma il giorno dopo sarà ancora meglio, quando i sapori si saranno amalgamati. Si conserva in frigorifero per una settimana circa.",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [],
    "datePublished": "2025-10-01T14:55:19+02:00"
  },
  "ricette/preparazioni_di_base/salse/yakitori": {
    "docId": "ricette/preparazioni_di_base/salse/yakitori",
    "title": "Yakitori Tare",
    "seoTitle": "Salsa tare per yakitori: ricetta fatta in casa",
    "nomeGiapponese": "焼き鳥のたれ",
    "subtitle": "Salsa glassante per yakitori",
    "description": "Ricetta della salsa tare per yakitori a base di salsa di soia e mirin: la glassa dolce e sapida per spiedini di pollo, da preparare in casa.",
    "image": null,
    "categoryId": "salse",
    "permalink": "/ricette/salsa_yakitori/",
    "recipeCategory": "Salse",
    "recipeKeywords": [
      "mirin",
      "sake"
    ],
    "recipeYield": null,
    "recipeIngredient": [
      "1 tazza di salsa di soia",
      "1  tazza di mirin",
      "½ tazza di sake",
      "½ tazza di acqua",
      "2 cucchiai di zucchero di canna (dice 4 o addirittura ½ tazza)",
      "Parte verde delle cipolline o porro",
      "Opzionale - zenzero e aglio grattugiati"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "Bollire al minimo fino a ridurre della metà il volume.",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [],
    "datePublished": "2021-08-13T18:10:22+02:00"
  },
  "ricette/preparazioni_di_base/sushi_and_sashimi/sushi_vinegar": {
    "docId": "ricette/preparazioni_di_base/sushi_and_sashimi/sushi_vinegar",
    "title": "Sushisu",
    "seoTitle": "Condimento per riso da sushi (sushisu): ricetta",
    "nomeGiapponese": "寿司酢",
    "subtitle": "Il condimento per il riso per il sushi",
    "description": "Ricetta del sushisu, il condimento per il riso del sushi: aceto di riso, zucchero, sale e un pezzetto di kombu lasciati riposare 24 ore in frigorifero.",
    "image": null,
    "categoryId": "sushi_and_sashimi",
    "permalink": "/ricette/sushisu/",
    "recipeCategory": "Sushi",
    "recipeKeywords": [
      "kombu",
      "vegan"
    ],
    "recipeYield": "500 ml",
    "recipeIngredient": [
      "Aceto di riso 360ml",
      "Zucchero 200g",
      "Sale 50g",
      "1 pezzetto di alga kombu"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "Sciogliere completamente lo zucchero e il sale nell'aceto, aggiungere l'alga e lasciare riposare per 24 ore in frigorifero. Dopo 24 ore, filtrare e imbottigliare, ed e' pronto per l'uso.",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [],
    "datePublished": "2022-07-21T18:30:06+02:00"
  },
  "ricette/shirumono/misoshiru": {
    "docId": "ricette/shirumono/misoshiru",
    "title": "Misoshiru",
    "seoTitle": "Zuppa di miso (misoshiru): ricetta classica",
    "nomeGiapponese": "味噌汁",
    "subtitle": "La zuppa di miso",
    "description": "Ricetta della zuppa di miso (misoshiru) con dashi e miso: la versione base e tante varianti con verdure, funghi, tofu e alghe, passo passo.",
    "image": "/img/ricette/misoshiru.jpg",
    "categoryId": "shirumono",
    "permalink": "/ricette/zuppa_di_miso/",
    "recipeCategory": "Zuppe",
    "recipeKeywords": [
      "miso",
      "negi",
      "wakame"
    ],
    "recipeYield": "1 porzione",
    "recipeIngredient": [
      "1 tazza di dashi",
      "1 cucchiaio di miso",
      "1 cucchiaino di wakame essiccato",
      "tofu",
      "negi o porro",
      "altre aggiunte a piacere (opzionale)"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "Portate il dashi a sfiorare il bollore. Se state preparando una zuppa di miso con verdure, funghi o altri ingredienti, aggiungeteli adesso e portateli a cottura prima del miso. Quando tutto è cotto, spegnete il fuoco e sciogliete il miso nel dashi aiutandovi con un setaccio o con un mestolino. Si può fare anche senza setaccio, ma in questo modo la zuppa resta più liscia e uniforme. Aggiungete il wakame, il tofu e il negi o il porro, poi servite subito.",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [
      "ESa_qRjoKsI"
    ],
    "datePublished": "2025-10-27T22:43:02+01:00"
  },
  "ricette/shirumono/osuimono": {
    "docId": "ricette/shirumono/osuimono",
    "title": "Osuimono Vegano",
    "seoTitle": "Osuimono: ricetta della zuppa chiara giapponese vegana",
    "nomeGiapponese": "お吸い物",
    "subtitle": "Zuppa trasparente delicata",
    "description": "Ricetta dell'osuimono vegano, la zuppa giapponese trasparente e delicatissima a base di dashi con daikon, carota e cipolline: leggera e facile.",
    "image": null,
    "categoryId": "shirumono",
    "permalink": "/ricette/osuimono/",
    "recipeCategory": "Zuppe",
    "recipeKeywords": [
      "vegan",
      "daikon",
      "sesame_oil",
      "sesamo"
    ],
    "recipeYield": null,
    "recipeIngredient": [
      "Un pezzo di Daikon",
      "1 Carota piccola",
      "1 Cipollina",
      "4 tazze di Dashi vegano",
      "Sale q.b."
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "Tagliare il daikon a spicchietti e la carotina a mezze lune. Affettare la cipollina, separando la parte bianca (che andrà in cottura) da quella verde (che terremo da parte per guarnire). Mettere a scaldare il dashi vegano in una pentola. Mi raccomando, aggiungere subito il sale, non ve lo dimenticate! Appena il dashi bolle, buttare dentro tutte le verdurine tagliate: daikon, carota e la parte bianca della cipollina. Chiudere con il coperchio e cuocere per circa 10 minuti. La zuppa sarà pronta quando il daikon diventerà traslucido e stupendo. Servire la zuppa ben calda in una ciotola, guarnire con la parte verde della cipollina e completare con un filo d'olio di sesamo.",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [],
    "datePublished": "2025-09-03T20:16:10+02:00"
  },
  "ricette/shirumono/renkon_no_misoshiru": {
    "docId": "ricette/shirumono/renkon_no_misoshiru",
    "title": "Renkon no Misoshiru",
    "seoTitle": "Zuppa di miso con radice di loto: ricetta di Halloween",
    "nomeGiapponese": "れんこんの味噌汁",
    "subtitle": "La zuppa di teschi di Halloween",
    "description": "Zuppa di miso vegana con fette di radice di loto intagliate a teschio: la ricetta di Halloween spaventosamente facile, bella e buona.",
    "image": "/img/ricette/renkon_no_misoshiru.jpg",
    "categoryId": "shirumono",
    "permalink": "/ricette/renkon_no_misoshiru/",
    "recipeCategory": "Zuppe",
    "recipeKeywords": [
      "vegan",
      "miso",
      "wakame",
      "halloween"
    ],
    "recipeYield": "2 persone",
    "recipeIngredient": [
      "4 fette di radice di loto (renkon) surgelata, circa 2 a persona",
      "2 tazze (circa 500 ml) di dashi vegano",
      "2 cucchiai di miso scuro (hatchomiso), 1 a persona",
      "Alghe wakame q.b."
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "La radice di loto si trova comodamente surgelata, già a fette, nei negozi asiatici. Scongelala, per esempio con la funzione di scongelamento del microonde. Con un coltellino intaglia ogni fetta a forma di teschio, usando i buchi della radice come occhi e ritagliando il contorno della mandibola. Porta a bollore il dashi vegano in un pentolino, aggiungi i teschietti di loto e lasciali cuocere per almeno 15-20 minuti. Quando la radice di loto è pronta, aggiungi un po' di alghe wakame. Sciogli il miso nel brodo con il colino e una frusta, così da non lasciare grumi. Servi la zuppa nelle coppette per la zuppa di miso, con un paio di teschietti per ciotola.",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [
      "0cFg1HvIVDE"
    ],
    "datePublished": "2026-10-12T09:31:33+02:00"
  },
  "ricette/shirumono/supu_gyoza": {
    "docId": "ricette/shirumono/supu_gyoza",
    "title": "Sūpu Gyōza",
    "seoTitle": "Gyoza in brodo (supu gyoza): ricetta della zuppa",
    "nomeGiapponese": "スープ餃子",
    "subtitle": "Gyoza in brodo con cavolo cinese",
    "description": "Ricetta dei sūpu gyōza, i gyoza cotti direttamente in un brodo di dashi, soia e mirin con cavolo cinese e carote: una zuppa calda e confortante.",
    "image": "/img/ricette/supu_gyoza.jpg",
    "categoryId": "shirumono",
    "permalink": "/ricette/supu_gyoza/",
    "recipeCategory": "Zuppe",
    "recipeKeywords": [
      "dashi",
      "shoyu",
      "mirin",
      "invernale",
      "maiale",
      "chuka"
    ],
    "recipeYield": "2 persone",
    "recipeIngredient": [
      "gyoza q.b. (in base alla fame)",
      "2 foglie di cavolo cinese",
      "mezza carota",
      "500 ml di dashi",
      "1 cucchiaio di salsa di soia",
      "1 cucchiaio di mirin",
      "1 cucchiaino di zucchero",
      "1 cucchiaino di brodo di pollo in polvere"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "Taglia grossolanamente il cavolo cinese, avendo cura di separare la parte bianca e più tenace dalle foglie verdi. Taglia la mezza carota a julienne. In un pentolino versa il dashi, la salsa di soia, il mirin, lo zucchero e il brodo di pollo in polvere, e porta a bollore. Quando il brodo bolle, aggiungi la carota e la parte bianca del cavolo cinese. Dopo circa un minuto, unisci anche il resto delle foglie verdi. Immergi i gyoza nel brodo uno alla volta. Lascia cuocere per 5-6 minuti. Quando i gyoza sono belli gonfi e vengono a galla, spegni il fuoco e servi la zuppa ben calda.",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [
      "X80q1xm1eqU"
    ],
    "datePublished": "2026-11-02T15:09:56+01:00"
  },
  "ricette/shirumono/tofu_and_eggs": {
    "docId": "ricette/shirumono/tofu_and_eggs",
    "title": "Tofu in \"stracciatella\" con verdure",
    "seoTitle": "Zuppa giapponese di tofu e uova: ricetta facile",
    "nomeGiapponese": null,
    "subtitle": "Zuppa con tofu e uova",
    "description": "Ricetta della zuppa di tofu e uova in «stracciatella» con carote, shiitake e cipolline in dashi addensato: economica, sana, proteica e facile.",
    "image": "/img/ricette/tofu_and_eggs.jpg",
    "categoryId": "shirumono",
    "permalink": "/ricette/zuppa_di_tofu_e_uova/",
    "recipeCategory": "Zuppe",
    "recipeKeywords": [
      "mirin",
      "potato_starch",
      "shiitake",
      "tofu",
      "uova"
    ],
    "recipeYield": null,
    "recipeIngredient": [
      "Mezzo panetto di Tofu",
      "1 Uovo",
      "2-3 Funghi Shiitake freschi o reidratati",
      "Mezza Carota",
      "2 Cipolline",
      "1 tazza di Dashi (o brodo vegetale)",
      "1 cucchiaio di Salsa di soia",
      "1 cucchiaio di Mirin",
      "1 cucchiaino di Zucchero",
      "1 cucchiaino di Fecola di patate"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "Preparare il brodo di cottura mescolando in una ciotola il dashi, la salsa di soia, il mirin e lo zucchero. Tagliare le verdure: affettare le carote a julienne, tagliare le cipolline a tocchetti grossolani e affettare i funghi shiitake dopo aver rimosso il gambo. Tagliare il tofu a cubetti non troppo piccoli. Versare il brodo preparato in un pentolino e aggiungere subito i cubetti di tofu, facendo attenzione a non romperli. Coprire e scaldare a fuoco medio per circa 10 minuti, finché non inizia a bollire. Togliere delicatamente il tofu cotto dal pentolino e metterlo da parte in un piatto fondo. Versare tutte le verdure tagliate (carote, funghi e cipolline) nello stesso brodo di cottura, coprire e cuocere per circa 5 minuti. Nel frattempo, sbattere leggermente un uovo in una ciotolina. In un'altra piccola ciotola, sciogliere la fecola di patate con un paio di cucchiai d'acqua fredda. Trascorsi i 5 minuti, versare la fecola sciolta nel pentolino con le verdure e mescolare per addensare leggermente il brodo. Creare un vortice nel brodo e versare a filo l'uovo sbattuto per creare l'effetto \"stracciatella\". Versare le verdure e il brodo sopra il tofu messo da parte nel piatto. La ricetta è pronta, e daje!",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [],
    "datePublished": "2025-10-01T15:17:03+02:00"
  },
  "ricette/shirumono/tonjiru": {
    "docId": "ricette/shirumono/tonjiru",
    "title": "Tonjiru",
    "seoTitle": "Tonjiru: ricetta della zuppa di miso con maiale",
    "nomeGiapponese": "豚汁",
    "subtitle": "Zuppa di maiale e verdure di radice",
    "description": "Ricetta del tonjiru, la zuppa di miso giapponese con pancetta di maiale, daikon, carote, taro e konnyaku: un piatto unico invernale caldo e confortante.",
    "image": "/img/ricette/tonjiru.jpg",
    "categoryId": "shirumono",
    "permalink": "/ricette/tonjiru/",
    "recipeCategory": "Zuppe",
    "recipeKeywords": [
      "daikon",
      "konnyaku",
      "miso",
      "sesame_oil",
      "sesamo",
      "invernale",
      "maiale"
    ],
    "recipeYield": "4 persone",
    "recipeIngredient": [
      "250g di Pancetta di maiale (tagliata sottile)",
      "250g di Daikon",
      "1 Carota",
      "300g di Patate (una patata media)",
      "In alternativa o insieme alla patata, 250g di Gobo",
      "3 pezzi di Taro (Satoimo) (circa 250g)",
      "1/2 blocco di Konnyaku",
      "1 Cipolla media",
      "1 Cipollotto (Negi)",
      "1/2 panetto di Tofu (Momen o sodo)",
      "800ml - 1 litro di Dashi",
      "2-3 cucchiai di Miso (meglio il miso rosso, Aka miso)",
      "1 cucchiaino di Zenzero grattugiato",
      "1 cucchiaio di Olio di sesamo",
      "Sale q.b."
    ],
    "instructionSteps": [
      {
        "name": "1. Preparazione degli Ingredienti",
        "text": "La preparazione è la parte più lunga, ma è fondamentale per il risultato finale. 1. Konnyaku: Questo passaggio è cruciale per togliere l'odore. Strappate il konnyaku a pezzi irregolari con le mani, cospargerlo di sale e massaggiarlo. Lasciar riposare per 15 minuti, poi sciacquare bene. Tocco elegante (opzionale): In alternativa, potete farlo a fettine e incidere ogni fettina al centro e rigirarla su sé stessa per creare la forma \"a cravattino\" (tazuna konnyaku*). * Sbollentare il konnyaku preparato per 3 minuti e scolare. 2. Verdure di radice: Sbucciare il taro e tagliarlo a pezzetti; sciacquarlo bene sotto l'acqua per rimuovere la viscosità. Tagliare il daikon e le carote a tagli irregolari (rangiri). Sbucciare la patata, tagliarla a cubetti e lasciarla in acqua fredda per non farla annerire. Se avete il gobo, tagliatelo come se stesse temperando una grossa matita con il coltello: ruotatelo costantemente e fategli la punta (Sasagaki) 3. Altro: Affettare la cipolla \"per lungo\" (seguendo le venature). Tagliare la pancetta di maiale a pezzetti larghi circa 3cm. Separare il cipollotto: tagliare la parte bianca a fettine in diagonale (per la cottura) e tritare finemente la parte verde (per guarnire). Tagliare il tofu a cubetti.",
        "anchor": "1-preparazione-degli-ingredienti"
      },
      {
        "name": "2. Cottura",
        "text": "1. In una pentola capiente (meglio se in ghisa, tipo cocotte), scaldare l'olio di sesamo. 2. Aggiungere la pancetta di maiale e rosolarla a fuoco basso finché non cambia perde il rosa e diventa bianco, ma senza tostarlo e senza fargli la crosticina. 3. Aggiungere la cipolla e rosolare per un paio di minuti. 4. Aggiungere tutte le verdure di radice (daikon, carote, patata e taro scolati) e il konnyaku. Mescolare bene per far insaporire. 5. Coprire \"raso raso\" con il brodo Dashi. 6. Aggiungere la parte bianca del cipollotto e un pizzico di sale. 7. Portare a ebollizione, poi abbassare la fiamma al minimo, coprire con un otoshibuta e lasciar sobbollire per 15-20 minuti, o finché tutte le verdure non saranno tenere.",
        "anchor": "2-cottura"
      },
      {
        "name": "3. Finitura al Miso",
        "text": "1. Una volta che le verdure sono cotte, abbassare la fiamma al minimo (o spegnerla). 2. Aggiungere lo zenzero grattugiato. 3. Sciogliere il miso nel brodo, preferibilmente usando un colino e un mestolo per evitare grumi. Assaggiare ed eventualmente correggerne la quantità. 4. Aggiungere il tofu a cubetti e mescolare delicatamente.",
        "anchor": "3-finitura-al-miso"
      },
      {
        "name": "4. Impiattamento",
        "text": "Servire la zuppa caldissima in una ciotola capiente e guarnire con abbondante cipollotto verde tritato.",
        "anchor": "4-impiattamento"
      }
    ],
    "videoIds": [
      "StmMRRErSLQ"
    ],
    "datePublished": "2025-02-15T15:15:08+01:00"
  },
  "ricette/shirumono/tori_negi_supu": {
    "docId": "ricette/shirumono/tori_negi_supu",
    "title": "Tori Negi Sūpu",
    "seoTitle": "Zuppa di pollo, porro e zenzero: ricetta giapponese",
    "nomeGiapponese": "鶏ねぎスープ",
    "subtitle": "Zuppa di pollo con porro, zenzero e aromi",
    "description": "Ricetta della zuppa di pollo giapponese con porro, zenzero e nira in brodo limpido di dashi e salsa di soia: calda, proteica e pronta in 15 minuti.",
    "image": "/img/ricette/tori_negi_supu.jpg",
    "categoryId": "shirumono",
    "permalink": "/ricette/tori_negi_supu/",
    "recipeCategory": "Zuppe",
    "recipeKeywords": [
      "pollo",
      "dashi",
      "shoyu",
      "mirin",
      "invernale"
    ],
    "recipeYield": "2 persone",
    "recipeIngredient": [
      "300 g di coscia e sovracoscia di pollo disossate",
      "1 porro (solo la parte bianca)",
      "25 g di zenzero fresco",
      "500 ml di acqua",
      "1 cucchiaino di dashi granulare",
      "1 cucchiaio di mirin",
      "2 cucchiai di salsa di soia (oppure sale q.b.)",
      "Nira (erba aglina) q.b. (in alternativa cipollotto)",
      "Lāyu (olio al peperoncino) q.b. (opzionale)",
      "Shichimi togarashi o pepe sanshō q.b. (opzionali)"
    ],
    "instructionSteps": [
      {
        "name": "Il taglio",
        "text": "Taglia la parte bianca del porro a rondelle sottilissime in diagonale e riduci lo zenzero sbucciato a bastoncini sottili. Taglia la coscia e la sovracoscia di pollo disossate a bocconcini regolari, mantenendo la pelle per dare sapore al brodo.",
        "anchor": "il-taglio"
      },
      {
        "name": "La cottura",
        "text": "In una pentola capiente, preferibilmente in ghisa o dal fondo spesso, fai rosolare il pollo con il porro e lo zenzero a fuoco medio per qualche minuto, mescolando spesso. Versa l'acqua fino a coprire gli ingredienti, aggiungi il dashi granulare e il mirin, poi abbassa la fiamma al minimo. Man mano che il brodo raggiunge il bollore, elimina con una schiumarola le impurità che affiorano in superficie per ottenere un brodo limpido e pulito. Copri con il coperchio e lascia sobbollire a fuoco dolce per circa 7 minuti. A fine cottura aggiungi la salsa di soia (oppure regola di sale), spegni il fuoco e lascia riposare qualche minuto con il coperchio, sfruttando il calore residuo della pentola.",
        "anchor": "la-cottura"
      },
      {
        "name": "Servizio",
        "text": "Impiatta la zuppa ben calda e completa ogni ciotola con qualche goccia di lāyu, abbondante nira tagliata a pezzetti e, a piacere, una spolverata di shichimi togarashi o pepe sanshō.",
        "anchor": "servizio"
      }
    ],
    "videoIds": [
      "wJ9NH-UtiDE"
    ],
    "datePublished": "2026-12-14T08:47:00+01:00"
  },
  "ricette/shirumono/vegan-misoshiru": {
    "docId": "ricette/shirumono/vegan-misoshiru",
    "title": "Zuppa di Miso Vegana",
    "seoTitle": "Zuppa di miso vegana con wakame: ricetta facile",
    "nomeGiapponese": null,
    "subtitle": "Miso vegano con wakame",
    "description": "Ricetta della zuppa di miso vegana con dashi vegetale, alga wakame, tofu e cipolline: il misoshiru senza pesce, facile e pronto in pochi minuti.",
    "image": "/img/ricette/vegan_misoshiru.jpg",
    "categoryId": "shirumono",
    "permalink": "/ricette/zuppa_di_miso_vegana/",
    "recipeCategory": "Zuppe",
    "recipeKeywords": [
      "vegan",
      "miso",
      "wakame"
    ],
    "recipeYield": null,
    "recipeIngredient": [
      "Dashi vegano (brodo di alga kombu e funghi shiitake)",
      "1 cucchiaio abbondante di Miso (nel video si usa il miso rosso o akamiso)",
      "Alghe Wakame essiccate",
      "Tofu (meglio se tofu morbido o silken tofu)",
      "Cipolline verdi"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "Mettere in ammollo una manciata di alghe wakame in acqua fredda per farle rinvenire. Tagliare il tofu a cubetti. Portare a bollore il dashi vegano in una pentola. Appena bolle, aggiungere il tofu a cubetti e le alghe wakame reidratate. Cuocere per un paio di minuti. In una ciotolina a parte (o in un mestolo), stemperare il miso con un po' di brodo caldo per scioglierlo bene. È importante farlo a fuoco spento per non rovinare i fermenti. Spegnere il fuoco sotto la pentola e versare il miso sciolto nella zuppa. Mescolare bene. Servire subito in una ciotola e guarnire con delle cipolline fresche tagliate sottili.",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [],
    "datePublished": "2025-09-05T10:46:48+02:00"
  },
  "ricette/shirumono/wakatake": {
    "docId": "ricette/shirumono/wakatake",
    "title": "Wakatake",
    "seoTitle": "Wakatake: ricetta della zuppa di bambù e wakame",
    "nomeGiapponese": "若竹汁",
    "subtitle": "Zuppa di bambù e alga wakame",
    "description": "Ricetta della zuppa wakatake, con germogli di bambù e alga wakame in un brodo dashi leggero: una zuppa giapponese di primavera facile e velocissima.",
    "image": "/img/ricette/wakatake.jpg",
    "categoryId": "shirumono",
    "permalink": "/ricette/wakatake/",
    "recipeCategory": "Zuppe",
    "recipeKeywords": [
      "takenoko",
      "dashi",
      "wakame",
      "shoyu",
      "primaverile",
      "verdure"
    ],
    "recipeYield": null,
    "recipeIngredient": [
      "Germoglio di bambù (Takenoko) precotto e tagliato a fette",
      "Dashi",
      "Alga Wakame",
      "1 cucchiaio di Salsa di soia (Shoyu)",
      "Un pizzico di sale"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "La preparazione di questa zuppa è talmente rapida che non ci crederete. In un pentolino, versate il brodo dashi e aggiungete le fette di germoglio di bambù (takenoko). Poiché il bambù è già precotto, vi basterà farlo sobbollire nel brodo per qualche minuto, giusto il tempo che si insaporisca. Per condire, aggiungete un cucchiaio di salsa di soia e un pizzico di sale. Infine, a fuoco spento, unite l'alga wakame: in questo modo resterà tenera e manterrà il suo bel colore verde. E voilà, il vostro profumato Wakatake è pronto per essere gustato!",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [
      "0CdyqA8cCfQ"
    ],
    "datePublished": "2026-06-08T12:56:57+02:00"
  },
  "ricette/shirumono/zuppa_di_miso_e_funghi": {
    "docId": "ricette/shirumono/zuppa_di_miso_e_funghi",
    "title": "Zuppa di Miso e Funghi Vegana",
    "seoTitle": "Zuppa di miso ai funghi: ricetta vegana d'autunno",
    "nomeGiapponese": "きのこの味噌汁",
    "subtitle": "con shiitake, enoki e miso rosso",
    "description": "Ricetta della zuppa di miso vegana ai funghi, con shiitake secchi, enoki, alga kombu e miso rosso: calda, profonda di umami, perfetta per l'autunno.",
    "image": "/img/ricette/zuppa-miso-funghi.jpg",
    "categoryId": "shirumono",
    "permalink": "/ricette/zuppa-miso-funghi-vegana/",
    "recipeCategory": "Zuppe",
    "recipeKeywords": [
      "vegan",
      "enoki",
      "kombu",
      "miso",
      "shiitake"
    ],
    "recipeYield": null,
    "recipeIngredient": [
      "1 litro di Acqua fredda",
      "1-2 pezzi di Alga Kombu",
      "4-5 Funghi Shiitake secchi",
      "1 mazzetto di Funghi Enoki",
      "1-2 cucchiai di Miso Rosso (Aka Miso)",
      "Cipollotto (Negi) per guarnire"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "Questa ricetta si prepara in due fasi: la preparazione del dashi (giorno 1) e la cottura della zuppa (giorno 2).",
        "anchor": "preparazione"
      },
      {
        "name": "1. Per il Dashi Vegano (Giorno 1)",
        "text": "1. Mettere l'alga kombu in una pentola con l'acqua fredda e lasciarla a bagno per almeno 30 minuti. 2. Accendere il fuoco al minimo e scaldare l'acqua. 3. Raggiunta la temperatura (o poco dopo aver superato i 60°C), spegnere il fuoco, coprire con un coperchio e lasciare in infusione per 20 minuti. 4. Rimuovere l'alga kombu. Avete ottenuto il Kombu Dashi. 5. Lasciare raffreddare completamente il dashi a temperatura ambiente. 6. Una volta freddo, trasferire il dashi in un contenitore, aggiungere i funghi shiitake secchi, coprire e riporre in frigorifero per tutta la notte.",
        "anchor": "1-per-il-dashi-vegano-giorno-1"
      },
      {
        "name": "2. Per la Zuppa (Giorno 2)",
        "text": "1. Il giorno seguente, estrarre dal dashi i funghi shiitake, che si saranno reidratati. Il vostro dashi vegano è pronto. 2. Prendere gli shiitake, rimuovere i gambi (che sono duri) e tagliare le cappelle a fettine sottili. 3. Pulire i funghi enoki tagliando via la parte finale della base. 4. Scaldare il dashi vegano in un pentolino. Quando arriva a bollore, abbassare la fiamma al minimo e schiumare eventuali impurità. 5. Aggiungere gli shiitake affettati e cuocere per 5 minuti. 6. Aggiungere i funghi enoki, cercando di tenerli uniti, e cuocere per altri 2 minuti. 7. Spegnere il fuoco. 8. Togliere delicatamente i funghi enoki e disporli nella ciotola da portata (per \"motivi coreografici\"). 9. Sciogliere il miso rosso nel brodo. 10. Versare la zuppa (contenente gli shiitake) nella ciotola, sopra gli enoki. 11. Guarnire con abbondante cipollotto fresco tritato.",
        "anchor": "2-per-la-zuppa-giorno-2"
      }
    ],
    "videoIds": [],
    "datePublished": "2025-11-16T17:49:50+01:00"
  },
  "ricette/tsukemono/daikon": {
    "docId": "ricette/tsukemono/daikon",
    "title": "Daikon-dzuke (大根の漬物)",
    "seoTitle": "Daikon sottaceto piccante: ricetta giapponese",
    "nomeGiapponese": "大根の漬物",
    "subtitle": "Daikon marinato piccante",
    "description": "Ricetta del daikon sottaceto piccante giapponese con aceto di riso, sake, sale e peperoncino: uno tsukemono vegano e croccante da preparare in casa.",
    "image": null,
    "categoryId": "tsukemono",
    "permalink": "/ricette/daikon_dzuke/",
    "recipeCategory": "Marinati",
    "recipeKeywords": [
      "daikon",
      "rice",
      "sake",
      "vegan"
    ],
    "recipeYield": null,
    "recipeIngredient": [
      "450g daikon",
      "1 peperoncino rosso secco",
      "2 cucchiai aceto di riso",
      "1 cucchiaino di sake (opzionale)",
      "1 cucchiaio di sale marino in fiocchi o mezzo cuucchiaio di sale in polvere",
      "⅓ cup sugar (provato con 2 cucchiai grandi)"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "Taglia il daikon a meta', e poi a fettine di 5mm circa di spessore, ottenendo delle mezze lune. Mischia tutto molto bene e metti in un sacchetto di plastica a chiusura ermetica, cercando di far uscire tutta l'aria. All'inizio il liquido di marinatura sembrera' un po' poco, ma con il tempo il daikon, grazie al sale, espellera' un sacco di acqua. Metti in frigorifero, e' buono dopo 2-3 ore, ma suggerisco di aspettare almeno una settimana. Non ho idea di quanto si conservi, ma ne ho trovato uno dimenticato in frigo da mesi, ed era il migliore che avessi provato (e sono ancora vivo mesi dopo). Suppongo che se vada a male, sia anche facile accorgersene.",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [],
    "datePublished": "2021-08-13T18:10:22+02:00"
  },
  "ricette/tsukemono/daikon_shiokombuzuke": {
    "docId": "ricette/tsukemono/daikon_shiokombuzuke",
    "title": "Daikon Shiokombuzuke",
    "seoTitle": "Daikon marinato con shio kombu: ricetta veloce",
    "nomeGiapponese": "大根の塩昆布漬け",
    "subtitle": "Daikon marinato con kombu",
    "description": "Ricetta del daikon marinato con shio kombu, sesamo, olio di sesamo e salsa di soia: uno tsukemono vegano veloce, croccante e una vera bomba di umami.",
    "image": "/img/ricette/daikon_shiokombuzuke.jpg",
    "categoryId": "tsukemono",
    "permalink": "/ricette/daikon_shiokombuzuke/",
    "recipeCategory": "Marinati",
    "recipeKeywords": [
      "daikon",
      "kombu",
      "sesame_oil",
      "sesamo",
      "shoyu",
      "vegan"
    ],
    "recipeYield": null,
    "recipeIngredient": [
      "500g di Daikon",
      "Sale (circa 2 cucchiai abbondanti per la spurgatura)",
      "Shio Kombu (striscioline di alga kombu salata)",
      "Peperoncino (a filetti o a scaglie)",
      "2 cucchiai di Olio di sesamo",
      "2 cucchiai di Shoyu (salsa di soia)",
      "1 cucchiaio di Zucchero"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "Per prima cosa, prepara il daikon: taglialo in pezzi lunghi circa 6-7 cm, poi affettalo e ricavane delle listarelle. Metti le listarelle in una ciotola capiente e aggiungi il sale (\"copioso\", circa due cucchiai per mezzo chilo di daikon). Mischia bene con le mani per distribuirlo ovunque. Trasferisci il tutto in un colino, posiziona un piattino con un peso sopra (un barattolo pieno d'acqua va benissimo) e lascia riposare per circa mezz'ora. Il daikon rilascerà moltissima acqua. Passata la mezz'ora, sciacqua velocemente il daikon sotto l'acqua corrente per rimuovere il sale in eccesso. Ora la parte fondamentale: strizzalo con forza! Prendi un barattolo di vetro e inizia a comporre gli strati alternando: 1. Una dose di Daikon strizzato; 2. Una presa di Shio Kombu (l'ingrediente segreto, una vera bomba umami); 3. Un po' di peperoncino. Ripeti fino a riempire il barattolo. Per il condimento finale, versa nel barattolo: l'olio di sesamo, la salsa di soia e lo zucchero. Chiudi il barattolo e agita energicamente per amalgamare tutto. Metti in frigorifero. Sebbene basti qualche ora, lasciarlo riposare una notte intera è il top per far insaporire bene il tutto. Si conserva per qualche giorno, ma è così buono che finirà subito! Itadakimasu!",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [
      "OoqRYJGzWmA"
    ],
    "datePublished": "2025-12-17T17:44:02+01:00"
  },
  "ricette/tsukemono/gari": {
    "docId": "ricette/tsukemono/gari",
    "title": "Gari",
    "seoTitle": "Gari: ricetta dello zenzero sottaceto per sushi",
    "nomeGiapponese": "ガリ",
    "subtitle": "Zenzero sottaceto per sushi",
    "description": "Ricetta del gari, lo zenzero sottaceto che accompagna il sushi: fettine sottili di zenzero fresco salate, sbollentate e marinate nell'amazu agrodolce.",
    "image": null,
    "categoryId": "tsukemono",
    "permalink": "/ricette/gari/",
    "recipeCategory": "Marinati",
    "recipeKeywords": [
      "vegan"
    ],
    "recipeYield": null,
    "recipeIngredient": [
      "250g zenzero fresco",
      "1 cucchiaino di sale fino",
      "250 ml di aceto di riso",
      "100-150g di zucchero bianco",
      "1 cucchiaino di sale marino fino"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "Sbuccia lo zenzero raschiandolo con un cucchiaio, e lavalo con acqua fredda. Taglialo a fettine sottili, usando un pelapatate o una mandolina, e mettile in una ciotola. Aggiungi un cucchiaio di sale e lascia riposare per 10 minuti, viene meglio ancora se lo metti sotto un peso per far rilasciare il liquido. Intanto metti una pentola con l'acqua sul fuoco, e porta a bollore. Strizza bene lo zenzero, e mettilo a bollire per 1-2 minuti. Se lo zenzero e' molto piccante, puoi bollirlo per 2-3 minuti. Scolalo bene e distribuiscilo su un panno pulito, e lascialo asciugare finche' non si fredda completamente. Strizzalo bene e mettilo in un barattolo di vetro sterilizzato. Mentre lo zenzero asciuga, prepara l'amazu. Metti l'aceto, lo zucchero e il sale in una pentola, e porta a bollore. Lascia bollire per 1-2 minuti, finche' lo zucchero non si e' sciolto completamente. Lascia raffreddare completamente. Versa l'amazu sullo zenzero, e lascia riposare per 1-2 giorni prima di consumarlo. Si conserva per mesi in frigo.",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [
      "eRxAtgrW2CE"
    ],
    "datePublished": "2023-10-21T11:35:53+02:00"
  },
  "ricette/tsukemono/kyuri-no-tsukemono": {
    "docId": "ricette/tsukemono/kyuri-no-tsukemono",
    "title": "Kyuri no Tsukemono",
    "seoTitle": "Cetrioli sottaceto giapponesi: ricetta veloce",
    "nomeGiapponese": "きゅうりの漬物",
    "subtitle": "Cetrioli sottaceto veloci",
    "description": "Ricetta dei kyuri no tsukemono, cetrioli giapponesi sottaceto veloci con sale, aceto per sushi e senape karashi: croccanti e pronti in poco tempo.",
    "image": "/img/ricette/kyuri_no_tsukemono.jpg",
    "categoryId": "tsukemono",
    "permalink": "/ricette/kyuri_no_tsukemono/",
    "recipeCategory": "Marinati",
    "recipeKeywords": [
      "senape_karashi",
      "vegan"
    ],
    "recipeYield": null,
    "recipeIngredient": [
      "1 Cetriolo",
      "Sale q.b.",
      "2 cucchiaini di Sushisu (aceto per sushi) (in alternativa, 2 cucchiaini di aceto di riso + 1 cucchiaino di zucchero)",
      "1 cucchiaino di senape Karashi (in alternativa, va bene anche la senape comune)"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "Per prima cosa, preparare il cetriolo. Con la lama di un coltello, raschiare via le asperità dalla buccia. Spargere un po' di sale su un tagliere e massaggiare vigorosamente il cetriolo sul sale per qualche istante. Eliminare il sale in eccesso e inserire il cetriolo (tagliato a metà se necessario) in un sacchetto di plastica per alimenti. Aggiungere nel sacchetto i due cucchiaini di sushisu (o due chucchiaini di aceto di riso e un cucchiaino di zucchero) e il cucchiaino di senape. Per creare un effetto \"sottovuoto dei poveri\", immergere il sacchetto in acqua (lasciando l'apertura fuori) per far uscire tutta l'aria, quindi sigillarlo. Mettere il sacchetto in frigorifero a marinare per qualche ora. Una volta pronto, togliere il cetriolo dal sacchetto, tagliarlo a fette in diagonale, e disporle nel modo piu coreografico possibile su un bel piatto di portata per fare scena con i vostri ospiti. Condire con un po' del liquido di marinatura avanzato nel sacchetto e servire. Itadakimasu!",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [
      "WcxIkdZa2XI"
    ],
    "datePublished": "2025-09-03T20:09:44+02:00"
  },
  "ricette/tsukemono/nametake": {
    "docId": "ricette/tsukemono/nametake",
    "title": "Nametake",
    "seoTitle": "Nametake: ricetta dei funghi enoki in salsa di soia",
    "nomeGiapponese": "なめたけ",
    "subtitle": "Funghi Enoki glassati in salsa di soia",
    "description": "Una ricetta giapponese \"casalinga\" facilissima ed economica. Funghi Enoki cotti in salsa di soia e mirin, perfetti sul riso.",
    "image": "/img/ricette/nametake.jpg",
    "categoryId": "tsukemono",
    "permalink": "/ricette/nametake/",
    "recipeCategory": "Marinati",
    "recipeKeywords": [
      "enoki",
      "mirin",
      "rice",
      "sake",
      "verdure",
      "vegan"
    ],
    "recipeYield": null,
    "recipeIngredient": [
      "1 confezione di Funghi Enoki",
      "2 cucchiai di Salsa di Soia",
      "2 cucchiai di Mirin",
      "1 cucchiaio di Sake",
      "1 cucchiaino di Zucchero",
      "1 cucchiaio di Aceto di Riso"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "Per iniziare, prendi il mazzetto di funghi Enoki e rimuovi con un coltello la base del cespo (la parte con le radici), quindi taglia i funghi restanti in tre parti uguali. Trasferisci tutto in un pentolino e aggiungi direttamente a freddo i condimenti: la salsa di soia, il mirin, il sake e il cucchiaino di zucchero. Accendi il fornello e fai cuocere a fuoco medio per circa 5 minuti, mescolando di tanto in tanto; noterai che i funghi rilasceranno la loro acqua e si ammorbidiranno rapidamente. Quando la salsa di cottura si sarà leggermente ritirata e addensata, versa un cucchiaio di aceto di riso e lascia andare sul fuoco ancora per un paio di minuti per far amalgamare bene i sapori. A questo punto il Nametake è pronto: puoi servirlo immediatamente sopra una ciotola di riso fumante o trasferirlo in un barattolo per conservarlo in frigorifero.",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [],
    "datePublished": "2025-12-28T19:43:10+01:00"
  },
  "ricette/tsukemono/ninniku-no-misozuke": {
    "docId": "ricette/tsukemono/ninniku-no-misozuke",
    "title": "Ninniku no Misozuke",
    "seoTitle": "Aglio sotto miso (ninniku no misozuke): ricetta",
    "nomeGiapponese": "にんにくの味噌漬け",
    "subtitle": "Aglio fermentato nel miso",
    "description": "Ricetta del ninniku no misozuke, spicchi d'aglio conservati nel miso chiaro con mirin e sake: un condimento giapponese vegano da preparare in casa.",
    "image": null,
    "categoryId": "tsukemono",
    "permalink": "/ricette/ninniku_no_misozuke/",
    "recipeCategory": "Marinati",
    "recipeKeywords": [
      "mirin",
      "miso",
      "sake",
      "vegan"
    ],
    "recipeYield": null,
    "recipeIngredient": [
      "150g miso chiaro",
      "25ml di sake",
      "45ml di mirin",
      "3 teste d'aglio"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "Pulire gli spicchi d'aglio e privarli del picciolo. Sterilizzare un barattolo di vetro. Tagliare gli spicchi per il lungo e togliere l'anima. Mettere gli spicchi d'aglio su una griglia, e lasciare asciugare tutta la notte. Questo aiuta a concentrare il sapore dell'aglio e a ridurre la quantita' di umidita' al suo interno. Mescolare il miso, il sake e il mirin in un piccolo pentolino, e scaldare mischiando per 2-3 minuti, fiche' non avra' assunto una consistenza liscia, cremosa e uniforme. Mettere il composto alternandolo a strati con l'aglio in un un barattolo. Far fermentare almeno 3 mesi in frigorifero.",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [],
    "datePublished": "2024-04-09T20:09:34+02:00"
  },
  "ricette/tsukemono/ninniku-shoyuzuke": {
    "docId": "ricette/tsukemono/ninniku-shoyuzuke",
    "title": "Ninniku Shoyuzuke (ニンニク醤油漬け)",
    "seoTitle": "Aglio in salsa di soia (ninniku shoyuzuke): ricetta",
    "nomeGiapponese": "にんにく醤油漬け",
    "subtitle": "Aglio marinato in shoyu",
    "description": "Ricetta del ninniku shoyuzuke, aglio conservato in salsa di soia con aceto di riso e zucchero: un condimento vegano e una salsa all'aglio pronta all'uso.",
    "image": null,
    "categoryId": "tsukemono",
    "permalink": "/ricette/ninniku_shoyuzuke/",
    "recipeCategory": "Marinati",
    "recipeKeywords": [
      "rice",
      "vegan"
    ],
    "recipeYield": null,
    "recipeIngredient": [
      "1 tazza di spicchi di aglio",
      "3/4 tazza di zucchero (a me sembra troppa)",
      "1 tazza di salsa di soia",
      "1/2 tazza di aceto di riso"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "Mettere la salsa di soia, lo zucchero e l'aceto di riso in un pentolino, portare a bollore e spegnere il fuoco. Versare il preparato in un barattolo di vetro sterilizzato insieme all'aglio. Chiudere il barattolo e mettere in frigo. Il composto e' pronto dopo 3-4 settimane (meglio 4-5) e si conserva in frigo almeno 12 settimane.",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [],
    "datePublished": "2022-01-17T19:27:34+01:00"
  },
  "ricette/yakimono/gyoza": {
    "docId": "ricette/yakimono/gyoza",
    "title": "Gyoza",
    "seoTitle": "Gyoza: ricetta dei ravioli giapponesi alla piastra",
    "nomeGiapponese": "餃子",
    "subtitle": "Ravioli giapponesi croccanti",
    "description": "Ricetta dei gyoza, i ravioli giapponesi alla piastra: ripieno, piegatura e cottura, anche con la pasta per gyoza già pronta dei negozi etnici.",
    "image": "/img/ricette/gyoza1.jpg",
    "categoryId": "yakimono",
    "permalink": "/ricette/gyoza/",
    "recipeCategory": "Griglia",
    "recipeKeywords": [
      "nira",
      "sake",
      "sesame_oil",
      "sesamo",
      "shiitake",
      "maiale",
      "chuka",
      "secondi"
    ],
    "recipeYield": null,
    "recipeIngredient": [
      "250g di carne di maiale macinata, preferite un taglio grasso come il collo.",
      "300g di cavolo cappuccio",
      "2 spicchi d'aglio",
      "1 cucchiaio di zenzero fresco grattugiato",
      "1 pizzico di sale",
      "pepe nero macinato a piacere",
      "50g di nira (erba aglina, circa mezzo mazzo)",
      "2 funghi shiitake (opzionali)",
      "1 cucchiaio di olio di sesamo",
      "1 cucchiaio di salsa di soia",
      "1 cucchiaio di sake",
      "1 parte di salsa di soia",
      "1/2 parte di aceto di riso",
      "olio di sesamo piccante a piacere (la-yu)"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "Tritare finemente il cavolo e metterlo in una ciotola con un cucchiaio di sale. Lasciar riposare per 10 minuti, poi sciacquate e strizzare bene il cavolo per eliminare l'acqua in eccesso. Mentre il cavolo sta li per conto suo a perdere acqua, tritare finemente l'aglio, lo zenzero e il nira (il nira non va salato: ha poca acqua e si aggiunge direttamente al ripieno). Mettere tutto in una ciotola con la carne di maiale e gli altri ingredienti e mescolare finché non si rompono le proteine della carne e il composto diventa omogeneo e quasi colloso. Con un cucchiaino, prendere un po' di ripieno e metterlo al centro di una sfoglia di pasta per gyoza. Bagnare i bordi con un po' d'acqua e chiudere a mezzaluna, facendo delle pieghe a ventaglio. Siccome faccio pena a chiudere i gyoza, vi linko un video di come si chiudono i gyoza: link Mettete i gyoza chiusi su un foglio di carta da forno, cosparso leggermente con della fecola di patate, o amido di mais. Questo non solo evita che i gyoza si attacchino al foglio, ma l'amido, sciogliendosi nell'acqua in cottura, fara' una splendida crosticina dorata. Piu' o meno il risultato e' questo (notare quello in basso a sinistra, detto anche Gyozimodo): !Gyoza",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [],
    "datePublished": "2024-05-07T17:16:28+02:00"
  },
  "ricette/yakimono/harami_kushi": {
    "docId": "ricette/yakimono/harami_kushi",
    "title": "Harami Kushi",
    "seoTitle": "Spiedini di diaframma (harami kushi): ricetta",
    "nomeGiapponese": "ハラミ串",
    "subtitle": "Spiedini di diaframma in tre varianti",
    "description": "Ricetta degli harami kushi, spiedini di diaframma di manzo cotti in padella di ferro in tre varianti: sale e pepe, marinati, teriyaki e aceto.",
    "image": "/img/ricette/harami_kushi.jpg",
    "categoryId": "yakimono",
    "permalink": "/ricette/harami_kushi/",
    "recipeCategory": "Griglia",
    "recipeKeywords": [
      "shoyu",
      "mirin",
      "teriyaki",
      "secondi",
      "manzo",
      "antipasti"
    ],
    "recipeYield": null,
    "recipeIngredient": [
      "diaframma di manzo q.b.",
      "sale q.b.",
      "pepe q.b.",
      "1 parte di salsa di soia",
      "1 parte di mirin",
      "1 parte di zucchero",
      "2 parti di salsa teriyaki",
      "1 parte di aceto di riso"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "Taglia il diaframma di manzo a striscioline, prestando attenzione a fare il taglio controvena. Infilza le striscioline di carne sugli spiedini nel senso della lunghezza. Per la variante A, condisci gli spiedini in maniera semplice utilizzando solo sale e pepe. Per la variante B, prepara una marinata mescolando la salsa di soia, il mirin e lo zucchero, e lascia marinare gli spiedini per circa un'ora. Per la variante C, unisci in una ciotolina la salsa teriyaki e l'aceto di riso per ottenere una salsa dal gusto deciso. Scalda molto bene una padella in ferro e cuoci gli spiedini fino a rosolarli a dovere, in modo da favorire la reazione di Maillard.",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [
      "9fqNjvAB6qg"
    ],
    "datePublished": "2026-11-23T16:48:13+01:00"
  },
  "ricette/yakimono/isobeyaki": {
    "docId": "ricette/yakimono/isobeyaki",
    "title": "Isobeyaki",
    "seoTitle": "Isobeyaki: ricetta del mochi grigliato con alga nori",
    "nomeGiapponese": "磯辺焼き",
    "subtitle": "Mochi grigliato con nori",
    "description": "Ricetta dell'isobeyaki, il mochi grigliato spennellato di salsa di soia e avvolto nell'alga nori: uno snack giapponese vegano semplice e irresistibile.",
    "image": "/img/ricette/isobeyaki.jpg",
    "categoryId": "yakimono",
    "permalink": "/ricette/isobeyaki/",
    "recipeCategory": "Griglia",
    "recipeKeywords": [
      "snack",
      "vegan",
      "nori",
      "shoyu",
      "antipasti"
    ],
    "recipeYield": null,
    "recipeIngredient": [
      "Kirimochi (panetti di riso glutinoso essiccati)",
      "Salsa di soia (Shoyu)",
      "Alga Nori (tagliata a strisce)"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "Per questa ricetta partiamo dai Kirimochi, i classici blocchetti di mochi duri e rettangolari che si trovano in commercio. Il primo passaggio è la cottura: possiamo usare una griglia a maglia fine (se avete i fornelli a gas) oppure una semplice padella antiaderente. Cuociamo il mochi a fuoco medio. Vedrete che piano piano inizierà a gonfiarsi, dorarsi in superficie e diventare morbido. Una volta grigliato, il Kirimochi cambia nome e diventa Yakimochi (letteralmente \"mochi grigliato\"). Preparate una ciotolina con della salsa di soia. Prendete il mochi caldissimo direttamente dalla griglia e tuffatelo rapidamente nella soia, rigirandolo per farlo insaporire bene su entrambi i lati. Infine, prendete una striscia di alga nori e avvolgetela intorno al mochi ancora caldo: l'alga si attaccherà grazie all'umidità della soia e al calore, permettendovi di afferrarlo con le mani (facendo attenzione a non scottarvi). Ecco a voi l'Isobeyaki, pronto per essere addentato.",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [
      "4XRlLfW_Wf0"
    ],
    "datePublished": "2026-01-25T16:29:55+01:00"
  },
  "ricette/yakimono/nasu_dengaku": {
    "docId": "ricette/yakimono/nasu_dengaku",
    "title": "Nasu Dengaku",
    "seoTitle": "Nasu dengaku: ricetta delle melanzane al miso",
    "nomeGiapponese": "なす田楽",
    "subtitle": "Melanzane glassate al miso",
    "description": "Ricetta del nasu dengaku, le melanzane giapponesi rosolate in padella e glassate al grill con una crema di miso, mirin e sake: un contorno vegano semplice.",
    "image": "/img/ricette/nasudengaku.jpg",
    "categoryId": "yakimono",
    "permalink": "/ricette/nasu_dengaku/",
    "recipeCategory": "Griglia",
    "recipeKeywords": [
      "miso",
      "mirin",
      "sake",
      "negi",
      "contorni",
      "vegetarian",
      "vegan",
      "verdure"
    ],
    "recipeYield": null,
    "recipeIngredient": [
      "melanzane",
      "olio di semi (arachide o girasole)",
      "1 negi (o cipollotto verde) per guarnire",
      "2 cucchiai grandi di miso bianco o rosso (o mix)",
      "2 cucchiai rasi di mirin",
      "2 cucchiai di sake"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "Metti subito a scaldare il grill del forno Tagliare la melanzana in 2, e inciderla a losanga (profondità’ 4-5 mm) per farla cuocere più’ uniformemente Mettere le melanzane in una padella con poco olio (arachide o girasole) caldo, dal lato della pelle, e farle cuocere senza coperchio per 2-3 minuti, girarle e farle cuocere dall’altro lato per altri 2-3 minuti. Se sono molto spesse mettere il coperchio. Mettere le melanzane in una teglia e spennellarle con la glassatura di miso, finire la cottura in forno con il grill al massimo, per 5 minuti o finche non sono dorate Vacci piano col miso che senno’ ti vengono salate Guarnire con negi (o cipolline)",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [],
    "datePublished": "2021-06-07T17:54:44+02:00"
  },
  "ricette/yakimono/nasu_no_yaki-bitashi": {
    "docId": "ricette/yakimono/nasu_no_yaki-bitashi",
    "title": "Nasu no Yaki-bitashi",
    "seoTitle": "Melanzane grigliate in brodo (yakibitashi): ricetta",
    "nomeGiapponese": "なすの焼きびたし",
    "subtitle": "Melanzane grigliate in brodo",
    "description": "Ricetta delle nasu no yaki-bitashi, melanzane grigliate con due cucchiai d'olio e lasciate in un brodo di dashi, soia e mirin: tenere, succose e leggere.",
    "image": null,
    "categoryId": "yakimono",
    "permalink": "/ricette/nasu_no_yaki-bitashi/",
    "recipeCategory": "Griglia",
    "recipeKeywords": [
      "daikon",
      "katsuobushi",
      "mirin",
      "shiso",
      "verdure",
      "contorni"
    ],
    "recipeYield": null,
    "recipeIngredient": [
      "3 Melanzane di medie dimensioni",
      "2 cucchiai di Olio vegetale (es. olio di semi)",
      "200 ml di Acqua",
      "2 cucchiai di Salsa di soia",
      "2 cucchiai di Mirin",
      "1 cucchiaio di Zucchero",
      "½ cucchiaino di Dashi in polvere",
      "1 cucchiaino di Zenzero grattugiato (anche quello in tubetto va bene)",
      "Foglie di Shiso",
      "Katsuobushi",
      "Daikon grattugiato"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "Preparare il brodo di marinatura mescolando in una caraffa l'acqua, la salsa di soia, il mirin, lo zucchero, il dashi in polvere e lo zenzero grattugiato. Lavare e asciugare molto bene le melanzane. Rimuovere il picciolo e tagliarle a metà per il lungo. Con un coltello, incidere la superficie della buccia con tagli diagonali poco profondi, per favorire la cottura e l'assorbimento del sapore. Disporre le melanzane in una padella capiente. Spennellarle uniformemente su tutta la superficie (prima la buccia, poi la polpa) con i due cucchiai di olio. Cuocere a fuoco medio con la buccia rivolta verso il basso per circa 2-3 minuti. Girare le melanzane, abbassare la fiamma al minimo, coprire con un coperchio e cuocere lentamente finché la polpa non sarà tenera e ben dorata. Versare il brodo preparato direttamente nella padella sopra le melanzane. Alzare la fiamma a fuoco medio e portare a ebollizione. Appena il liquido bolle, spegnere immediatamente il fuoco. Trasferire con delicatezza le melanzane e tutto il loro brodo in un contenitore per alimenti. Lasciare raffreddare completamente a temperatura ambiente, dopodiché coprire e riporre in frigorifero a insaporire per almeno 3 ore. Servire le melanzane fredde, irrorandole con il loro brodo di marinatura e guarnendo a piacere con foglie di shiso tritate o katsuobushi.",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [],
    "datePublished": "2025-10-27T22:43:02+01:00"
  },
  "ricette/yakimono/negi_shio_remon_chikin": {
    "docId": "ricette/yakimono/negi_shio_remon_chikin",
    "title": "Negi Shio Remon Chikin",
    "seoTitle": "Pollo al limone e cipollotto (negi shio): ricetta",
    "nomeGiapponese": "ねぎ塩レモンチキン",
    "subtitle": "Pollo croccante con salsa al cipollotto e limone",
    "description": "Una ricetta estiva semplice e deliziosa per preparare un pollo croccante in padella, guarnito con una fresca salsa di cipollotto e limone.",
    "image": "/img/ricette/negi_shio_remon_chikin.jpg",
    "categoryId": "yakimono",
    "permalink": "/ricette/negi-shio-remon-chikin/",
    "recipeCategory": "Griglia",
    "recipeKeywords": [
      "pollo",
      "estivo",
      "negi",
      "limone",
      "sake",
      "secondi"
    ],
    "recipeYield": "1-2 persone",
    "recipeIngredient": [
      "1 trancio di pollo (preferibilmente sovracoscia disossata)",
      "1 cucchiaio di sake",
      "1 bel mucchio di cipolline (o negi)",
      "1 cucchiaino di salsa d'ostriche",
      "1 cucchiaino di olio di sesamo",
      "1 cucchiaino di dashi in polvere",
      "q.b. di sale e pepe",
      "1/2 limone (succo e scorza)",
      "q.b. di fecola di patate"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "Iniziate mettendo a marinare il trancio di pollo con un cucchiaio di sake, massaggiandolo leggermente per far assorbire il liquido. Nel frattempo, dedicatevi alla preparazione del condimento. Tagliate le cipolline a rondelle molto sottili e trasferitele in una ciotolina. Conditele con la salsa d'ostriche, l'olio di sesamo, il dashi in polvere, sale, pepe, il succo e la scorza grattugiata del limone. Mescolate bene il tutto e mettete la salsa a riposare affinché i sapori si amalgamino alla perfezione. Recuperate il pollo dalla marinatura e asciugatelo con molta cura utilizzando della carta assorbente. Salate la superficie e procedete a incipriare delicatamente ambo i lati con un velo sottile di fecola di patate. Una volta che il pollo risulterà ben dorato e croccante, trasferitelo su un tagliere e affettatelo a striscioline. Questo taglio è essenziale per poter gustare comodamente il piatto utilizzando le bacchette. Adagiate le fettine di pollo sul piatto da portata, magari decorando il fondo con delle foglie fresche, e andate a scofanare sulla superficie tutto il vostro delizioso condimento a base di cipolline e limone.",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [
      "W7fclMAPLX0"
    ],
    "datePublished": "2026-08-10T15:06:00+02:00"
  },
  "ricette/yakimono/shogayaki": {
    "docId": "ricette/yakimono/shogayaki",
    "title": "Shogayaki",
    "seoTitle": "Shogayaki: ricetta del maiale allo zenzero",
    "nomeGiapponese": "生姜焼き",
    "subtitle": "Scaloppine di maiale allo zenzero",
    "description": "Ricetta dello shogayaki, le scaloppine di maiale allo zenzero giapponesi: veloci da preparare in padella, da servire con riso bianco e cavolo a julienne.",
    "image": "/img/ricette/shogayaki.jpg",
    "categoryId": "yakimono",
    "permalink": "/ricette/shogayaki/",
    "recipeCategory": "Griglia",
    "recipeKeywords": [
      "mirin",
      "potato_starch",
      "sake",
      "maiale",
      "secondi"
    ],
    "recipeYield": null,
    "recipeIngredient": [
      "4 fettine di arista di maiale, sottili ma non troppo, meno di 1 cm",
      "fecola di patate per infarinare leggermente le fettine",
      "30 ml di salsa di soia",
      "30 ml di mirin",
      "30 ml di sake",
      "60 ml di dashi",
      "un pezzo di zenzero fresco di circa 3 cm, grattugiato",
      "uno spicchio di mela, grattugiato",
      "un piccolo spicchio di cipolla, grattugiato"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "Trita finemente lo zenzero, la mela e la cipolla, poi mescolali insieme agli altri ingredienti della salsa in una ciotola. Fai qualche taglietto sui bordi e sui nervetti delle fettine, come per i saltimbocca, per evitare che si accartoccino in cottura. Infarina leggerissimamente le fettine di maiale con la fecola di patate. Così leggermente che puoi usare un pennello, come fosse cipria. Anzi, meglio dire “incipriare” le fettine piuttosto che infarinarle. Scalda una padella antiaderente con un filo di olio. Metti a rosolare tutte le fettine da un lato per circa un minuto, o poco meno, finché sono ben rosolate. Girale e cuocile dall’altro lato per circa 30 secondi. A questo punto aggiungi la salsa direttamente in padella e lascia cuocere ancora per al massimo un minuto, giusto il tempo che la carne si insaporisca bene. Togli le fettine dalla padella e fai finire di addensare la salsa. Servi gli shogayaki guarnendo con la salsa rimasta.",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [
      "kq9OBEQw4E4"
    ],
    "datePublished": "2021-06-07T17:46:15+02:00"
  },
  "ricette/yakimono/teriyaki_chicken": {
    "docId": "ricette/yakimono/teriyaki_chicken",
    "title": "Pollo Teriyaki",
    "seoTitle": "Pollo teriyaki: ricetta giapponese originale",
    "nomeGiapponese": "照り焼きチキン",
    "subtitle": "Pollo glassato in padella",
    "description": "Ricetta del pollo teriyaki giapponese: pelle dorata, carne tenera e glassa lucida con il metodo tradizionale. Ingredienti, dosi e preparazione.",
    "image": null,
    "categoryId": "yakimono",
    "permalink": "/ricette/pollo_teriyaki/",
    "recipeCategory": "Griglia",
    "recipeKeywords": [
      "pollo",
      "secondi"
    ],
    "recipeYield": "1 persona",
    "recipeIngredient": [
      "1 sovracoscia di pollo (preferibilmente con la pelle)",
      "3 cucchiai di Mirin",
      "3 cucchiai di Sake",
      "3 cucchiai di Salsa di soia (Shoyu)",
      "Riso bianco al vapore come accompagnamento"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "La chiave per un ottimo pollo teriyaki risiede nella gestione del calore e del grasso. Iniziamo disponendo la sovracoscia in un pentolino o una padella antiaderente ancora fredda, posizionandola con il lato della pelle verso il basso. Accendiamo il fuoco e lo regoliamo al minimo: il segreto è la lentezza. Lasciamo che il pollo rosoli dolcemente per circa 7-8 minuti; questo permetterà al grasso sottocutaneo di sciogliersi lentamente, rendendo la pelle croccante e sottile. Una volta che la pelle è ben dorata, giriamo il pollo e procediamo con la cottura dell'altro lato. Durante questa fase, è fondamentale utilizzare della carta assorbente per tamponare ed eliminare tutto il grasso in eccesso rilasciato dal pollo nella padella. Questo passaggio è cruciale per evitare che la salsa finale risulti untuosa. Continuiamo la cottura per altri 3-4 minuti fino a quando entrambi i lati saranno ben rosolati, quindi togliamo temporaneamente il pollo dalla padella e lasciamolo riposare. Prepariamo ora la salsa teriyaki nella stessa padella. Versiamo il mirin e il sake, alziamo leggermente la fiamma per far evaporare l'alcol e poi aggiungiamo la salsa di soia. Quando l'intruglio inizia a sobbollire, lasciamolo restringere per circa un minuto. Reintroduciamo il pollo nella padella e iniziamo a glassarlo con cura, girandolo più volte per farlo caramellare uniformemente su tutti i lati. Vogliamo che la salsa diventi splendente e affascinante, avvolgendo il pollo come una lacca. Infine, affettiamo il pollo a striscioline, come farebbe un vero chef di Hokuto, e disponiamolo coreograficamente su un letto di riso bianco al vapore. Non dimentichiamo di versare sopra tutta la salsa rimasta nella padella: sarebbe un delitto sprecarla.",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [
      "4urhrkpiV5o"
    ],
    "datePublished": "2021-06-07T17:54:53+02:00"
  },
  "ricette/yakimono/teriyaki_salmon": {
    "docId": "ricette/yakimono/teriyaki_salmon",
    "title": "Salmone Teriyaki",
    "seoTitle": "Salmone teriyaki: ricetta in padella",
    "nomeGiapponese": "鮭の照り焼き",
    "subtitle": "Salmone glassato al teriyaki",
    "description": "Ricetta del salmone teriyaki in padella: filetti glassati con salsa teriyaki fatta in casa, pronti in pochi minuti. Ingredienti, dosi e preparazione.",
    "image": "/img/ricette/teriyaki_salmon.webp",
    "categoryId": "yakimono",
    "permalink": "/ricette/salmone_teriyaki/",
    "recipeCategory": "Griglia",
    "recipeKeywords": [
      "sake",
      "pesce",
      "secondi"
    ],
    "recipeYield": null,
    "recipeIngredient": [
      "Salmone",
      "Sale",
      "Pepe nero appena macinato",
      "Farina bianca",
      "Olio da cucina o burro",
      "1 cucchiaio di sake",
      "Salsa Teriyaki"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "Condire il salmone con sale e pepe nero appena macinato, poi passarlo leggermente nella farina bianca. Scaldare l'olio da cucina o il burro in una padella e cuocere il salmone per 3 minuti da un lato fino a doratura. Girare il salmone, aggiungere 1 cucchiaio di sake e coprire la padella per cuocere per altri 3 minuti. Rimuovere il coperchio, versare la salsa Teriyaki e cospargere il salmone con la salsa per ricoprirlo uniformemente.",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [],
    "datePublished": "2021-08-13T18:10:22+02:00"
  },
  "ricette/yakimono/unagi-di-melanzane": {
    "docId": "ricette/yakimono/unagi-di-melanzane",
    "title": "Unagi di melanzane",
    "seoTitle": "Unagi di melanzane: ricetta vegana della finta anguilla",
    "nomeGiapponese": "なすの蒲焼き",
    "subtitle": "La melanzana che voleva essere un'anguilla",
    "description": "La Melanzana che voleva essere un'Anguilla! Una ricetta vegana così buona che la sceglierebbe anche un onnivoro.",
    "image": "/img/ricette/unagi_di_melanzane.jpg",
    "categoryId": "yakimono",
    "permalink": "/ricette/unagi_di_melanzane/",
    "recipeCategory": "Griglia",
    "recipeKeywords": [
      "vegan",
      "Semi di sesamo",
      "Cipolline verdi",
      "mirin",
      "potato_starch",
      "rice",
      "sake",
      "sesamo",
      "verdure",
      "secondi"
    ],
    "recipeYield": null,
    "recipeIngredient": [
      "1 Melanzana",
      "Fecola di patate",
      "1 cucchiaio di Sakè da cucina",
      "1 cucchiaio di Mirin",
      "2 cucchiai di Salsa di Soia",
      "1 cucchiaino di Zucchero",
      "Olio di semi per la cottura",
      "Riso bianco cotto per servire",
      "Semi di sesamo tostati per guarnire",
      "Cipolline verdi per guarnire"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "Sbucciare una striscia sì e una striscia no (come la divisa della Juve). Poi incartarla in un foglio di carta da cucina bagnato e strizzato, e poi nella pellicola per alimenti. Così avvolta, metterla in un microonde per 2-3 minuti alla massima potenza per accelerare la cottura. Scartarla e, con una forchetta, incidere dei solchi sulla polpa nel senso della lunghezza per imitare la consistenza di un'anguilla. Dopodiché, spennellarla con della fecola di patate, spennellando via l'eccesso. La salsa di cottura: In una ciotolina prepariamo la salsa mescolando sakè, mirin, salsa di soia e lo zucchero. In padella!: Metterla in una padella con un filo d'olio di semi e ripassarla a fuoco medio da ambo i lati, per farla diventare fuori croccantissima e dentro morbidissima. La glassatura: A questo punto, le concediamo un bel bagnetto versando la salsa di cottura direttamente in padella. A fuoco lentissimo, lasciamo che la salsa si riduca e glassi la melanzana. Ecco la trasformazione. Il gran finale: \"Sono un'anguilla, sono un'anguilla!\" gridava la nostra melanzana. E le fu preparato un letto di riso trionfale su cui fu dolcemente adagiata. Per guarnirla, come farle mancare dei semi di sesamo appena tostati e delle gloriose cipolline verdi? E la nostra melanzana è diventata un'anguilla.",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [],
    "datePublished": "2025-09-03T20:09:44+02:00"
  },
  "ricette/yakimono/yurin_butakoma": {
    "docId": "ricette/yakimono/yurin_butakoma",
    "title": "Yurin Butakoma",
    "seoTitle": "Maiale croccante caramellato (yurin butakoma): ricetta",
    "nomeGiapponese": null,
    "subtitle": "Maiale croccante e caramellato in padella",
    "description": "Ricetta dello yurin butakoma: fettine di maiale passate nella fecola, saltate in padella e glassate con ponzu, soia, aglio e sake. Pronto in 5 minuti.",
    "image": "/img/ricette/yurin_butakoma.jpg",
    "categoryId": "yakimono",
    "permalink": "/ricette/yurin_butakoma/",
    "recipeCategory": "Griglia",
    "recipeKeywords": [
      "shoyu",
      "sake",
      "potato_starch",
      "negi",
      "maiale",
      "chuka",
      "secondi"
    ],
    "recipeYield": "1 persona",
    "recipeIngredient": [
      "150 g di carne di maiale tagliata sottilissima (pancetta, collo o spalla)",
      "Fecola di patate q.b.",
      "Cipollotti (o negi) q.b., per guarnire",
      "Olio di semi q.b.",
      "2 cucchiai di salsa ponzu",
      "1 cucchiaio di salsa di soia",
      "1 cucchiaino di zucchero",
      "1 spicchio d'aglio schiacciato",
      "1 cucchiaio di sake"
    ],
    "instructionSteps": [
      {
        "name": "Preparazione",
        "text": "Taglia i cipollotti a rondelle sottili e tienili da parte: serviranno per la guarnizione finale. Prendi la carne di maiale tagliata sottilissima: pancetta, collo o spalla vanno benissimo. Infarina la carne, anzi \"infecolala\", con la fecola di patate, massaggiandola con le mani in modo che ogni fettina sia ricoperta da un velo sottile. Prepara la salsina di cottura: in una ciotolina mescola la salsa ponzu, la salsa di soia, lo zucchero, l'aglio schiacciato con lo spremiaglio e il sake. Scalda un filo di olio di semi in una padella, aggiungi la carne e cuocila a fuoco medio, girandola spesso per farla cuocere in modo uniforme. Non appena la carne perde il colore rosa, versa la salsina e lasciala asciugare finché il maiale diventa croccante e quasi caramellato. Servi il maiale in una ciotola, guarnito con i cipollotti tagliati all'inizio, e accompagnalo con una ciotola di riso bianco.",
        "anchor": "preparazione"
      }
    ],
    "videoIds": [
      "5TMcRlMi1V0"
    ],
    "datePublished": "2026-10-26T14:08:38+01:00"
  }
};

/** Tutte le ricette (anche senza sezioni parsabili), ordinate per titolo. */
export const RECIPE_INDEX: RecipeIndexEntry[] = [
  {
    "docId": "ricette/aemono/bieta_gialla_ohitashi",
    "title": "Bieta gialla ohitashi",
    "description": "Ricetta dell'ohitashi di bieta gialla, sbollentata e lasciata insaporire in dashi, mirin e salsa di soia: un contorno giapponese vegano e senza grassi.",
    "permalink": "/ricette/bieta-gialla-ohitashi/",
    "categoryId": "aemono",
    "tags": [
      "verdure",
      "contorni"
    ]
  },
  {
    "docId": "ricette/menrui/bukkake_udon",
    "title": "Bukkake Udon",
    "description": "Ricetta dei bukkake udon, udon freddi con la salsa versata sopra, daikon grattugiato, zenzero e cipolline: un primo piatto estivo facile e fresco.",
    "permalink": "/ricette/bukkake_udon/",
    "categoryId": "menrui",
    "tags": [
      "udon",
      "daikon",
      "estivo",
      "primi"
    ]
  },
  {
    "docId": "ricette/aemono/burokkori_no_okaka-ae",
    "title": "Burokkori no okaka-ae",
    "description": "Ricetta dei broccoli okaka-ae, conditi con katsuobushi, salsa di soia e sesamo: un contorno giapponese velocissimo, dal colore brillante e ricco di umami.",
    "permalink": "/ricette/burokkori-no-okaka-ae/",
    "categoryId": "aemono",
    "tags": [
      "verdure",
      "contorni",
      "katsuobushi",
      "sesamo",
      "shoyu"
    ]
  },
  {
    "docId": "ricette/nimono/kakuni",
    "title": "Buta Kaku-ni",
    "description": "Ricetta del buta kakuni, pancia di maiale cotta lentamente in salsa di soia, sake, mirin e zenzero, servita con uova sode e daikon: tenera e laccata.",
    "permalink": "/ricette/buta_kakuni/",
    "categoryId": "nimono",
    "tags": [
      "daikon",
      "kombu",
      "mirin",
      "negi",
      "sake",
      "invernale",
      "maiale",
      "secondi"
    ]
  },
  {
    "docId": "ricette/mushimono/chawanmushi",
    "title": "Chawanmushi",
    "description": "Ricetta del chawanmushi, il budino salato di uova e dashi cotto al vapore con gamberi, shiitake, ginnan ed edamame: delicato, setoso, un classico.",
    "permalink": "/ricette/chawanmushi/",
    "categoryId": "mushimono",
    "tags": [
      "ginnan",
      "mirin",
      "sake",
      "shiitake",
      "uova",
      "antipasti"
    ]
  },
  {
    "docId": "ricette/agemono/chicken_nanban",
    "title": "Chicken Nanban",
    "description": "Ricetta del chicken nanban, il pollo fritto di Miyazaki passato nell'uovo, immerso nella salsa agrodolce nanban-zu e servito con salsa tartara giapponese.",
    "permalink": "/ricette/chicken-nanban/",
    "categoryId": "agemono",
    "tags": [
      "mirin",
      "kewpie",
      "pollo",
      "yoshoku",
      "secondi"
    ]
  },
  {
    "docId": "ricette/nimono/chikuzenni",
    "title": "Chikuzenni",
    "description": "Ricetta del chikuzenni, lo stufato giapponese di Fukuoka con pollo, gobo, radice di loto, konnyaku e shiitake cotti nel dashi: ricco e confortante.",
    "permalink": "/ricette/chikuzenni/",
    "categoryId": "nimono",
    "tags": [
      "secondi",
      "pollo",
      "verdure",
      "tradizionale",
      "stufato",
      "gobo",
      "konnyaku",
      "shiitake",
      "sake"
    ]
  },
  {
    "docId": "ricette/aemono/chuka_tataki_kyuri",
    "title": "Chūka-fū tataki kyūri",
    "description": "Ricetta del tataki kyuri alla cinese: cetriolo schiacciato e marinato con soia, aceto di riso e olio di sesamo. Un antipasto estivo pronto in pochi minuti.",
    "permalink": "/ricette/chuka_tataki_kyuri/",
    "categoryId": "aemono",
    "tags": [
      "antipasti",
      "sesamo",
      "verdure",
      "chuka"
    ]
  },
  {
    "docId": "ricette/nimono/daikon_no_nimono",
    "title": "Daikon no Nimono",
    "description": "Una ricetta gourmet per preparare il daikon stufato, rendendolo tenero, dolce e ricco di umami.",
    "permalink": "/ricette/daikon-no-nimono/",
    "categoryId": "nimono",
    "tags": [
      "daikon",
      "nimono",
      "verdure",
      "stufati",
      "vegan",
      "vegetarian",
      "contorni"
    ]
  },
  {
    "docId": "ricette/tsukemono/daikon_shiokombuzuke",
    "title": "Daikon Shiokombuzuke",
    "description": "Ricetta del daikon marinato con shio kombu, sesamo, olio di sesamo e salsa di soia: uno tsukemono vegano veloce, croccante e una vera bomba di umami.",
    "permalink": "/ricette/daikon_shiokombuzuke/",
    "categoryId": "tsukemono",
    "tags": [
      "daikon",
      "kombu",
      "sesame_oil",
      "sesamo",
      "shoyu",
      "vegan"
    ]
  },
  {
    "docId": "ricette/tsukemono/daikon",
    "title": "Daikon-dzuke (大根の漬物)",
    "description": "Ricetta del daikon sottaceto piccante giapponese con aceto di riso, sake, sale e peperoncino: uno tsukemono vegano e croccante da preparare in casa.",
    "permalink": "/ricette/daikon_dzuke/",
    "categoryId": "tsukemono",
    "tags": [
      "daikon",
      "rice",
      "sake",
      "vegan"
    ]
  },
  {
    "docId": "ricette/preparazioni_di_base/brodi/dashi",
    "title": "Dashi",
    "description": "Ricetta del dashi, il brodo base giapponese con acqua, kombu e katsuobushi: come prepararlo, conservarlo e usarlo per zuppa di miso, udon e oden.",
    "permalink": "/ricette/dashi/",
    "categoryId": "brodi",
    "tags": [
      "katsuobushi",
      "kombu"
    ]
  },
  {
    "docId": "ricette/preparazioni_di_base/brodi/vegan_dashi",
    "title": "Dashi Vegano",
    "description": "Ricetta del dashi vegano con alga kombu e funghi shiitake: il brodo base della cucina giapponese in versione vegetale, ricco di umami per zuppe e salse.",
    "permalink": "/ricette/dashi_vegan/",
    "categoryId": "brodi",
    "tags": [
      "dashi",
      "vegan",
      "kombu",
      "shiitake"
    ]
  },
  {
    "docId": "ricette/agemono/enoki_tatsuta-age",
    "title": "Enoki Tatsuta-age",
    "description": "Ricetta degli enoki tatsuta-age, funghi enoki marinati con aglio e zenzero, passati nella fecola e fritti: croccanti, saporiti, «ladri di riso».",
    "permalink": "/ricette/enoki-tatsuta-age/",
    "categoryId": "agemono",
    "tags": [
      "enoki",
      "shoyu",
      "sesamo",
      "potato_starch",
      "verdure",
      "antipasti"
    ]
  },
  {
    "docId": "ricette/preparazioni_di_base/condimenti/furikake",
    "title": "Furikake",
    "description": "Ricetta del furikake fatto in casa con alga kombu, nori, katsuobushi e sesamo: il condimento secco giapponese da spolverare sul riso bianco.",
    "permalink": "/ricette/furikake/",
    "categoryId": "condimenti",
    "tags": [
      "katsuobushi",
      "kombu",
      "nori",
      "sesamo"
    ]
  },
  {
    "docId": "ricette/tsukemono/gari",
    "title": "Gari",
    "description": "Ricetta del gari, lo zenzero sottaceto che accompagna il sushi: fettine sottili di zenzero fresco salate, sbollentate e marinate nell'amazu agrodolce.",
    "permalink": "/ricette/gari/",
    "categoryId": "tsukemono",
    "tags": [
      "vegan"
    ]
  },
  {
    "docId": "ricette/yakimono/gyoza",
    "title": "Gyoza",
    "description": "Ricetta dei gyoza, i ravioli giapponesi alla piastra: ripieno, piegatura e cottura, anche con la pasta per gyoza già pronta dei negozi etnici.",
    "permalink": "/ricette/gyoza/",
    "categoryId": "yakimono",
    "tags": [
      "nira",
      "sake",
      "sesame_oil",
      "sesamo",
      "shiitake",
      "maiale",
      "chuka",
      "secondi"
    ]
  },
  {
    "docId": "ricette/gohanmono/gyudon",
    "title": "Gyudon",
    "description": "Ricetta del gyudon, la ciotola di riso giapponese con manzo e cipolla cotti in dashi, salsa di soia, mirin e sake, servita con lo zenzero rosso beni shoga.",
    "permalink": "/ricette/gyudon/",
    "categoryId": "gohanmono",
    "tags": [
      "beni_shoga",
      "mirin",
      "rice",
      "sake",
      "manzo",
      "primi"
    ]
  },
  {
    "docId": "ricette/gohanmono/hamburger_don",
    "title": "Hamburger Don",
    "description": "Ricetta dell'hamburger don, una ciotola di riso con carne macinata, uova e salsa al ketchup e Worcestershire: un donburi yoshoku facile e veloce.",
    "permalink": "/ricette/hamburger-donburi/",
    "categoryId": "gohanmono",
    "tags": [
      "rice",
      "carne",
      "uova",
      "yoshoku",
      "primi"
    ]
  },
  {
    "docId": "ricette/yakimono/harami_kushi",
    "title": "Harami Kushi",
    "description": "Ricetta degli harami kushi, spiedini di diaframma di manzo cotti in padella di ferro in tre varianti: sale e pepe, marinati, teriyaki e aceto.",
    "permalink": "/ricette/harami_kushi/",
    "categoryId": "yakimono",
    "tags": [
      "shoyu",
      "mirin",
      "teriyaki",
      "secondi",
      "manzo",
      "antipasti"
    ]
  },
  {
    "docId": "ricette/mushimono/hiyashi_nasu",
    "title": "Hiyashi Nasu",
    "description": "Ricetta delle hiyashi nasu, melanzane cotte al vapore e servite fredde con salsa di soia, katsuobushi e cipolline: un piatto da izakaya semplicissimo.",
    "permalink": "/ricette/hiyashi_nasu/",
    "categoryId": "mushimono",
    "tags": [
      "katsuobushi",
      "estivo",
      "verdure",
      "antipasti"
    ]
  },
  {
    "docId": "ricette/menrui/hiyashi_tori_dashi_somen",
    "title": "Hiyashi Tori Dashi Somen",
    "description": "Ricetta dei somen freddi in brodo di pollo e kombu con un tocco di aceto, myoga e shiso: noodles giapponesi rinfrescanti, perfetti per l'estate.",
    "permalink": "/ricette/hiyashi_tori_dashi_somen/",
    "categoryId": "menrui",
    "tags": [
      "kombu",
      "mirin",
      "sake",
      "shiso",
      "estivo",
      "pollo",
      "primi"
    ]
  },
  {
    "docId": "ricette/aemono/hiyayakko",
    "title": "Hiyayakko",
    "description": "Ricetta dell'hiyayakko, il tofu morbido servito freddo con zenzero, cipollina, katsuobushi e salsa ponzu: un antipasto estivo giapponese senza cottura.",
    "permalink": "/ricette/hiyayakko/",
    "categoryId": "aemono",
    "tags": [
      "katsuobushi",
      "negi",
      "estivo",
      "tofu",
      "antipasti"
    ]
  },
  {
    "docId": "ricette/aemono/tofu_natto_kimchi_ponzu",
    "title": "Hiyayakko con Natto e Kimchi",
    "description": "Ricetta del tofu freddo con natto, kimchi e salsa ponzu: un hiyayakko senza cottura, dall'accostamento caotico solo in apparenza e dal sapore sorprendente.",
    "permalink": "/ricette/tofu-natto-kimchi-ponzu/",
    "categoryId": "aemono",
    "tags": [
      "antipasti",
      "natto",
      "tofu",
      "kimchi",
      "salsa ponzu"
    ]
  },
  {
    "docId": "ricette/aemono/horenso_no_ohitashi",
    "title": "Hōrensō no ohitashi",
    "description": "Ricetta dell'ohitashi di spinaci, sbollentati e marinati in un dashi delicato con salsa di soia e mirin: un contorno fondamentale della cucina giapponese.",
    "permalink": "/ricette/horenso_no_ohitashi/",
    "categoryId": "aemono",
    "tags": [
      "vegan",
      "mirin",
      "shoyu",
      "verdure",
      "contorni"
    ]
  },
  {
    "docId": "ricette/yakimono/isobeyaki",
    "title": "Isobeyaki",
    "description": "Ricetta dell'isobeyaki, il mochi grigliato spennellato di salsa di soia e avvolto nell'alga nori: uno snack giapponese vegano semplice e irresistibile.",
    "permalink": "/ricette/isobeyaki/",
    "categoryId": "yakimono",
    "tags": [
      "snack",
      "vegan",
      "nori",
      "shoyu",
      "antipasti"
    ]
  },
  {
    "docId": "ricette/nimono/kabocha_no_nimono",
    "title": "Kabocha no Nimono",
    "description": "Ricetta della kabocha no nimono, la zucca giapponese stufata nel dashi con salsa di soia, mirin e sake: un contorno autunnale vegano, dolce e semplice.",
    "permalink": "/ricette/kabocha-no-nimono/",
    "categoryId": "nimono",
    "tags": [
      "vegan",
      "mirin",
      "sake",
      "autunnale",
      "verdure",
      "contorni"
    ]
  },
  {
    "docId": "ricette/agemono/kara-age",
    "title": "Kara-Age",
    "description": "Ricetta del kara-age, il pollo fritto giapponese con coscia e sottocoscia disossata: marinatura, panatura e frittura per un risultato croccante.",
    "permalink": "/ricette/kara-age/",
    "categoryId": "agemono",
    "tags": [
      "mirin",
      "potato_starch",
      "kewpie",
      "sake",
      "pollo",
      "antipasti",
      "secondi"
    ]
  },
  {
    "docId": "ricette/preparazioni_di_base/condimenti/kinako",
    "title": "Kinako",
    "description": "Ricetta del kinako fatto in casa: la farina di soia tostata, giallo dorata, dei dolci giapponesi, preparata con soia secca, una padella e un tritatutto.",
    "permalink": "/ricette/kinako/",
    "categoryId": "condimenti",
    "tags": [
      "soia",
      "wagashi"
    ]
  },
  {
    "docId": "ricette/itamemono/kinpira_di_daikon_e_carote",
    "title": "Kinpira di Daikon e Carote",
    "description": "Il Kinpira è una ricetta tradizionale giapponese velocissima e vegana, perfetta per recuperare le bucce di daikon e carote saltandole in padella.",
    "permalink": "/ricette/kinpira-di-daikon-e-carote/",
    "categoryId": "itamemono",
    "tags": [
      "daikon",
      "sesame_oil",
      "sake",
      "mirin",
      "shoyu",
      "sesamo",
      "verdure",
      "contorni",
      "vegan"
    ]
  },
  {
    "docId": "ricette/itamemono/kinpira_gobo",
    "title": "Kinpira Gobo",
    "description": "Ricetta della kinpira gobo, bardana e carote saltate in padella con salsa di soia, mirin e sesamo: un contorno giapponese vegano, croccante e agrodolce.",
    "permalink": "/ricette/kinpira_gobo/",
    "categoryId": "itamemono",
    "tags": [
      "gobo",
      "sesame_oil",
      "shoyu",
      "mirin",
      "sesamo",
      "verdure",
      "vegan",
      "contorni"
    ]
  },
  {
    "docId": "ricette/tsukemono/kyuri-no-tsukemono",
    "title": "Kyuri no Tsukemono",
    "description": "Ricetta dei kyuri no tsukemono, cetrioli giapponesi sottaceto veloci con sale, aceto per sushi e senape karashi: croccanti e pronti in poco tempo.",
    "permalink": "/ricette/kyuri_no_tsukemono/",
    "categoryId": "tsukemono",
    "tags": [
      "senape_karashi",
      "vegan"
    ]
  },
  {
    "docId": "ricette/preparazioni_di_base/brodi/mentsuyu",
    "title": "Mentsuyu",
    "description": "Ricetta della mentsuyu fatta in casa con salsa di soia, mirin, sake, kombu e katsuobushi: la base concentrata per soba, udon e somen, freddi o in brodo.",
    "permalink": "/ricette/mentsuyu/",
    "categoryId": "brodi",
    "tags": [
      "katsuobushi",
      "kombu",
      "mirin",
      "sake",
      "shiitake"
    ]
  },
  {
    "docId": "ricette/shirumono/misoshiru",
    "title": "Misoshiru",
    "description": "Ricetta della zuppa di miso (misoshiru) con dashi e miso: la versione base e tante varianti con verdure, funghi, tofu e alghe, passo passo.",
    "permalink": "/ricette/zuppa_di_miso/",
    "categoryId": "shirumono",
    "tags": [
      "miso",
      "negi",
      "wakame"
    ]
  },
  {
    "docId": "ricette/itamemono/mugen_oba_nasu",
    "title": "Mugen Oba Nasu",
    "description": "Ricetta delle mugen ōba nasu, melanzane saltate in padella con foglie di shiso e una salsa agrodolce di soia e aceto: un contorno giapponese velocissimo.",
    "permalink": "/ricette/mugen_oba_nasu/",
    "categoryId": "itamemono",
    "tags": [
      "sesamo",
      "shiso",
      "verdure",
      "contorni"
    ]
  },
  {
    "docId": "ricette/aemono/mugen_piiman",
    "title": "Mugen Pīman",
    "description": "Una ricetta estiva veloce e senza fornelli per preparare i peperoncini verdi in stile giapponese, perfetti da gustare sul riso.",
    "permalink": "/ricette/mugen-piiman/",
    "categoryId": "aemono",
    "tags": [
      "contorni",
      "estivo",
      "microonde",
      "katsuobushi",
      "sesame_oil",
      "verdure"
    ]
  },
  {
    "docId": "ricette/aemono/nama_harumaki",
    "title": "Nama Harumaki",
    "description": "Ricetta dei nama harumaki, gli involtini primavera giapponesi in carta di riso, freschi e non fritti, con pollo teriyaki, carote, mizuna e maionese Kewpie.",
    "permalink": "/ricette/nama-harumaki/",
    "categoryId": "aemono",
    "tags": [
      "kewpie",
      "teriyaki",
      "estivo",
      "pollo",
      "antipasti"
    ]
  },
  {
    "docId": "ricette/tsukemono/nametake",
    "title": "Nametake",
    "description": "Una ricetta giapponese \"casalinga\" facilissima ed economica. Funghi Enoki cotti in salsa di soia e mirin, perfetti sul riso.",
    "permalink": "/ricette/nametake/",
    "categoryId": "tsukemono",
    "tags": [
      "enoki",
      "mirin",
      "rice",
      "sake",
      "verdure",
      "vegan"
    ]
  },
  {
    "docId": "ricette/yakimono/nasu_dengaku",
    "title": "Nasu Dengaku",
    "description": "Ricetta del nasu dengaku, le melanzane giapponesi rosolate in padella e glassate al grill con una crema di miso, mirin e sake: un contorno vegano semplice.",
    "permalink": "/ricette/nasu_dengaku/",
    "categoryId": "yakimono",
    "tags": [
      "miso",
      "mirin",
      "sake",
      "negi",
      "contorni",
      "vegetarian",
      "vegan",
      "verdure"
    ]
  },
  {
    "docId": "ricette/itamemono/nasu_niku_miso",
    "title": "Nasu no Niku Miso",
    "description": "Una ricetta velocissima che unisce la cucina giapponese a quella italiana: carne trita, melanzane e miso per un condimento perfetto per il riso bianco.",
    "permalink": "/ricette/nasu-no-niku-miso/",
    "categoryId": "itamemono",
    "tags": [
      "nasu",
      "miso",
      "shiso",
      "sesamo",
      "shoyu",
      "mirin",
      "sake",
      "carne",
      "verdure",
      "secondi"
    ]
  },
  {
    "docId": "ricette/yakimono/nasu_no_yaki-bitashi",
    "title": "Nasu no Yaki-bitashi",
    "description": "Ricetta delle nasu no yaki-bitashi, melanzane grigliate con due cucchiai d'olio e lasciate in un brodo di dashi, soia e mirin: tenere, succose e leggere.",
    "permalink": "/ricette/nasu_no_yaki-bitashi/",
    "categoryId": "yakimono",
    "tags": [
      "daikon",
      "katsuobushi",
      "mirin",
      "shiso",
      "verdure",
      "contorni"
    ]
  },
  {
    "docId": "ricette/menrui/natto_soba",
    "title": "Natto Soba",
    "description": "Ricetta dei natto soba, spaghetti di grano saraceno freddi con natto, uovo, cipolline, alga nori e katsuobushi: un primo piatto giapponese estivo e veloce.",
    "permalink": "/ricette/natto_soba/",
    "categoryId": "menrui",
    "tags": [
      "katsuobushi",
      "kizami_nori",
      "natto",
      "negi",
      "nori",
      "soba",
      "estivo",
      "primi"
    ]
  },
  {
    "docId": "ricette/yakimono/negi_shio_remon_chikin",
    "title": "Negi Shio Remon Chikin",
    "description": "Una ricetta estiva semplice e deliziosa per preparare un pollo croccante in padella, guarnito con una fresca salsa di cipollotto e limone.",
    "permalink": "/ricette/negi-shio-remon-chikin/",
    "categoryId": "yakimono",
    "tags": [
      "pollo",
      "estivo",
      "negi",
      "limone",
      "sake",
      "secondi"
    ]
  },
  {
    "docId": "ricette/preparazioni_di_base/salse/nikiri",
    "title": "Nikiri Sauce",
    "description": "Ricetta della salsa nikiri, la glassa densa di sake, mirin e salsa di soia da spennellare su nigiri e sushi. Ingredienti, dosi e preparazione.",
    "permalink": "/ricette/salsa_nikiri/",
    "categoryId": "salse",
    "tags": [
      "mirin",
      "sake"
    ]
  },
  {
    "docId": "ricette/menrui/niku_udon",
    "title": "Niku Udon",
    "description": "Una ricetta velocissima e gustosa per preparare i Niku Udon, un piatto a base di noodles, carne e cipolla pronto in soli 10 minuti.",
    "permalink": "/ricette/niku_udon/",
    "categoryId": "menrui",
    "tags": [
      "udon",
      "shoyu",
      "tsuyu",
      "sesame_oil",
      "negi",
      "manzo",
      "primi"
    ]
  },
  {
    "docId": "ricette/nimono/nikujaga",
    "title": "Nikujaga",
    "description": "Ricetta del nikujaga, lo stufato giapponese di manzo, patate, carote e cipolle cotti nel dashi con soia e mirin: il comfort food della cucina di casa.",
    "permalink": "/ricette/nikujaga/",
    "categoryId": "nimono",
    "tags": [
      "mirin",
      "invernale",
      "manzo",
      "secondi"
    ]
  },
  {
    "docId": "ricette/tsukemono/ninniku-no-misozuke",
    "title": "Ninniku no Misozuke",
    "description": "Ricetta del ninniku no misozuke, spicchi d'aglio conservati nel miso chiaro con mirin e sake: un condimento giapponese vegano da preparare in casa.",
    "permalink": "/ricette/ninniku_no_misozuke/",
    "categoryId": "tsukemono",
    "tags": [
      "mirin",
      "miso",
      "sake",
      "vegan"
    ]
  },
  {
    "docId": "ricette/tsukemono/ninniku-shoyuzuke",
    "title": "Ninniku Shoyuzuke (ニンニク醤油漬け)",
    "description": "Ricetta del ninniku shoyuzuke, aglio conservato in salsa di soia con aceto di riso e zucchero: un condimento vegano e una salsa all'aglio pronta all'uso.",
    "permalink": "/ricette/ninniku_shoyuzuke/",
    "categoryId": "tsukemono",
    "tags": [
      "rice",
      "vegan"
    ]
  },
  {
    "docId": "ricette/gohanmono/nira_shio_kombu_onigiri",
    "title": "Nira shio kombu no maze onigiri",
    "description": "Ricetta dei maze onigiri con erba aglina (nira), shio kombu, katsuobushi e olio di sesamo mescolati al riso caldo: polpette di riso ricche di umami.",
    "permalink": "/ricette/nira-shio-kombu-maze-onigiri/",
    "categoryId": "gohanmono",
    "tags": [
      "rice",
      "sesamo",
      "sesame_oil",
      "kombu",
      "katsuobushi",
      "nori",
      "nira"
    ]
  },
  {
    "docId": "ricette/aemono/okura_no_shoga-joyu_ae",
    "title": "Okura no shōga-jōyu ae",
    "description": "Ricetta dell'okra alla giapponese, sbollentata e condita con salsa di soia e zenzero fresco: un contorno vegano velocissimo, leggero e salutare.",
    "permalink": "/ricette/okura-no-shoga-joyu-ae/",
    "categoryId": "aemono",
    "tags": [
      "shoyu",
      "verdure",
      "estivo",
      "vegan",
      "contorni"
    ]
  },
  {
    "docId": "ricette/gohanmono/onigiri_sakura_ebi",
    "title": "Onigiri ai Sakura Ebi",
    "description": "Una ricetta deliziosa per preparare i \"maze onigiri\" con Sakura Ebi (microgamberetti rosa), erba cipollina, sesamo e alga shio kombu.",
    "permalink": "/ricette/onigiri-sakura-ebi/",
    "categoryId": "gohanmono",
    "tags": [
      "rice",
      "sesamo",
      "shoyu",
      "kombu",
      "sakura ebi"
    ]
  },
  {
    "docId": "ricette/gohanmono/onigiri",
    "title": "Onigiri al Tonno e Maionese",
    "description": "Ricetta degli onigiri, le polpette di riso giapponesi: come modellarli, avvolgerli nel nori e farcirli con tonno e maionese (tsunamayo).",
    "permalink": "/ricette/onigiri/",
    "categoryId": "gohanmono",
    "tags": [
      "nori",
      "rice"
    ]
  },
  {
    "docId": "ricette/gohanmono/onigiri_kimchi_asiago",
    "title": "Onigiri Kimchi e Asiago",
    "description": "Ricetta degli onigiri con kimchi e formaggio asiago, rosolati in padella finché diventano croccanti: una contaminazione nippo-coreana-italiana golosissima.",
    "permalink": "/ricette/onigiri-kimchi-asiago/",
    "categoryId": "gohanmono",
    "tags": [
      "rice",
      "nori"
    ]
  },
  {
    "docId": "ricette/okashi/oshiruko",
    "title": "Oshiruko",
    "description": "Ricetta dell'oshiruko, la zuppa dolce giapponese di fagioli azuki con mochi grigliati: un dolce invernale vegano, reso celebre dall'anime One Piece.",
    "permalink": "/ricette/oshiruko/",
    "categoryId": "okashi",
    "tags": [
      "azuki",
      "mochi",
      "vegan",
      "dolci"
    ]
  },
  {
    "docId": "ricette/shirumono/osuimono",
    "title": "Osuimono Vegano",
    "description": "Ricetta dell'osuimono vegano, la zuppa giapponese trasparente e delicatissima a base di dashi con daikon, carota e cipolline: leggera e facile.",
    "permalink": "/ricette/osuimono/",
    "categoryId": "shirumono",
    "tags": [
      "vegan",
      "daikon",
      "sesame_oil",
      "sesamo"
    ]
  },
  {
    "docId": "ricette/gohanmono/oyakodon",
    "title": "Oyakodon",
    "description": "Ricetta dell'oyakodon: riso con pollo, cipolla e uova cotti nel dashi con salsa di soia e mirin. La «carbonara giapponese», facile e veloce.",
    "permalink": "/ricette/oyakodon/",
    "categoryId": "gohanmono",
    "tags": [
      "mirin",
      "negi",
      "rice",
      "sake",
      "pollo",
      "uova",
      "primi"
    ]
  },
  {
    "docId": "ricette/yakimono/teriyaki_chicken",
    "title": "Pollo Teriyaki",
    "description": "Ricetta del pollo teriyaki giapponese: pelle dorata, carne tenera e glassa lucida con il metodo tradizionale. Ingredienti, dosi e preparazione.",
    "permalink": "/ricette/pollo_teriyaki/",
    "categoryId": "yakimono",
    "tags": [
      "pollo",
      "secondi"
    ]
  },
  {
    "docId": "ricette/aemono/potetosarada",
    "title": "Potetosarada",
    "description": "Ricetta della potetosarada, l'insalata di patate giapponese con cetriolo, carote, cipolla e maionese Kewpie: cremosa, perfetta per bento e contorni.",
    "permalink": "/ricette/potetosarada/",
    "categoryId": "aemono",
    "tags": [
      "contorni",
      "vegetarian",
      "kewpie",
      "mirin",
      "rice",
      "verdure",
      "yoshoku"
    ]
  },
  {
    "docId": "ricette/preparazioni_di_base/sushi_and_sashimi/fish_preparation",
    "title": "Prepare il pesce per sushi e sashimi",
    "description": "Come preparare in casa il pesce per sushi e sashimi: salmone e sgombro sotto sale, sciacquati, marinati nell'aceto di riso e congelati, passo passo.",
    "permalink": "/ricette/preparazione_pesce_sushi_sashimi/",
    "categoryId": "sushi_and_sashimi",
    "tags": []
  },
  {
    "docId": "ricette/shirumono/renkon_no_misoshiru",
    "title": "Renkon no Misoshiru",
    "description": "Zuppa di miso vegana con fette di radice di loto intagliate a teschio: la ricetta di Halloween spaventosamente facile, bella e buona.",
    "permalink": "/ricette/renkon_no_misoshiru/",
    "categoryId": "shirumono",
    "tags": [
      "vegan",
      "miso",
      "wakame",
      "halloween"
    ]
  },
  {
    "docId": "ricette/gohanmono/gohan",
    "title": "Riso giapponese in pentola",
    "description": "Come cuocere il riso giapponese in pentola sul fornello, senza cuociriso: la ricetta passo passo, con dosi di acqua e tempi per un risultato perfetto.",
    "permalink": "/ricette/riso-giapponese-in-pentola/",
    "categoryId": "gohanmono",
    "tags": [
      "rice",
      "vegan"
    ]
  },
  {
    "docId": "ricette/yakimono/teriyaki_salmon",
    "title": "Salmone Teriyaki",
    "description": "Ricetta del salmone teriyaki in padella: filetti glassati con salsa teriyaki fatta in casa, pronti in pochi minuti. Ingredienti, dosi e preparazione.",
    "permalink": "/ricette/salmone_teriyaki/",
    "categoryId": "yakimono",
    "tags": [
      "sake",
      "pesce",
      "secondi"
    ]
  },
  {
    "docId": "ricette/preparazioni_di_base/salse/okonomiyaki",
    "title": "Salsa Okonomiyaki",
    "description": "Ricetta della salsa okonomiyaki fatta in casa con ketchup, Worcestershire e salsa di ostriche: si prepara in pochi minuti, ingredienti e dosi precise.",
    "permalink": "/ricette/salsa_okonomiyaki/",
    "categoryId": "salse",
    "tags": [
      "rice"
    ]
  },
  {
    "docId": "ricette/preparazioni_di_base/salse/ponzu",
    "title": "Salsa Ponzu",
    "description": "Ricetta della salsa ponzu fatta in casa: fresca, sapida e agrumata, con yuzu o limone. Ingredienti, dosi e usi in cucina giapponese.",
    "permalink": "/ricette/salsa_ponzu/",
    "categoryId": "salse",
    "tags": [
      "mirin",
      "yuzu",
      "shoyu",
      "dashi"
    ]
  },
  {
    "docId": "ricette/preparazioni_di_base/salse/takoyaki",
    "title": "Salsa Takoyaki",
    "description": "Ricetta della salsa takoyaki fatta in casa con ketchup, salsa Worcestershire, mentsuyu e zucchero: densa e agrodolce, pronta in pochi minuti.",
    "permalink": "/ricette/salsa_takoyaki/",
    "categoryId": "salse",
    "tags": []
  },
  {
    "docId": "ricette/preparazioni_di_base/salse/tentsuyu",
    "title": "Salsa Tentsuyu",
    "description": "Ricetta della salsa tentsuyu, il condimento giapponese per il tempura a base di dashi, mirin e salsa di soia. Ingredienti, dosi e preparazione.",
    "permalink": "/ricette/tentsuyu/",
    "categoryId": "salse",
    "tags": [
      "daikon",
      "mirin"
    ]
  },
  {
    "docId": "ricette/preparazioni_di_base/salse/teriyaki",
    "title": "Salsa Teriyaki",
    "description": "Ricetta della salsa teriyaki fatta in casa con sake, mirin e salsa di soia: la glassa lucida giapponese per pollo, salmone e carne. Dosi e preparazione.",
    "permalink": "/ricette/salsa_teriyaki/",
    "categoryId": "salse",
    "tags": [
      "mirin",
      "potato_starch",
      "sake"
    ]
  },
  {
    "docId": "ricette/preparazioni_di_base/salse/tonkatsu",
    "title": "Salsa Tonkatsu",
    "description": "Ricetta della salsa tonkatsu fatta in casa con ketchup e salsa Worcestershire: la salsa agrodolce giapponese per accompagnare la cotoletta. Dosi e consigli.",
    "permalink": "/ricette/salsa_tonkatsu/",
    "categoryId": "salse",
    "tags": []
  },
  {
    "docId": "ricette/preparazioni_di_base/salse/yakisoba_sauce",
    "title": "Salsa Yakisoba",
    "description": "Ricetta della salsa yakisoba fatta in casa: agrodolce e umami, si prepara a freddo in pochi minuti. Ingredienti, dosi e consigli per i noodles saltati.",
    "permalink": "/ricette/salsa_yakisoba/",
    "categoryId": "salse",
    "tags": []
  },
  {
    "docId": "ricette/itamemono/shiitake_no_miso_itame",
    "title": "Shiitake no Miso Itame",
    "description": "Shiitake no Miso Itame: funghi shiitake freschi saltati velocemente in padella con olio all'aglio e mantecati fuori dal fuoco con una salsa a base di miso bianco, mirin e sake. Una ricetta vegana pronta in meno di due minuti.",
    "permalink": "/ricette/shiitake_no_miso_itame/",
    "categoryId": "itamemono",
    "tags": [
      "shiitake",
      "miso",
      "mirin",
      "sake",
      "vegan",
      "verdure",
      "contorni"
    ]
  },
  {
    "docId": "ricette/yakimono/shogayaki",
    "title": "Shogayaki",
    "description": "Ricetta dello shogayaki, le scaloppine di maiale allo zenzero giapponesi: veloci da preparare in padella, da servire con riso bianco e cavolo a julienne.",
    "permalink": "/ricette/shogayaki/",
    "categoryId": "yakimono",
    "tags": [
      "mirin",
      "potato_starch",
      "sake",
      "maiale",
      "secondi"
    ]
  },
  {
    "docId": "ricette/nomimono/shogayu",
    "title": "Shogayu",
    "description": "Ricetta dello shogayu, la bevanda calda giapponese con zenzero fresco grattugiato, amido di patate, miele e limone: ideale per scaldarsi in inverno.",
    "permalink": "/ricette/shogayu/",
    "categoryId": "nomimono",
    "tags": [
      "invernale",
      "tradizionale",
      "vegetarian"
    ]
  },
  {
    "docId": "ricette/gohanmono/soborodon",
    "title": "Soboro Don",
    "description": "Ricetta del soboro don, la ciotola di riso giapponese con pollo macinato allo zenzero, uova strapazzate e piselli: colorata, sfiziosa e ricca di proteine.",
    "permalink": "/ricette/soboro-don/",
    "categoryId": "gohanmono",
    "tags": [
      "beni_shoga",
      "mirin",
      "shoyu",
      "rice",
      "sake",
      "pollo",
      "uova",
      "primi"
    ]
  },
  {
    "docId": "ricette/menrui/somen_tororo_lime",
    "title": "Somen Freddi con Tororo e Lime",
    "description": "Una ricetta estiva freschissima e \"neba neba\", a base di somen ghiacciati, nagaimo grattugiato, tuorlo crudo e lime.",
    "permalink": "/ricette/somen-tororo-lime/",
    "categoryId": "menrui",
    "tags": [
      "somen",
      "tororo",
      "nagaimo",
      "ponzu",
      "primi"
    ]
  },
  {
    "docId": "ricette/mushimono/sudako_negi_vapore",
    "title": "Sudako con Negi al Vapore",
    "description": "Ricetta dei moscardini con negi al vapore, conditi con una salsa agrodolce di aceto, soia e pepe nero: un antipasto giapponese di mare semplice.",
    "permalink": "/ricette/sudako_negi_vapore/",
    "categoryId": "mushimono",
    "tags": [
      "negi",
      "shoyu",
      "pesce",
      "antipasti"
    ]
  },
  {
    "docId": "ricette/aemono/sunomono",
    "title": "Sunomono di Cetrioli e Wakame (con variante al Polpo)",
    "description": "Ricetta del sunomono, l'insalata giapponese di cetrioli e alga wakame condita con aceto per sushi, anche nella variante con polpo: fresca, leggera, estiva.",
    "permalink": "/ricette/sunomono/",
    "categoryId": "aemono",
    "tags": [
      "sesame_oil",
      "sesamo",
      "wakame",
      "estivo",
      "verdure",
      "antipasti",
      "contorni"
    ]
  },
  {
    "docId": "ricette/shirumono/supu_gyoza",
    "title": "Sūpu Gyōza",
    "description": "Ricetta dei sūpu gyōza, i gyoza cotti direttamente in un brodo di dashi, soia e mirin con cavolo cinese e carote: una zuppa calda e confortante.",
    "permalink": "/ricette/supu_gyoza/",
    "categoryId": "shirumono",
    "tags": [
      "dashi",
      "shoyu",
      "mirin",
      "invernale",
      "maiale",
      "chuka"
    ]
  },
  {
    "docId": "ricette/preparazioni_di_base/sushi_and_sashimi/sushi_vinegar",
    "title": "Sushisu",
    "description": "Ricetta del sushisu, il condimento per il riso del sushi: aceto di riso, zucchero, sale e un pezzetto di kombu lasciati riposare 24 ore in frigorifero.",
    "permalink": "/ricette/sushisu/",
    "categoryId": "sushi_and_sashimi",
    "tags": [
      "kombu",
      "vegan"
    ]
  },
  {
    "docId": "ricette/itamemono/takenoko_niku_miso",
    "title": "Takenoko e Niku Miso",
    "description": "Ricetta dei germogli di bambù saltati con carne trita, zenzero e glassa al miso: un secondo giapponese di primavera, ricco e saporito, da servire col riso.",
    "permalink": "/ricette/takenoko-niku-miso/",
    "categoryId": "itamemono",
    "tags": [
      "takenoko",
      "sesame_oil",
      "miso",
      "negi",
      "primaverile",
      "carne",
      "verdure",
      "secondi"
    ]
  },
  {
    "docId": "ricette/gohanmono/takenoko_gohan",
    "title": "Takenoko Gohan",
    "description": "Ricetta del takenoko gohan, il riso giapponese di primavera cotto con germogli di bambù, aburaage e dashi, profumato con le foglioline di kinome.",
    "permalink": "/ricette/takenoko_gohan/",
    "categoryId": "gohanmono",
    "tags": [
      "takenoko",
      "mirin",
      "rice",
      "shoyu",
      "primaverile",
      "verdure",
      "primi"
    ]
  },
  {
    "docId": "ricette/gohanmono/takenoko_to_aburaage_takikomi_gohan",
    "title": "Takenoko to Aburaage no Takikomi Gohan",
    "description": "Ricetta del takikomi gohan con germogli di bambù e aburaage (tofu fritto): riso cotto nel cuociriso con dashi, soia e mirin. Facile e primaverile.",
    "permalink": "/ricette/takenoko_to_aburaage_no_takikomi_gohan/",
    "categoryId": "gohanmono",
    "tags": [
      "takenoko",
      "rice",
      "shoyu",
      "mirin",
      "sake",
      "negi",
      "primaverile",
      "verdure",
      "primi"
    ]
  },
  {
    "docId": "ricette/gohanmono/takikomi_gohan",
    "title": "Takikomi Gohan",
    "description": "Ricetta del takikomi gohan, il riso giapponese cotto nel cuociriso insieme a pollo, shiitake, carote e dashi: un piatto svuotafrigo facile e saporito.",
    "permalink": "/ricette/takikomi_gohan/",
    "categoryId": "gohanmono",
    "tags": [
      "mirin",
      "rice",
      "shiitake",
      "primi"
    ]
  },
  {
    "docId": "ricette/menrui/tamago_ankake_udon",
    "title": "Tamago Ankake Udon",
    "description": "Ricetta dei tamago ankake udon: brodo addensato con fecola, uovo filante e zenzero. Una ciotola calda e confortante, ideale quando hai il raffreddore.",
    "permalink": "/ricette/tamago_ankake_udon/",
    "categoryId": "menrui",
    "tags": [
      "udon",
      "shoyu",
      "mirin",
      "dashi",
      "potato_starch",
      "negi",
      "uova",
      "primi"
    ]
  },
  {
    "docId": "ricette/menrui/tantanmen",
    "title": "Tantanmen",
    "description": "Ricetta del tantanmen, il ramen giapponese nato dal dandanmian del Sichuan: brodo cremoso al sesamo e latte di soia, maiale piccante e bok choy.",
    "permalink": "/ricette/tantanmen/",
    "categoryId": "menrui",
    "tags": [
      "ramen",
      "sesamo",
      "miso",
      "shoyu",
      "layu",
      "sake",
      "negi",
      "maiale",
      "chuka",
      "primi"
    ]
  },
  {
    "docId": "ricette/shirumono/tofu_and_eggs",
    "title": "Tofu in \"stracciatella\" con verdure",
    "description": "Ricetta della zuppa di tofu e uova in «stracciatella» con carote, shiitake e cipolline in dashi addensato: economica, sana, proteica e facile.",
    "permalink": "/ricette/zuppa_di_tofu_e_uova/",
    "categoryId": "shirumono",
    "tags": [
      "mirin",
      "potato_starch",
      "shiitake",
      "tofu",
      "uova"
    ]
  },
  {
    "docId": "ricette/menrui/tofu_remon_kurimu_somen",
    "title": "Tōfu remon kurīmu sōmen",
    "description": "Una ricetta vegana fresca e avvolgente, dove i classici somen giapponesi vengono serviti con una ricca crema fredda a base di tofu e limone.",
    "permalink": "/ricette/tofu-remon-kurimu-somen/",
    "categoryId": "menrui",
    "tags": [
      "tofu",
      "shoyu",
      "limone",
      "somen",
      "vegan",
      "primi"
    ]
  },
  {
    "docId": "ricette/menrui/tomato_to_tsuna_no_hiyashi_somen",
    "title": "Tomato to Tsuna no Hiyashi Somen",
    "description": "Una ricetta estiva semplicissima e velocissima, un mix perfetto tra i sapori mediterranei e la dispensa giapponese.",
    "permalink": "/ricette/tomato-tsuna-hiyashi-somen/",
    "categoryId": "menrui",
    "tags": [
      "somen",
      "tsuyu",
      "shiso",
      "kombu",
      "estivo",
      "primi"
    ]
  },
  {
    "docId": "ricette/shirumono/tonjiru",
    "title": "Tonjiru",
    "description": "Ricetta del tonjiru, la zuppa di miso giapponese con pancetta di maiale, daikon, carote, taro e konnyaku: un piatto unico invernale caldo e confortante.",
    "permalink": "/ricette/tonjiru/",
    "categoryId": "shirumono",
    "tags": [
      "daikon",
      "konnyaku",
      "miso",
      "sesame_oil",
      "sesamo",
      "invernale",
      "maiale"
    ]
  },
  {
    "docId": "ricette/menrui/tori_dashi_no_nyumen",
    "title": "Tori dashi no nyūmen",
    "description": "Ricetta del nyūmen, somen in un brodo caldo di ossa di pollo, zenzero e porro: la versione confortante e super economica di un classico giapponese.",
    "permalink": "/ricette/tori_dashi_no_nyumen/",
    "categoryId": "menrui",
    "tags": [
      "pollo",
      "primi"
    ]
  },
  {
    "docId": "ricette/shirumono/tori_negi_supu",
    "title": "Tori Negi Sūpu",
    "description": "Ricetta della zuppa di pollo giapponese con porro, zenzero e nira in brodo limpido di dashi e salsa di soia: calda, proteica e pronta in 15 minuti.",
    "permalink": "/ricette/tori_negi_supu/",
    "categoryId": "shirumono",
    "tags": [
      "pollo",
      "dashi",
      "shoyu",
      "mirin",
      "invernale"
    ]
  },
  {
    "docId": "ricette/menrui/tororo_natto_shiso_udon",
    "title": "Tororo Natto Shiso Udon",
    "description": "Una ricetta estiva veloce, nutriente e ricca di consistenze uniche grazie al contrasto tra il cremoso tororo e il natto.",
    "permalink": "/ricette/tororo-natto-shiso-udon/",
    "categoryId": "menrui",
    "tags": [
      "udon",
      "yamaimo",
      "natto",
      "shiso",
      "negi",
      "shoyu",
      "estivo",
      "primi"
    ]
  },
  {
    "docId": "ricette/menrui/udon_burro_e_shoyu",
    "title": "Udon con Burro e Salsa di Soia",
    "description": "Ricetta degli udon con burro e salsa di soia, katsuobushi e nori: il comfort food giapponese più semplice, l'equivalente del nostro burro e parmigiano.",
    "permalink": "/ricette/udon_burro_e_shoyu/",
    "categoryId": "menrui",
    "tags": [
      "udon",
      "katsuobushi",
      "kizami_nori",
      "nori",
      "primi"
    ]
  },
  {
    "docId": "ricette/menrui/udon_fatti_in_casa",
    "title": "Udon fatti in casa",
    "description": "Ricetta degli udon fatti in casa con farina, sale e acqua, impastati a mano: la base per ogni piatto di udon, in brodo, freddi, saltati o con la salsa.",
    "permalink": "/ricette/udon_fatti_in_casa/",
    "categoryId": "menrui",
    "tags": [
      "udon",
      "vegan",
      "primi"
    ]
  },
  {
    "docId": "ricette/yakimono/unagi-di-melanzane",
    "title": "Unagi di melanzane",
    "description": "La Melanzana che voleva essere un'Anguilla! Una ricetta vegana così buona che la sceglierebbe anche un onnivoro.",
    "permalink": "/ricette/unagi_di_melanzane/",
    "categoryId": "yakimono",
    "tags": [
      "vegan",
      "Semi di sesamo",
      "Cipolline verdi",
      "mirin",
      "potato_starch",
      "rice",
      "sake",
      "sesamo",
      "verdure",
      "secondi"
    ]
  },
  {
    "docId": "ricette/shirumono/wakatake",
    "title": "Wakatake",
    "description": "Ricetta della zuppa wakatake, con germogli di bambù e alga wakame in un brodo dashi leggero: una zuppa giapponese di primavera facile e velocissima.",
    "permalink": "/ricette/wakatake/",
    "categoryId": "shirumono",
    "tags": [
      "takenoko",
      "dashi",
      "wakame",
      "shoyu",
      "primaverile",
      "verdure"
    ]
  },
  {
    "docId": "ricette/okashi/warabi_mochi",
    "title": "Warabi Mochi",
    "description": "Ricetta del warabi mochi, il dolce estivo giapponese gelatinoso e quasi trasparente, fatto con fecola di patate e servito freddo con kinako e kuromitsu.",
    "permalink": "/ricette/warabi-mochi/",
    "categoryId": "okashi",
    "tags": [
      "wagashi",
      "potato_starch",
      "vegan",
      "dolci"
    ]
  },
  {
    "docId": "ricette/menrui/yaki_udon",
    "title": "Yaki Udon",
    "description": "Ricetta degli yaki udon, saltati in padella con maiale, cavolo, carote e salsa di soia e finiti con katsuobushi: un piatto unico economico e velocissimo.",
    "permalink": "/ricette/yaki-udon/",
    "categoryId": "menrui",
    "tags": [
      "shoyu",
      "mirin",
      "katsuobushi",
      "beni_shoga",
      "maiale",
      "primi"
    ]
  },
  {
    "docId": "ricette/menrui/yakisoba",
    "title": "Yakisoba",
    "description": "Ricetta degli yakisoba, i noodles saltati alla giapponese con la loro salsa agrodolce e umami: ingredienti, dosi e preparazione passo passo.",
    "permalink": "/ricette/yakisoba/",
    "categoryId": "menrui",
    "tags": [
      "aonori",
      "katsuobushi",
      "shiitake",
      "maiale",
      "primi"
    ]
  },
  {
    "docId": "ricette/yakimono/yakitori",
    "title": "Yakitori",
    "description": "Ricetta degli yakitori, gli spiedini di pollo grigliati dello street food giapponese: i tagli più usati, dalla coscia alla pelle, con sale o tare.",
    "permalink": "/ricette/yakitori/",
    "categoryId": "yakimono",
    "tags": [
      "pollo",
      "antipasti"
    ]
  },
  {
    "docId": "ricette/preparazioni_di_base/salse/yakitori",
    "title": "Yakitori Tare",
    "description": "Ricetta della salsa tare per yakitori a base di salsa di soia e mirin: la glassa dolce e sapida per spiedini di pollo, da preparare in casa.",
    "permalink": "/ricette/salsa_yakitori/",
    "categoryId": "salse",
    "tags": [
      "mirin",
      "sake"
    ]
  },
  {
    "docId": "ricette/aemono/yamitsuki_kyabesu",
    "title": "Yamitsuki Kyabesu",
    "description": "Ricetta della yamitsuki kyabesu, cavolo cappuccio crudo condito con olio di sesamo, sale e sesamo: un antipasto giapponese vegano che crea dipendenza.",
    "permalink": "/ricette/yamitsuki_kyabesu/",
    "categoryId": "aemono",
    "tags": [
      "vegan",
      "sesame_oil",
      "sesamo",
      "verdure",
      "antipasti"
    ]
  },
  {
    "docId": "ricette/yakimono/yurin_butakoma",
    "title": "Yurin Butakoma",
    "description": "Ricetta dello yurin butakoma: fettine di maiale passate nella fecola, saltate in padella e glassate con ponzu, soia, aglio e sake. Pronto in 5 minuti.",
    "permalink": "/ricette/yurin_butakoma/",
    "categoryId": "yakimono",
    "tags": [
      "shoyu",
      "sake",
      "potato_starch",
      "negi",
      "maiale",
      "chuka",
      "secondi"
    ]
  },
  {
    "docId": "ricette/menrui/zaru_soba",
    "title": "Zaru Soba",
    "description": "Ricetta degli zaru soba, spaghetti di grano saraceno freddi da intingere nella mentsuyu con nori, cipolline, wasabi e daikon: un classico estivo.",
    "permalink": "/ricette/zaru_soba/",
    "categoryId": "menrui",
    "tags": [
      "daikon",
      "kizami_nori",
      "nori",
      "estivo",
      "primi"
    ]
  },
  {
    "docId": "ricette/menrui/zaru_udon",
    "title": "Zaru Udon",
    "description": "Ricetta degli zaru udon, gli udon freddi serviti sul vassoio di bambù con salsa tsuyu, nori e wasabi: il primo piatto estivo giapponese più veloce.",
    "permalink": "/ricette/zaru-udon/",
    "categoryId": "menrui",
    "tags": [
      "udon",
      "estivo",
      "kizami_nori",
      "nori",
      "primi"
    ]
  },
  {
    "docId": "ricette/shirumono/zuppa_di_miso_e_funghi",
    "title": "Zuppa di Miso e Funghi Vegana",
    "description": "Ricetta della zuppa di miso vegana ai funghi, con shiitake secchi, enoki, alga kombu e miso rosso: calda, profonda di umami, perfetta per l'autunno.",
    "permalink": "/ricette/zuppa-miso-funghi-vegana/",
    "categoryId": "shirumono",
    "tags": [
      "vegan",
      "enoki",
      "kombu",
      "miso",
      "shiitake"
    ]
  },
  {
    "docId": "ricette/shirumono/vegan-misoshiru",
    "title": "Zuppa di Miso Vegana",
    "description": "Ricetta della zuppa di miso vegana con dashi vegetale, alga wakame, tofu e cipolline: il misoshiru senza pesce, facile e pronto in pochi minuti.",
    "permalink": "/ricette/zuppa_di_miso_vegana/",
    "categoryId": "shirumono",
    "tags": [
      "vegan",
      "miso",
      "wakame"
    ]
  }
];

/** Categorie in ordine di menu, da src/data/recipe-categories.json. */
export const RECIPE_CATEGORIES: RecipeCategory[] = [
  {
    "id": "gohanmono",
    "name": "Gohanmono",
    "kanji": "ご飯物",
    "label": "Riso"
  },
  {
    "id": "shirumono",
    "name": "Shirumono",
    "kanji": "汁物",
    "label": "Zuppe"
  },
  {
    "id": "yakimono",
    "name": "Yakimono",
    "kanji": "焼き物",
    "label": "Griglia"
  },
  {
    "id": "itamemono",
    "name": "Itamemono",
    "kanji": "炒め物",
    "label": "Saltati in padella"
  },
  {
    "id": "nimono",
    "name": "Nimono",
    "kanji": "煮物",
    "label": "Stufati"
  },
  {
    "id": "mushimono",
    "name": "Mushimono",
    "kanji": "蒸し物",
    "label": "Al vapore"
  },
  {
    "id": "agemono",
    "name": "Agemono",
    "kanji": "揚げ物",
    "label": "Fritti"
  },
  {
    "id": "aemono",
    "name": "Aemono",
    "kanji": "和え物",
    "label": "Piatti conditi"
  },
  {
    "id": "nabemono",
    "name": "Nabemono",
    "kanji": "鍋物",
    "label": "Nabe"
  },
  {
    "id": "menrui",
    "name": "Menrui",
    "kanji": "麺類",
    "label": "Noodles"
  },
  {
    "id": "tsukemono",
    "name": "Tsukemono",
    "kanji": "漬物",
    "label": "Marinati"
  },
  {
    "id": "okashi",
    "name": "Okashi",
    "kanji": "お菓子",
    "label": "Dolci"
  },
  {
    "id": "nomimono",
    "name": "Nomimono",
    "kanji": "飲み物",
    "label": "Bevande"
  },
  {
    "id": "brodi",
    "name": "Brodi",
    "kanji": "出汁",
    "label": "Brodi"
  },
  {
    "id": "salse",
    "name": "Salse",
    "kanji": "たれ",
    "label": "Salse"
  },
  {
    "id": "condimenti",
    "name": "Condimenti",
    "kanji": "調味料",
    "label": "Condimenti"
  },
  {
    "id": "sushi_and_sashimi",
    "name": "Sushi e sashimi",
    "kanji": "寿司・刺身",
    "label": "Sushi"
  }
];
