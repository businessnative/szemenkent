import type { Packaging } from "./products";

export interface Article {
  slug: string;
  title: string;
  lead: string;
  category: string;
  date: string;
  readingTime: string;
  image: string;
  imagePosition?: string;
  body: ({ type: "p"; text: string } | { type: "h"; text: string } | { type: "list"; items: string[] })[];
  /** Recepteknél: a webshopból rendelhető hozzávalók, egy gombbal kosárba tehetők. */
  ingredients?: { slug: string; amount: number; packaging: Packaging; used?: number }[];
  /** Hány adag lesz belőle – ebből számoljuk az adagárat. */
  portions?: number;
  /** Amit a recepthez még otthonról vagy a piacról kell hozzátenni. */
  extras?: string[];
  serves?: string;
}

export const articles: Article[] = [
  {
    slug: "husz-perces-voroslencse-dhal",
    title: "Húszperces vöröslencse-dhal",
    lead: "Egy lábas, húsz perc, négy adag. A hétköznap esti vacsora, amihez minden ott van a kamrában.",
    category: "Recept",
    date: "2026. november 3.",
    readingTime: "20 perc",
    serves: "4 adag",
    portions: 4,
    image: "/images/sets/recipe-dhal.jpg",
    imagePosition: "55% 60%",
    ingredients: [
      { slug: "voroslencse", amount: 250, packaging: "papir" },
      { slug: "basmati-rizs", amount: 300, packaging: "papir" },
      { slug: "olivaolaj", amount: 250, packaging: "uveg", used: 30 },
    ],
    extras: ["1 fej hagyma, 2 gerezd fokhagyma", "1 teáskanál kurkuma, 1 teáskanál római kömény", "1 konzervnyi paradicsom vagy 3 friss", "só, egy fél citrom leve"],
    body: [
      { type: "p", text: "A vöröslencsét nem kell áztatni, és mire a rizs megpárolódik, ez is elkészül. A gyerekek fűszer nélkül, csak egy kis vajjal is megeszik – a felnőtteknek mehet rá a chili." },
      { type: "h", text: "Elkészítés" },
      { type: "list", items: [
        "A rizst átöblítjük, és másfélszeres vízben, fedő alatt feltesszük párolódni.",
        "Két evőkanál olívaolajon megdinszteljük a hagymát, rádobjuk a fokhagymát és a fűszereket, fél percig pirítjuk.",
        "Hozzáadjuk az átmosott lencsét, a paradicsomot és 7 dl vizet. Közepes lángon 15 percig főzzük, amíg krémes nem lesz.",
        "Sózzuk, citromlével savanyítjuk, és a rizzsel tálaljuk.",
      ] },
      { type: "p", text: "Ami megmarad, másnap szendvicskrémnek is kiváló: hidegen megdermed, és kenhető lesz." },
    ],
  },
  {
    slug: "hazi-granola-egy-tepsiben",
    title: "Házi granola egy tepsiben",
    lead: "Fele annyiba kerül, mint a bolti, nincs benne pálmaolaj, és pontosan annyira édes, amennyire szeretnéd.",
    category: "Recept",
    date: "2026. október 20.",
    readingTime: "35 perc",
    serves: "kb. 12 adag",
    portions: 12,
    image: "/images/sets/recipe-granola.jpg",
    imagePosition: "40% center",
    ingredients: [
      { slug: "zabpehely", amount: 300, packaging: "papir" },
      { slug: "mandula", amount: 100, packaging: "papir" },
      { slug: "kesudio", amount: 100, packaging: "papir" },
      { slug: "aszalt-sargabarack", amount: 100, packaging: "papir" },
    ],
    extras: ["4 evőkanál méz vagy juharszirup", "3 evőkanál olaj", "egy csipet só, fahéj ízlés szerint"],
    body: [
      { type: "p", text: "A granola titka a türelem: alacsony hőfokon, ritkán kevergetve lesz ropogós. Egy tepsi két hétre elég reggeli, üvegben tárolva sokáig friss marad." },
      { type: "h", text: "Elkészítés" },
      { type: "list", items: [
        "A sütőt 160 °C-ra melegítjük. A magvakat durvára vágjuk.",
        "A zabot, a magvakat, a sót és a fahéjat összekeverjük, ráöntjük a mézzel elkevert olajat, és alaposan átforgatjuk.",
        "Sütőpapír nélküli, vékonyan kiolajozott tepsin elterítjük, 25 percig sütjük, félidőben egyszer megkeverjük.",
        "Amikor kihűlt, hozzáadjuk a felkockázott aszalt barackot, és üvegbe töltjük.",
      ] },
    ],
  },
  {
    slug: "selymes-hummusz-szaraz-csicseribol",
    title: "Selymes hummusz száraz csicseriből",
    lead: "Az áztatás az egyetlen, amire előre gondolni kell. Cserébe olyan krémes lesz, amilyet konzervből nem lehet.",
    category: "Recept",
    date: "2026. október 2.",
    readingTime: "15 perc + áztatás",
    serves: "6 adag",
    portions: 6,
    image: "/images/sets/recipe-hummusz.jpg",
    imagePosition: "58% 55%",
    ingredients: [
      { slug: "csicseriborso", amount: 250, packaging: "papir" },
      { slug: "olivaolaj", amount: 250, packaging: "uveg", used: 40 },
    ],
    extras: ["3 evőkanál tahini (szezámkrém)", "1 citrom leve, 1 gerezd fokhagyma", "só, őrölt római kömény", "fél teáskanál szódabikarbóna a főzővízbe"],
    body: [
      { type: "p", text: "A csicseriborsót este beáztatjuk, reggelre a duplájára nő. A főzővízbe tett szódabikarbónától a héja szétfő, ettől lesz a krém igazán sima." },
      { type: "h", text: "Elkészítés" },
      { type: "list", items: [
        "A beáztatott csicserit leszűrjük, friss vízben a szódabikarbónával 50–60 perc alatt egészen puhára főzzük.",
        "Még melegen turmixgépbe tesszük a tahinivel, a citromlével, a fokhagymával és a sóval.",
        "Annyi főzőlevet adunk hozzá, hogy selymes krémet kapjunk – ez általában 1–1,5 dl.",
        "Olívaolajjal meglocsolva, köménnyel megszórva tálaljuk.",
      ] },
      { type: "p", text: "A maradék főzőlé (aquafaba) habbá verhető: tojásfehérje helyett mehet habcsókba vagy majonézbe." },
    ],
  },
  {
    slug: "kamra-atallas-egy-hetvege-alatt",
    title: "Kamra-átállás egy hétvége alatt",
    lead: "Nem kell mindent kidobni és újrakezdeni. Elég egy polc, öt üveg és egy kis türelem.",
    category: "Otthon",
    date: "2026. október 28.",
    readingTime: "5 perc",
    image: "/images/editorial/journal-kamra.jpg",
    body: [
      {
        type: "p",
        text: "A csomagolásmentes kamra képe sokakat elriaszt: egyforma üvegek katonás sorban, kézzel írt címkék, sehol egy zacskó. A valóság ennél sokkal megengedőbb – és épp ettől működik. A cél nem a fotózható polc, hanem az, hogy lásd, mid van, és ne vegyél abból, ami már ott lapul a szekrény mélyén.",
      },
      { type: "h", text: "Először fogyaszd el, ami van" },
      {
        type: "p",
        text: "A legkevésbé környezetbarát lépés a meglévő készlet kidobása volna. Szedd elő, ami a polcon van, és írd össze: ebből lesz a következő két hét menüje. Ami közben kiürül, azt a helyére már kimérve hozod.",
      },
      { type: "h", text: "Üveget ne vegyél – gyűjts" },
      {
        type: "p",
        text: "A befőttes, a savanyúságos és a lekváros üveg tökéletes tároló. A címkét egy éjszaka áztatás és egy csepp olaj leviszi, a kupak szagát ecetes víz. Ha mégis egységes készletre vágysz, a boltban betétdíjas üveget is adunk, amit bármikor visszahozhatsz.",
      },
      { type: "h", text: "Öt alapanyaggal kezdd" },
      {
        type: "list",
        items: [
          "amiből hetente fogy: zab, rizs vagy tészta",
          "egy hüvelyes, amit szeretsz – a vöröslencse hálás első választás",
          "egy olajos mag a nassoláshoz",
          "a kávéd vagy a teád",
          "egy tisztítószer-alap, például mosószóda",
        ],
      },
      {
        type: "p",
        text: "Ha ez az öt üveg körforgásba került, a többi magától jön. Szemenként.",
      },
    ],
  },
  {
    slug: "harom-hozzavalo-tiszta-lakas",
    title: "Három hozzávaló, tiszta lakás",
    lead: "Ecet, mosószóda, citromsav. A legtöbb flakon a mosogató alatt ezt a hármat hígítja – drágán.",
    category: "Háztartás",
    date: "2026. október 9.",
    readingTime: "4 perc",
    image: "/images/editorial/journal-tisztitoszer.jpg",
    imagePosition: "60% 65%",
    body: [
      {
        type: "p",
        text: "Egy átlagos háztartásban tíz-tizenöt különböző tisztítószer sorakozik. A hatóanyaguk meglepően hasonló, a különbség jórészt az illat, a szín és a flakon formája. Három alapanyaggal a takarítás nagy része megoldható, és egyikhez sem kell új csomagolás.",
      },
      { type: "h", text: "Ecet – a vízkő ellen" },
      {
        type: "p",
        text: "Fele-fele arányban vízzel hígítva szórófejes üvegbe töltve csapra, csempére, tükörre jó. Ha zavar a szaga, áztass bele egy hétig citrushéjat. Márványra és mészkőre ne használd, mert megmarja.",
      },
      { type: "h", text: "Mosószóda – a zsír ellen" },
      {
        type: "p",
        text: "Egy evőkanál egy liter meleg vízben oldva a sütő, a tűzhely és a páraelszívó zsírját is viszi. Mosáshoz a mosószer mellé adagolva lágyítja a vizet, így kevesebb mosószer is elég.",
      },
      { type: "h", text: "Citromsav – ahol az ecet kevés" },
      {
        type: "p",
        text: "Vízforralóba, mosógépbe, kávéfőzőbe: egy-két evőkanál, forró víz, fél óra állás. Öblítő helyett is beválik, a ruha puha lesz tőle, illata pedig semmilyen – vagyis tiszta.",
      },
      {
        type: "p",
        text: "Mindhármat kimérve tartjuk a boltban és a webshopban is. Hozd a régi flakonodat: jó szolgálatot tesz még, csak mostantól te töltöd újra.",
      },
    ],
  },
  {
    slug: "piac-szatyorral-kezdoknek",
    title: "Piac, szatyorral – kezdőknek",
    lead: "Mit vigyél magaddal, mit kérj, és hogyan mondj nemet a zacskóra úgy, hogy senki ne sértődjön meg.",
    category: "Útközben",
    date: "2026. szeptember 17.",
    readingTime: "3 perc",
    image: "/images/editorial/journal-piac.jpg",
    imagePosition: "60% center",
    body: [
      {
        type: "p",
        text: "A piac a csomagolásmentes vásárlás eredeti formája: a paradicsom ládában érkezik, a tojást tartóban adják, a túrót kimérik. Csak az utóbbi évtizedekben került mindenre egy vékony zacskó. Visszaszokni könnyebb, mint gondolnád.",
      },
      { type: "h", text: "A felszerelés" },
      {
        type: "list",
        items: [
          "egy nagy vászontáska a nehezebb zöldségeknek",
          "egy hálós szatyor a gyümölcsnek, ami szellőzni szeret",
          "két-három kis vászonzsák az apróbb dolgoknak",
          "egy tojástartó és egy doboz a tejtermékhez",
        ],
      },
      { type: "h", text: "A mondat" },
      {
        type: "p",
        text: "„Köszönöm, zacskó nélkül kérem, van nálam szatyor.” Ennyi. Az árusok többsége örül neki – a zacskó nekik is pénzbe kerül. Aki pedig rendszeresen lát, harmadik alkalomra már kérdezés nélkül a szatyrodba méri a krumplit.",
      },
      {
        type: "p",
        text: "És ha egyszer otthon marad a szatyor? Semmi baj. Nem a tökéletes bevásárlás számít, hanem a szokás, ami lassan kialakul.",
      },
    ],
  },
];

export function getArticle(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}
