export type Locale = "uz" | "ru";

export const locales: Locale[] = ["uz", "ru"];
export const defaultLocale: Locale = "uz";

export const dictionaries = {
  uz: {
    nav: {
      home: "Bosh sahifa",
      menu: "Menyu",
      locations: "Filiallar",
      about: "Biz haqimizda",
      contact: "Aloqa",
    },
    hero: {
      title: "Har kuni yangi va mazali pishiriqlar",
      subtitle:
        "Toshkentdagi sevimli nonvoyxonangiz — yangi non, shirinliklar va xushbo‘y qahva.",
      ctaOrder: "Buyurtma berish",
      ctaLocations: "Filiallarni ko‘rish",
    },
    about: {
      kicker: "Biz haqimizda",
      title: "An’ana va zamonaviylik uyg‘unligi",
      text: "Safia — bu har kuni yangi va tabiiy mahsulotlardan tayyorlanadigan pishiriqlar. Biz mijozlarimizga eng sifatli noz-ne’matlarni yetkazib berishni o‘z burchimiz deb bilamiz. Ustalarimiz har kuni ertalab nonlarni tandirdan, tortlarni esa o‘z qo‘llari bilan tayyorlashadi.",
    },
    categories: {
      title: "Menyu kategoriyalari",
      subtitle: "Har bir mahsulot — mahorat va sevgi bilan tayyorlangan.",
      items: {
        bread: { title: "Non", desc: "Yangi pishirilgan an’anaviy nonlar" },
        cakes: { title: "Tortlar", desc: "Bayramlar uchun maxsus tortlar" },
        desserts: { title: "Shirinliklar", desc: "Yengil va nafis desertlar" },
        pastries: { title: "Pishiriqlar", desc: "Issiq va qatlamali xamir" },
        coffee: { title: "Qahva", desc: "Premium qahva donalaridan" },
        seasonal: { title: "Mavsumiy", desc: "Yangi mavsumiy takliflar" },
      },
    },
    featured: {
      title: "Tavsiya etilgan mahsulotlar",
      cta: "Batafsil",
      items: [
        { name: "Shokoladli tort", price: "180 000 so‘m" },
        { name: "Frantsuz kruassani", price: "18 000 so‘m" },
        { name: "Qulupnayli cheesecake", price: "45 000 so‘m" },
        { name: "Tandir non", price: "12 000 so‘m" },
        { name: "Cappuccino", price: "28 000 so‘m" },
        { name: "Makaron to‘plami", price: "95 000 so‘m" },
      ],
    },
    locations: {
      title: "Filiallarimiz",
      subtitle: "Toshkent bo‘ylab sizga yaqin joy",
      hours: "Ish vaqti",
      items: [
        { name: "Yunusobod filiali", address: "Yunusobod tumani, Amir Temur shoh ko‘chasi 12", hours: "08:00 — 23:00" },
        { name: "Mirzo Ulug‘bek filiali", address: "Mirzo Ulug‘bek tumani, Mustaqillik shoh ko‘chasi 45", hours: "08:00 — 23:00" },
        { name: "Chilonzor filiali", address: "Chilonzor tumani, Bunyodkor shoh ko‘chasi 8", hours: "07:00 — 22:00" },
        { name: "Yashnobod filiali", address: "Yashnobod tumani, Tarobiy ko‘chasi 22", hours: "08:00 — 23:00" },
      ],
    },
    why: {
      title: "Nega aynan Safia?",
      items: [
        { title: "Har kuni yangi", desc: "Mahsulotlar har kuni ertalab tayyorlanadi" },
        { title: "Tabiiy tarkib", desc: "Faqat tabiiy va sifatli ingredientlar" },
        { title: "Keng tanlov", desc: "100 dan ortiq turli pishiriqlar" },
        { title: "Qulay muhit", desc: "Oilaviy va shinam interyer" },
      ],
    },
    promo: {
      kicker: "Maxsus takliflar",
      title: "Bayramlar uchun chegirmalar",
      text: "Tortlarga 15% chegirma — har shanba va yakshanba.",
      cta: "Buyurtma berish",
    },
    testimonials: {
      title: "Mijozlarimiz fikrlari",
      items: [
        { name: "Madina A.", text: "Eng mazali kruassanlar shu yerda! Har juma kelaman." },
        { name: "Jasur K.", text: "Tortlarni tug‘ilgan kun uchun buyurtma qildim — barcha hayratda qoldi." },
        { name: "Diana S.", text: "Qahvasi ajoyib, interyeri esa juda shinam. Tavsiya qilaman." },
        { name: "Olim T.", text: "Tandir noni xuddi bolalikdagidek — yangi va xushbo‘y." },
      ],
    },
    footer: {
      tagline: "Har kuni yangi pishiriqlar bilan sizning yoningizdamiz.",
      contacts: "Aloqa",
      hours: "Ish vaqti",
      social: "Ijtimoiy tarmoqlar",
      rights: "Barcha huquqlar himoyalangan",
    },
  },
  ru: {
    nav: {
      home: "Главная",
      menu: "Меню",
      locations: "Филиалы",
      about: "О нас",
      contact: "Контакты",
    },
    hero: {
      title: "Свежая и вкусная выпечка каждый день",
      subtitle:
        "Ваша любимая пекарня в Ташкенте — свежий хлеб, десерты и ароматный кофе.",
      ctaOrder: "Заказать",
      ctaLocations: "Посмотреть филиалы",
    },
    about: {
      kicker: "О нас",
      title: "Сочетание традиций и современности",
      text: "Safia — это выпечка из свежих и натуральных продуктов каждый день. Мы считаем своим долгом дарить нашим гостям только лучшее. Наши пекари каждое утро готовят хлеб в тандыре, а торты — собственными руками.",
    },
    categories: {
      title: "Категории меню",
      subtitle: "Каждый продукт — приготовлен с мастерством и любовью.",
      items: {
        bread: { title: "Хлеб", desc: "Свежеиспечённый традиционный хлеб" },
        cakes: { title: "Торты", desc: "Праздничные торты на заказ" },
        desserts: { title: "Десерты", desc: "Лёгкие и изысканные десерты" },
        pastries: { title: "Выпечка", desc: "Тёплая слоёная выпечка" },
        coffee: { title: "Кофе", desc: "Из премиальных кофейных зёрен" },
        seasonal: { title: "Сезонное", desc: "Новые сезонные предложения" },
      },
    },
    featured: {
      title: "Рекомендуемые продукты",
      cta: "Подробнее",
      items: [
        { name: "Шоколадный торт", price: "180 000 сум" },
        { name: "Французский круассан", price: "18 000 сум" },
        { name: "Клубничный чизкейк", price: "45 000 сум" },
        { name: "Хлеб тандыр", price: "12 000 сум" },
        { name: "Капучино", price: "28 000 сум" },
        { name: "Набор макарон", price: "95 000 сум" },
      ],
    },
    locations: {
      title: "Наши филиалы",
      subtitle: "Удобное место рядом с вами по всему Ташкенту",
      hours: "Часы работы",
      items: [
        { name: "Филиал Юнусабад", address: "Юнусабадский район, проспект Амира Темура 12", hours: "08:00 — 23:00" },
        { name: "Филиал Мирзо Улугбек", address: "Мирзо-Улугбекский район, проспект Мустакиллик 45", hours: "08:00 — 23:00" },
        { name: "Филиал Чиланзар", address: "Чиланзарский район, проспект Бунёдкор 8", hours: "07:00 — 22:00" },
        { name: "Филиал Яшнабад", address: "Яшнабадский район, улица Тароби 22", hours: "08:00 — 23:00" },
      ],
    },
    why: {
      title: "Почему именно Safia?",
      items: [
        { title: "Каждый день свежее", desc: "Продукция готовится каждое утро" },
        { title: "Натуральный состав", desc: "Только натуральные и качественные ингредиенты" },
        { title: "Большой выбор", desc: "Более 100 видов выпечки" },
        { title: "Уютная атмосфера", desc: "Семейный и тёплый интерьер" },
      ],
    },
    promo: {
      kicker: "Специальные предложения",
      title: "Скидки к праздникам",
      text: "Скидка 15% на торты по субботам и воскресеньям.",
      cta: "Заказать",
    },
    testimonials: {
      title: "Отзывы наших гостей",
      items: [
        { name: "Мадина А.", text: "Самые вкусные круассаны! Захожу каждую пятницу." },
        { name: "Жасур К.", text: "Заказал торт на день рождения — все были в восторге." },
        { name: "Диана С.", text: "Прекрасный кофе и очень уютный интерьер. Рекомендую." },
        { name: "Олим Т.", text: "Тандырный хлеб — как в детстве, свежий и ароматный." },
      ],
    },
    footer: {
      tagline: "Каждый день рядом с вами со свежей выпечкой.",
      contacts: "Контакты",
      hours: "Часы работы",
      social: "Социальные сети",
      rights: "Все права защищены",
    },
  },
} as const;

export type Dictionary = (typeof dictionaries)[Locale];

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? dictionaries[defaultLocale];
}
