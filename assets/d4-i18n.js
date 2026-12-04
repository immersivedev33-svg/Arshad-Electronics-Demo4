/* demo-4 changes (4 Dec 2026): Spanish and Russian for the lines demo-4 added or reworded.
   Copied to assets/d4-i18n.js by 3d/review/make_demo4.py and loaded right after i18n-ru.js, so the site's translator
   (draft-i18n.js) finds them like any other line. Keys are the English text; numbers are written {0}, {1} as in the
   site's own dictionaries. Wording follows the site's existing translations of the nearby lines. */
(() => {
  const T = {
    // Cables page (was "3D objects & cables")
    'Corona treaters for cables': ['Tratadores corona para cables', 'Установки коронной обработки для кабелей'],
    'ACT · Cables': ['ACT · Cables', 'ACT · Кабели'],
    'Cable': ['Cable', 'Кабель'],
    'Cable diameter range': ['Rango de diámetro del cable', 'Диапазон диаметров кабеля'],
    'e.g. type and size': ['p. ej., tipo y tamaño', 'например, тип и размер'],
    'width': ['ancho', 'ширина'],
    '{0} mm · {1} m/min': ['{0} mm · {1} m/min', '{0} мм · {1} м/мин'],
    'Open Cables': ['Abrir Cables', 'Открыть: Кабели'],
    'ACT CBL product photo': ['Foto del producto ACT CBL', 'Фото ACT CBL'],
    'ACT Corona Discharge Treaters for Cables - Arshad Electronics': ['Tratadores corona ACT para cables - Arshad Electronics', 'Установки коронной обработки ACT для кабелей - Arshad Electronics'],
    'before ink-jet printing': ['antes de la impresión por chorro de tinta', 'перед струйной печатью'],
    'Films · Printing · Lamination · Woven sacks · Cables': ['Películas · Impresión · Laminación · Sacos tejidos · Cables', 'Плёнки · Печать · Ламинирование · Тканые мешки · Кабели'],
    '· Cables': ['· Cables', '· Кабели'],
    // Products menu: second lines
    'ACT CBL, before ink-jet printing': ['ACT CBL, antes de la impresión por chorro de tinta', 'ACT CBL, перед струйной печатью'],
    'ACT-WS, up to {0} mm wide': ['ACT-WS, hasta {0} mm de ancho', 'ACT-WS, ширина до {0} мм'],
    // Brezo page
    'Keep your product fresh, safe and secure. From the compact Brezo {0} to the stainless Brezo {1}C SS, every Brezo seals foil to the rim without touching the product.':
      ['Mantenga su producto fresco, seguro y protegido. Desde la compacta Brezo {0} hasta la Brezo {1}C SS de acero inoxidable, cada Brezo sella la lámina al borde sin tocar el producto.',
       'Сохраните продукт свежим, безопасным и защищённым. От компактного Brezo {0} до Brezo {1}C SS из нержавеющей стали — каждый Brezo запаивает фольгу на горлышке, не касаясь продукта.'],
    // PlasmaRight: Textiles and Grains pages, and the links to them
    'Plasma treatment for textiles': ['Tratamiento por plasma para textiles', 'Плазменная обработка текстиля'],
    'Plasma treatment for grains': ['Tratamiento por plasma para granos', 'Плазменная обработка зерна'],
    'PlasmaRight · Textiles': ['PlasmaRight · Textiles', 'PlasmaRight · Текстиль'],
    'PlasmaRight · Grains': ['PlasmaRight · Granos', 'PlasmaRight · Зерно'],
    'Better fabric, fewer chemicals. Plasma treatment improves how fabric takes dye, water and adhesive, and it fits into existing production lines. PlasmaRight is our patented plasma treater technology.':
      ['Mejor tejido, menos químicos. El tratamiento por plasma mejora cómo el tejido absorbe el tinte, el agua y el adhesivo, y se integra en las líneas de producción existentes. PlasmaRight es nuestra tecnología patentada de tratamiento por plasma.',
       'Лучше ткань, меньше химии. Плазменная обработка улучшает восприятие тканью красителя, воды и клея и встраивается в существующие линии. PlasmaRight — наша запатентованная технология плазменной обработки.'],
    'An alternative to fumigation. A non-chemical, non-thermal way to treat stored grain. Studies show it acts on insects at every stage (eggs, larvae and adults), and on fungi and bacteria, within minutes.':
      ['Una alternativa a la fumigación. Una forma no química y no térmica de tratar el grano almacenado. Los estudios muestran que actúa sobre los insectos en todas sus fases (huevos, larvas y adultos) y sobre hongos y bacterias, en minutos.',
       'Альтернатива фумигации. Нехимический и нетермический способ обработки хранящегося зерна. Исследования показывают, что за минуты он действует на насекомых на всех стадиях (яйца, личинки, взрослые особи), а также на грибы и бактерии.'],
    'A non-chemical, non-thermal way to treat stored grain.': ['Una forma no química y no térmica de tratar el grano almacenado.', 'Нехимический и нетермический способ обработки хранящегося зерна.'],
    'Plasma treatment for dye uptake, bonding, printing and finishes.': ['Tratamiento por plasma para la absorción del tinte, la adhesión, la impresión y los acabados.', 'Плазменная обработка для окрашивания, склеивания, печати и отделки.'],
    'What it does': ['Qué hace', 'Что даёт'],
    'What plasma treatment improves on fabric.': ['Lo que el tratamiento por plasma mejora en el tejido.', 'Что плазменная обработка улучшает в ткани.'],
    'What plasma treatment does for stored grain.': ['Lo que el tratamiento por plasma hace por el grano almacenado.', 'Что плазменная обработка даёт хранящемуся зерну.'],
    'Also from PlasmaRight': ['También de PlasmaRight', 'Также от PlasmaRight'],
    'All of PlasmaRight': ['Todo PlasmaRight', 'Всё о PlasmaRight'],
    'Ask about plasma for textiles': ['Pregunte por el plasma para textiles', 'Спросить о плазме для текстиля'],
    'Ask about plasma for grains': ['Pregunte por el plasma para granos', 'Спросить о плазме для зерна'],
    'See plasma for textiles': ['Ver plasma para textiles', 'Плазма для текстиля'],
    'See plasma for grains': ['Ver plasma para granos', 'Плазма для зерна'],
    'Grain': ['Grano', 'Зерно'],
    'e.g. cotton, polyester': ['p. ej., algodón, poliéster', 'например, хлопок, полиэстер'],
    'e.g. wheat, rice': ['p. ej., trigo, arroz', 'например, пшеница, рис'],
    'e.g. better dye uptake': ['p. ej., mejor absorción del tinte', 'например, лучшее поглощение красителя'],
    'e.g. insect control': ['p. ej., control de insectos', 'например, борьба с насекомыми'],
    'PlasmaRight · grains · An alternative to fumigation': ['PlasmaRight · granos · Una alternativa a la fumigación', 'PlasmaRight · зерно · Альтернатива фумигации'],
    'PlasmaRight Plasma Treatment for Textiles - Arshad Electronics': ['Tratamiento por plasma PlasmaRight para textiles - Arshad Electronics', 'Плазменная обработка текстиля PlasmaRight - Arshad Electronics'],
    'PlasmaRight Plasma Treatment for Grains - Arshad Electronics': ['Tratamiento por plasma PlasmaRight para granos - Arshad Electronics', 'Плазменная обработка зерна PlasmaRight - Arshad Electronics'],
    '· Textiles': ['· Textiles', '· Текстиль'],
    '· Grains': ['· Granos', '· Зерно']
  };
  Object.keys(T).forEach(k => { if (window.I18N_ES) window.I18N_ES[k] = T[k][0]; if (window.I18N_RU) window.I18N_RU[k] = T[k][1]; });
})();
