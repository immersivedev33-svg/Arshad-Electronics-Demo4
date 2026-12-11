/* demo-4 client notes (4 Dec 2026): Spanish and Russian for the lines the client notes of 3 Dec added or reworded.
   Copied to assets/d4n-i18n.js by 3d/review/make_d4notes.py and loaded right after d4-i18n.js. Keys are the English text,
   numbers written {0}. A key the site already translates is left alone. The joined card lines ("A · B · C") are made
   from the single tags, so they always match them. */
(() => {
  const T = {
    // Homepage: Applications tags and cards
    'Applications': ['Aplicaciones', 'Применения'],
    'Blown films': ['Películas sopladas', 'Рукавные плёнки'],
    'Cast films': ['Películas cast', 'Поливные плёнки'],
    'Cables': ['Cables', 'Кабели'],
    'Woven fabric': ['Tejidos', 'Тканые материалы'],
    'Labels': ['Etiquetas', 'Этикетки'],
    'Conductive films': ['Películas conductoras', 'Проводящие плёнки'],
    'Edible oil': ['Aceite comestible', 'Пищевое масло'],
    'Lubricants': ['Lubricantes', 'Смазочные материалы'],
    'Pharma': ['Farmacia', 'Фармацевтика'],
    'Foods': ['Alimentos', 'Продукты питания'],
    'Dairy': ['Lácteos', 'Молочная продукция'],
    'FMCG products': ['Productos de consumo masivo', 'Товары повседневного спроса'],
    'Adhesives': ['Adhesivos', 'Клеи'],
    'Textile processing': ['Procesamiento textil', 'Обработка текстиля'],
    'Agricultural sterilization': ['Esterilización agrícola', 'Сельскохозяйственная стерилизация'],
    // Homepage: product panels (the full names stay in English: they spell out ACT and ICS)
    'Corona Treaters': ['Tratadores corona', 'Установки коронной обработки'],
    'ACT: Corona Treaters': ['ACT: Tratadores corona', 'ACT: Установки коронной обработки'],
    'Surface Treatment, Guaranteed.': ['Tratamiento superficial, garantizado.', 'Обработка поверхности. Гарантированно.'],
    'Sealing consistently, since {0}.': ['Sellado constante desde {0}.', 'Стабильная запайка с {0} года.'],
    '· Arshad Corona Treater': ['· Arshad Corona Treater', '· Arshad Corona Treater'],
    '· Induction Cap Sealer by Arshad': ['· Induction Cap Sealer by Arshad', '· Induction Cap Sealer by Arshad'],
    // 11 Dec (Zaid, 10 Dec): homepage cards and "What we do", ACT hub, Brezo checker and compare, About timeline
    'Authorised distributor of Simco-Ion in India.': ['Distribuidor autorizado de Simco-Ion en la India.', 'Официальный дистрибьютор Simco-Ion в Индии.'],
    'Film extrusion · Laminating · Labelling · Thermoforming · Injection moulding · Package printing':
      ['Extrusión de película · Laminación · Etiquetado · Termoformado · Moldeo por inyección · Impresión de envases',
       'Экструзия плёнки · Ламинирование · Этикетирование · Термоформование · Литьё под давлением · Печать на упаковке'],
    'Corona treaters, cap sealers, static control solutions and plasma treaters':
      ['Tratadores corona, selladoras de tapas, soluciones de control de estática y tratadores de plasma',
       'Коронная обработка, запайка крышек, нейтрализация статики и плазменная обработка'],
    'Alongside them we offer Simco-Ion static control solutions and PlasmaRight plasma treaters for textiles and grains.':
      ['Junto a ellos ofrecemos soluciones de control de estática de Simco-Ion y tratadores de plasma PlasmaRight para textiles y granos.',
       'Кроме того, мы предлагаем решения Simco-Ion для нейтрализации статики и плазменные установки PlasmaRight для текстиля и зерна.'],
    'Choose an ACT series for your application': ['Elija una serie ACT para su aplicación', 'Выберите серию ACT для вашей задачи'],
    'Keep your product fresh, safe and secure. From the compact Brezo A to the stainless Brezo {0}, every Brezo seals foil to the rim without touching the product.':
      ['Mantenga su producto fresco, seguro y protegido. Desde la compacta Brezo A hasta la Brezo {0} de acero inoxidable, cada Brezo sella la lámina al borde sin tocar el producto.',
       'Сохраните продукт свежим, безопасным и защищённым. От компактного Brezo A до Brezo {0} из нержавеющей стали — каждый Brezo запаивает фольгу на горлышке, не касаясь продукта.'],
    'Brezo A photo': ['Foto de Brezo A', 'Фото Brezo A'],
    'Production': ['Producción', 'Производительность'],
    '{0} caps/min': ['{0} tapas/min', '{0} крышек/мин'],
    'Production is the caps per minute each model seals. Arshad presets heating to your line speed and bottle.':
      ['La producción son las tapas por minuto que sella cada modelo. Arshad preajusta el calentamiento según su velocidad de línea y su botella.',
       'Производительность — сколько крышек в минуту запаивает каждая модель. Arshad заранее настраивает нагрев под скорость вашей линии и флакон.'],
    'cap {0} mm fits {1}–{2} mm · up to {3} caps/min · {4}–{5} ft/min':
      ['tapa de {0} mm dentro de {1}–{2} mm · hasta {3} tapas/min · {4}–{5} ft/min', 'крышка {0} мм входит в {1}–{2} мм · до {3} крышек/мин · {4}–{5} фут/мин'],
    'cap range is {0}–{1} mm · up to {2} caps/min · {3}–{4} ft/min':
      ['rango de tapas {0}–{1} mm · hasta {2} tapas/min · {3}–{4} ft/min', 'диапазон крышек {0}–{1} мм · до {2} крышек/мин · {3}–{4} фут/мин'],
    'Aurae {0}, water cooled, {1}–{2} ft/min, necks up to {3} mm.': ['Aurae {0}, refrigerada por agua, {1}–{2} ft/min, cuellos de hasta {3} mm.', 'Aurae {0}, водяное охлаждение, {1}–{2} фут/мин, горловины до {3} мм.'],
    'First PlasmaRight machine installed for textiles': ['Primera máquina PlasmaRight instalada para textiles', 'Первая установка PlasmaRight для текстиля'],
    // Help me choose
    'Industries we serve': ['Industrias que atendemos', 'Отрасли, которые мы обслуживаем'],
    'Plastic films': ['Películas plásticas', 'Пластиковые плёнки'],
    'Cables and labels': ['Cables y etiquetas', 'Кабели и этикетки'],
    'before ink-jet or label printing': ['antes de la impresión por chorro de tinta o de etiquetas', 'перед струйной печатью или печатью этикеток'],
    'Textile': ['Textil', 'Текстиль'],
    'Film on a printing or laminating machine': ['Película en una máquina de impresión o laminación', 'Плёнка на печатной или ламинирующей машине'],
    'Narrow web labels': ['Etiquetas de banda estrecha', 'Этикетки на узкорулонных машинах'],
    'Plasma treatment of fabric': ['Tratamiento por plasma del tejido', 'Плазменная обработка ткани'],
    'An alternative to fumigation': ['Una alternativa a la fumigación', 'Альтернатива фумигации'],
    'See plasma for textiles': ['Ver plasma para textiles', 'Плазма для текстиля'],
    'See plasma for grains': ['Ver plasma para granos', 'Плазма для зерна'],
    // ACT film finder, as the Brezo seal check (pills and reasons)
    'Too slow': ['Demasiado lenta', 'Слишком медленно'],
    'for printing': ['para impresión', 'для печати'],
    'for lamination': ['para laminación', 'для ламинирования'],
    'for lamination and coating and printing': ['para laminación, recubrimiento e impresión', 'для ламинирования, нанесения покрытий и печати'],
    '{0} – {1} mm': ['{0} – {1} mm', '{0} – {1} мм'],
    // Homepage scroll chapters: the new ICS photo
    'Jars under the sealing head': ['Tarros bajo el cabezal de sellado', 'Банки под запаечной головкой'],
    // 4 Dec: ACT hub Applications group, Clients page lead
    'Used for': ['Se usa para', 'Применяется для'],
    'Film makers, converters and packaging companies in India and abroad run Arshad machines. Some of them:':
      ['Fabricantes de película, transformadores y empresas de envases en India y en el extranjero trabajan con máquinas Arshad. Algunos de ellos:',
       'Производители плёнки, переработчики и упаковочные компании в Индии и за рубежом работают на машинах Arshad. Некоторые из них:'],
    // 4 Dec: the review editor marks (homepage hero, panels, contact)
    'Corona Treaters and Induction Cap Sealers': ['Tratadores corona y selladoras de tapas por inducción', 'Установки коронной обработки и индукционные запайщики крышек'],
    'Arshad Electronics Pvt Ltd. is celebrating 50 years of Excellence. Built on solid fundamentals of the late Mr. A G Moolji, Arshad Electronics carries his legacy of precision and quality.':
      ['Arshad Electronics Pvt Ltd. celebra 50 años de excelencia. Construida sobre los sólidos fundamentos del difunto Sr. A G Moolji, Arshad Electronics continúa su legado de precisión y calidad.',
       'Arshad Electronics Pvt Ltd. отмечает 50 лет безупречной работы. Опираясь на прочный фундамент, заложенный покойным г-ном А. Г. Мулджи, Arshad Electronics продолжает его наследие точности и качества.'],
    'Find the right ACT': ['Encuentre el ACT adecuado', 'Подберите ACT'],
    'Find the right ICS': ['Encuentre la ICS adecuada', 'Подберите ICS'],
    'Find the right Simco-Ion': ['Encuentre el Simco-Ion adecuado', 'Подберите Simco-Ion'],
    'Office': ['Oficina', 'Офис'],
    'Simco-Ion NL': ['Simco-Ion NL', 'Simco-Ion NL'],
    // 5 Dec: specs label, Aurae 3 heading
    'Technical details': ['Datos técnicos', 'Технические данные'],
    'Inside the Aurae 3': ['Dentro de la Aurae 3', 'Внутри Aurae 3'],
    // 5 Dec, round 5: FAQ tabs, ACT hub heading, material finder
    'ICS: Induction Cap Sealers': ['ICS: Selladoras de tapas por inducción', 'ICS: Индукционные запайщики крышек'],
    'Monolayer film': ['Película monocapa', 'Однослойная плёнка'],
    'Multilayer film': ['Película multicapa', 'Многослойная плёнка'],
    'Metallised film': ['Película metalizada', 'Металлизированная плёнка'],
    'Cast film': ['Película cast', 'Поливная плёнка'],
    'BOPP film': ['Película BOPP', 'Плёнка BOPP'],
    'Polyester film': ['Película de poliéster', 'Полиэфирная плёнка'],
    'Film': ['Película', 'Плёнка'],
    'Fabric': ['Tejido', 'Ткань'],
    'Film treaters': ['Tratadores de película', 'Установки для плёнки'],
    'Single-layer blown film.': ['Película soplada de una sola capa.', 'Однослойная рукавная плёнка.'],
    'Co-extruded blown film.': ['Película soplada coextruida.', 'Соэкструзионная рукавная плёнка.'],
    'Conductive, metal-coated film.': ['Película conductora con recubrimiento metálico.', 'Проводящая плёнка с металлическим покрытием.'],
    'Film made on cast lines.': ['Película fabricada en líneas cast.', 'Плёнка, изготовленная на линиях полива.'],
    'Biaxially oriented polypropylene.': ['Polipropileno biorientado.', 'Биаксиально ориентированный полипропилен.'],
    'Woven sacks and fabric, up to {0} mm wide.': ['Sacos y tejidos, de hasta {0} mm de ancho.', 'Тканые мешки и полотно шириной до {0} мм.'],
    'PET film.': ['Película PET.', 'Плёнка PET.'],
    'See the blown / cast film treaters →': ['Ver los tratadores para película soplada / cast →', 'Установки для рукавной и поливной плёнки →'],
    'See the woven fabric treaters →': ['Ver los tratadores para tejidos →', 'Установки для тканых материалов →'],
    // 9 Dec: Zaid's points 3, 4, 5 and the About page (55 years, static solutions)
    'Corona treaters, cap sealers and static solutions': ['Tratadores corona, selladoras de tapas y soluciones antiestáticas', 'Коронная обработка, запайка крышек и решения против статики'],
    'Alongside them we offer Simco-Ion static solutions. We provide the best solutions for printing and packaging.': ['Junto a ellos ofrecemos las soluciones antiestáticas Simco-Ion. Ofrecemos las mejores soluciones para impresión y envasado.', 'Кроме того, мы поставляем решения Simco-Ion против статики. Мы предлагаем лучшие решения для печати и упаковки.'],
    'Fifty-five years of excellence': ['Cincuenta y cinco años de excelencia', 'Пятьдесят пять лет безупречной работы'],
    'Fifty-five years in printing and packaging': ['Cincuenta y cinco años en impresión y envasado', 'Пятьдесят пять лет в печати и упаковке'],
    // 9 Dec: homepage hero line (user's new text); literal and {0} keys
    'What began in 1971 with A. G. Moolji’s commitment to precision engineering has evolved into over five decades of specialised expertise in Corona Treatment and Induction Cap Sealing technologies. Today, Arshad Electronics engineers solutions that deliver superior surface adhesion, consistent sealing and reliable performance across diverse industrial applications.':
      ['Lo que comenzó en 1971 con el compromiso de A. G. Moolji con la ingeniería de precisión se ha convertido en más de cinco décadas de experiencia especializada en tecnologías de tratamiento corona y sellado de tapas por inducción. Hoy, Arshad Electronics diseña soluciones que ofrecen una adhesión superficial superior, un sellado uniforme y un rendimiento fiable en diversas aplicaciones industriales.',
       'То, что началось в 1971 году с приверженности А. Г. Мулджи точному инжинирингу, переросло в более чем пятидесятилетний опыт в технологиях коронной обработки и индукционной запайки крышек. Сегодня Arshad Electronics создаёт решения, которые обеспечивают превосходную адгезию поверхности, стабильную запайку и надёжную работу в самых разных отраслях.'],
    'What began in {0} with A. G. Moolji’s commitment to precision engineering has evolved into over five decades of specialised expertise in Corona Treatment and Induction Cap Sealing technologies. Today, Arshad Electronics engineers solutions that deliver superior surface adhesion, consistent sealing and reliable performance across diverse industrial applications.':
      ['Lo que comenzó en {0} con el compromiso de A. G. Moolji con la ingeniería de precisión se ha convertido en más de cinco décadas de experiencia especializada en tecnologías de tratamiento corona y sellado de tapas por inducción. Hoy, Arshad Electronics diseña soluciones que ofrecen una adhesión superficial superior, un sellado uniforme y un rendimiento fiable en diversas aplicaciones industriales.',
       'То, что началось в {0} году с приверженности А. Г. Мулджи точному инжинирингу, переросло в более чем пятидесятилетний опыт в технологиях коронной обработки и индукционной запайки крышек. Сегодня Arshad Electronics создаёт решения, которые обеспечивают превосходную адгезию поверхности, стабильную запайку и надёжную работу в самых разных отраслях.'],
    // 5 Dec QA: Brezo 3 named as on the tabs (was "Brezo 3C SS")
    'Keep your product fresh, safe and secure. From the compact Brezo {0} to the stainless Brezo {1}, every Brezo seals foil to the rim without touching the product.':
      ['Mantenga su producto fresco, seguro y protegido. Desde la compacta Brezo {0} hasta la Brezo {1} de acero inoxidable, cada Brezo sella la lámina al borde sin tocar el producto.',
       'Сохраните продукт свежим, безопасным и защищённым. От компактного Brezo {0} до Brezo {1} из нержавеющей стали — каждый Brezo запаивает фольгу на горлышке, не касаясь продукта.'],
    'Stainless · online, high speed': ['Acero inoxidable · en línea, alta velocidad', 'Нержавеющая сталь · поточный, высокая скорость'],
    'ICS · Stainless · online, high speed': ['ICS · Acero inoxidable · en línea, alta velocidad', 'ICS · Нержавеющая сталь · поточный, высокая скорость'],
    'Brezo {0} · Stainless · online, high speed': ['Brezo {0} · Acero inoxidable · en línea, alta velocidad', 'Brezo {0} · Нержавеющая сталь · поточный, высокая скорость'],
    // 5 Dec QA: Aurae 3 conveyor row (metric, imperial)
    '{0} mm long, {1} ± {2} mm high, {3} mm Delrin slats, {4} – {5} m/min, ¼ HP with VFD':
      ['{0} mm de largo, {1} ± {2} mm de alto, tablillas de Delrin de {3} mm, {4} – {5} m/min, ¼ HP con variador de frecuencia',
       'длина {0} мм, высота {1} ± {2} мм, планки из делрина {3} мм, {4} – {5} м/мин, ¼ л. с. с частотным преобразователем'],
    '{0} in long, {1} ± {2} in high, {3} in Delrin slats, {4} – {5} ft/min, ¼ HP with VFD':
      ['{0} in de largo, {1} ± {2} in de alto, tablillas de Delrin de {3} in, {4} – {5} ft/min, ¼ HP con variador de frecuencia',
       'длина {0} дюйм., высота {1} ± {2} дюйм., планки из делрина {3} дюйм., {4} – {5} фут/мин, ¼ л. с. с частотным преобразователем'],
    // Help me choose, steps 2 and 3 (never translated before, in demo3 or demo4)
    'Which fits best?': ['¿Cuál encaja mejor?', 'Что подходит лучше?'],
    'Step {0} of {1} · your answer': ['Paso {0} de {1} · su respuesta', 'Шаг {0} из {1} · ваш ответ'],
    'We’d start with': ['Empezaríamos con', 'Мы бы начали с'],
    'Add to enquiry': ['Añadir a la consulta', 'Добавить в запрос'],
    'Start again': ['Empezar de nuevo', 'Начать заново'],
    '← Back': ['← Atrás', '← Назад'],
    'Simco-Ion static control': ['Control de estática Simco-Ion', 'Управление статикой Simco-Ion'],
    'IQ Power (static neutralising system) or IQ Easy (ionising bar). Arshad is an authorised Simco-Ion distributor in India.':
      ['IQ Power (sistema neutralizador de estática) o IQ Easy (barra ionizadora). Arshad es distribuidor autorizado de Simco-Ion en India.',
       'IQ Power (система нейтрализации статики) или IQ Easy (ионизирующая планка). Arshad — авторизованный дистрибьютор Simco-Ion в Индии.']
  };
  // "Step 2 of 3 · <choice>" and "Open <page> →" lines, made from the translated names
  const W1 = { 'Plastic films': 0, 'Woven fabric': 0, 'Cables and labels': 0, 'Textile': 0, 'Filled bottles or jars': ['Botellas o tarros llenos', 'Наполненные флаконы или банки'], 'Grains': ['Granos', 'Зерно'] };
  Object.keys(W1).forEach(k => { const v = W1[k] || T[k]; T['Step {0} of {1} · ' + k] = ['Paso {0} de {1} · ' + v[0], 'Шаг {0} из {1} · ' + v[1]]; });
  const OPEN = { 'Blown / cast film': ['Película soplada / cast', 'Рукавная / поливная плёнка'], 'Woven fabric': T['Woven fabric'], 'Cables': T['Cables'], 'Brezo series': ['Serie Brezo', 'Серия Brezo'], 'Aurae series': ['Serie Aurae', 'Серия Aurae'], 'Simco-Ion': ['Simco-Ion', 'Simco-Ion'] };
  Object.keys(OPEN).forEach(k => { T['Open ' + k + ' →'] = ['Abrir ' + OPEN[k][0] + ' →', 'Открыть: ' + OPEN[k][1] + ' →']; });
  const lists = [
    ['Blown films', 'Cast films', 'Cables', 'Woven fabric', 'Labels', 'Conductive films'],
    ['Edible oil', 'Lubricants', 'Pharma', 'Foods', 'Dairy', 'FMCG products', 'Adhesives'],
    ['Textile processing', 'Agricultural sterilization']
  ];
  lists.forEach(l => { T[l.join(' · ')] = [0, 1].map(i => l.map(k => T[k][i]).join(' · ')); });
  const put = (D, k, v) => { if (D && !(k in D)) D[k] = v; };
  Object.keys(T).forEach(k => { put(window.I18N_ES, k, T[k][0]); put(window.I18N_RU, k, T[k][1]); });
})();
