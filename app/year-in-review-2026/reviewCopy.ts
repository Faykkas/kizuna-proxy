// Textes de la rétrospective 2026 (/year-in-review-2026), en 12 langues. Les chiffres viennent des vraies commandes
// (lib/yearReview.ts) : {month} et {n} sont remplacés par le mois le plus chargé et son nombre de commandes.

type Step = { when: string; title: string; text: string };
export type ReviewCopy = {
  crumb: string;
  title: string;
  titleEm: string;
  lead: string;
  stats: { orders: string; customers: string; returning: string; shipped: string; countries: string };
  timelineTitle: string;
  timeline: [Step, Step, Step, Step, Step];
  categoriesTitle: string;
  categories: { marketplaces: string; events: string; fashion: string; cards: string; sneakers: string; anime: string };
  countriesTitle: string;
  countriesText: string;
  thanksTitle: string;
  thanksText: string;
  nextTitle: string;
  nextText: string;
  ctaRequest: string;
  ctaHolidays: string;
  months: string[];
  monthsShort: string[];
};

export const REVIEW_COPY: Record<string, ReviewCopy> = {
  en: {
    crumb: "2026 in review", title: "Kizuna Proxy:", titleEm: "our 2026",
    lead: "Our first year buying in Japan for you. Here is what we did together, in real numbers.",
    stats: { orders: "orders", customers: "customers", returning: "came back for more", shipped: "parcels shipped", countries: "countries delivered" },
    timelineTitle: "The year, step by step",
    timeline: [
      { when: "March 2026", title: "The first orders", text: "Kizuna Proxy starts buying in Tokyo for customers around the world." },
      { when: "Spring & summer", title: "Word gets around", text: "Mercari finds, events and in-store reservations: more requests every month, often from people recommended by other customers." },
      { when: "{month}", title: "Our busiest month", text: "{n} orders in a single month: the record of the year." },
      { when: "November 2026", title: "A brand-new website", text: "12 languages, a ready-to-ship shop, a total price calculator, shipping estimates, buying guides and coupons." },
      { when: "December 2026", title: "Our first winter break", text: "Kizuna rests from December 11 to January 6. Emails and online orders continue." },
    ],
    categoriesTitle: "What you asked us for most",
    categories: { marketplaces: "Mercari & Japanese marketplaces", events: "Events & in-store reservations", fashion: "Fashion & designer bags", cards: "Pokémon & trading cards", sneakers: "Sneakers", anime: "Anime, games & figures" },
    countriesTitle: "Where your parcels went", countriesText: "Our most frequent destinations this year.",
    thanksTitle: "Thank you", thanksText: "To everyone who trusted us with their order, left a review or recommended us: thank you. Every parcel that leaves Tokyo is a small piece of Japan we are happy to share with you.",
    nextTitle: "See you in 2027", nextText: "Online orders continue during the holidays, and in-store or event orders can already be booked for January or later.",
    ctaRequest: "Book an order", ctaHolidays: "Holiday details",
    months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
    monthsShort: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  },
  fr: {
    crumb: "Rétrospective 2026", title: "Kizuna Proxy :", titleEm: "notre année 2026",
    lead: "Notre première année à acheter au Japon pour vous. Voici ce que nous avons fait ensemble, en vrais chiffres.",
    stats: { orders: "commandes", customers: "clients", returning: "sont revenus commander", shipped: "colis expédiés", countries: "pays livrés" },
    timelineTitle: "L'année, étape par étape",
    timeline: [
      { when: "Mars 2026", title: "Les premières commandes", text: "Kizuna Proxy commence à acheter à Tokyo pour des clients du monde entier." },
      { when: "Printemps et été", title: "Le bouche-à-oreille", text: "Trouvailles Mercari, événements et réservations en boutique : de plus en plus de demandes chaque mois, souvent de personnes recommandées par d'autres clients." },
      { when: "{month}", title: "Notre mois le plus chargé", text: "{n} commandes en un seul mois : le record de l'année." },
      { when: "Novembre 2026", title: "Un tout nouveau site", text: "12 langues, une boutique prête à expédier, un calculateur de prix total, des estimations de livraison, des guides d'achat et des coupons." },
      { when: "Décembre 2026", title: "Nos premières vacances d'hiver", text: "Kizuna se repose du 11 décembre au 6 janvier. Les emails et les commandes en ligne continuent." },
    ],
    categoriesTitle: "Ce que vous nous avez le plus demandé",
    categories: { marketplaces: "Mercari et marketplaces japonaises", events: "Événements et réservations en boutique", fashion: "Mode et sacs de créateurs", cards: "Pokémon et cartes à collectionner", sneakers: "Baskets", anime: "Anime, jeux et figurines" },
    countriesTitle: "Où sont partis vos colis", countriesText: "Nos destinations les plus fréquentes cette année.",
    thanksTitle: "Merci", thanksText: "À toutes celles et ceux qui nous ont confié une commande, laissé un avis ou recommandés : merci. Chaque colis qui quitte Tokyo, c'est un petit morceau du Japon que nous sommes heureux de partager avec vous.",
    nextTitle: "Rendez-vous en 2027", nextText: "Les commandes en ligne continuent pendant les vacances, et les commandes en boutique ou en événement peuvent déjà être réservées pour janvier ou plus tard.",
    ctaRequest: "Réserver une commande", ctaHolidays: "Détails des vacances",
    months: ["Janvier", "Février", "Mars", "Avril", "Mai", "Juin", "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"],
    monthsShort: ["Janv", "Févr", "Mars", "Avr", "Mai", "Juin", "Juil", "Août", "Sept", "Oct", "Nov", "Déc"],
  },
  ja: {
    crumb: "2026年の振り返り", title: "Kizuna Proxy：", titleEm: "2026年の歩み",
    lead: "日本での代行購入を始めて最初の1年。皆さまと一緒に歩んだ1年を、実際の数字で振り返ります。",
    stats: { orders: "件のご注文", customers: "人のお客様", returning: "人がリピート", shipped: "個の荷物を発送", countries: "か国にお届け" },
    timelineTitle: "1年のあゆみ",
    timeline: [
      { when: "2026年3月", title: "最初のご注文", text: "Kizuna Proxyが東京から世界中のお客様のための代行購入を始めました。" },
      { when: "春〜夏", title: "口コミで広がる", text: "メルカリの掘り出し物、イベント、店舗での予約購入。お客様のご紹介もあり、ご依頼は毎月増えていきました。" },
      { when: "{month}", title: "いちばん忙しかった月", text: "1か月で{n}件のご注文。今年の最高記録です。" },
      { when: "2026年11月", title: "新しいウェブサイト", text: "12か国語対応、すぐに発送できるショップ、合計金額の計算ツール、送料の目安、購入ガイド、クーポン。" },
      { when: "2026年12月", title: "はじめての冬休み", text: "12月11日〜1月6日までお休みをいただきます。メールとオンライン注文は継続します。" },
    ],
    categoriesTitle: "ご依頼の多かったもの",
    categories: { marketplaces: "メルカリなど日本のフリマ・オークション", events: "イベント・店舗での予約購入", fashion: "ファッション・ブランドバッグ", cards: "ポケモン・トレーディングカード", sneakers: "スニーカー", anime: "アニメ・ゲーム・フィギュア" },
    countriesTitle: "荷物のお届け先", countriesText: "今年いちばん多かったお届け先です。",
    thanksTitle: "ありがとうございました", thanksText: "ご注文をお任せくださった皆さま、レビューを書いてくださった皆さま、ご紹介くださった皆さま、本当にありがとうございました。東京から送り出す荷物は、皆さまと分かち合える日本の小さなかけらです。",
    nextTitle: "2027年もよろしくお願いします", nextText: "お休み中もオンライン注文は継続し、店舗・イベントでの購入は1月以降の分を今からご予約いただけます。",
    ctaRequest: "注文を予約する", ctaHolidays: "冬休みのご案内",
    months: ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"],
    monthsShort: ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"],
  },
  es: {
    crumb: "2026 en resumen", title: "Kizuna Proxy:", titleEm: "nuestro 2026",
    lead: "Nuestro primer año comprando en Japón para ti. Esto es lo que hicimos juntos, con números reales.",
    stats: { orders: "pedidos", customers: "clientes", returning: "volvieron a pedir", shipped: "paquetes enviados", countries: "países entregados" },
    timelineTitle: "El año, paso a paso",
    timeline: [
      { when: "Marzo 2026", title: "Los primeros pedidos", text: "Kizuna Proxy empieza a comprar en Tokio para clientes de todo el mundo." },
      { when: "Primavera y verano", title: "El boca a boca", text: "Hallazgos en Mercari, eventos y reservas en tienda: cada mes más solicitudes, a menudo de personas recomendadas por otros clientes." },
      { when: "{month}", title: "Nuestro mes con más trabajo", text: "{n} pedidos en un solo mes: el récord del año." },
      { when: "Noviembre 2026", title: "Una web totalmente nueva", text: "12 idiomas, una tienda lista para enviar, un calculador de precio total, estimaciones de envío, guías de compra y cupones." },
      { when: "Diciembre 2026", title: "Nuestras primeras vacaciones de invierno", text: "Kizuna descansa del 11 de diciembre al 6 de enero. Los emails y los pedidos online continúan." },
    ],
    categoriesTitle: "Lo que más nos pediste",
    categories: { marketplaces: "Mercari y marketplaces japoneses", events: "Eventos y reservas en tienda", fashion: "Moda y bolsos de diseño", cards: "Pokémon y cartas coleccionables", sneakers: "Zapatillas", anime: "Anime, juegos y figuras" },
    countriesTitle: "Adónde fueron tus paquetes", countriesText: "Nuestros destinos más frecuentes este año.",
    thanksTitle: "Gracias", thanksText: "A todas las personas que nos confiaron su pedido, dejaron una reseña o nos recomendaron: gracias. Cada paquete que sale de Tokio es un pedacito de Japón que nos alegra compartir contigo.",
    nextTitle: "Nos vemos en 2027", nextText: "Los pedidos online continúan durante las vacaciones, y los pedidos en tienda o en eventos ya se pueden reservar para enero o más adelante.",
    ctaRequest: "Reservar un pedido", ctaHolidays: "Detalles de las vacaciones",
    months: ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"],
    monthsShort: ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"],
  },
  it: {
    crumb: "Il nostro 2026", title: "Kizuna Proxy:", titleEm: "il nostro 2026",
    lead: "Il nostro primo anno di acquisti in Giappone per te. Ecco cosa abbiamo fatto insieme, con numeri reali.",
    stats: { orders: "ordini", customers: "clienti", returning: "sono tornati a ordinare", shipped: "pacchi spediti", countries: "paesi raggiunti" },
    timelineTitle: "L'anno, passo dopo passo",
    timeline: [
      { when: "Marzo 2026", title: "I primi ordini", text: "Kizuna Proxy inizia ad acquistare a Tokyo per clienti di tutto il mondo." },
      { when: "Primavera ed estate", title: "Il passaparola", text: "Trovate su Mercari, eventi e prenotazioni in negozio: ogni mese più richieste, spesso da persone consigliate da altri clienti." },
      { when: "{month}", title: "Il nostro mese più intenso", text: "{n} ordini in un solo mese: il record dell'anno." },
      { when: "Novembre 2026", title: "Un sito tutto nuovo", text: "12 lingue, uno shop pronto per la spedizione, un calcolatore del prezzo totale, stime di spedizione, guide all'acquisto e coupon." },
      { when: "Dicembre 2026", title: "La nostra prima pausa invernale", text: "Kizuna si riposa dall'11 dicembre al 6 gennaio. Email e ordini online continuano." },
    ],
    categoriesTitle: "Cosa ci avete chiesto di più",
    categories: { marketplaces: "Mercari e marketplace giapponesi", events: "Eventi e prenotazioni in negozio", fashion: "Moda e borse firmate", cards: "Pokémon e carte collezionabili", sneakers: "Sneakers", anime: "Anime, giochi e figure" },
    countriesTitle: "Dove sono andati i vostri pacchi", countriesText: "Le nostre destinazioni più frequenti quest'anno.",
    thanksTitle: "Grazie", thanksText: "A tutti quelli che ci hanno affidato un ordine, lasciato una recensione o ci hanno consigliato: grazie. Ogni pacco che lascia Tokyo è un pezzetto di Giappone che siamo felici di condividere con voi.",
    nextTitle: "Ci vediamo nel 2027", nextText: "Gli ordini online continuano durante le vacanze, e gli ordini in negozio o agli eventi si possono già prenotare per gennaio o più avanti.",
    ctaRequest: "Prenota un ordine", ctaHolidays: "Dettagli delle vacanze",
    months: ["Gennaio", "Febbraio", "Marzo", "Aprile", "Maggio", "Giugno", "Luglio", "Agosto", "Settembre", "Ottobre", "Novembre", "Dicembre"],
    monthsShort: ["Gen", "Feb", "Mar", "Apr", "Mag", "Giu", "Lug", "Ago", "Set", "Ott", "Nov", "Dic"],
  },
  de: {
    crumb: "Unser Jahr 2026", title: "Kizuna Proxy:", titleEm: "unser 2026",
    lead: "Unser erstes Jahr, in dem wir in Japan für dich einkaufen. Das haben wir gemeinsam geschafft, in echten Zahlen.",
    stats: { orders: "Bestellungen", customers: "Kunden", returning: "haben wieder bestellt", shipped: "Pakete verschickt", countries: "Länder beliefert" },
    timelineTitle: "Das Jahr, Schritt für Schritt",
    timeline: [
      { when: "März 2026", title: "Die ersten Bestellungen", text: "Kizuna Proxy beginnt, in Tokio für Kunden auf der ganzen Welt einzukaufen." },
      { when: "Frühling & Sommer", title: "Es spricht sich herum", text: "Mercari-Funde, Events und Ladenreservierungen: jeden Monat mehr Anfragen, oft von Leuten, die andere Kunden empfohlen haben." },
      { when: "{month}", title: "Unser stärkster Monat", text: "{n} Bestellungen in einem einzigen Monat: der Rekord des Jahres." },
      { when: "November 2026", title: "Eine ganz neue Website", text: "12 Sprachen, ein Shop mit versandbereiten Artikeln, ein Gesamtpreisrechner, Versandschätzungen, Einkaufsratgeber und Gutscheine." },
      { when: "Dezember 2026", title: "Unsere erste Winterpause", text: "Kizuna ruht vom 11. Dezember bis 6. Januar. E-Mails und Online-Bestellungen laufen weiter." },
    ],
    categoriesTitle: "Was ihr am häufigsten angefragt habt",
    categories: { marketplaces: "Mercari & japanische Marktplätze", events: "Events & Ladenreservierungen", fashion: "Mode & Designertaschen", cards: "Pokémon & Sammelkarten", sneakers: "Sneaker", anime: "Anime, Games & Figuren" },
    countriesTitle: "Wohin eure Pakete gingen", countriesText: "Unsere häufigsten Ziele in diesem Jahr.",
    thanksTitle: "Danke", thanksText: "An alle, die uns eine Bestellung anvertraut, eine Bewertung geschrieben oder uns empfohlen haben: danke. Jedes Paket, das Tokio verlässt, ist ein kleines Stück Japan, das wir gern mit euch teilen.",
    nextTitle: "Bis 2027", nextText: "Online-Bestellungen laufen im Urlaub weiter, und Laden- oder Event-Bestellungen kannst du schon jetzt für Januar oder später reservieren.",
    ctaRequest: "Bestellung reservieren", ctaHolidays: "Details zum Urlaub",
    months: ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"],
    monthsShort: ["Jan", "Feb", "Mär", "Apr", "Mai", "Jun", "Jul", "Aug", "Sep", "Okt", "Nov", "Dez"],
  },
  ko: {
    crumb: "2026년 돌아보기", title: "Kizuna Proxy:", titleEm: "우리의 2026년",
    lead: "일본에서 구매대행을 시작한 첫해. 여러분과 함께한 한 해를 실제 숫자로 돌아봅니다.",
    stats: { orders: "건의 주문", customers: "명의 고객", returning: "명이 재주문", shipped: "개의 소포 발송", countries: "개국으로 배송" },
    timelineTitle: "한 해의 발자취",
    timeline: [
      { when: "2026년 3월", title: "첫 주문", text: "Kizuna Proxy가 도쿄에서 전 세계 고객을 위한 구매대행을 시작했습니다." },
      { when: "봄 · 여름", title: "입소문", text: "메루카리 득템, 이벤트, 매장 예약 구매. 다른 고객의 추천으로 매달 요청이 늘어났습니다." },
      { when: "{month}", title: "가장 바빴던 달", text: "한 달에 {n}건의 주문. 올해 최고 기록입니다." },
      { when: "2026년 11월", title: "완전히 새로운 웹사이트", text: "12개 언어, 바로 발송 가능한 샵, 총액 계산기, 배송비 예상, 구매 가이드, 쿠폰." },
      { when: "2026년 12월", title: "첫 겨울 휴가", text: "12월 11일부터 1월 6일까지 쉽니다. 이메일과 온라인 주문은 계속됩니다." },
    ],
    categoriesTitle: "가장 많이 요청하신 것",
    categories: { marketplaces: "메루카리 등 일본 중고 마켓", events: "이벤트 · 매장 예약 구매", fashion: "패션 · 명품 가방", cards: "포켓몬 · 트레이딩 카드", sneakers: "스니커즈", anime: "애니메이션 · 게임 · 피규어" },
    countriesTitle: "소포가 향한 곳", countriesText: "올해 가장 많이 배송한 나라들입니다.",
    thanksTitle: "감사합니다", thanksText: "주문을 맡겨 주신 분, 리뷰를 남겨 주신 분, 추천해 주신 모든 분께 감사드립니다. 도쿄를 떠나는 소포 하나하나가 여러분과 나누는 작은 일본입니다.",
    nextTitle: "2027년에 만나요", nextText: "휴가 중에도 온라인 주문은 계속되며, 매장·이벤트 구매는 1월 이후로 지금 예약하실 수 있습니다.",
    ctaRequest: "주문 예약하기", ctaHolidays: "휴가 안내",
    months: ["1월", "2월", "3월", "4월", "5월", "6월", "7월", "8월", "9월", "10월", "11월", "12월"],
    monthsShort: ["1월", "2월", "3월", "4월", "5월", "6월", "7월", "8월", "9월", "10월", "11월", "12월"],
  },
  zh: {
    crumb: "2026年回顾", title: "Kizuna Proxy：", titleEm: "我们的2026年",
    lead: "我们在日本为你代购的第一年。用真实的数字，回顾我们一起走过的这一年。",
    stats: { orders: "笔订单", customers: "位顾客", returning: "位回头客", shipped: "个包裹已发出", countries: "个国家和地区" },
    timelineTitle: "这一年，一步一步",
    timeline: [
      { when: "2026年3月", title: "第一批订单", text: "Kizuna Proxy 开始在东京为世界各地的顾客代购。" },
      { when: "春天和夏天", title: "口碑相传", text: "Mercari 淘货、活动和实体店预约代购：在老顾客的推荐下，每个月的需求都在增加。" },
      { when: "{month}", title: "最忙的一个月", text: "一个月 {n} 笔订单：全年最高纪录。" },
      { when: "2026年11月", title: "全新的网站", text: "12种语言、现货商店、总价计算器、运费估算、购物指南和优惠券。" },
      { when: "2026年12月", title: "第一个冬季假期", text: "Kizuna 于12月11日至1月6日休息。邮件和网上订单照常进行。" },
    ],
    categoriesTitle: "大家最常委托我们买的",
    categories: { marketplaces: "Mercari 等日本二手平台", events: "活动和实体店预约代购", fashion: "时尚和名牌包", cards: "宝可梦和集换式卡牌", sneakers: "运动鞋", anime: "动漫、游戏和手办" },
    countriesTitle: "包裹都寄去了哪里", countriesText: "今年最常寄往的国家和地区。",
    thanksTitle: "谢谢你们", thanksText: "感谢每一位把订单交给我们、留下评价或推荐我们的朋友。每一个从东京寄出的包裹，都是我们乐于与你分享的一小块日本。",
    nextTitle: "2027年见", nextText: "假期期间网上订单照常进行，实体店或活动代购现在即可预约1月或之后的日期。",
    ctaRequest: "预约订单", ctaHolidays: "假期详情",
    months: ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"],
    monthsShort: ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"],
  },
  pt: {
    crumb: "Retrospectiva 2026", title: "Kizuna Proxy:", titleEm: "nosso 2026",
    lead: "Nosso primeiro ano comprando no Japão para você. Veja o que fizemos juntos, em números reais.",
    stats: { orders: "pedidos", customers: "clientes", returning: "voltaram a pedir", shipped: "pacotes enviados", countries: "países atendidos" },
    timelineTitle: "O ano, passo a passo",
    timeline: [
      { when: "Março 2026", title: "Os primeiros pedidos", text: "A Kizuna Proxy começa a comprar em Tóquio para clientes do mundo todo." },
      { when: "Primavera e verão", title: "O boca a boca", text: "Achados no Mercari, eventos e reservas em loja: mais pedidos a cada mês, muitas vezes de pessoas indicadas por outros clientes." },
      { when: "{month}", title: "Nosso mês mais movimentado", text: "{n} pedidos em um único mês: o recorde do ano." },
      { when: "Novembro 2026", title: "Um site totalmente novo", text: "12 idiomas, uma loja pronta para envio, uma calculadora de preço total, estimativas de frete, guias de compra e cupons." },
      { when: "Dezembro 2026", title: "Nossas primeiras férias de inverno", text: "A Kizuna descansa de 11 de dezembro a 6 de janeiro. E-mails e pedidos online continuam." },
    ],
    categoriesTitle: "O que vocês mais pediram",
    categories: { marketplaces: "Mercari e marketplaces japoneses", events: "Eventos e reservas em loja", fashion: "Moda e bolsas de grife", cards: "Pokémon e cartas colecionáveis", sneakers: "Tênis", anime: "Anime, games e figures" },
    countriesTitle: "Para onde foram seus pacotes", countriesText: "Nossos destinos mais frequentes este ano.",
    thanksTitle: "Obrigado", thanksText: "A todos que nos confiaram um pedido, deixaram uma avaliação ou nos indicaram: obrigado. Cada pacote que sai de Tóquio é um pedacinho do Japão que temos alegria em compartilhar com você.",
    nextTitle: "Até 2027", nextText: "Os pedidos online continuam durante as férias, e pedidos em loja ou em eventos já podem ser reservados para janeiro ou depois.",
    ctaRequest: "Reservar um pedido", ctaHolidays: "Detalhes das férias",
    months: ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"],
    monthsShort: ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"],
  },
  id: {
    crumb: "Kilas balik 2026", title: "Kizuna Proxy:", titleEm: "2026 kami",
    lead: "Tahun pertama kami berbelanja di Jepang untuk Anda. Inilah yang kita lakukan bersama, dengan angka nyata.",
    stats: { orders: "pesanan", customers: "pelanggan", returning: "kembali memesan", shipped: "paket dikirim", countries: "negara tujuan" },
    timelineTitle: "Setahun, langkah demi langkah",
    timeline: [
      { when: "Maret 2026", title: "Pesanan pertama", text: "Kizuna Proxy mulai berbelanja di Tokyo untuk pelanggan di seluruh dunia." },
      { when: "Musim semi & panas", title: "Dari mulut ke mulut", text: "Temuan di Mercari, acara, dan reservasi di toko: permintaan bertambah setiap bulan, sering dari orang yang direkomendasikan pelanggan lain." },
      { when: "{month}", title: "Bulan tersibuk kami", text: "{n} pesanan dalam satu bulan: rekor tahun ini." },
      { when: "November 2026", title: "Situs web yang benar-benar baru", text: "12 bahasa, toko barang siap kirim, kalkulator harga total, perkiraan ongkir, panduan belanja, dan kupon." },
      { when: "Desember 2026", title: "Libur musim dingin pertama kami", text: "Kizuna libur dari 11 Desember sampai 6 Januari. Email dan pesanan online tetap jalan." },
    ],
    categoriesTitle: "Yang paling sering Anda minta",
    categories: { marketplaces: "Mercari & marketplace Jepang", events: "Acara & reservasi di toko", fashion: "Fashion & tas desainer", cards: "Pokémon & kartu koleksi", sneakers: "Sneakers", anime: "Anime, game & figur" },
    countriesTitle: "Ke mana paket Anda pergi", countriesText: "Tujuan kami yang paling sering tahun ini.",
    thanksTitle: "Terima kasih", thanksText: "Untuk semua yang mempercayakan pesanannya, menulis ulasan, atau merekomendasikan kami: terima kasih. Setiap paket yang meninggalkan Tokyo adalah sepotong kecil Jepang yang senang kami bagikan kepada Anda.",
    nextTitle: "Sampai jumpa di 2027", nextText: "Pesanan online tetap jalan selama libur, dan pesanan di toko atau acara sudah bisa dipesan untuk Januari atau setelahnya.",
    ctaRequest: "Pesan sekarang", ctaHolidays: "Detail libur",
    months: ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"],
    monthsShort: ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"],
  },
  vi: {
    crumb: "Nhìn lại năm 2026", title: "Kizuna Proxy:", titleEm: "năm 2026 của chúng tôi",
    lead: "Năm đầu tiên chúng tôi mua hộ tại Nhật cho bạn. Đây là những gì chúng ta đã cùng nhau làm được, bằng con số thật.",
    stats: { orders: "đơn hàng", customers: "khách hàng", returning: "khách quay lại", shipped: "kiện hàng đã gửi", countries: "quốc gia nhận hàng" },
    timelineTitle: "Một năm, từng bước",
    timeline: [
      { when: "Tháng 3/2026", title: "Những đơn hàng đầu tiên", text: "Kizuna Proxy bắt đầu mua hộ tại Tokyo cho khách hàng khắp thế giới." },
      { when: "Mùa xuân & mùa hè", title: "Truyền miệng", text: "Săn hàng Mercari, sự kiện và đặt trước tại cửa hàng: mỗi tháng thêm nhiều yêu cầu, thường từ người được khách khác giới thiệu." },
      { when: "{month}", title: "Tháng bận rộn nhất", text: "{n} đơn hàng trong một tháng: kỷ lục của năm." },
      { when: "Tháng 11/2026", title: "Website hoàn toàn mới", text: "12 ngôn ngữ, cửa hàng hàng có sẵn, công cụ tính tổng giá, ước tính phí gửi, hướng dẫn mua hàng và mã giảm giá." },
      { when: "Tháng 12/2026", title: "Kỳ nghỉ đông đầu tiên", text: "Kizuna nghỉ từ 11/12 đến 6/1. Email và đơn online vẫn tiếp tục." },
    ],
    categoriesTitle: "Những gì bạn nhờ mua nhiều nhất",
    categories: { marketplaces: "Mercari & chợ online Nhật Bản", events: "Sự kiện & đặt trước tại cửa hàng", fashion: "Thời trang & túi hàng hiệu", cards: "Pokémon & thẻ sưu tầm", sneakers: "Giày sneaker", anime: "Anime, game & mô hình" },
    countriesTitle: "Kiện hàng của bạn đã đi đâu", countriesText: "Những điểm đến thường xuyên nhất năm nay.",
    thanksTitle: "Cảm ơn bạn", thanksText: "Cảm ơn tất cả những ai đã tin tưởng giao đơn, để lại đánh giá hoặc giới thiệu chúng tôi. Mỗi kiện hàng rời Tokyo là một mảnh nhỏ của Nhật Bản mà chúng tôi vui được chia sẻ cùng bạn.",
    nextTitle: "Hẹn gặp lại năm 2027", nextText: "Đơn online vẫn tiếp tục trong kỳ nghỉ, và đơn tại cửa hàng hoặc sự kiện đã có thể đặt trước cho tháng 1 hoặc sau đó.",
    ctaRequest: "Đặt trước đơn hàng", ctaHolidays: "Chi tiết kỳ nghỉ",
    months: ["Tháng 1", "Tháng 2", "Tháng 3", "Tháng 4", "Tháng 5", "Tháng 6", "Tháng 7", "Tháng 8", "Tháng 9", "Tháng 10", "Tháng 11", "Tháng 12"],
    monthsShort: ["T1", "T2", "T3", "T4", "T5", "T6", "T7", "T8", "T9", "T10", "T11", "T12"],
  },
  nl: {
    crumb: "2026 in vogelvlucht", title: "Kizuna Proxy:", titleEm: "ons 2026",
    lead: "Ons eerste jaar waarin we in Japan voor je kopen. Dit hebben we samen gedaan, in echte cijfers.",
    stats: { orders: "bestellingen", customers: "klanten", returning: "kwamen terug", shipped: "pakketten verzonden", countries: "landen beleverd" },
    timelineTitle: "Het jaar, stap voor stap",
    timeline: [
      { when: "Maart 2026", title: "De eerste bestellingen", text: "Kizuna Proxy begint in Tokio te kopen voor klanten over de hele wereld." },
      { when: "Lente & zomer", title: "Het spreekt zich rond", text: "Mercari-vondsten, events en winkelreserveringen: elke maand meer aanvragen, vaak van mensen die door andere klanten zijn aangeraden." },
      { when: "{month}", title: "Onze drukste maand", text: "{n} bestellingen in één maand: het record van het jaar." },
      { when: "November 2026", title: "Een gloednieuwe website", text: "12 talen, een shop met direct leverbare artikelen, een totaalprijscalculator, verzendschattingen, koopgidsen en kortingscodes." },
      { when: "December 2026", title: "Onze eerste wintervakantie", text: "Kizuna rust van 11 december tot 6 januari. E-mails en online bestellingen gaan door." },
    ],
    categoriesTitle: "Wat jullie het vaakst vroegen",
    categories: { marketplaces: "Mercari & Japanse marktplaatsen", events: "Events & winkelreserveringen", fashion: "Mode & designertassen", cards: "Pokémon & verzamelkaarten", sneakers: "Sneakers", anime: "Anime, games & figuren" },
    countriesTitle: "Waar jullie pakketten heen gingen", countriesText: "Onze meest voorkomende bestemmingen dit jaar.",
    thanksTitle: "Bedankt", thanksText: "Aan iedereen die ons een bestelling toevertrouwde, een review schreef of ons aanraadde: bedankt. Elk pakket dat Tokio verlaat, is een klein stukje Japan dat we graag met je delen.",
    nextTitle: "Tot in 2027", nextText: "Online bestellingen gaan door tijdens de vakantie, en winkel- of eventbestellingen kun je nu al reserveren voor januari of later.",
    ctaRequest: "Bestelling reserveren", ctaHolidays: "Vakantiedetails",
    months: ["Januari", "Februari", "Maart", "April", "Mei", "Juni", "Juli", "Augustus", "September", "Oktober", "November", "December"],
    monthsShort: ["Jan", "Feb", "Mrt", "Apr", "Mei", "Jun", "Jul", "Aug", "Sep", "Okt", "Nov", "Dec"],
  },
};

export function reviewCopy(lang?: string): ReviewCopy {
  return REVIEW_COPY[lang || "en"] || REVIEW_COPY.en;
}
