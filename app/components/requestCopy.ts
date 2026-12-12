// Textes du formulaire « Demander un article » (/request et accueil), en 12 langues.
// Formulaire simple : 3 champs (ce que vous cherchez, email, pays) ; lien, photos et le reste sont facultatifs, dans
// « Plus de détails ». Une phrase sous le premier champ rappelle qu'un lien ou des photos aident, et que les demandes
// incomplètes ou irréalistes ne reçoivent pas de réponse.

export type RequestCopy = {
  link: { label: string; placeholder: string; hint: string };
  photos: { label: string; hint: string; add: string; remove: string };
  details: { label: string; placeholder: string; hint: string };
  email: { label: string; placeholder: string };
  country: { label: string; placeholder: string };
  more: { show: string; hide: string };
  opt: { name: string; nameP: string; budget: string; budgetP: string; quantity: string; type: string; typeUnsure: string; typeOnline: string; typeVisit: string; deadline: string; partial: string; contact: string; contactP: string };
  err: { details: string; email: string; emailInvalid: string; country: string; photoType: string; photoMax: string; send: string };
  notePaypal: string;
  submit: string;
  sending: string;
  foot: string;
  success: { title: string; desc: string; account: string; create: string; another: string; alt: string };
};

export const REQUEST_COPY: Record<string, RequestCopy> = {
  en: {
    link: { label: "Link to the exact product", placeholder: "https://jp.mercari.com/item/…", hint: "Official store, Mercari, Yahoo! Auctions, Rakuten, Amazon Japan…" },
    photos: { label: "Photos of the product", hint: "Up to 3 photos or screenshots, if you don't have a link.", add: "Add photos", remove: "Remove" },
    details: { label: "What are you looking for?", placeholder: "Paste a link or describe the exact item: name, edition, size, colour, quantity…", hint: "A link or photos (in “More details”) help us find the exact item. Incomplete or unrealistic requests won't get a reply." },
    email: { label: "Your email", placeholder: "you@example.com" },
    country: { label: "Ship to", placeholder: "France, USA, Australia…" },
    more: { show: "+ More details (optional)", hide: "− Less" },
    opt: { name: "Your name", nameP: "How should we call you?", budget: "Budget", budgetP: "¥10,000 · €80 · flexible", quantity: "Quantity", type: "Online purchase or store visit?", typeUnsure: "Not sure yet", typeOnline: "Online purchase", typeVisit: "Store or event visit", deadline: "Deadline or pop-up end date", partial: "I'm okay receiving only some of the items if not everything is available", contact: "Prefer another way to talk?", contactP: "Discord, WhatsApp, Instagram…" },
    err: { details: "Give us the details of the item (edition, size, colour, quantity).", email: "We need an email to reply.", emailInvalid: "That email looks wrong.", country: "Where should we ship it?", photoType: "Only photos (JPG, PNG, WEBP, HEIC) can be added.", photoMax: "3 photos maximum.", send: "Something went wrong. Email us at kizunaproxy@gmail.com and we'll sort it out." },
    notePaypal: "Orders are shipped only to the delivery address shown in the completed PayPal Goods & Services transaction.",
    submit: "Send my request", sending: "Sending…", foot: "Free quote, no commitment. We reply within 24 hours to complete requests.",
    success: { title: "Request received", desc: "We'll reply within 24 hours with a quote. Check your inbox.", account: "See it in my account", create: "Create an account to track it", another: "Send another request", alt: "You can also reach us directly at {email} or by phone at {phone}." },
  },
  fr: {
    link: { label: "Lien vers le produit exact", placeholder: "https://jp.mercari.com/item/…", hint: "Boutique officielle, Mercari, Yahoo! Enchères, Rakuten, Amazon Japon…" },
    photos: { label: "Photos du produit", hint: "Jusqu'à 3 photos ou captures d'écran, si vous n'avez pas de lien.", add: "Ajouter des photos", remove: "Retirer" },
    details: { label: "Que cherchez-vous ?", placeholder: "Collez un lien ou décrivez l'article exact : nom, édition, taille, couleur, quantité…", hint: "Un lien ou des photos (dans « Plus de détails ») nous aident à trouver l'article exact. Les demandes incomplètes ou irréalistes ne recevront pas de réponse." },
    email: { label: "Votre email", placeholder: "vous@exemple.com" },
    country: { label: "Livraison vers", placeholder: "France, Belgique, Canada…" },
    more: { show: "+ Plus de détails (facultatif)", hide: "− Moins" },
    opt: { name: "Votre nom", nameP: "Comment vous appeler ?", budget: "Budget", budgetP: "¥10,000 · 80 € · flexible", quantity: "Quantité", type: "Achat en ligne ou en boutique ?", typeUnsure: "Je ne sais pas encore", typeOnline: "Achat en ligne", typeVisit: "En boutique ou en événement", deadline: "Date limite ou fin du pop-up", partial: "J'accepte de recevoir seulement une partie des articles si tout n'est pas disponible", contact: "Un autre moyen de discuter ?", contactP: "Discord, WhatsApp, Instagram…" },
    err: { details: "Donnez-nous les détails de l'article (édition, taille, couleur, quantité).", email: "Il nous faut un email pour vous répondre.", emailInvalid: "Cet email semble incorrect.", country: "Où devons-nous livrer ?", photoType: "Seules des photos (JPG, PNG, WEBP, HEIC) peuvent être ajoutées.", photoMax: "3 photos maximum.", send: "Un problème est survenu. Écrivez-nous à kizunaproxy@gmail.com et nous réglerons ça." },
    notePaypal: "Les commandes sont expédiées uniquement à l'adresse de livraison indiquée dans la transaction PayPal Biens et services.",
    submit: "Envoyer ma demande", sending: "Envoi…", foot: "Devis gratuit, sans engagement. Nous répondons sous 24 h aux demandes complètes.",
    success: { title: "Demande reçue", desc: "Nous vous répondons sous 24 h avec un devis. Surveillez votre boîte mail.", account: "La voir dans mon compte", create: "Créer un compte pour la suivre", another: "Envoyer une autre demande", alt: "Vous pouvez aussi nous écrire à {email} ou nous appeler au {phone}." },
  },
  ja: {
    link: { label: "商品のリンク", placeholder: "https://jp.mercari.com/item/…", hint: "公式ストア、メルカリ、ヤフオク、楽天、Amazonなど" },
    photos: { label: "商品の写真", hint: "リンクがない場合は、写真やスクリーンショットを3枚まで。", add: "写真を追加", remove: "削除" },
    details: { label: "お探しの商品は？", placeholder: "リンクを貼るか、商品を正確にご記入ください：商品名、エディション、サイズ、色、数量など", hint: "リンクや写真（「詳細を追加」から）があると、正確な商品を見つけやすくなります。情報が不十分なご依頼や、現実的でないご依頼にはお返事いたしません。" },
    email: { label: "メールアドレス", placeholder: "you@example.com" },
    country: { label: "お届け先の国", placeholder: "アメリカ、フランス、オーストラリアなど" },
    more: { show: "＋ 詳細を追加（任意）", hide: "− 閉じる" },
    opt: { name: "お名前", nameP: "お呼びする名前", budget: "ご予算", budgetP: "¥10,000・80€・相談可", quantity: "数量", type: "オンライン購入か店舗購入か", typeUnsure: "まだ分からない", typeOnline: "オンライン購入", typeVisit: "店舗・イベントで購入", deadline: "期限・ポップアップの終了日", partial: "すべて揃わない場合、一部の商品だけでも受け取ります", contact: "ほかの連絡方法", contactP: "Discord、WhatsApp、Instagramなど" },
    err: { details: "商品の詳細（エディション、サイズ、色、数量）をご記入ください。", email: "お返事のためにメールアドレスが必要です。", emailInvalid: "メールアドレスが正しくないようです。", country: "お届け先の国をご記入ください。", photoType: "追加できるのは写真（JPG、PNG、WEBP、HEIC）のみです。", photoMax: "写真は3枚までです。", send: "エラーが発生しました。kizunaproxy@gmail.com までメールでご連絡ください。" },
    notePaypal: "商品は、PayPal（商品・サービスの支払い）の取引に記載された配送先住所にのみ発送します。",
    submit: "依頼を送る", sending: "送信中…", foot: "見積もり無料・購入義務なし。必要な情報がそろったご依頼には24時間以内にお返事します。",
    success: { title: "ご依頼を受け付けました", desc: "24時間以内にお見積もりをお送りします。メールをご確認ください。", account: "アカウントで確認する", create: "アカウントを作成して追跡する", another: "別の依頼を送る", alt: "{email} へのメール、または {phone} へのお電話でもご連絡いただけます。" },
  },
  es: {
    link: { label: "Enlace al producto exacto", placeholder: "https://jp.mercari.com/item/…", hint: "Tienda oficial, Mercari, Yahoo! Subastas, Rakuten, Amazon Japón…" },
    photos: { label: "Fotos del producto", hint: "Hasta 3 fotos o capturas, si no tienes enlace.", add: "Añadir fotos", remove: "Quitar" },
    details: { label: "¿Qué estás buscando?", placeholder: "Pega un enlace o describe el artículo exacto: nombre, edición, talla, color, cantidad…", hint: "Un enlace o fotos (en «Más detalles») nos ayudan a encontrar el artículo exacto. Las solicitudes incompletas o poco realistas no recibirán respuesta." },
    email: { label: "Tu email", placeholder: "tu@ejemplo.com" },
    country: { label: "Enviar a", placeholder: "España, México, EE. UU.…" },
    more: { show: "+ Más detalles (opcional)", hide: "− Menos" },
    opt: { name: "Tu nombre", nameP: "¿Cómo te llamamos?", budget: "Presupuesto", budgetP: "¥10,000 · 80 € · flexible", quantity: "Cantidad", type: "¿Compra online o en tienda?", typeUnsure: "Aún no lo sé", typeOnline: "Compra online", typeVisit: "En tienda o en evento", deadline: "Fecha límite o fin del pop-up", partial: "Acepto recibir solo una parte de los artículos si no está todo disponible", contact: "¿Prefieres otro medio de contacto?", contactP: "Discord, WhatsApp, Instagram…" },
    err: { details: "Danos los detalles del artículo (edición, talla, color, cantidad).", email: "Necesitamos un email para responderte.", emailInvalid: "Ese email no parece correcto.", country: "¿A dónde lo enviamos?", photoType: "Solo se pueden añadir fotos (JPG, PNG, WEBP, HEIC).", photoMax: "3 fotos como máximo.", send: "Algo salió mal. Escríbenos a kizunaproxy@gmail.com y lo resolvemos." },
    notePaypal: "Los pedidos se envían solo a la dirección de entrega indicada en la transacción de PayPal Bienes y servicios.",
    submit: "Enviar mi solicitud", sending: "Enviando…", foot: "Presupuesto gratis y sin compromiso. Respondemos en 24 h a las solicitudes completas.",
    success: { title: "Solicitud recibida", desc: "Te responderemos en 24 horas con un presupuesto. Revisa tu correo.", account: "Verla en mi cuenta", create: "Crear una cuenta para seguirla", another: "Enviar otra solicitud", alt: "También puedes escribirnos a {email} o llamarnos al {phone}." },
  },
  it: {
    link: { label: "Link al prodotto esatto", placeholder: "https://jp.mercari.com/item/…", hint: "Negozio ufficiale, Mercari, Yahoo! Aste, Rakuten, Amazon Giappone…" },
    photos: { label: "Foto del prodotto", hint: "Fino a 3 foto o screenshot, se non hai un link.", add: "Aggiungi foto", remove: "Rimuovi" },
    details: { label: "Cosa stai cercando?", placeholder: "Incolla un link o descrivi l'articolo esatto: nome, edizione, taglia, colore, quantità…", hint: "Un link o delle foto (in «Altri dettagli») ci aiutano a trovare l'articolo esatto. Le richieste incomplete o irrealistiche non riceveranno risposta." },
    email: { label: "La tua email", placeholder: "tu@esempio.com" },
    country: { label: "Spedire in", placeholder: "Italia, Svizzera, USA…" },
    more: { show: "+ Altri dettagli (facoltativo)", hide: "− Meno" },
    opt: { name: "Il tuo nome", nameP: "Come ti chiamiamo?", budget: "Budget", budgetP: "¥10,000 · 80 € · flessibile", quantity: "Quantità", type: "Acquisto online o in negozio?", typeUnsure: "Non lo so ancora", typeOnline: "Acquisto online", typeVisit: "In negozio o a un evento", deadline: "Scadenza o fine del pop-up", partial: "Accetto di ricevere solo una parte degli articoli se non è tutto disponibile", contact: "Preferisci un altro modo per parlare?", contactP: "Discord, WhatsApp, Instagram…" },
    err: { details: "Indicaci i dettagli dell'articolo (edizione, taglia, colore, quantità).", email: "Ci serve un'email per risponderti.", emailInvalid: "Questa email non sembra corretta.", country: "Dove dobbiamo spedire?", photoType: "Puoi aggiungere solo foto (JPG, PNG, WEBP, HEIC).", photoMax: "Massimo 3 foto.", send: "Qualcosa è andato storto. Scrivici a kizunaproxy@gmail.com e risolviamo." },
    notePaypal: "Gli ordini vengono spediti solo all'indirizzo di consegna indicato nella transazione PayPal Beni e servizi.",
    submit: "Invia la mia richiesta", sending: "Invio…", foot: "Preventivo gratuito, senza impegno. Rispondiamo entro 24 ore alle richieste complete.",
    success: { title: "Richiesta ricevuta", desc: "Ti risponderemo entro 24 ore con un preventivo. Controlla la tua email.", account: "Vederla nel mio account", create: "Crea un account per seguirla", another: "Invia un'altra richiesta", alt: "Puoi anche scriverci a {email} o chiamarci al {phone}." },
  },
  de: {
    link: { label: "Link zum genauen Produkt", placeholder: "https://jp.mercari.com/item/…", hint: "Offizieller Shop, Mercari, Yahoo! Auktionen, Rakuten, Amazon Japan…" },
    photos: { label: "Fotos des Produkts", hint: "Bis zu 3 Fotos oder Screenshots, falls du keinen Link hast.", add: "Fotos hinzufügen", remove: "Entfernen" },
    details: { label: "Was suchst du?", placeholder: "Füge einen Link ein oder beschreibe den genauen Artikel: Name, Edition, Größe, Farbe, Menge…", hint: "Ein Link oder Fotos (unter „Weitere Details“) helfen uns, den genauen Artikel zu finden. Unvollständige oder unrealistische Anfragen erhalten keine Antwort." },
    email: { label: "Deine E-Mail", placeholder: "du@beispiel.de" },
    country: { label: "Lieferung nach", placeholder: "Deutschland, Österreich, Schweiz…" },
    more: { show: "+ Weitere Details (optional)", hide: "− Weniger" },
    opt: { name: "Dein Name", nameP: "Wie sollen wir dich nennen?", budget: "Budget", budgetP: "¥10,000 · 80 € · flexibel", quantity: "Menge", type: "Online-Kauf oder Ladenbesuch?", typeUnsure: "Weiß ich noch nicht", typeOnline: "Online-Kauf", typeVisit: "Im Laden oder bei einem Event", deadline: "Frist oder Ende des Pop-ups", partial: "Ich bin einverstanden, nur einen Teil der Artikel zu erhalten, falls nicht alles verfügbar ist", contact: "Lieber ein anderer Kontaktweg?", contactP: "Discord, WhatsApp, Instagram…" },
    err: { details: "Gib uns die Details des Artikels an (Edition, Größe, Farbe, Menge).", email: "Wir brauchen eine E-Mail, um zu antworten.", emailInvalid: "Diese E-Mail scheint falsch zu sein.", country: "Wohin sollen wir liefern?", photoType: "Nur Fotos (JPG, PNG, WEBP, HEIC) können hinzugefügt werden.", photoMax: "Maximal 3 Fotos.", send: "Etwas ist schiefgelaufen. Schreib uns an kizunaproxy@gmail.com, wir kümmern uns darum." },
    notePaypal: "Bestellungen werden nur an die Lieferadresse verschickt, die in der abgeschlossenen PayPal-Transaktion (Waren und Dienstleistungen) angegeben ist.",
    submit: "Anfrage senden", sending: "Wird gesendet…", foot: "Kostenloses, unverbindliches Angebot. Vollständige Anfragen beantworten wir innerhalb von 24 Stunden.",
    success: { title: "Anfrage erhalten", desc: "Wir antworten innerhalb von 24 Stunden mit einem Angebot. Schau in dein Postfach.", account: "In meinem Konto ansehen", create: "Konto erstellen, um sie zu verfolgen", another: "Weitere Anfrage senden", alt: "Du erreichst uns auch per E-Mail an {email} oder telefonisch unter {phone}." },
  },
  ko: {
    link: { label: "정확한 상품 링크", placeholder: "https://jp.mercari.com/item/…", hint: "공식 스토어, 메루카리, 야후 옥션, 라쿠텐, 아마존 재팬 등" },
    photos: { label: "상품 사진", hint: "링크가 없다면 사진이나 스크린샷을 최대 3장까지.", add: "사진 추가", remove: "삭제" },
    details: { label: "어떤 상품을 찾으세요?", placeholder: "링크를 붙여 넣거나 상품을 정확히 적어 주세요: 이름, 에디션, 사이즈, 색상, 수량…", hint: "링크나 사진(\"추가 정보\"에서)이 있으면 정확한 상품을 찾기 쉽습니다. 정보가 부족하거나 비현실적인 요청에는 답변하지 않습니다." },
    email: { label: "이메일", placeholder: "you@example.com" },
    country: { label: "배송 국가", placeholder: "한국, 미국, 호주…" },
    more: { show: "+ 추가 정보 (선택)", hide: "− 접기" },
    opt: { name: "이름", nameP: "어떻게 불러 드릴까요?", budget: "예산", budgetP: "¥10,000 · 80€ · 유동적", quantity: "수량", type: "온라인 구매 또는 매장 방문?", typeUnsure: "아직 모르겠어요", typeOnline: "온라인 구매", typeVisit: "매장 또는 이벤트", deadline: "마감일 또는 팝업 종료일", partial: "모든 상품을 구할 수 없으면 일부만 받아도 괜찮습니다", contact: "다른 연락 방법을 원하시나요?", contactP: "Discord, WhatsApp, Instagram…" },
    err: { details: "상품의 상세 정보(에디션, 사이즈, 색상, 수량)를 알려 주세요.", email: "답변을 위해 이메일이 필요합니다.", emailInvalid: "이메일이 올바르지 않은 것 같습니다.", country: "어디로 배송할까요?", photoType: "사진(JPG, PNG, WEBP, HEIC)만 추가할 수 있습니다.", photoMax: "사진은 최대 3장입니다.", send: "문제가 발생했습니다. kizunaproxy@gmail.com 으로 이메일을 보내 주시면 해결해 드리겠습니다." },
    notePaypal: "주문은 PayPal 상품 및 서비스 거래에 표시된 배송 주소로만 발송됩니다.",
    submit: "요청 보내기", sending: "보내는 중…", foot: "무료 견적, 구매 의무 없음. 필요한 정보가 갖춰진 요청에는 24시간 이내에 답변합니다.",
    success: { title: "요청이 접수되었습니다", desc: "24시간 이내에 견적을 보내 드립니다. 메일함을 확인해 주세요.", account: "내 계정에서 보기", create: "계정을 만들어 추적하기", another: "다른 요청 보내기", alt: "{email} 로 이메일을 보내시거나 {phone} 으로 전화하셔도 됩니다." },
  },
  zh: {
    link: { label: "准确的商品链接", placeholder: "https://jp.mercari.com/item/…", hint: "官方商店、Mercari、雅虎拍卖、乐天、日本亚马逊等" },
    photos: { label: "商品照片", hint: "如果没有链接，可上传最多3张照片或截图。", add: "添加照片", remove: "删除" },
    details: { label: "你在找什么？", placeholder: "粘贴链接，或准确描述商品：名称、版本、尺码、颜色、数量……", hint: "链接或照片（在“更多信息”中添加）能帮我们找到准确的商品。信息不完整或不切实际的需求，我们将不予回复。" },
    email: { label: "你的邮箱", placeholder: "you@example.com" },
    country: { label: "寄往", placeholder: "美国、新加坡、澳大利亚……" },
    more: { show: "+ 更多信息（选填）", hide: "− 收起" },
    opt: { name: "你的名字", nameP: "我们怎么称呼你？", budget: "预算", budgetP: "¥10,000 · 80€ · 可商量", quantity: "数量", type: "网上购买还是到店购买？", typeUnsure: "还不确定", typeOnline: "网上购买", typeVisit: "实体店或活动", deadline: "截止日期或快闪店结束日期", partial: "如果无法买齐，我接受只收到部分商品", contact: "想用其他方式联系？", contactP: "Discord、WhatsApp、Instagram……" },
    err: { details: "请告诉我们商品细节（版本、尺码、颜色、数量）。", email: "我们需要你的邮箱来回复。", emailInvalid: "邮箱格式似乎不正确。", country: "要寄往哪里？", photoType: "只能添加照片（JPG、PNG、WEBP、HEIC）。", photoMax: "最多3张照片。", send: "出了点问题。请发邮件到 kizunaproxy@gmail.com，我们会处理。" },
    notePaypal: "订单只会寄往已完成的 PayPal 商品和服务交易中显示的收货地址。",
    submit: "提交需求", sending: "发送中……", foot: "免费报价，无需承诺。信息完整的需求我们会在24小时内回复。",
    success: { title: "需求已收到", desc: "我们会在24小时内回复报价，请留意邮箱。", account: "在我的账户中查看", create: "创建账户以跟踪", another: "提交另一个需求", alt: "你也可以发邮件到 {email} 或致电 {phone} 联系我们。" },
  },
  pt: {
    link: { label: "Link para o produto exato", placeholder: "https://jp.mercari.com/item/…", hint: "Loja oficial, Mercari, Yahoo! Leilões, Rakuten, Amazon Japão…" },
    photos: { label: "Fotos do produto", hint: "Até 3 fotos ou capturas de tela, se você não tiver um link.", add: "Adicionar fotos", remove: "Remover" },
    details: { label: "O que você procura?", placeholder: "Cole um link ou descreva o item exato: nome, edição, tamanho, cor, quantidade…", hint: "Um link ou fotos (em “Mais detalhes”) nos ajudam a encontrar o item exato. Pedidos incompletos ou irreais não receberão resposta." },
    email: { label: "Seu e-mail", placeholder: "voce@exemplo.com" },
    country: { label: "Enviar para", placeholder: "Brasil, Portugal, EUA…" },
    more: { show: "+ Mais detalhes (opcional)", hide: "− Menos" },
    opt: { name: "Seu nome", nameP: "Como devemos chamar você?", budget: "Orçamento", budgetP: "¥10,000 · R$ 400 · flexível", quantity: "Quantidade", type: "Compra online ou na loja?", typeUnsure: "Ainda não sei", typeOnline: "Compra online", typeVisit: "Na loja ou em evento", deadline: "Prazo ou fim do pop-up", partial: "Aceito receber só parte dos itens se nem tudo estiver disponível", contact: "Prefere outro meio de contato?", contactP: "Discord, WhatsApp, Instagram…" },
    err: { details: "Informe os detalhes do item (edição, tamanho, cor, quantidade).", email: "Precisamos de um e-mail para responder.", emailInvalid: "Esse e-mail parece errado.", country: "Para onde devemos enviar?", photoType: "Só é possível adicionar fotos (JPG, PNG, WEBP, HEIC).", photoMax: "No máximo 3 fotos.", send: "Algo deu errado. Escreva para kizunaproxy@gmail.com e nós resolvemos." },
    notePaypal: "Os pedidos são enviados apenas para o endereço de entrega mostrado na transação PayPal Produtos e serviços.",
    submit: "Enviar meu pedido", sending: "Enviando…", foot: "Orçamento grátis, sem compromisso. Respondemos em até 24 horas aos pedidos completos.",
    success: { title: "Pedido recebido", desc: "Responderemos em até 24 horas com um orçamento. Confira seu e-mail.", account: "Ver na minha conta", create: "Criar uma conta para acompanhar", another: "Enviar outro pedido", alt: "Você também pode nos escrever em {email} ou ligar para {phone}." },
  },
  id: {
    link: { label: "Link ke produk yang tepat", placeholder: "https://jp.mercari.com/item/…", hint: "Toko resmi, Mercari, Yahoo! Auctions, Rakuten, Amazon Jepang…" },
    photos: { label: "Foto produk", hint: "Hingga 3 foto atau tangkapan layar, jika Anda tidak punya link.", add: "Tambah foto", remove: "Hapus" },
    details: { label: "Apa yang Anda cari?", placeholder: "Tempel link atau jelaskan barang yang tepat: nama, edisi, ukuran, warna, jumlah…", hint: "Link atau foto (di “Detail lainnya”) membantu kami menemukan barang yang tepat. Permintaan yang tidak lengkap atau tidak realistis tidak akan dibalas." },
    email: { label: "Email Anda", placeholder: "anda@contoh.com" },
    country: { label: "Kirim ke", placeholder: "Indonesia, Singapura, Malaysia…" },
    more: { show: "+ Detail lainnya (opsional)", hide: "− Tutup" },
    opt: { name: "Nama Anda", nameP: "Kami panggil siapa?", budget: "Anggaran", budgetP: "¥10,000 · fleksibel", quantity: "Jumlah", type: "Beli online atau di toko?", typeUnsure: "Belum tahu", typeOnline: "Beli online", typeVisit: "Di toko atau acara", deadline: "Tenggat atau tanggal akhir pop-up", partial: "Saya bersedia menerima sebagian barang saja jika tidak semuanya tersedia", contact: "Ingin cara kontak lain?", contactP: "Discord, WhatsApp, Instagram…" },
    err: { details: "Beri tahu kami detail barangnya (edisi, ukuran, warna, jumlah).", email: "Kami perlu email untuk membalas.", emailInvalid: "Email tampaknya salah.", country: "Mau dikirim ke mana?", photoType: "Hanya foto (JPG, PNG, WEBP, HEIC) yang bisa ditambahkan.", photoMax: "Maksimal 3 foto.", send: "Terjadi kesalahan. Kirim email ke kizunaproxy@gmail.com dan kami akan membantu." },
    notePaypal: "Pesanan hanya dikirim ke alamat pengiriman yang tercantum di transaksi PayPal Barang dan Jasa.",
    submit: "Kirim permintaan saya", sending: "Mengirim…", foot: "Penawaran gratis, tanpa kewajiban. Kami membalas permintaan yang lengkap dalam 24 jam.",
    success: { title: "Permintaan diterima", desc: "Kami akan membalas dalam 24 jam dengan penawaran. Cek kotak masuk Anda.", account: "Lihat di akun saya", create: "Buat akun untuk melacaknya", another: "Kirim permintaan lain", alt: "Anda juga bisa menghubungi kami di {email} atau menelepon {phone}." },
  },
  vi: {
    link: { label: "Link đến đúng sản phẩm", placeholder: "https://jp.mercari.com/item/…", hint: "Cửa hàng chính hãng, Mercari, Yahoo! Auctions, Rakuten, Amazon Nhật…" },
    photos: { label: "Ảnh sản phẩm", hint: "Tối đa 3 ảnh hoặc ảnh chụp màn hình, nếu bạn không có link.", add: "Thêm ảnh", remove: "Xóa" },
    details: { label: "Bạn đang tìm gì?", placeholder: "Dán link hoặc mô tả chính xác món hàng: tên, phiên bản, kích cỡ, màu sắc, số lượng…", hint: "Link hoặc ảnh (trong “Thêm chi tiết”) giúp chúng tôi tìm đúng món hàng. Các yêu cầu thiếu thông tin hoặc không thực tế sẽ không được trả lời." },
    email: { label: "Email của bạn", placeholder: "ban@vidu.com" },
    country: { label: "Gửi đến", placeholder: "Việt Nam, Mỹ, Úc…" },
    more: { show: "+ Thêm chi tiết (không bắt buộc)", hide: "− Thu gọn" },
    opt: { name: "Tên của bạn", nameP: "Chúng tôi gọi bạn là gì?", budget: "Ngân sách", budgetP: "¥10,000 · linh hoạt", quantity: "Số lượng", type: "Mua online hay tại cửa hàng?", typeUnsure: "Chưa chắc", typeOnline: "Mua online", typeVisit: "Tại cửa hàng hoặc sự kiện", deadline: "Hạn chót hoặc ngày kết thúc pop-up", partial: "Tôi đồng ý nhận một phần nếu không có đủ hàng", contact: "Muốn liên hệ cách khác?", contactP: "Discord, WhatsApp, Instagram…" },
    err: { details: "Hãy cho chúng tôi chi tiết sản phẩm (phiên bản, kích cỡ, màu sắc, số lượng).", email: "Chúng tôi cần email để trả lời.", emailInvalid: "Email có vẻ không đúng.", country: "Gửi hàng đến đâu?", photoType: "Chỉ có thể thêm ảnh (JPG, PNG, WEBP, HEIC).", photoMax: "Tối đa 3 ảnh.", send: "Đã xảy ra lỗi. Hãy gửi email đến kizunaproxy@gmail.com để chúng tôi xử lý." },
    notePaypal: "Đơn hàng chỉ được gửi đến địa chỉ giao hàng ghi trong giao dịch PayPal Hàng hóa và dịch vụ.",
    submit: "Gửi yêu cầu", sending: "Đang gửi…", foot: "Báo giá miễn phí, không ràng buộc. Chúng tôi trả lời yêu cầu đầy đủ thông tin trong 24 giờ.",
    success: { title: "Đã nhận yêu cầu", desc: "Chúng tôi sẽ trả lời kèm báo giá trong 24 giờ. Hãy kiểm tra hộp thư.", account: "Xem trong tài khoản", create: "Tạo tài khoản để theo dõi", another: "Gửi yêu cầu khác", alt: "Bạn cũng có thể gửi email đến {email} hoặc gọi {phone}." },
  },
  nl: {
    link: { label: "Link naar het exacte product", placeholder: "https://jp.mercari.com/item/…", hint: "Officiële winkel, Mercari, Yahoo! Veilingen, Rakuten, Amazon Japan…" },
    photos: { label: "Foto's van het product", hint: "Tot 3 foto's of screenshots, als je geen link hebt.", add: "Foto's toevoegen", remove: "Verwijderen" },
    details: { label: "Wat zoek je?", placeholder: "Plak een link of beschrijf het exacte artikel: naam, editie, maat, kleur, aantal…", hint: "Een link of foto's (bij „Meer details”) helpen ons het exacte artikel te vinden. Onvolledige of onrealistische aanvragen krijgen geen antwoord." },
    email: { label: "Je e-mail", placeholder: "jij@voorbeeld.nl" },
    country: { label: "Verzenden naar", placeholder: "Nederland, België, Duitsland…" },
    more: { show: "+ Meer details (optioneel)", hide: "− Minder" },
    opt: { name: "Je naam", nameP: "Hoe mogen we je noemen?", budget: "Budget", budgetP: "¥10,000 · € 80 · flexibel", quantity: "Aantal", type: "Online kopen of in de winkel?", typeUnsure: "Weet ik nog niet", typeOnline: "Online kopen", typeVisit: "In de winkel of op een event", deadline: "Deadline of einddatum pop-up", partial: "Ik vind het goed om maar een deel van de artikelen te krijgen als niet alles beschikbaar is", contact: "Liever een andere manier van contact?", contactP: "Discord, WhatsApp, Instagram…" },
    err: { details: "Geef ons de details van het artikel (editie, maat, kleur, aantal).", email: "We hebben een e-mail nodig om te antwoorden.", emailInvalid: "Dit e-mailadres lijkt niet te kloppen.", country: "Waar moeten we het naartoe sturen?", photoType: "Alleen foto's (JPG, PNG, WEBP, HEIC) kunnen worden toegevoegd.", photoMax: "Maximaal 3 foto's.", send: "Er ging iets mis. Mail ons op kizunaproxy@gmail.com en we lossen het op." },
    notePaypal: "Bestellingen worden alleen verzonden naar het afleveradres in de afgeronde PayPal-transactie (goederen en diensten).",
    submit: "Aanvraag versturen", sending: "Versturen…", foot: "Gratis offerte, vrijblijvend. Volledige aanvragen beantwoorden we binnen 24 uur.",
    success: { title: "Aanvraag ontvangen", desc: "We antwoorden binnen 24 uur met een offerte. Check je inbox.", account: "Bekijken in mijn account", create: "Account aanmaken om te volgen", another: "Nog een aanvraag versturen", alt: "Je kunt ons ook mailen op {email} of bellen op {phone}." },
  },
};

export function requestCopy(lang?: string): RequestCopy {
  return REQUEST_COPY[lang || "en"] || REQUEST_COPY.en;
}
