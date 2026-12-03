// What changed in Predki, newest first. Add a new entry on top with every release: the date, then what changed (no headings).
export interface Release { date: string; items: { ru: string; en: string }[] }

export const CHANGELOG: Release[] = [
  {
    date: '2026-12-03',
    items: [
      { ru: 'Меню стало компактнее: четыре раздела вместо списка страниц', en: 'A more compact menu: four sections instead of a list of pages' },
      { ru: 'На\u00A0древо добавлены скрытые карточки ещё не\u00A0указанных родственников до\u00A04\u00A0поколения', en: 'The tree now shows hidden cards for relatives not yet added, up to the 4th generation' },
      { ru: 'Фикс наложения линий при\u00A0очень большом древе (спасибо Кате Горяевой!)', en: 'Fixed overlapping lines on very big trees (thank you, Katya Goryaeva!)' },
      { ru: 'В\u00A0Путеводителе добавлены полезные статьи про\u00A0то, как узнать происхождение фамилии, составить древо для\u00A0школы, найти родственника-фронтовика и\u00A0составить родословную', en: 'The Guide has new articles on how to find out where your surname comes from, make a family tree for school, find a relative who fought in WWII and build your family history' },
      { ru: 'Девичьи фамилии теперь видны сразу в\u00A0древе', en: 'Maiden names now show right on the tree' },
    ],
  },
  {
    date: '2026-11-15',
    items: [
      { ru: 'Карточки на древе теперь можно перетаскивать и расставлять по-своему (спасибо, Дина <3)', en: 'Cards on the tree can now be dragged and arranged your own way (thank you, Dina <3)' },
      { ru: 'Перетащите карточку на другого человека, чтобы связать их или убрать связь', en: 'Drag a card onto another person to link them or remove the link' },
      { ru: 'Появился поиск по древу', en: 'You can now search the tree' },
      { ru: 'Новый раздел — Путеводитель: FAQ, чек-лист и инструкции для обращения в госархивы', en: 'New section — Guide: FAQ, a checklist and instructions for requests to state archives' },
      { ru: 'Древо стало быстрее на больших семьях, сайт открывается быстрее', en: 'The tree is faster on big families, and the site opens faster' },
    ],
  },
  {
    date: '2026-11-02',
    items: [
      { ru: 'Исправлен баг с добавлением второго родителя/ребёнка (спасибо, Дина! <3)', en: 'Fixed a bug with adding a second parent or child (thank you, Dina! <3)' },
      { ru: 'Упрощён интерфейс карточки человека', en: 'A simpler person card' },
      { ru: 'Ваша семья теперь может предлагать свои фото для древа через «Поделиться»', en: 'Your family can now suggest their photos for the tree via Share' },
    ],
  },
  {
    date: '2026-10-26',
    items: [
      { ru: 'В демо-семьях появились Карта и Книга семьи', en: 'The sample families now have the Map and the Family book' },
      { ru: 'Исправлены флаги стран', en: 'Country flags fixed' },
    ],
  },
  {
    date: '2026-10-25',
    items: [
      { ru: 'Древом теперь можно поделиться по ссылке в двух форматах: родным для заполнения и в соцсети с базовой безопасной информацией', en: 'The tree can now be shared by link in two ways: with relatives so they can fill it in, and on social networks with only basic, safe details' },
    ],
  },
  {
    date: '2026-10-24',
    items: [
      { ru: 'Исправлена синхронизация: теперь правки в древо можно вносить одновременно с разных устройств и вкладок', en: 'Sync fixed: you can now edit the tree from several devices and tabs at once' },
      { ru: 'Аккаунт теперь можно удалить', en: 'You can now delete your account' },
      { ru: 'Настроены письма для входа и смены почты', en: 'New emails for signing in and changing your email' },
    ],
  },
  {
    date: '2026-10-23',
    items: [
      { ru: 'Обновлена демо-семья Романовых', en: 'The Romanov sample family updated' },
      { ru: 'Изменена страница 404', en: 'New 404 page' },
    ],
  },
  {
    date: '2026-10-22',
    items: [
      { ru: 'Новая страница — «Хранитель»: ваша карточка, главы и собранные наклейки', en: 'New page — Keeper: your card, chapters and collected stickers' },
      { ru: 'Новый формат — «Книга семьи»: жизнь каждого родственника рассказом', en: 'New format — Family book: the life of each relative told as a story' },
      { ru: 'Новый формат — «Главы»: заполнение древа теперь открывает ещё больше возможностей', en: 'New format — Chapters: filling in the tree now unlocks even more' },
      { ru: 'Фото и документы теперь можно просматривать в приложении', en: 'Photos and documents can now be viewed right in the app' },
    ],
  },
  {
    date: '2026-10-17',
    items: [
      { ru: 'Добавил демо-семьи: Каллены, Кардашьяны, «Игра престолов» и Романовы', en: 'Added sample families: the Cullens, the Kardashians, Game of Thrones and the Romanovs' },
      { ru: 'Добавил варианты для партнёров без брака, бывших, приёмных и т.д.', en: 'Added options for unmarried partners, former spouses, adoptive relatives and more' },
    ],
  },
  {
    date: '2026-10-16',
    items: [
      { ru: 'Мяу! Добавили питомцев.', en: 'Meow! Pets are here.' },
      { ru: 'Обновлены Настройки и Календарь', en: 'Settings and Calendar updated' },
      { ru: 'У светлой темы исправлена вёрстка', en: 'Light theme layout fixed' },
      { ru: 'Фикс багов в мобильной вёрстке', en: 'Mobile layout bug fixes' },
    ],
  },
  {
    date: '2026-10-15',
    items: [
      { ru: 'Редизайн и новый лого', en: 'Redesign and a new logo' },
      { ru: 'Новый Альбом и Наклейки', en: 'New Album and stickers' },
      { ru: 'Обновлены Карта и Пробелы', en: 'Map and Gaps updated' },
      { ru: 'Фикс багов в мобильной вёрстке', en: 'Mobile layout bug fixes' },
    ],
  },
  {
    date: '2026-10-12',
    items: [
      { ru: 'Добавили Пробелы — раздел для заполнения пробелов в истории семьи.', en: 'Added Gaps — a section for filling in the gaps in your family history.' },
      { ru: 'Добавили Календарь — памятные даты в одном месте.', en: 'Added Calendar — the family’s memorable dates in one place.' },
    ],
  },
  {
    date: '2026-10-09',
    items: [
      { ru: 'Исправлены баги интерфейса (за тест спасибо Ане Журавской <3)', en: 'Interface bugs fixed (thanks to Anya Zhuravskaya for testing <3)' },
      { ru: 'Линии древа теперь окрашены по семейным ветвям', en: 'Tree lines are now coloured by family branch' },
    ],
  },
  {
    date: '2026-10-08',
    items: [
      { ru: 'Добавлена светлая тема.', en: 'Added a light theme.' },
    ],
  },
  {
    date: '2026-10-07',
    items: [
      { ru: 'Новая карта: анимированная хроника переездов и событий семьи.', en: 'New map: an animated chronicle of family moves and events.' },
      { ru: 'Загруженные файлы теперь хранятся в защищённом облаке, а древо загружается быстрее.', en: 'Uploaded files are now kept in secure cloud storage, and the tree loads faster.' },
      { ru: 'Фото в профиле теперь можно удалить.', en: 'Profile photos can now be removed.' },
      { ru: 'Боковое меню теперь можно сворачивать.', en: 'The side menu can now be collapsed.' },
    ],
  },
  {
    date: '2026-10-06',
    items: [
      { ru: 'Рамки для портретов на Древе: 8 форм, цвет и размер. Часть рамок открывается за достижения.', en: 'Portrait frames on the Tree: 8 shapes, colour and size. Some frames unlock with achievements.' },
      { ru: 'Выбор линий в стиле Древа: плавные или прямые.', en: 'Choose the Tree lines in Tree style: smooth or straight.' },
    ],
  },
  {
    date: '2026-10-05',
    items: [
      { ru: 'Добавлена возможность авторизации через Google или почту.', en: 'Sign in with Google or email.' },
      { ru: 'Добавлена политика конфиденциальности.', en: 'Added a privacy policy.' },
    ],
  },
  {
    date: '2026-10-02',
    items: [
      { ru: 'Карточка отца создаётся сама, если у человека указано отчество.', en: 'A father’s card is created automatically when a patronymic is set.' },
      { ru: 'Автоматические аватары по полу и возрасту.', en: 'Automatic avatars by gender and age.' },
      { ru: 'Возможность создать «Паспорт семьи».', en: 'Create a “Family passport”.' },
      { ru: 'База городов для карты обновлена до 1 200+.', en: 'The map’s city database now has 1,200+ cities.' },
      { ru: 'Адаптивный дизайн для просмотра на телефоне.', en: 'Responsive design for phones.' },
    ],
  },
  {
    date: '2026-10-01',
    items: [
      { ru: 'Возможность кастомизации при онбординге.', en: 'Customization during onboarding.' },
      { ru: 'Корректное отображение страницы «Достижения» на мобильных устройствах.', en: 'The Achievements page now displays correctly on mobile devices.' },
    ],
  },
]
