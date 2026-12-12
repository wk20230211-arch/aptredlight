/* APTREDLIGHT • one enquiry form shared between the homepage and a native dialog. */
(() => {
  'use strict';
  if (window.aptQuoteInstalled || !window.HTMLDialogElement || !window.crypto?.randomUUID ||
      /^\/(?:admin|api|wp-admin|cms\/wp-|media\/|library-assets\/)/i.test(location.pathname)) return;
  window.aptQuoteInstalled = true;
  const endpoint = 'https://aptredlight-wellness.wk20230211.chatgpt.site/api/leads/submit?notification=browser';
  const email = 'hello@aptredlight.com';
  const key = 'apt_quote_popup_closed';
  const dictionary = /*translations*/{"en":{"help":"Ask about samples, bulk pricing or private labels.","product":"Product or model","quantity":"Quantity","amount":"2 samples or 100 units","buyer":"Who are you buying for?","optional":"Optional","tip":"Tell us about your target market, logo or packaging needs.","company":"Company","consent":"I agree that APTREDLIGHT may store my request and contact me about it.","privacy":"Privacy notice","thanks":"Thank you. We’ve received your request.","again":"New request","required":"Please fill in this field.","invalid":"Enter a valid email address.","failure":"We couldn’t confirm receipt. Please retry or email us.","close":"Close","name":"English","nameLbl":"Name","emailLbl":"Email","countryLbl":"Country","phoneLbl":"Phone/WhatsApp","msgLbl":"Message","submitting":"Submitting...","types":["Brand","Distributor","Online Store","Beauty Salon","Gym","Spa and sauna","Personal use","Other"],"request":"Request a quote","language":"Language","factory":"Our factory","contact":"Contact"},"zh-CN":{"help":"可咨询样品、批量价格和贴牌定制。","product":"产品或型号","quantity":"采购数量","amount":"例如，2 台样品或 100 台批量订单","buyer":"采购用途","optional":"选填","tip":"请说明目标市场、商标、包装或其他定制要求。","company":"公司或品牌","consent":"我同意 APTREDLIGHT 保存本次询盘，并就此与我联系。","privacy":"隐私声明","thanks":"询盘已收到，谢谢！","again":"发送新询盘","required":"请填写此项。","invalid":"请输入有效的邮箱地址。","failure":"暂时无法确认是否收到，请重试或发邮件给我们。","close":"关闭","name":"简体中文","nameLbl":"姓名","emailLbl":"邮箱","countryLbl":"国家/地区","phoneLbl":"电话 / WhatsApp","msgLbl":"询盘内容","submitting":"正在提交...","types":["品牌商","经销商","线上店铺","美容院","健身房","水疗与桑拿","个人使用","其他"],"request":"获取报价","language":"选择语言","factory":"深圳工厂","contact":"联系我们"},"de":{"help":"Fragen Sie nach Mustern, Staffelpreisen oder Eigenmarken.","product":"Produkt oder Modell","quantity":"Menge","amount":"2 Muster oder 100 Stück","buyer":"Für wen kaufen Sie ein?","optional":"Optional","tip":"Nennen Sie uns Ihren Zielmarkt und Ihre Wünsche zu Logo oder Verpackung.","company":"Unternehmen","consent":"Ich bin damit einverstanden, dass APTREDLIGHT meine Anfrage speichert und mich dazu kontaktiert.","privacy":"Datenschutz","thanks":"Vielen Dank. Ihre Anfrage ist eingegangen.","again":"Neue Anfrage","required":"Bitte füllen Sie dieses Feld aus.","invalid":"Geben Sie eine gültige E-Mail-Adresse ein.","failure":"Eingang unbestätigt. Bitte erneut versuchen oder per E-Mail anfragen.","close":"Schließen","name":"Deutsch","nameLbl":"Name","emailLbl":"E-Mail","countryLbl":"Land","phoneLbl":"Telefon/WhatsApp","msgLbl":"Nachricht","submitting":"Wird gesendet...","types":["Marke","Vertriebspartner","Online-Shop","Schönheitssalon","Fitnessstudio","Spa & Sauna","Privatgebrauch","Sonstiges"],"request":"Angebot anfragen","language":"Sprache","factory":"Fertigung","contact":"Kontakt"},"fr":{"help":"Demandez un échantillon, un tarif de gros ou une offre en marque blanche.","product":"Produit ou modèle","quantity":"Quantité","amount":"2 échantillons ou 100 unités","buyer":"Pour qui achetez-vous ?","optional":"Facultatif","tip":"Précisez votre marché cible et vos besoins en matière de logo ou d’emballage.","company":"Entreprise","consent":"J’accepte qu’APTREDLIGHT enregistre ma demande et me contacte à ce sujet.","privacy":"Confidentialité","thanks":"Merci. Nous avons reçu votre demande.","again":"Nouvelle demande","required":"Veuillez remplir ce champ.","invalid":"Saisissez une adresse e-mail valide.","failure":"Réception non confirmée. Réessayez ou contactez-nous par e-mail.","close":"Fermer","name":"Français","nameLbl":"Nom","emailLbl":"E-mail","countryLbl":"Pays","phoneLbl":"Téléphone/WhatsApp","msgLbl":"Message","submitting":"Envoi en cours...","types":["Marque","Distributeur","Boutique en ligne","Salon de beauté","Salle de sport","Spa et sauna","Usage personnel","Autre"],"request":"Demander un devis","language":"Langue","factory":"Notre usine","contact":"Contact"},"es":{"help":"Consulta sobre muestras, precios por volumen o marca propia.","product":"Producto o modelo","quantity":"Cantidad","amount":"2 muestras o 100 unidades","buyer":"¿Para quién compras?","optional":"Opcional","tip":"Indica el mercado de destino y tus requisitos de marca o embalaje.","company":"Empresa","consent":"Acepto que APTREDLIGHT guarde mi solicitud y me contacte al respecto.","privacy":"Privacidad","thanks":"Gracias. Hemos recibido tu solicitud.","again":"Nueva solicitud","required":"Completa este campo.","invalid":"Introduce un correo válido.","failure":"No se pudo confirmar la recepción. Vuelve a intentarlo o escríbenos.","close":"Cerrar","name":"Español","nameLbl":"Nombre","emailLbl":"Correo electrónico","countryLbl":"País","phoneLbl":"Teléfono/WhatsApp","msgLbl":"Mensaje","submitting":"Enviando...","types":["Marca","Distribuidor","Tienda online","Salón de belleza","Gimnasio","Spa y sauna","Uso personal","Otro"],"request":"Pedir presupuesto","language":"Idioma","factory":"Fábrica","contact":"Contacto"},"pt":{"help":"Consulte amostras, preços por volume ou marca própria.","product":"Produto ou modelo","quantity":"Quantidade","amount":"2 amostras ou 100 unidades","buyer":"Para quem é a compra?","optional":"Opcional","tip":"Informe o mercado de destino e os requisitos de marca ou embalagem.","company":"Empresa","consent":"Concordo que a APTREDLIGHT guarde minha solicitação e entre em contato sobre ela.","privacy":"Privacidade","thanks":"Obrigado. Recebemos sua solicitação.","again":"Nova solicitação","required":"Preencha este campo.","invalid":"Digite um e-mail válido.","failure":"Não foi possível confirmar o recebimento. Tente novamente ou envie um e-mail.","close":"Fechar","name":"Português","nameLbl":"Nome","emailLbl":"E-mail","countryLbl":"País","phoneLbl":"Telefone/WhatsApp","msgLbl":"Mensagem","submitting":"Enviando...","types":["Marca","Distribuidor","Loja online","Salão de beleza","Academia","Spa e sauna","Uso pessoal","Outro"],"request":"Solicitar orçamento","language":"Idioma","factory":"Fábrica","contact":"Contato"},"it":{"help":"Richiedi campioni, prezzi per quantità o un’offerta a marchio privato.","product":"Prodotto o modello","quantity":"Quantità","amount":"2 campioni o 100 unità","buyer":"Per chi acquisti?","optional":"Facoltativo","tip":"Indica il mercato di destinazione e le esigenze per logo o confezione.","company":"Azienda","consent":"Acconsento alla registrazione della mia richiesta e a essere contattato da APTREDLIGHT in merito.","privacy":"Privacy","thanks":"Grazie. Abbiamo ricevuto la tua richiesta.","again":"Nuova richiesta","required":"Compila questo campo.","invalid":"Inserisci un indirizzo e-mail valido.","failure":"Ricezione non confermata. Riprova o scrivici via e-mail.","close":"Chiudi","name":"Italiano","nameLbl":"Nome","emailLbl":"Email","countryLbl":"Paese","phoneLbl":"Telefono/WhatsApp","msgLbl":"Messaggio","submitting":"Invio...","types":["Marchio","Distributore","Negozio online","Centro estetico","Palestra","Spa e sauna","Uso personale","Altro"],"request":"Chiedi un preventivo","language":"Lingua","factory":"Stabilimento","contact":"Contatti"},"ru":{"help":"Узнайте о пробных образцах, оптовых ценах и выпуске под вашим брендом.","product":"Продукт или модель","quantity":"Количество","amount":"2 образца или 100 штук","buyer":"Для кого вы закупаете товар?","optional":"Необязательно","tip":"Опишите целевой рынок, требования к логотипу и упаковке.","company":"Компания","consent":"Я разрешаю APTREDLIGHT сохранить мою заявку и связаться со мной по этому вопросу.","privacy":"Конфиденциальность","thanks":"Спасибо. Мы получили вашу заявку.","again":"Новая заявка","required":"Заполните это поле.","invalid":"Укажите корректный адрес электронной почты.","failure":"Получение не подтверждено. Повторите попытку или напишите нам.","close":"Закрыть","name":"Русский","nameLbl":"Имя","emailLbl":"Эл. почта","countryLbl":"Страна","phoneLbl":"Телефон/WhatsApp","msgLbl":"Сообщение","submitting":"Отправка...","types":["Бренд","Дистрибьютор","Интернет-магазин","Салон красоты","Спортзал","Спа и сауна","Личное использование","Другое"],"request":"Запросить цену","language":"Язык","factory":"Производство","contact":"Контакты"},"ko":{"help":"샘플, 대량 구매 가격, 자체 브랜드 제작에 대해 문의하세요.","product":"제품 또는 모델","quantity":"수량","amount":"샘플 2개 또는 100개","buyer":"구매 대상","optional":"선택 사항","tip":"판매 국가와 로고, 포장 등 필요한 사항을 알려 주세요.","company":"회사명","consent":"APTREDLIGHT가 문의 내용을 저장하고 답변을 위해 연락하는 데 동의합니다.","privacy":"개인정보 처리방침","thanks":"문의가 접수되었습니다. 감사합니다.","again":"새 문의","required":"이 항목을 입력하세요.","invalid":"올바른 이메일 주소를 입력하세요.","failure":"접수를 확인할 수 없습니다. 다시 시도하거나 이메일을 보내 주세요.","close":"닫기","name":"한국어","nameLbl":"이름","emailLbl":"이메일","countryLbl":"국가","phoneLbl":"전화/WhatsApp","msgLbl":"문의 내용","submitting":"제출 중...","types":["브랜드","유통사","온라인 스토어","뷰티 샵","피트니스/짐","스파 및 사우나","개인 사용","기타"],"request":"견적 요청","language":"언어","factory":"생산 시설","contact":"문의"},"ar":{"help":"استفسر عن العيّنات وأسعار الجملة والتصنيع بعلامتك التجارية.","product":"المنتج أو الطراز","quantity":"الكمية","amount":"عيّنتان أو 100 وحدة","buyer":"لمن تشتري؟","optional":"اختياري","tip":"اذكر السوق المستهدف ومتطلبات الشعار أو التغليف.","company":"الشركة","consent":"أوافق على أن تحفظ APTREDLIGHT طلبي وتتواصل معي بشأنه.","privacy":"إشعار الخصوصية","thanks":"شكرًا لك. تلقّينا طلبك.","again":"طلب جديد","required":"يرجى إكمال هذا الحقل.","invalid":"أدخل بريدًا إلكترونيًا صالحًا.","failure":"تعذّر تأكيد الاستلام. حاول مجددًا أو راسلنا عبر البريد الإلكتروني.","close":"إغلاق","name":"العربية","nameLbl":"الاسم","emailLbl":"البريد الإلكتروني","countryLbl":"الدولة","phoneLbl":"الهاتف / واتساب","msgLbl":"الرسالة","submitting":"جارٍ الإرسال...","types":["علامة تجارية","موزّع","متجر إلكتروني","صالون تجميل","نادي رياضي","سبا وساونا","استخدام شخصي","أخرى"],"request":"اطلب عرض سعر","language":"اللغة","factory":"المصنع","contact":"تواصل معنا"},"ja":{"help":"サンプル、量産価格、プライベートブランドについてご相談ください。","product":"製品・型番","quantity":"数量","amount":"例：サンプル2台、量産100台","buyer":"ご購入先・用途","optional":"任意","tip":"販売予定の国やロゴ、パッケージのご要望をお知らせください。","company":"会社名","consent":"APTREDLIGHT が問い合わせ内容を保存し、本件について連絡することに同意します。","privacy":"プライバシーポリシー","thanks":"お問い合わせを受け付けました。","again":"新しいお問い合わせ","required":"この項目を入力してください。","invalid":"有効なメールアドレスを入力してください。","failure":"受付を確認できませんでした。再度お試しいただくか、メールでご連絡ください。","close":"閉じる","name":"日本語","nameLbl":"お名前","emailLbl":"メールアドレス","countryLbl":"国・地域","phoneLbl":"電話 / WhatsApp","msgLbl":"お問い合わせ内容","submitting":"送信中...","types":["ブランド事業者","販売代理店","オンラインショップ","ビューティーサロン","ジム","スパ・サウナ","個人利用","その他"],"request":"見積もりを依頼","language":"言語","factory":"工場紹介","contact":"お問い合わせ"},"sv":{"help":"Fråga om prover, volympriser eller eget varumärke.","product":"Produkt eller modell","quantity":"Antal","amount":"2 prover eller 100 enheter","buyer":"Vem köper du för?","optional":"Valfritt","tip":"Ange din målmarknad och dina önskemål om logotyp eller förpackning.","company":"Företag","consent":"Jag godkänner att APTREDLIGHT sparar min förfrågan och kontaktar mig om den.","privacy":"Integritetspolicy","thanks":"Tack. Vi har tagit emot din förfrågan.","again":"Ny förfrågan","required":"Fyll i fältet.","invalid":"Ange en giltig e-postadress.","failure":"Vi kunde inte bekräfta mottagandet. Försök igen eller mejla oss.","close":"Stäng","name":"Svenska","nameLbl":"Namn","emailLbl":"E-post","countryLbl":"Land","phoneLbl":"Telefon/WhatsApp","msgLbl":"Meddelande","submitting":"Skickar...","types":["Varumärke","Distributör","Webbutik","Skönhetssalong","Gym","Spa och bastu","Personligt bruk","Annat"],"request":"Begär offert","language":"Språk","factory":"Vår fabrik","contact":"Kontakt"},"pl":{"help":"Zapytaj o próbki, ceny hurtowe lub produkcję pod własną marką.","product":"Produkt lub model","quantity":"Ilość","amount":"2 próbki lub 100 sztuk","buyer":"Dla kogo kupujesz?","optional":"Opcjonalnie","tip":"Opisz rynek docelowy i wymagania dotyczące logo lub opakowania.","company":"Firma","consent":"Zgadzam się na zapisanie mojego zapytania przez APTREDLIGHT i kontakt w tej sprawie.","privacy":"Polityka prywatności","thanks":"Dziękujemy. Otrzymaliśmy zapytanie.","again":"Nowe zapytanie","required":"Wypełnij to pole.","invalid":"Wpisz poprawny adres e-mail.","failure":"Nie udało się potwierdzić odbioru. Spróbuj ponownie lub napisz do nas.","close":"Zamknij","name":"Polski","nameLbl":"Imię i nazwisko","emailLbl":"E-mail","countryLbl":"Kraj","phoneLbl":"Telefon/WhatsApp","msgLbl":"Wiadomość","submitting":"Wysyłanie...","types":["Marka","Dystrybutor","Sklep internetowy","Salon kosmetyczny","Siłownia","Spa i sauna","Użytek osobisty","Inne"],"request":"Poproś o wycenę","language":"Język","factory":"Fabryka","contact":"Kontakt"},"hu":{"help":"Érdeklődjön a mintákról, a mennyiségi árakról vagy a saját márkás gyártásról.","product":"Termék vagy modell","quantity":"Mennyiség","amount":"2 minta vagy 100 darab","buyer":"Kinek vásárol?","optional":"Nem kötelező","tip":"Adja meg a célpiacot, valamint a logóra és csomagolásra vonatkozó igényeket.","company":"Cég","consent":"Hozzájárulok, hogy az APTREDLIGHT tárolja a kérésemet, és ezzel kapcsolatban megkeressen.","privacy":"Adatvédelem","thanks":"Köszönjük. Megkaptuk a kérését.","again":"Új ajánlatkérés","required":"Töltse ki ezt a mezőt.","invalid":"Érvényes e-mail-címet adjon meg.","failure":"Nem sikerült megerősíteni az átvételt. Próbálja újra, vagy írjon nekünk.","close":"Bezárás","name":"Magyar","nameLbl":"Név","emailLbl":"E-mail","countryLbl":"Ország","phoneLbl":"Telefon/WhatsApp","msgLbl":"Üzenet","submitting":"Küldés...","types":["Márka","Forgalmazó","Webáruház","Szépségszalon","Edzőterem","Spa és szauna","Saját használatra","Egyéb"],"request":"Ajánlatkérés","language":"Nyelv","factory":"Gyárunk","contact":"Kapcsolat"},"cs":{"help":"Zeptejte se na vzorky, množstevní ceny nebo výrobu pod vlastní značkou.","product":"Produkt nebo model","quantity":"Množství","amount":"2 vzorky nebo 100 kusů","buyer":"Pro koho nakupujete?","optional":"Volitelné","tip":"Uveďte cílový trh a požadavky na logo nebo balení.","company":"Společnost","consent":"Souhlasím s tím, aby společnost APTREDLIGHT uložila mou poptávku a kontaktovala mě v této věci.","privacy":"Ochrana soukromí","thanks":"Děkujeme. Vaši poptávku jsme obdrželi.","again":"Nová poptávka","required":"Vyplňte toto pole.","invalid":"Zadejte platnou e-mailovou adresu.","failure":"Přijetí se nepodařilo potvrdit. Zkuste to znovu nebo nám napište.","close":"Zavřít","name":"Čeština","nameLbl":"Jméno","emailLbl":"E-mail","countryLbl":"Země","phoneLbl":"Telefon/WhatsApp","msgLbl":"Zpráva","submitting":"Odesílání...","types":["Značka","Distributor","E-shop","Kosmetický salon","Posilovna","Spa a sauna","Osobní použití","Jiné"],"request":"Poptat cenu","language":"Jazyk","factory":"Výroba","contact":"Kontakt"},"da":{"help":"Spørg om prøver, mængdepriser eller produktion under eget mærke.","product":"Produkt eller model","quantity":"Antal","amount":"2 prøver eller 100 enheder","buyer":"Hvem køber du til?","optional":"Valgfrit","tip":"Beskriv dit marked og dine ønsker til logo eller emballage.","company":"Virksomhed","consent":"Jeg accepterer, at APTREDLIGHT gemmer min henvendelse og kontakter mig om den.","privacy":"Privatlivspolitik","thanks":"Tak. Vi har modtaget din henvendelse.","again":"Ny forespørgsel","required":"Udfyld feltet.","invalid":"Indtast en gyldig e-mailadresse.","failure":"Vi kunne ikke bekræfte modtagelsen. Prøv igen, eller send en e-mail.","close":"Luk","name":"Dansk","nameLbl":"Navn","emailLbl":"E-mail","countryLbl":"Land","phoneLbl":"Telefon/WhatsApp","msgLbl":"Besked","submitting":"Indsender...","types":["Brand","Distributør","Webshop","Skønhedssalon","Fitnesscenter","Spa og sauna","Personligt brug","Andet"],"request":"Få et tilbud","language":"Sprog","factory":"Fabrik","contact":"Kontakt"},"zh-TW":{"help":"可詢問樣品、批量價格與自有品牌代工。","product":"產品或型號","quantity":"採購數量","amount":"例如，2 台樣品或 100 台量產訂單","buyer":"採購用途","optional":"選填","tip":"請說明目標市場、商標、包裝或其他客製需求。","company":"公司或品牌","consent":"我同意 APTREDLIGHT 儲存本次詢問內容，並就此與我聯絡。","privacy":"隱私權聲明","thanks":"已收到您的詢問，謝謝！","again":"提出新詢問","required":"請填寫此欄位。","invalid":"請輸入有效的電子郵件地址。","failure":"暫時無法確認是否收到，請重試或寄信給我們。","close":"關閉","name":"繁體中文","nameLbl":"姓名","emailLbl":"電子郵件","countryLbl":"國家/地區","phoneLbl":"電話 / WhatsApp","msgLbl":"詢問內容","submitting":"正在提交...","types":["品牌商","經銷商","線上商店","美容院","健身房","水療與三溫暖","個人使用","其他"],"request":"索取報價","language":"選擇語言","factory":"深圳工廠","contact":"聯絡我們"},"nl":{"help":"Vraag naar proefmodellen, staffelprijzen of uw eigen merk.","product":"Product of model","quantity":"Aantal","amount":"2 proefmodellen of 100 stuks","buyer":"Voor wie koopt u in?","optional":"Optioneel","tip":"Beschrijf uw afzetmarkt en uw wensen voor het logo of de verpakking.","company":"Bedrijf","consent":"Ik geef APTREDLIGHT toestemming om mijn aanvraag op te slaan en hierover contact met mij op te nemen.","privacy":"Privacyverklaring","thanks":"Bedankt. We hebben uw aanvraag ontvangen.","again":"Nieuwe aanvraag","required":"Vul dit veld in.","invalid":"Vul een geldig e-mailadres in.","failure":"Ontvangst niet bevestigd. Probeer het opnieuw of mail ons.","close":"Sluiten","name":"Nederlands","nameLbl":"Naam","emailLbl":"E-mail","countryLbl":"Land","phoneLbl":"Telefoon/WhatsApp","msgLbl":"Bericht","submitting":"Verzenden...","types":["Merk","Distributeur","Webshop","Schoonheidssalon","Sportschool","Spa en sauna","Persoonlijk gebruik","Anders"],"request":"Offerte aanvragen","language":"Taal","factory":"Onze fabriek","contact":"Contact"},"fi":{"help":"Kysy näytteistä, erähinnoista tai valmistuksesta omalla tuotemerkilläsi.","product":"Tuote tai malli","quantity":"Määrä","amount":"2 näytettä tai 100 kappaletta","buyer":"Kenelle ostat?","optional":"Valinnainen","tip":"Kerro kohdemarkkinoista ja logoa tai pakkausta koskevista toiveista.","company":"Yritys","consent":"Hyväksyn, että APTREDLIGHT tallentaa pyyntöni ja ottaa minuun yhteyttä sen johdosta.","privacy":"Tietosuojaseloste","thanks":"Kiitos. Olemme vastaanottaneet pyyntösi.","again":"Uusi tarjouspyyntö","required":"Täytä tämä kenttä.","invalid":"Anna kelvollinen sähköpostiosoite.","failure":"Vastaanottoa ei voitu vahvistaa. Yritä uudelleen tai lähetä sähköpostia.","close":"Sulje","name":"Suomi","nameLbl":"Nimi","emailLbl":"Sähköposti","countryLbl":"Maa","phoneLbl":"Puhelin/WhatsApp","msgLbl":"Viesti","submitting":"Lähetetään...","types":["Tuotemerkki","Jälleenmyyjä","Verkkokauppa","Kauneushoitola","Kuntosali","Kylpylä ja sauna","Oma käyttö","Muu"],"request":"Pyydä tarjous","language":"Kieli","factory":"Tehdas","contact":"Yhteystiedot"},"ga":{"help":"Fiafraigh faoi shamplaí, praghsanna mórdhíola nó do bhranda féin.","product":"Táirge nó samhail","quantity":"Cainníocht","amount":"2 shampla nó 100 aonad","buyer":"Cé dó a bhfuil tú ag ceannach?","optional":"Roghnach","tip":"Luaigh an spriocmhargadh agus na riachtanais don lógó nó don phacáistiú.","company":"Cuideachta","consent":"Aontaím go stórálfaidh APTREDLIGHT m’iarratas agus go rachaidh sé i dteagmháil liom faoi.","privacy":"Príobháideachas","thanks":"Go raibh maith agat. Fuaireamar d’iarratas.","again":"Iarratas nua","required":"Líon isteach an réimse seo.","invalid":"Cuir isteach seoladh ríomhphoist bailí.","failure":"Níorbh fhéidir an t-iarratas a dheimhniú. Bain triail eile as nó seol ríomhphost chugainn.","close":"Dún","name":"Gaeilge","nameLbl":"Ainm","emailLbl":"Ríomhphost","countryLbl":"Tír","phoneLbl":"Fón/WhatsApp","msgLbl":"Teachtaireacht","submitting":"Á chur isteach...","types":["Branda","Dáileoir","Siopa ar líne","Sciamhlann","Giomnáisiam","Spá agus sabhna","Úsáid phearsanta","Eile"],"request":"Iarr luachan","language":"Teanga","factory":"Ár monarcha","contact":"Teagmháil"}}/*end translations*/;
  const preference = 'apt_quote_locale_v1';
  function chooseLanguage() {
    const lang = document.documentElement.lang;
    if (lang !== 'en' && Object.hasOwn(dictionary,lang)) return lang;
    try {
      const prior = localStorage.getItem(preference);
      if(Object.hasOwn(dictionary,prior)) return prior;
    } catch {}
    // Do not redirect the site or force a browser locale on an English visitor.
    return 'en';
  }
  const day = 86400000;
  const styles = `
    :host {all:initial; display:block; min-width:0; font:400 16px/1.45 -apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif; color:#191a20; text-align:left; color-scheme:light}
    * {box-sizing:border-box}
    [hidden]{display:none!important}
    h2,p,fieldset,legend,form {padding:0;margin:0;border:0}
    a {color:inherit;text-underline-offset:3px}
    button,input,textarea {font:inherit;color:inherit}
    button,summary,input[type=checkbox] {cursor:pointer}
    :focus-visible {outline:3px solid #b42b46;outline-offset:3px}
    dialog {position:fixed;inset:0;width:min(922px,calc(100% - 40px));max-width:none;max-height:calc(100vh - 40px);max-height:calc(100dvh - 40px);margin:auto;padding:0;border:none;border-radius:18px;overflow:auto;overscroll-behavior:contain;background:white;color:inherit;box-shadow:0 28px 100px #0c04064d}
    dialog::backdrop {background:rgb(18 15 20 / 61%);backdrop-filter:blur(4px)}
    @media(prefers-reduced-motion:no-preference){dialog[open]{animation:show .18s ease-out}@keyframes show{from{opacity:0;transform:translateY(8px)}}}
    .panel {display:grid;grid-template-columns:34% minmax(0,1fr);isolation:isolate}
    .cover {background:#331317;position:relative;min-height:100%;overflow:hidden;color:#fff;display:flex;flex-direction:column;justify-content:space-between;padding:34px 28px 32px}
    .cover:before {content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(17,8,10,.73) 0%,rgba(35,10,18,.06) 36%,rgba(32,5,10,.01) 54%,rgba(19,10,12,.88) 81%,#170e11),url('https://www.aptredlight.com/assets/apt-home-original-v1/factory-upright-panel-front.2dabd3b439b62584.webp') 35% 50%/cover no-repeat}
    .cover>* {position:relative}
    .wordmark {width:184px;max-width:100%;height:auto;filter:brightness(0) invert(1)}
    .cover .eyebrow {font-size:12px;font-weight:700;color:#f2d4d7;letter-spacing:.12em;text-transform:uppercase}
    .cover .team {font-size:25px;line-height:1.18;letter-spacing:-.025em;font-weight:600;margin:8px 0 19px}
    .cover a {display:flex;align-items:center;gap:9px;font-size:15px;text-decoration:none;min-height:32px}
    .cover a:hover {text-decoration:underline}
    .cover svg {width:17px;height:17px;stroke:currentColor;stroke-width:1.7;fill:none;stroke-linecap:round;stroke-linejoin:round}
    .main {min-width:0;padding:31px 36px 30px;position:relative}
    .close {position:relative;z-index:2;float:right;display:grid;place-items:center;margin:-15px -21px 0 0;width:42px;height:42px;border:0;border-radius:50%;background:white}
    .close:hover {background:#f4f4f5}
    .close svg {width:22px;stroke:#38373c;stroke-width:1.8}
    h2:focus {outline:0}
    h2 {font-size:30px;line-height:1.17;letter-spacing:-.035em;font-weight:675;padding-right:32px}
    .intro {margin:6px 0 20px;color:#5a5b64;font-size:16px}
    .inline {background:white;padding:clamp(19px,2.6vw,36px);border:1px solid #e3dfe0;border-radius:16px;box-shadow:0 10px 36px #2611160a}
    .fields {display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:13px 16px;min-width:0}
    label,legend,summary {font-size:14px;font-weight:600}
    .field {display:grid;gap:5px;min-width:0}
    .req {color:#aa1935}
    input:not([type=checkbox]),textarea {display:block;min-height:44px;border:1px solid #bfc1c7;background:#fff;border-radius:8px;padding:10px 12px;margin:0;min-width:0;width:100%;line-height:1.35;font-size:16px;font-weight:400;box-shadow:none}
    textarea {resize:vertical;min-height:78px}
    input::placeholder,textarea::placeholder {color:#70727c;opacity:1;font-size:15px}
    input:not([type=checkbox]):focus,textarea:focus {outline:0;border-color:#ab213b;box-shadow:0 0 0 3px #f8e3e7}
    .full {grid-column:1/-1}
    fieldset {min-width:0}
    legend {margin-bottom:7px}
    .optional {font-size:13px;color:#666871;font-weight:400;margin-left:6px}
    .types {display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:7px}
    .type {cursor:pointer;position:relative;display:inline-flex;font-size:14px;font-weight:500}
    .type span {width:100%;display:flex;align-items:center;justify-content:center;border:1px solid #d2d3d8;min-height:34px;padding:6px 5px;border-radius:20px;line-height:1.25}
    .type input {appearance:none;position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0}
    .type:hover span {border-color:#aa1935}
    .type input:checked + span {border-color:#aa1935;background:#fbe9ec;color:#88122b;box-shadow:inset 0 0 0 .5px #aa1935}
    .type input:checked + span:before {content:'✓';margin-right:5px;font-size:13px;font-weight:bold}
    .type input:focus-visible + span {outline:2px solid #a61935;outline-offset:2px}
    details {margin-top:-4px}
    summary {display:flex;align-items:center;min-height:36px;gap:8px;color:#86223a;width:fit-content}
    summary::-webkit-details-marker {display:none}
    summary:before {content:'+';font-size:21px;font-weight:400;line-height:1}
    details[open] summary:before {content:'−'}
    details .fields {margin:7px 0 15px}
    .consent {display:flex;gap:10px;align-items:flex-start;font-size:14px;font-weight:400;line-height:1.46;color:#454751;margin:5px 0 16px}
    .consent input {width:18px;height:18px;flex:none;accent-color:#a61935;margin:1px 0}
    .send {width:100%;min-height:48px;border:0;border-radius:9px;background:#aa1935;color:#fff;font-weight:600;font-size:16px;transition:background .15s}
    .send:hover {background:#86102a}
    .send:disabled {background:#86525d;cursor:wait}
    .status:not(:empty){margin-top:12px;color:#991c2a;font-size:15px}
    .fallback {display:none;color:#565861;font-size:14px;text-align:center;margin:14px 0 0}
    .success {padding:40px 0;display:grid;gap:16px;align-content:center;min-height:290px}
    .success strong {font-size:24px;letter-spacing:-.025em}
    .success p {font-size:16px;color:#454751}
    .success button {justify-self:start;background:white;color:#911631;border:1px solid #911631;padding:10px 17px;border-radius:8px}
    @media(max-width:820px){
      .panel {display:block}.cover{display:none}.fallback{display:block}
      dialog {width:min(590px,calc(100% - 28px))}
    }
    @media(min-width:821px) and (max-width:945px){.types{grid-template-columns:repeat(4,minmax(0,1fr))}.type span{padding:6px 4px}}
    @media(max-width:560px){
      dialog{width:calc(100% - 20px);max-height:calc(100dvh - 20px);border-radius:15px}
      .main{padding:24px 19px 22px}.close{margin:-12px -10px 0 0}
      h2{font-size:26px}.intro{font-size:15px;margin:6px 0 16px}
      .fields{grid-template-columns:minmax(0,1fr);gap:12px}
      .type span{min-height:36px;padding:6px 10px}.types{display:flex;flex-wrap:wrap;gap:6px}
      .inline {padding:18px 15px}.consent {font-size:14px}
    }
    @media(min-width:355px) and (max-width:560px) {
      form > .fields {grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
      form > .fields > label:nth-child(-n+2) {grid-column:1/-1}
      .main {padding:20px 18px 16px}
      .intro {margin:4px 0 12px}
      .consent {margin:4px 0 12px}
      .type span {padding:5px 9px}
      .fallback {margin:10px 0 0}
      .field {gap:3px}
    }
    @media(max-height:740px) and (min-width:821px){
      .main{padding:22px 32px}.intro{margin-bottom:12px}.fields{row-gap:10px}.consent{margin-bottom:12px}
    }
    :host{ text-align:start }
    .language{display:flex;align-items:center;gap:6px;position:relative;width:fit-content;margin:0 0 12px;max-width:90%}
    .language svg{width:18px;height:18px;pointer-events:none;position:absolute;inset-inline-start:10px;stroke:currentColor;fill:none;stroke-width:1.6}
    .language:after{content:'';width:7px;height:7px;transform:rotate(45deg);border:solid currentColor;border-width:0 1.5px 1.5px 0;position:absolute;inset-inline-end:14px;top:13px;pointer-events:none}
    .language select{background:#fff;color:#232126;padding:7px 34px;font-weight:500;font-family:inherit;font-size:15px;appearance:none;border:1px solid #d7d3d6;border-radius:8px;cursor:pointer;min-height:38px;max-width:100%}
    .language select:hover{border-color:#aa1935}
    .types{display:flex;flex-wrap:wrap}.type span{padding:6px 11px;overflow-wrap:anywhere}
    .field,.type,legend,.send,.consent,.team,h2,summary{overflow-wrap:anywhere}
    .field{grid-template-rows:auto 1fr;align-items:end}
    .fields{align-items:end}
    [dir=rtl] .close{float:left;margin-left:-10px;margin-right:0}
    [dir=rtl] h2{padding-right:0;letter-spacing:0}
    [dir=rtl] .cover a{direction:ltr;justify-content:flex-end}
    [dir=rtl] .optional{margin:0 6px 0 0}
    [dir=rtl] .type input:checked+span:before{margin:0 0 0 5px}
    .intro,.cover,.team,.main,.inline{text-align:start}
    @media(max-width:560px){.language select{font-size:16px}.language{margin-bottom:10px} .field{min-width:0}}
  `;
  const field = (name,label,example,max,autocomplete='off',type='text',required=false) =>
    `<label class="field"><span>${label}${required?' <span class="req" aria-hidden="true">*</span>':''}</span><input name="${name}" type="${type}" placeholder="${example}" maxlength="${max}" autocomplete="${autocomplete}" ${required?'required':''}></label>`;
  const interests = ['Brand','Distributor','Online store','Salon','Gym','Spa & sauna','Personal use','Other'];
  const quote = `<form method="post" aria-label="Quote request">
    <fieldset class="fields">
      ${field('name','Name','Full name',100,'name','text',true)}
      ${field('email','Email','you@company.com',254,'email','email',true)}
      ${field('product','Product or model','T300 ULTRA',160)}
      ${field('quantity','Quantity','e.g. 100 units',100)}
      <fieldset class="full"><legend>Who are you buying for?<span class="optional">Optional</span></legend>
        <div class="types">${interests.map(v=>`<label class="type"><input type="checkbox" name="business" aria-label="${v}" value="${v}"><span>${v}</span></label>`).join('')}</div>
      </fieldset>
      <label class="field full"><span>Project details <span class="req" aria-hidden="true">*</span></span>
        <textarea required name="message" maxlength="4000" rows="3" placeholder="Tell us about your market, branding or packaging needs."></textarea>
      </label>
      <details class="full"><summary>Company, country &amp; WhatsApp</summary>
       <div class="fields">
        ${field('company','Company or brand','Company name',200,'organization')}
        ${field('country','Country or region','Delivery destination',100,'country-name')}
        <div class="full">${field('phone','Phone / WhatsApp','Include country code',80,'tel','tel')}</div>
       </div>
      </details>
      <input name="website_confirm" type="text" autocomplete="off" tabindex="-1" hidden>
    </fieldset>
    <label class="consent"><input type="checkbox" name="consent" required><span>APTREDLIGHT may save my enquiry and contact me. <a href="https://www.aptredlight.com/privacy.html" target="_blank" rel="noopener">Privacy notice</a></span></label>
    <button class="send" type="submit">Request a quote</button>
    <p class="status" role="alert"></p>
    <p class="fallback">Or email <a href="mailto:${email}">${email}</a></p>
  </form>
  <div class="success" tabindex="-1" role="status" hidden>
    <strong>Thank you for your request.</strong>
    <p>Your enquiry is saved. Our team will follow up by email.</p>
    <button type="button">Start another request</button>
  </div>`;
  // A fresh CRM receipt grants this page one notification attempt. Only send
  // enquiry fields to FormSubmit, not cookies, campaign data or CRM identifiers.
  async function notifyMailbox(payload,result){
    if(!result?.ok || result.duplicate || result.notification!=='browser' || payload.consent!==true)return null;
    const subject=['[APTREDLIGHT] Quote request',payload.language,payload.product,payload.country]
      .filter(Boolean).join(' · ').replace(/[\r\n\u2028\u2029]+/g,' ').slice(0,160);
    const fields={_subject:subject,_replyto:payload.email,_template:'table',
      name:payload.name,email:payload.email,'Company / brand':payload.company,
      Country:payload.country,'Phone / WhatsApp':payload.phone,Product:payload.product,
      Quantity:payload.quantity,'Project details':payload.customization,Message:payload.message,
      Language:payload.language,'Source page':'https://www.aptredlight.com'+payload.submitted_from};
    // The email service can take longer than the CRM request. Its own deadline
    // must never interrupt the receipt or prompt the buyer to submit twice.
    const delivery=new AbortController();
    const expiry=setTimeout(()=>delivery.abort(),90000);
    try{
      const response=await fetch('https://formsubmit.co/ajax/hello@aptredlight.com',{
        method:'POST',mode:'cors',credentials:'omit',redirect:'error',referrerPolicy:'origin',
        keepalive:true,signal:delivery.signal,headers:{Accept:'application/json','Content-Type':'application/json'},
        body:JSON.stringify(Object.fromEntries(Object.entries(fields).filter(([,v])=>v)))});
      const info=await response.json();
      return response.ok && (info?.success===true || info?.success==='true') && !/activat/i.test(String(info?.message));
    }catch{return false;}
    finally{clearTimeout(expiry);}
  }
  function mount() {
    const home = document.querySelector('#h11 form#inquiry.apt-contact-form');
    const host = document.createElement('div');
    host.lang='en';
    host.id='apt-quote-dialog';
    const root = host.attachShadow({mode:'open'});
    root.innerHTML = `<style>${styles}</style><dialog aria-labelledby="quote-title" aria-describedby="quote-intro">
      <div class="panel">
        <aside class="cover">
          <img class="wordmark" alt="APTREDLIGHT" src="https://www.aptredlight.com/assets/apt-home-h1-h6/media/aptredlight-logo.png" loading="lazy">
          <div>
            <div class="eyebrow">Shenzhen, China</div>
            <p class="team">Talk to our<br>factory team</p>
            <a href="mailto:${email}"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 6 9 7 9-7"/></svg>${email}</a>
            <a href="https://wa.me/8618823435519" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 16a10 10 0 1 1 4 4l-6 2z"/><path d="M8 8h.03m3.97 0h.03M8 12h8"/></svg>WhatsApp</a>
          </div>
        </aside>
        <div class="main">
          <button class="close" type="button" aria-label="Close quote form"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M5 19 19 5"/></svg></button>
          <h2 id="quote-title" tabindex="-1" autofocus>Request a quote</h2>
          <p class="intro" id="quote-intro">Ask about samples, bulk pricing or private label options.</p>
          <div class="slot"></div>
        </div>
      </div>
    </dialog>`;
    document.body.appendChild(host);
    const dialog=root.querySelector('dialog');
    const slot=root.querySelector('.slot');
    const content=document.createElement('div');
    content.innerHTML=quote;
    const form=content.querySelector('form');
    const controls=form.elements;
    const get=name=>controls.namedItem(name);
    const success=content.querySelector('.success');
    let receiptNumber=0;
    const send=form.querySelector('.send');
    const consent=get('consent');
    const status=form.querySelector('.status');
    const group=form.querySelector('fieldset');
    const details=form.querySelector('details');
    let inline=null, timer, initiated=false, pending=false, current=null, previousOverflow, priorProduct='';
    let started=new Date().toISOString();
    // Move the same form between the two views, preserving an unfinished draft
    // in memory only. Never displace an active or prefilled legacy form.
    if (home && !home.contains(document.activeElement) && ![...home.querySelectorAll('input,textarea')].some(f=>f.value)) {
      const place=document.createElement('div');
      place.id='inquiry';
      place.lang='en';
      const shadow=place.attachShadow({mode:'open'});
      shadow.innerHTML=`<style>${styles}</style><div class="inline"></div>`;
      inline=shadow.querySelector('.inline');
      inline.appendChild(content);
      home.replaceWith(place);
    } else slot.appendChild(content);
    const picker = document.createElement('label');
    picker.className='language';
    picker.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4" ry="9.5"/><path d="M3 12h18"/></svg><select></select>';
    const select=picker.querySelector('select');
    for(const [language,row] of Object.entries(dictionary)){
      const option=new Option(row.name,language);
      option.lang=language;option.dir='auto';select.add(option);
    }
    function placePicker(){
      if(dialog.open)root.querySelector('#quote-title').before(picker);
      else content.prepend(picker);
    }
    let language=chooseLanguage(), t;
    function translate(code){
      if(!Object.hasOwn(dictionary,code))return;
      language=code;t=dictionary[code];
      select.value=code;select.setAttribute('aria-label',t.language);
      const dir=code==='ar'?'rtl':'ltr';
      for(const node of [host,dialog,content,inline?.getRootNode().host].filter(Boolean)){
        node.lang=code;node.dir=dir;
      }
      root.querySelector('.close').setAttribute('aria-label',t.close);
      root.querySelector('.eyebrow').textContent='APTREDLIGHT · SHENZHEN';
      root.querySelector('.team').textContent=t.factory;
      root.querySelector('h2').textContent=t.request;
      root.querySelector('.intro').textContent=t.help;
      form.setAttribute('aria-label',t.request);
      for (const [key,title,hint] of [
        ['name',t.nameLbl,''],['email',t.emailLbl,'you@company.com'],
        ['product',t.product,'T300 ULTRA'],['quantity',t.quantity,matchMedia('(max-width:560px)').matches?'2  /  100':t.amount],
        ['message',t.msgLbl,t.tip],['company',t.company,''],
        ['country',t.countryLbl,''],['phone',t.phoneLbl,'+…']
      ]){
        const input=get(key);
        input.closest('label').querySelector('span').firstChild.nodeValue=title+' ';
        input.placeholder=hint; input.setCustomValidity('');
        input.dir=key==='email'||key==='phone'?'ltr':'auto';
      }
      consent.setCustomValidity('');
      form.querySelector('legend').firstChild.nodeValue=t.buyer+' ';
      form.querySelector('.optional').textContent=t.optional;
      form.querySelectorAll('.type').forEach((label,i)=>{
        label.querySelector('span').textContent=t.types[i];
        label.querySelector('input').setAttribute('aria-label',t.types[i]);
      });
      form.querySelector('summary').textContent=[t.company,t.countryLbl,'WhatsApp'].join(dir==='rtl'?'، ':' · ');
      form.querySelector('.consent span').firstChild.nodeValue=t.consent+' ';
      form.querySelector('.consent a').textContent=t.privacy;form.querySelector('.consent a').href=(code==='en'?'':'/'+code)+'/privacy.html';
      form.querySelector('.fallback').firstChild.nodeValue=t.emailLbl+' · ';
      send.textContent=pending?t.submitting:t.request;
      success.querySelector('strong').textContent=t.thanks;
      const emailLink=success.querySelector('p');
      if(!emailLink.dataset.ready){
        emailLink.hidden=true;
        const direct=document.createElement('a');
        direct.href='mailto:'+email;direct.textContent=email;
        emailLink.replaceChildren(direct);emailLink.dataset.ready='1';
      }
      success.querySelector('button').textContent=t.again;
      if(status.textContent)failure(t.failure);
    }
    placePicker();translate(language);
    // Remember an explicit language page when a detailed spec opens in English.
    if (document.documentElement.lang===language && language!=='en') {
      try{localStorage.setItem(preference,language);}catch{}
    }
    select.addEventListener('change',()=>{
      clearTimeout(timer);
      translate(select.value);
      try{localStorage.setItem(preference,language);}catch{}
    });
    form.noValidate=true;
    const suppress=()=>{try{localStorage.setItem(key,String(Date.now()));}catch{}};
    function recent(){
      try{const t=Number(localStorage.getItem(key));return Number.isFinite(t)&&t>0&&Date.now()-t<day;}catch{return false;}
    }
    const linkToQuote=()=>location.hash==='#get-quote';
    const productPage=/\/(?:products|solutions)\/[^/]+\.html$/i.test(location.pathname);
    const pageProduct=productPage ? document.querySelector('main h1')?.textContent.trim().slice(0,160) : '';
    function open(product){
      clearTimeout(timer);
      if(dialog.open)return;
      if (!pending && !form.hidden && (!get('product').value || get('product').value===priorProduct)) {
        priorProduct=String(product||priorProduct||pageProduct||'').slice(0,160);
        get('product').value=priorProduct;
      }
      if(inline)slot.appendChild(content);
      previousOverflow=document.documentElement.style.overflow;
      dialog.showModal();placePicker();
      document.documentElement.style.overflow='hidden';
      dialog.scrollTop=0;
    }
    window.openAptQuoteModal=()=>open();
    dialog.addEventListener('close',()=>{
      suppress();
      document.documentElement.style.overflow=previousOverflow;
      if (inline) inline.appendChild(content);
      placePicker();
      if(linkToQuote()){
        try{history.replaceState(history.state,'',location.pathname+location.search);}catch{}
      }
    });
    root.querySelector('.close').addEventListener('click',()=>dialog.close());
    let backdrop=false;
    dialog.addEventListener('pointerdown',e=>{backdrop=e.target===dialog;});
    dialog.addEventListener('click',e=>{if(backdrop&&e.target===dialog)dialog.close();});
    document.addEventListener('click',e=>{
      if(e.button!==0||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
      const link=e.target.closest?.('a.cat-quote,a.apt-hero-quote,a.apt-cta-btn[data-apt-quote],a[href="#get-quote"],[data-apt-open-quote]');
      if(!link)return;
      e.preventDefault();
      const category=link.closest('.cat-card')?.querySelector('h3')?.textContent.trim();
      open(link.dataset.model||category);
    },true);
    function measure(name){
      if(window.aptAnalyticsConsent===false||navigator.globalPrivacyControl===true)return;
      try{if(localStorage.getItem('apt-analytics-optout')==='1')return;}catch{}
      try{(window.dataLayer=window.dataLayer||[]).push({event:name,quote_language:language,form_version:dialog.open?'quote_dialog':'quote_inline'});}catch{}
    }
    form.addEventListener('input',e=>{
      clearTimeout(timer);
      if(!initiated){initiated=true;measure('quote_start');}
      e.target.setCustomValidity?.('');
      status.textContent='';
    });
    function failure(message){
      const a=document.createElement('a');a.href='mailto:'+email;a.textContent=email;
      status.replaceChildren(message+' ',a);
      status.scrollIntoView({block:'nearest'});
    }
    form.addEventListener('submit',async e=>{
      e.preventDefault();
      if(pending||form.hidden)return;
      for(const name of ['name','email','message']){
        const input=get(name);
        input.value=input.value.trim();
        input.setCustomValidity(input.value?'':t.required);
      }
      if(!/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(get('email').value))get('email').setCustomValidity(t.invalid);
      consent.setCustomValidity(consent.checked?'':t.required);
      if(!form.reportValidity()||!consent.checked)return;
      const d=new FormData(form);
      const payload={form_type:'quote',language,client_started_at:started,consent:true,website:d.get('website_confirm')||'',
        submitted_from:/^\/[A-Za-z0-9_./-]{0,320}$/.test(location.pathname)?location.pathname:'/'};
      for(const field of ['name','email','country','company','phone','product','quantity','message'])payload[field]=String(d.get(field)||'').trim();
      const types=d.getAll('business');
      if(types.length)payload.customization='Buying for: '+types.join(', ');
      const fingerprint=JSON.stringify(payload);
      if(!current||current.fingerprint!==fingerprint)current={fingerprint,id:crypto.randomUUID()};
      payload.request_id=current.id;
      pending=true; group.disabled=consent.disabled=select.disabled=send.disabled=true;
      form.setAttribute('aria-busy','true');send.textContent=t.submitting;status.textContent='';
      const controller=new AbortController();
      const deadline=setTimeout(()=>controller.abort(),22000);
      try{
        const response=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},
          credentials:'omit',cache:'no-store',signal:controller.signal,body:JSON.stringify(payload)});
        const result=await response.json();
        if(![200,201].includes(response.status)||result?.ok!==true||!/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(result?.lead_id||'')){
          failure(t.failure);
          return;
        }
        // The saved enquiry is the receipt. Leave direct contact available
        // while the independent email request is pending or unconfirmed.
        const receipt=++receiptNumber;
        const alternate=success.querySelector('p');
        const direct=alternate.querySelector('a');
        alternate.replaceChildren(language==='en'?'Your request is saved. For direct email, use ':t.emailLbl+' · ',direct);
        alternate.hidden=false;
        void notifyMailbox(payload,result).then(accepted=>{
          if(receipt===receiptNumber && accepted===true)alternate.hidden=true;
        }).catch(()=>{}); // The CRM copy and email link are still available.
        measure('apt_quote_form_submit');
        suppress();current=null;initiated=false;
        form.reset();details.open=false;
        form.hidden=true;success.hidden=false;
        if(location.pathname==='/products/t300.html'&&payload.message?.includes('[T300 PRO]'))window.t300Claim?.(success,result.lead_id,payload.request_id);
        success.focus({preventScroll:true});
        success.scrollIntoView({block:'nearest'});
      }catch{failure(t.failure);}
      finally{
        clearTimeout(deadline);pending=false;group.disabled=consent.disabled=select.disabled=send.disabled=false;
        form.removeAttribute('aria-busy');send.textContent=t.request;
      }
    });
    success.querySelector('button').addEventListener('click',()=>{
      success.querySelector('.pcAccess')?.remove();receiptNumber++;
      started=new Date().toISOString();form.hidden=false;success.hidden=true;get('name').focus();
    });
    window.addEventListener('hashchange',()=>{if(linkToQuote())open();});
    if(linkToQuote())open();
    else if(!/\/(?:privacy\.html|app-privacy\/)$/.test(location.pathname)&&!recent()&&!/^\/(?:privacy(?:\.html)?|app-privacy|terms|legal|thank-you|unsubscribe)(?:\/|$)/i.test(location.pathname)){
      timer=setTimeout(()=>{
        if (recent()||initiated||document.hidden||location.hash||dialog.open||
            document.querySelector('dialog[open],[aria-modal="true"]:not([hidden]),#aptSiteHeader [aria-expanded="true"]')||
            document.activeElement?.matches('a,button,input,textarea,select,[contenteditable]')||
            document.querySelector('video:fullscreen') || document.fullscreenElement) return;
        if (inline) {
          const visible=document.getElementById('h11').getBoundingClientRect();
          if(visible.top<innerHeight && visible.bottom>0)return;
        }
        open();
      },3000);
      document.addEventListener('input',()=>clearTimeout(timer),{once:true,capture:true});
    }
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',mount,{once:true});
  else mount();
})();
