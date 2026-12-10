// Textes des vacances de fin d'année (11 décembre 2026 → 6 janvier 2027), en 12 langues.
// Dates : lib/holidays.ts. Les dates écrites ici doivent rester les mêmes (11, 20, 6) dans toutes les langues (testé).

type Section = { title: string; text: string };
export type HolidayCopy = {
  bar: string;
  band: { badge: string; title: string; desc: string; cta: string; review: string };
  page: { crumb: string; title: string; titleEm: string; lead: string; sections: [Section, Section, Section, Section, Section]; ctaTitle: string; ctaText: string; ctaRequest: string; ctaEmail: string; review: string };
  request: string;
};

export const HOLIDAY_COPY: Record<string, HolidayCopy> = {
  en: {
    bar: "Kizuna is on holiday from December 11 to January 6. We still answer emails, online orders continue, last shipments on December 20.",
    band: { badge: "Holidays · Dec 11 → Jan 6", title: "Kizuna is taking a winter break", desc: "We keep answering your emails and online orders continue. In-store and event orders can already be booked for January or later. Last shipments of the year: December 20.", cta: "All the details", review: "Our 2026 in review" },
    page: {
      crumb: "Holidays", title: "Winter break:", titleEm: "December 11 → January 6",
      lead: "Kizuna is on holiday from December 11 to January 6. Here is what continues and what pauses until we are back.",
      sections: [
        { title: "We still answer your emails", text: "During the holidays we keep answering emails and messages. Send your questions and requests at any time." },
        { title: "Online orders continue", text: "We keep buying online for you: Mercari, Yahoo! Auctions, Rakuten, official online stores and pre-orders." },
        { title: "In-store and event orders: book now for January", text: "We do not shop in stores or attend events during the holidays. You can already reserve your in-store shopping, pickups or event purchases for January or later." },
        { title: "Last shipments of 2026: December 20", text: "Parcels that are ready and paid leave until December 20. After that, shipments resume after the holidays, in January." },
        { title: "Comiket and COMITIA: not this year", text: "We are not covering Comiket or COMITIA this season." },
      ],
      ctaTitle: "Want to book an order for January?", ctaText: "Send us your request now: we will confirm the details and plan your order for our return.", ctaRequest: "Send a request", ctaEmail: "Email us", review: "Read our 2026 in review →",
    },
    request: "Kizuna is on holiday from December 11 to January 6. Online orders continue; in-store and event orders can be booked for January or later. Last shipments: December 20.",
  },
  fr: {
    bar: "Kizuna est en vacances du 11 décembre au 6 janvier. On répond toujours aux emails, les commandes en ligne continuent, derniers envois le 20 décembre.",
    band: { badge: "Vacances · 11 déc. → 6 janv.", title: "Kizuna fait une pause pour les fêtes", desc: "Nous répondons toujours à vos emails et les commandes en ligne continuent. Les commandes en boutique et en événement peuvent déjà être réservées pour janvier ou plus tard. Derniers envois de l'année : 20 décembre.", cta: "Tous les détails", review: "Notre rétrospective 2026" },
    page: {
      crumb: "Vacances", title: "Pause de fin d'année :", titleEm: "du 11 décembre au 6 janvier",
      lead: "Kizuna est en vacances du 11 décembre au 6 janvier. Voici ce qui continue et ce qui s'arrête jusqu'à notre retour.",
      sections: [
        { title: "Nous répondons toujours à vos emails", text: "Pendant les vacances, nous continuons de répondre aux emails et aux messages. Envoyez vos questions et vos demandes quand vous voulez." },
        { title: "Les commandes en ligne continuent", text: "Nous continuons d'acheter en ligne pour vous : Mercari, Yahoo! Enchères, Rakuten, boutiques officielles en ligne et précommandes." },
        { title: "Boutiques et événements : réservez dès maintenant pour janvier", text: "Nous ne faisons pas d'achats en boutique ni d'événements pendant les vacances. Vous pouvez déjà réserver vos achats en boutique, retraits ou achats d'événement pour janvier ou plus tard." },
        { title: "Derniers envois de 2026 : le 20 décembre", text: "Les colis prêts et payés partent jusqu'au 20 décembre. Ensuite, les envois reprennent après les vacances, en janvier." },
        { title: "Comiket et COMITIA : pas cette année", text: "Nous ne couvrons ni le Comiket ni le COMITIA cette saison." },
      ],
      ctaTitle: "Envie de réserver une commande pour janvier ?", ctaText: "Envoyez-nous votre demande dès maintenant : nous confirmons les détails et préparons votre commande pour notre retour.", ctaRequest: "Envoyer une demande", ctaEmail: "Nous écrire", review: "Lire notre rétrospective 2026 →",
    },
    request: "Kizuna est en vacances du 11 décembre au 6 janvier. Les commandes en ligne continuent ; les commandes en boutique et en événement peuvent être réservées pour janvier ou plus tard. Derniers envois : 20 décembre.",
  },
  ja: {
    bar: "Kizunaは12月11日〜1月6日まで冬休みです。メールには引き続き対応し、オンライン注文は継続、年内最終発送は12月20日です。",
    band: { badge: "冬休み · 12月11日 → 1月6日", title: "Kizunaは年末年始のお休みをいただきます", desc: "メールには引き続きお返事し、オンライン注文も継続します。店舗・イベントでの購入は、1月以降の分を今からご予約いただけます。年内最終発送は12月20日です。", cta: "詳しく見る", review: "2026年の振り返り" },
    page: {
      crumb: "冬休み", title: "年末年始のお休み：", titleEm: "12月11日〜1月6日",
      lead: "Kizunaは12月11日から1月6日までお休みをいただきます。お休み中に継続すること、休止することをご案内します。",
      sections: [
        { title: "メールには引き続きお返事します", text: "お休み中もメールやメッセージにはお返事します。ご質問やご依頼はいつでもお送りください。" },
        { title: "オンライン注文は継続します", text: "メルカリ、ヤフオク、楽天、公式オンラインストア、予約注文など、オンラインでの代行購入は続けます。" },
        { title: "店舗・イベントでの購入：1月以降の分を今からご予約ください", text: "お休み中は店舗での買い物やイベントへの参加は行いません。1月以降の店舗購入、受け取り、イベントでの購入は今からご予約いただけます。" },
        { title: "2026年の最終発送：12月20日", text: "準備ができてお支払い済みの荷物は12月20日まで発送します。その後の発送は、お休み明けの1月から再開します。" },
        { title: "コミケ・COMITIA：今年は対応しません", text: "今シーズンはコミックマーケットとCOMITIAの代行は行いません。" },
      ],
      ctaTitle: "1月のご注文を予約しませんか？", ctaText: "今すぐご依頼をお送りください。内容を確認し、お休み明けに向けてご注文を準備します。", ctaRequest: "依頼を送る", ctaEmail: "メールで問い合わせ", review: "2026年の振り返りを読む →",
    },
    request: "Kizunaは12月11日〜1月6日まで冬休みです。オンライン注文は継続し、店舗・イベントでの購入は1月以降の分をご予約いただけます。最終発送は12月20日です。",
  },
  es: {
    bar: "Kizuna está de vacaciones del 11 de diciembre al 6 de enero. Seguimos respondiendo emails, los pedidos online continúan, últimos envíos el 20 de diciembre.",
    band: { badge: "Vacaciones · 11 dic. → 6 ene.", title: "Kizuna se toma un descanso de invierno", desc: "Seguimos respondiendo tus emails y los pedidos online continúan. Los pedidos en tienda y en eventos ya se pueden reservar para enero o más adelante. Últimos envíos del año: 20 de diciembre.", cta: "Todos los detalles", review: "Nuestro 2026 en resumen" },
    page: {
      crumb: "Vacaciones", title: "Descanso de invierno:", titleEm: "del 11 de diciembre al 6 de enero",
      lead: "Kizuna está de vacaciones del 11 de diciembre al 6 de enero. Esto es lo que continúa y lo que se pausa hasta nuestro regreso.",
      sections: [
        { title: "Seguimos respondiendo tus emails", text: "Durante las vacaciones seguimos respondiendo emails y mensajes. Envía tus preguntas y solicitudes cuando quieras." },
        { title: "Los pedidos online continúan", text: "Seguimos comprando online para ti: Mercari, Yahoo! Subastas, Rakuten, tiendas oficiales online y preventas." },
        { title: "Tiendas y eventos: reserva ya para enero", text: "No compramos en tiendas ni asistimos a eventos durante las vacaciones. Ya puedes reservar tus compras en tienda, recogidas o compras de eventos para enero o más adelante." },
        { title: "Últimos envíos de 2026: 20 de diciembre", text: "Los paquetes listos y pagados salen hasta el 20 de diciembre. Después, los envíos se reanudan tras las vacaciones, en enero." },
        { title: "Comiket y COMITIA: este año no", text: "Esta temporada no cubrimos el Comiket ni el COMITIA." },
      ],
      ctaTitle: "¿Quieres reservar un pedido para enero?", ctaText: "Envíanos tu solicitud ya: confirmamos los detalles y preparamos tu pedido para nuestro regreso.", ctaRequest: "Enviar una solicitud", ctaEmail: "Escríbenos", review: "Lee nuestro 2026 en resumen →",
    },
    request: "Kizuna está de vacaciones del 11 de diciembre al 6 de enero. Los pedidos online continúan; los pedidos en tienda y en eventos se pueden reservar para enero o más adelante. Últimos envíos: 20 de diciembre.",
  },
  it: {
    bar: "Kizuna è in vacanza dall'11 dicembre al 6 gennaio. Rispondiamo sempre alle email, gli ordini online continuano, ultime spedizioni il 20 dicembre.",
    band: { badge: "Vacanze · 11 dic. → 6 gen.", title: "Kizuna si prende una pausa invernale", desc: "Continuiamo a rispondere alle tue email e gli ordini online continuano. Gli ordini in negozio e agli eventi si possono già prenotare per gennaio o più avanti. Ultime spedizioni dell'anno: 20 dicembre.", cta: "Tutti i dettagli", review: "Il nostro 2026" },
    page: {
      crumb: "Vacanze", title: "Pausa invernale:", titleEm: "dall'11 dicembre al 6 gennaio",
      lead: "Kizuna è in vacanza dall'11 dicembre al 6 gennaio. Ecco cosa continua e cosa si ferma fino al nostro ritorno.",
      sections: [
        { title: "Rispondiamo sempre alle tue email", text: "Durante le vacanze continuiamo a rispondere a email e messaggi. Inviaci domande e richieste quando vuoi." },
        { title: "Gli ordini online continuano", text: "Continuiamo ad acquistare online per te: Mercari, Yahoo! Aste, Rakuten, negozi ufficiali online e preordini." },
        { title: "Negozi ed eventi: prenota ora per gennaio", text: "Durante le vacanze non facciamo acquisti in negozio né partecipiamo a eventi. Puoi già prenotare acquisti in negozio, ritiri o acquisti agli eventi per gennaio o più avanti." },
        { title: "Ultime spedizioni del 2026: 20 dicembre", text: "I pacchi pronti e pagati partono fino al 20 dicembre. Poi le spedizioni riprendono dopo le vacanze, a gennaio." },
        { title: "Comiket e COMITIA: non quest'anno", text: "In questa stagione non copriamo il Comiket né il COMITIA." },
      ],
      ctaTitle: "Vuoi prenotare un ordine per gennaio?", ctaText: "Inviaci subito la tua richiesta: confermiamo i dettagli e prepariamo il tuo ordine per il nostro ritorno.", ctaRequest: "Invia una richiesta", ctaEmail: "Scrivici", review: "Leggi il nostro 2026 →",
    },
    request: "Kizuna è in vacanza dall'11 dicembre al 6 gennaio. Gli ordini online continuano; gli ordini in negozio e agli eventi si possono prenotare per gennaio o più avanti. Ultime spedizioni: 20 dicembre.",
  },
  de: {
    bar: "Kizuna macht Urlaub vom 11. Dezember bis 6. Januar. Wir beantworten weiterhin E-Mails, Online-Bestellungen laufen weiter, letzter Versand am 20. Dezember.",
    band: { badge: "Urlaub · 11. Dez. → 6. Jan.", title: "Kizuna macht Winterpause", desc: "Wir beantworten weiterhin deine E-Mails und Online-Bestellungen laufen weiter. Bestellungen im Laden und bei Events kannst du schon jetzt für Januar oder später reservieren. Letzter Versand des Jahres: 20. Dezember.", cta: "Alle Details", review: "Unser Jahr 2026" },
    page: {
      crumb: "Urlaub", title: "Winterpause:", titleEm: "11. Dezember bis 6. Januar",
      lead: "Kizuna macht Urlaub vom 11. Dezember bis 6. Januar. Hier steht, was weiterläuft und was bis zu unserer Rückkehr pausiert.",
      sections: [
        { title: "Wir beantworten weiterhin deine E-Mails", text: "Auch im Urlaub beantworten wir E-Mails und Nachrichten. Schick uns deine Fragen und Anfragen jederzeit." },
        { title: "Online-Bestellungen laufen weiter", text: "Wir kaufen weiterhin online für dich ein: Mercari, Yahoo! Auktionen, Rakuten, offizielle Online-Shops und Vorbestellungen." },
        { title: "Läden und Events: jetzt für Januar reservieren", text: "Im Urlaub kaufen wir nicht in Läden ein und besuchen keine Events. Du kannst Ladeneinkäufe, Abholungen oder Event-Einkäufe schon jetzt für Januar oder später reservieren." },
        { title: "Letzter Versand 2026: 20. Dezember", text: "Fertige und bezahlte Pakete werden bis zum 20. Dezember verschickt. Danach geht der Versand nach dem Urlaub im Januar weiter." },
        { title: "Comiket und COMITIA: dieses Jahr nicht", text: "Comiket und COMITIA decken wir in dieser Saison nicht ab." },
      ],
      ctaTitle: "Möchtest du eine Bestellung für Januar reservieren?", ctaText: "Schick uns jetzt deine Anfrage: Wir bestätigen die Details und planen deine Bestellung für unsere Rückkehr.", ctaRequest: "Anfrage senden", ctaEmail: "E-Mail schreiben", review: "Unser Jahr 2026 lesen →",
    },
    request: "Kizuna macht Urlaub vom 11. Dezember bis 6. Januar. Online-Bestellungen laufen weiter; Laden- und Event-Bestellungen kannst du für Januar oder später reservieren. Letzter Versand: 20. Dezember.",
  },
  ko: {
    bar: "Kizuna는 12월 11일부터 1월 6일까지 휴가입니다. 이메일 답변은 계속되며, 온라인 주문도 계속되고, 연내 마지막 발송은 12월 20일입니다.",
    band: { badge: "휴가 · 12월 11일 → 1월 6일", title: "Kizuna 연말연시 휴가 안내", desc: "이메일 답변과 온라인 주문은 계속됩니다. 매장·이벤트 구매는 1월 이후 일정으로 지금 예약하실 수 있습니다. 연내 마지막 발송: 12월 20일.", cta: "자세히 보기", review: "2026년 돌아보기" },
    page: {
      crumb: "휴가", title: "연말연시 휴가:", titleEm: "12월 11일 ~ 1월 6일",
      lead: "Kizuna는 12월 11일부터 1월 6일까지 휴가입니다. 휴가 동안 계속되는 것과 잠시 멈추는 것을 안내해 드립니다.",
      sections: [
        { title: "이메일 답변은 계속됩니다", text: "휴가 중에도 이메일과 메시지에 답변합니다. 질문과 요청은 언제든지 보내 주세요." },
        { title: "온라인 주문은 계속됩니다", text: "메루카리, 야후 옥션, 라쿠텐, 공식 온라인 스토어, 예약 주문 등 온라인 구매대행은 계속합니다." },
        { title: "매장·이벤트: 1월 이후 일정으로 지금 예약하세요", text: "휴가 중에는 매장 쇼핑이나 이벤트 참가를 하지 않습니다. 1월 이후의 매장 구매, 수령, 이벤트 구매를 지금 예약하실 수 있습니다." },
        { title: "2026년 마지막 발송: 12월 20일", text: "준비되고 결제가 완료된 소포는 12월 20일까지 발송합니다. 그 이후 발송은 휴가가 끝난 1월에 재개됩니다." },
        { title: "코미케·COMITIA: 올해는 없습니다", text: "이번 시즌에는 코믹마켓과 COMITIA 구매대행을 하지 않습니다." },
      ],
      ctaTitle: "1월 주문을 예약하시겠어요?", ctaText: "지금 요청을 보내 주세요. 내용을 확인하고 휴가 이후를 위해 주문을 준비해 드립니다.", ctaRequest: "요청 보내기", ctaEmail: "이메일 보내기", review: "2026년 돌아보기 읽기 →",
    },
    request: "Kizuna는 12월 11일부터 1월 6일까지 휴가입니다. 온라인 주문은 계속되며, 매장·이벤트 구매는 1월 이후로 예약하실 수 있습니다. 마지막 발송: 12월 20일.",
  },
  zh: {
    bar: "Kizuna 于12月11日至1月6日放假。我们仍会回复邮件，网上订单照常进行，年内最后发货日为12月20日。",
    band: { badge: "假期 · 12月11日 → 1月6日", title: "Kizuna 年末年初放假通知", desc: "我们仍会回复你的邮件，网上订单照常进行。实体店和活动代购现在即可预约1月或之后的日期。年内最后发货：12月20日。", cta: "查看详情", review: "我们的2026年回顾" },
    page: {
      crumb: "假期", title: "年末年初假期：", titleEm: "12月11日至1月6日",
      lead: "Kizuna 于12月11日至1月6日放假。以下是假期期间继续进行和暂停的服务。",
      sections: [
        { title: "我们仍会回复你的邮件", text: "假期期间我们会继续回复邮件和消息，欢迎随时发送问题和需求。" },
        { title: "网上订单照常进行", text: "我们继续为你在网上代购：Mercari、雅虎拍卖、乐天、官方网店和预购。" },
        { title: "实体店和活动：现在预约1月", text: "假期期间我们不去实体店购物，也不参加活动。你现在就可以预约1月或之后的实体店代购、取货或活动代购。" },
        { title: "2026年最后发货：12月20日", text: "已准备好并付款的包裹在12月20日前发出。之后的发货将在假期结束后的1月恢复。" },
        { title: "Comiket 和 COMITIA：今年不代购", text: "本季我们不提供 Comiket 和 COMITIA 的代购。" },
      ],
      ctaTitle: "想预约1月的订单吗？", ctaText: "现在就发送需求给我们：我们会确认细节，并为假期结束后准备你的订单。", ctaRequest: "提交需求", ctaEmail: "发邮件给我们", review: "阅读我们的2026年回顾 →",
    },
    request: "Kizuna 于12月11日至1月6日放假。网上订单照常进行；实体店和活动代购可预约1月或之后。最后发货：12月20日。",
  },
  pt: {
    bar: "A Kizuna está de férias de 11 de dezembro a 6 de janeiro. Continuamos respondendo e-mails, os pedidos online continuam, últimos envios em 20 de dezembro.",
    band: { badge: "Férias · 11 dez. → 6 jan.", title: "A Kizuna faz uma pausa de fim de ano", desc: "Continuamos respondendo seus e-mails e os pedidos online continuam. Pedidos em loja e em eventos já podem ser reservados para janeiro ou depois. Últimos envios do ano: 20 de dezembro.", cta: "Todos os detalhes", review: "Nossa retrospectiva 2026" },
    page: {
      crumb: "Férias", title: "Pausa de fim de ano:", titleEm: "de 11 de dezembro a 6 de janeiro",
      lead: "A Kizuna está de férias de 11 de dezembro a 6 de janeiro. Veja o que continua e o que pausa até a nossa volta.",
      sections: [
        { title: "Continuamos respondendo seus e-mails", text: "Durante as férias seguimos respondendo e-mails e mensagens. Envie suas dúvidas e pedidos quando quiser." },
        { title: "Os pedidos online continuam", text: "Continuamos comprando online para você: Mercari, Yahoo! Leilões, Rakuten, lojas oficiais online e pré-vendas." },
        { title: "Lojas e eventos: reserve já para janeiro", text: "Durante as férias não fazemos compras em lojas nem vamos a eventos. Você já pode reservar compras em loja, retiradas ou compras em eventos para janeiro ou depois." },
        { title: "Últimos envios de 2026: 20 de dezembro", text: "Os pacotes prontos e pagos saem até 20 de dezembro. Depois, os envios recomeçam após as férias, em janeiro." },
        { title: "Comiket e COMITIA: este ano não", text: "Nesta temporada não cobrimos o Comiket nem o COMITIA." },
      ],
      ctaTitle: "Quer reservar um pedido para janeiro?", ctaText: "Envie seu pedido agora: confirmamos os detalhes e preparamos tudo para a nossa volta.", ctaRequest: "Enviar um pedido", ctaEmail: "Fale conosco", review: "Leia nossa retrospectiva 2026 →",
    },
    request: "A Kizuna está de férias de 11 de dezembro a 6 de janeiro. Os pedidos online continuam; pedidos em loja e em eventos podem ser reservados para janeiro ou depois. Últimos envios: 20 de dezembro.",
  },
  id: {
    bar: "Kizuna libur dari 11 Desember sampai 6 Januari. Kami tetap membalas email, pesanan online tetap jalan, pengiriman terakhir 20 Desember.",
    band: { badge: "Libur · 11 Des → 6 Jan", title: "Kizuna libur akhir tahun", desc: "Kami tetap membalas email Anda dan pesanan online tetap jalan. Pesanan di toko dan acara sudah bisa dipesan untuk Januari atau setelahnya. Pengiriman terakhir tahun ini: 20 Desember.", cta: "Semua detail", review: "Kilas balik 2026 kami" },
    page: {
      crumb: "Libur", title: "Libur akhir tahun:", titleEm: "11 Desember sampai 6 Januari",
      lead: "Kizuna libur dari 11 Desember sampai 6 Januari. Berikut yang tetap berjalan dan yang berhenti sementara sampai kami kembali.",
      sections: [
        { title: "Kami tetap membalas email Anda", text: "Selama libur kami tetap membalas email dan pesan. Kirim pertanyaan dan permintaan Anda kapan saja." },
        { title: "Pesanan online tetap jalan", text: "Kami tetap membelikan secara online: Mercari, Yahoo! Auctions, Rakuten, toko online resmi, dan pre-order." },
        { title: "Toko dan acara: pesan sekarang untuk Januari", text: "Selama libur kami tidak berbelanja di toko atau datang ke acara. Anda sudah bisa memesan belanja di toko, pengambilan, atau pembelian di acara untuk Januari atau setelahnya." },
        { title: "Pengiriman terakhir 2026: 20 Desember", text: "Paket yang sudah siap dan dibayar dikirim sampai 20 Desember. Setelah itu, pengiriman dilanjutkan setelah libur, pada bulan Januari." },
        { title: "Comiket dan COMITIA: tidak tahun ini", text: "Musim ini kami tidak melayani Comiket maupun COMITIA." },
      ],
      ctaTitle: "Ingin memesan untuk Januari?", ctaText: "Kirim permintaan Anda sekarang: kami konfirmasi detailnya dan menyiapkan pesanan Anda untuk saat kami kembali.", ctaRequest: "Kirim permintaan", ctaEmail: "Kirim email", review: "Baca kilas balik 2026 kami →",
    },
    request: "Kizuna libur dari 11 Desember sampai 6 Januari. Pesanan online tetap jalan; pesanan di toko dan acara bisa dipesan untuk Januari atau setelahnya. Pengiriman terakhir: 20 Desember.",
  },
  vi: {
    bar: "Kizuna nghỉ lễ từ 11/12 đến 6/1. Chúng tôi vẫn trả lời email, đơn online vẫn tiếp tục, lần gửi hàng cuối cùng là 20/12.",
    band: { badge: "Nghỉ lễ · 11/12 → 6/1", title: "Kizuna nghỉ lễ cuối năm", desc: "Chúng tôi vẫn trả lời email và đơn online vẫn tiếp tục. Đơn mua tại cửa hàng và sự kiện có thể đặt trước ngay từ bây giờ cho tháng 1 hoặc sau đó. Lần gửi hàng cuối năm: 20/12.", cta: "Xem chi tiết", review: "Nhìn lại năm 2026" },
    page: {
      crumb: "Nghỉ lễ", title: "Nghỉ lễ cuối năm:", titleEm: "từ 11/12 đến 6/1",
      lead: "Kizuna nghỉ lễ từ 11/12 đến 6/1. Dưới đây là những gì vẫn tiếp tục và những gì tạm dừng cho đến khi chúng tôi trở lại.",
      sections: [
        { title: "Chúng tôi vẫn trả lời email", text: "Trong kỳ nghỉ, chúng tôi vẫn trả lời email và tin nhắn. Bạn có thể gửi câu hỏi và yêu cầu bất cứ lúc nào." },
        { title: "Đơn online vẫn tiếp tục", text: "Chúng tôi vẫn mua hộ online: Mercari, Yahoo! Auctions, Rakuten, cửa hàng online chính hãng và đặt trước." },
        { title: "Cửa hàng và sự kiện: đặt trước ngay cho tháng 1", text: "Trong kỳ nghỉ, chúng tôi không mua sắm tại cửa hàng hay tham dự sự kiện. Bạn đã có thể đặt trước việc mua tại cửa hàng, nhận hàng hoặc mua tại sự kiện cho tháng 1 hoặc sau đó." },
        { title: "Lần gửi hàng cuối năm 2026: 20/12", text: "Các kiện hàng đã sẵn sàng và thanh toán sẽ được gửi đến hết 20/12. Sau đó, việc gửi hàng tiếp tục sau kỳ nghỉ, vào tháng 1." },
        { title: "Comiket và COMITIA: năm nay không có", text: "Mùa này chúng tôi không mua hộ tại Comiket và COMITIA." },
      ],
      ctaTitle: "Bạn muốn đặt trước đơn cho tháng 1?", ctaText: "Gửi yêu cầu ngay: chúng tôi xác nhận chi tiết và chuẩn bị đơn của bạn cho khi chúng tôi trở lại.", ctaRequest: "Gửi yêu cầu", ctaEmail: "Gửi email", review: "Đọc phần nhìn lại năm 2026 →",
    },
    request: "Kizuna nghỉ lễ từ 11/12 đến 6/1. Đơn online vẫn tiếp tục; đơn tại cửa hàng và sự kiện có thể đặt trước cho tháng 1 hoặc sau đó. Lần gửi hàng cuối: 20/12.",
  },
  nl: {
    bar: "Kizuna is met vakantie van 11 december tot 6 januari. We beantwoorden nog steeds e-mails, online bestellingen gaan door, laatste verzendingen op 20 december.",
    band: { badge: "Vakantie · 11 dec. → 6 jan.", title: "Kizuna neemt een winterpauze", desc: "We beantwoorden je e-mails nog steeds en online bestellingen gaan door. Bestellingen in winkels en op events kun je nu al reserveren voor januari of later. Laatste verzendingen van het jaar: 20 december.", cta: "Alle details", review: "Ons 2026 in vogelvlucht" },
    page: {
      crumb: "Vakantie", title: "Winterpauze:", titleEm: "11 december tot 6 januari",
      lead: "Kizuna is met vakantie van 11 december tot 6 januari. Dit gaat door en dit pauzeert tot we terug zijn.",
      sections: [
        { title: "We beantwoorden je e-mails nog steeds", text: "Tijdens de vakantie beantwoorden we e-mails en berichten. Stuur je vragen en aanvragen wanneer je wilt." },
        { title: "Online bestellingen gaan door", text: "We blijven online voor je kopen: Mercari, Yahoo! Veilingen, Rakuten, officiële webshops en pre-orders." },
        { title: "Winkels en events: reserveer nu voor januari", text: "Tijdens de vakantie winkelen we niet in winkels en gaan we niet naar events. Je kunt winkelaankopen, ophalen of eventaankopen nu al reserveren voor januari of later." },
        { title: "Laatste verzendingen van 2026: 20 december", text: "Pakketten die klaar en betaald zijn, gaan tot 20 december de deur uit. Daarna worden de verzendingen na de vakantie in januari hervat." },
        { title: "Comiket en COMITIA: dit jaar niet", text: "Dit seizoen doen we Comiket en COMITIA niet." },
      ],
      ctaTitle: "Wil je een bestelling voor januari reserveren?", ctaText: "Stuur ons nu je aanvraag: we bevestigen de details en plannen je bestelling voor onze terugkeer.", ctaRequest: "Aanvraag sturen", ctaEmail: "Mail ons", review: "Lees ons 2026 in vogelvlucht →",
    },
    request: "Kizuna is met vakantie van 11 december tot 6 januari. Online bestellingen gaan door; winkel- en eventbestellingen kun je reserveren voor januari of later. Laatste verzendingen: 20 december.",
  },
};

export function holidayCopy(lang?: string): HolidayCopy {
  return HOLIDAY_COPY[lang || "en"] || HOLIDAY_COPY.en;
}
