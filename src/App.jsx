import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft, ArrowRight, Bag,
  Heart, List, Minus, Plus, Ruler, Truck,
  X, ArrowCounterClockwise, CoatHanger, Star, Waves, CheckCircle,
  CaretDown, MagnifyingGlassPlus, ChatCircleDots, Phone, TelegramLogo,
  EnvelopeSimple, InstagramLogo,
} from '@phosphor-icons/react';

const ASSETS = `${import.meta.env.BASE_URL}assets/generated`;

const sizesByCategory = {
  'Платья': ['XS', 'S', 'M', 'L'],
  'Жакеты': ['S', 'M', 'L', 'XL'],
  'Юбки': ['XS', 'S', 'M', 'L'],
  'Топы': ['XS', 'S', 'M', 'L'],
  'Брюки': ['S', 'M', 'L', 'XL'],
  'Верхняя одежда': ['S', 'M', 'L', 'XL'],
  'Аксессуары': [],
};

const products = [
  { id: 1, name: 'Платье миди', price: 620, image: `${ASSETS}/product-black-dress.webp`, category: 'Платья', color: 'Черный' },
  { id: 2, name: 'Двубортный жакет', price: 890, image: `${ASSETS}/product-white-blazer.webp`, category: 'Жакеты', color: 'Белый' },
  { id: 3, name: 'Юбка плиссе', price: 560, image: `${ASSETS}/product-black-skirt.webp`, category: 'Юбки', color: 'Черный' },
  { id: 4, name: 'Топ асимметричный', price: 360, image: `${ASSETS}/product-black-dress.webp`, category: 'Топы', color: 'Черный', position: '50% 18%' },
  { id: 5, name: 'Брюки палаццо', price: 520, image: `${ASSETS}/product-black-suit.webp`, category: 'Брюки', color: 'Черный', position: '50% 82%' },
  { id: 6, name: 'Топ на одно плечо', price: 370, image: `${ASSETS}/product-white-blazer.webp`, category: 'Топы', color: 'Белый', position: '50% 15%' },
  { id: 7, name: 'Пиджак оверсайз', price: 690, image: `${ASSETS}/product-black-suit.webp`, category: 'Жакеты', color: 'Черный', position: '50% 18%' },
  { id: 8, name: 'Пальто классическое', price: 1150, image: `${ASSETS}/product-white-blazer.webp`, category: 'Верхняя одежда', color: 'Белый' },
  { id: 9, name: 'Платье драпированное', price: 590, image: `${ASSETS}/product-black-dress.webp`, category: 'Платья', color: 'Черный', position: '50% 28%' },
  { id: 10, name: 'Брюки прямые', price: 490, image: `${ASSETS}/product-white-trousers.webp`, category: 'Брюки', color: 'Белый' },
  { id: 11, name: 'Топ на бретелях', price: 290, image: `${ASSETS}/product-black-dress.webp`, category: 'Топы', color: 'Черный', position: '50% 16%' },
  { id: 12, name: 'Сумка Le Noir', price: 430, image: `${ASSETS}/product-black-bag.webp`, category: 'Аксессуары', color: 'Черный' },
].map((product, index) => ({
  ...product,
  sizes: sizesByCategory[product.category] || [],
  collections: [
    index < 8 ? 'Осень / Зима 2026' : 'Весна / Лето 2026',
    ...(index % 3 === 0 ? ['Бестселлеры'] : []),
  ],
}));

const money = value => `${value} BYN`;
const PRICE_FLOOR = 120;
const PRICE_CEILING = 1500;
const PRICE_GAP = 10;

const catalogMenu = [
  ['Платья', 'Платья'],
  ['Блузки', 'Топы'],
  ['Жакеты', 'Жакеты'],
  ['Юбки и брюки', 'Юбки|Брюки'],
];

const buyerMenu = [
  ['О бренде', 'brand'],
  ['Доставка и оплата', 'delivery'],
  ['Возврат', 'returns'],
  ['Публичная оферта', 'offer'],
  ['Политика конфиденциальности', 'privacy'],
];

const catalogRoute = (label, category) => `catalog?name=${encodeURIComponent(label)}&category=${encodeURIComponent(category)}`;

const informationPages = {
  brand: {
    eyebrow: 'GARDA',
    title: 'О БРЕНДЕ',
    lead: 'Белорусская женская одежда, созданная для живого, уверенного и современного гардероба.',
    sections: [
      { title: 'Одежда, в которой хочется жить', paragraphs: ['GARDA создаёт женскую одежду с выразительным силуэтом и вниманием к посадке. Коллекции соединяют актуальную форму, комфорт и характер — вещи легко становятся частью повседневной жизни и остаются уместными вне одного сезона.'] },
      { title: 'Сделано в Беларуси', paragraphs: ['Модели разрабатываются и производятся в Беларуси. Команда контролирует путь изделия от идеи и выбора ткани до финальной примерки, сохраняя качество небольших производственных серий.'] },
      { title: 'Наш подход', bullets: ['Продуманный крой и женственная посадка.', 'Ткани, приятные к телу и подходящие для реальной жизни.', 'Коллекции, которые легко сочетать между собой.', 'Личное общение и помощь с выбором размера.'] },
    ],
  },
  delivery: {
    eyebrow: 'ПОКУПАТЕЛЯМ',
    title: 'ДОСТАВКА И ОПЛАТА',
    lead: 'Заказы на сайте принимаются круглосуточно. Ежедневно с 10:00 до 20:00 менеджер подтверждает состав заказа, способ оплаты и адрес доставки.',
    sections: [
      { title: 'Доставка по Гродно', paragraphs: ['Курьерская доставка выполняется, как правило, в течение одного дня после подтверждения заказа. Стоимость — от 10 до 15 BYN в зависимости от адреса. Самовывоз доступен по адресу: г. Гродно, ул. Гаражная, 6.'] },
      { title: 'Доставка по Беларуси', paragraphs: ['Отправляем заказы РУП «Белпочта». Обычная доставка занимает ориентировочно 2–3 рабочих дня, курьерская — 1–2 рабочих дня. Стоимость рассчитывается по тарифам перевозчика.'] },
      { title: 'Доставка в Россию', paragraphs: ['Заказы отправляются службой СДЭК. Ориентировочный срок — от 2 до 14 рабочих дней, стоимость рассчитывается по тарифам службы доставки.'] },
      { title: 'Оплата', bullets: ['ЕРИП или банковская карта — после подтверждения заказа менеджером.', 'Оплата наличными при получении доступна только покупателям из Гродно.', 'Для доставки по Беларуси доступен наложенный платёж.', 'Итоговая стоимость и доступные способы оплаты подтверждаются до отправки заказа.'] },
    ],
  },
  returns: {
    eyebrow: 'ПОКУПАТЕЛЯМ',
    title: 'ВОЗВРАТ',
    lead: 'Если изделие не подошло, сообщите нам о возврате в течение 14 дней с момента получения заказа.',
    sections: [
      { title: 'Как оформить возврат', paragraphs: ['Напишите на garderobnaya11@gmail.com. Укажите имя и фамилию, номер заказа, артикул изделия и причину возврата. В течение рабочего дня менеджер отправит дальнейшие инструкции.'], bullets: ['Сохраните фабричные ярлыки, этикетки и товарный вид изделия.', 'Отправка возврата осуществляется за счёт покупателя.', 'Посылки с наложенным платежом не принимаются.'] },
      { title: 'Состояние товара', paragraphs: ['К возврату принимаются неношеные изделия без повреждений, пятен, следов косметики, запахов и других признаков использования. Ограничения для отдельных категорий применяются в соответствии с законодательством Республики Беларусь.'] },
      { title: 'Возврат денежных средств', paragraphs: ['После получения и проверки товара денежные средства возвращаются в установленный законом срок тем способом, который согласован с покупателем. Для перечисления могут потребоваться заявление, чек и банковские реквизиты владельца заказа. Расходы на пересылку не компенсируются, кроме случаев возврата товара ненадлежащего качества.'] },
    ],
  },
  offer: {
    eyebrow: 'ЮРИДИЧЕСКАЯ ИНФОРМАЦИЯ',
    title: 'ПУБЛИЧНАЯ ОФЕРТА',
    lead: 'Настоящие условия регулируют дистанционную продажу женской одежды GARDA через интернет-магазин.',
    sections: [
      { title: '1. Общие положения', paragraphs: ['Продавец — ООО «Ла Белиццо», УНП 591040919, Республика Беларусь, г. Гродно, ул. Стефана Батория, 8. Размещение товара и условий покупки на сайте является публичным предложением заключить договор розничной купли-продажи.', 'Оформляя заказ, покупатель подтверждает, что ознакомился с описанием товара, ценой, условиями оплаты, доставки, возврата и обработки персональных данных.'] },
      { title: '2. Предмет договора', paragraphs: ['Продавец обязуется передать выбранный товар в собственность покупателя, а покупатель — оплатить и принять его на согласованных условиях. Товар предназначен для личных нужд, не связанных с предпринимательской деятельностью.'] },
      { title: '3. Оформление заказа', paragraphs: ['Заказ оформляется через корзину сайта и считается принятым после подтверждения менеджером. При отсутствии товара продавец уведомляет покупателя и предлагает замену, ожидание поступления или возврат оплаты.'] },
      { title: '4. Цена и оплата', paragraphs: ['Цены указываются в белорусских рублях. Цена подтверждённого заказа не меняется, кроме очевидной технической ошибки, о которой продавец обязан сообщить покупателю до исполнения заказа. Способы оплаты отображаются при оформлении и уточняются менеджером.'] },
      { title: '5. Доставка', paragraphs: ['Способ, срок и стоимость доставки согласовываются при подтверждении заказа. Риск случайного повреждения товара переходит к покупателю после передачи заказа покупателю или указанному им получателю.'] },
      { title: '6. Возврат и качество', paragraphs: ['Возврат товара надлежащего качества и требования по недостаткам рассматриваются в соответствии с Законом Республики Беларусь «О защите прав потребителей» и иными применимыми нормами.'] },
      { title: '7. Персональные данные', paragraphs: ['Данные покупателя используются для оформления и исполнения заказа, связи, доставки, возврата денежных средств и выполнения требований законодательства. Подробнее — в Политике конфиденциальности.'] },
      { title: '8. Заключительные положения', paragraphs: ['Споры разрешаются путём переговоров, а при невозможности договориться — в порядке, установленном законодательством Республики Беларусь. Актуальная редакция условий действует с момента публикации на сайте.'] },
    ],
  },
  privacy: {
    eyebrow: 'ЮРИДИЧЕСКАЯ ИНФОРМАЦИЯ',
    title: 'ПОЛИТИКА КОНФИДЕНЦИАЛЬНОСТИ',
    lead: 'GARDA бережно относится к персональным данным посетителей и использует их только для работы интернет-магазина и исполнения заказов.',
    sections: [
      { title: 'Какие данные мы получаем', bullets: ['Имя и фамилия.', 'Телефон и адрес электронной почты.', 'Адрес и выбранный способ доставки.', 'Состав, стоимость и история заказов.', 'Технические данные браузера и локальные настройки сайта.'] },
      { title: 'Для чего используются данные', paragraphs: ['Для оформления, подтверждения, оплаты и доставки заказа; связи с покупателем; обработки возвратов и обращений; соблюдения бухгалтерских и иных обязанностей продавца. Рассылки направляются только при наличии согласия, которое можно отозвать.'] },
      { title: 'Передача третьим лицам', paragraphs: ['В необходимом объёме данные могут передаваться платёжным организациям, службам доставки и техническим подрядчикам, которые помогают исполнить заказ. Мы не продаём персональные данные.'] },
      { title: 'Хранение и защита', paragraphs: ['Данные хранятся не дольше, чем требуется для заявленных целей и выполнения требований закона. Применяются организационные и технические меры для ограничения несанкционированного доступа.'] },
      { title: 'Права пользователя', paragraphs: ['Вы можете запросить сведения об обработке данных, исправление неточностей, прекращение обработки или удаление данных в случаях, предусмотренных законодательством. Обращения принимаются по адресу garderobnaya11@gmail.com.'] },
      { title: 'Cookie и локальное хранение', paragraphs: ['Сайт использует локальное хранение браузера для корзины и избранного. Эти данные остаются на устройстве пользователя и могут быть удалены через настройки браузера.'] },
    ],
  },
  contacts: {
    eyebrow: 'GARDA',
    title: 'КОНТАКТЫ',
    lead: 'Напишите или позвоните — поможем подобрать модель, размер и удобный способ доставки.',
    sections: [
      { title: 'Связаться с нами', bullets: ['Ольга: +375 44 790 03 59', 'Елена: +375 29 780 93 96', 'Наталья: +375 44 765 05 75', 'E-mail: garderobnaya11@gmail.com'] },
      { title: 'Мы в социальных сетях', links: [{ label: 'Instagram · garda_atelier', href: 'https://www.instagram.com/garda_atelier?igsh=aWRocml2Z3pxbDkw' }, { label: 'Telegram · GARDA', href: 'https://t.me/+jDfbtw7BQg5kZGRi' }] },
      { title: 'Шоурум', paragraphs: ['Республика Беларусь, г. Гродно, ул. Стефана Батория, 8. Режим работы: ежедневно с 11:00 до 21:00. Примерку рекомендуем согласовать заранее.'] },
      { title: 'Реквизиты', paragraphs: ['ООО «Ла Белиццо». Регистрация от 16.09.2022 Гродненским городским исполнительным комитетом. УНП 591040919.'] },
    ],
  },
};

function Header({ navigate, cartCount, favoriteCount, onCart }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState('');
  const go = page => { navigate(page); setMenuOpen(false); setMobileSection(''); requestAnimationFrame(() => document.activeElement?.blur?.()); };
  return <>
    <div className="delivery-bar">ДОСТАВКА ПО БЕЛАРУСИ И РОССИИ</div>
    <header className="header">
      <button className="mobile-icon" aria-label="Меню" onClick={() => setMenuOpen(true)}><List size={24}/></button>
      <button className="wordmark" onClick={() => go('home')}>GARDA</button>
      <nav className="desktop-nav">
        <button onClick={() => go('home')}>ГЛАВНАЯ</button>
        <div className="nav-dropdown">
          <button onClick={() => go('catalog')}>КАТАЛОГ <CaretDown size={12}/></button>
          <div className="nav-dropdown-panel catalog-dropdown">
            <span>КАТЕГОРИИ</span>
            {catalogMenu.map(([label, category]) => <button key={label} onClick={() => go(catalogRoute(label, category))}>{label}<ArrowRight size={13}/></button>)}
          </div>
        </div>
        <div className="nav-dropdown">
          <button onClick={() => go('brand')}>ПОКУПАТЕЛЯМ <CaretDown size={12}/></button>
          <div className="nav-dropdown-panel buyer-dropdown">
            <span>ИНФОРМАЦИЯ</span>
            {buyerMenu.map(([label, route]) => <button key={route} onClick={() => go(route)}>{label}<ArrowRight size={13}/></button>)}
          </div>
        </div>
        <button onClick={() => go('wholesale')}>ОПТОВИКАМ</button>
        <button onClick={() => go('contacts')}>КОНТАКТЫ</button>
      </nav>
      <div className="header-actions">
        <button className="favorite-button" aria-label="Избранное" onClick={() => navigate('favorites')}><Heart size={22} weight={favoriteCount ? 'fill' : 'regular'}/>{favoriteCount > 0 && <span>{favoriteCount}</span>}</button>
        <button className="bag-button" aria-label="Корзина" onClick={onCart}><Bag size={22}/>{cartCount > 0 && <span>{cartCount}</span>}</button>
      </div>
    </header>
    {menuOpen && <div className="mobile-menu">
      <button className="close" onClick={() => setMenuOpen(false)}><X size={26}/></button>
      <div className="mobile-wordmark">GARDA</div>
      <button onClick={() => go('home')}>ГЛАВНАЯ<ArrowRight/></button>
      <button className="mobile-menu-parent" onClick={() => setMobileSection(mobileSection === 'catalog' ? '' : 'catalog')}>КАТАЛОГ<CaretDown className={mobileSection === 'catalog' ? 'rotated' : ''}/></button>
      {mobileSection === 'catalog' && <div className="mobile-submenu">{catalogMenu.map(([label, category]) => <button key={label} onClick={() => go(catalogRoute(label, category))}>{label}</button>)}</div>}
      <button className="mobile-menu-parent" onClick={() => setMobileSection(mobileSection === 'buyers' ? '' : 'buyers')}>ПОКУПАТЕЛЯМ<CaretDown className={mobileSection === 'buyers' ? 'rotated' : ''}/></button>
      {mobileSection === 'buyers' && <div className="mobile-submenu">{buyerMenu.map(([label, route]) => <button key={route} onClick={() => go(route)}>{label}</button>)}</div>}
      <button onClick={() => go('wholesale')}>ОПТОВИКАМ<ArrowRight/></button>
      <button onClick={() => go('contacts')}>КОНТАКТЫ<ArrowRight/></button>
    </div>}
  </>;
}

function ProductCard({ product, navigate, favorites, toggleFavorite }) {
  return <article className="product-card">
    <div className="product-image-wrap">
      <button className={`heart ${favorites.includes(product.id) ? 'active' : ''}`} aria-label={favorites.includes(product.id) ? 'Удалить из избранного' : 'В избранное'} onClick={() => toggleFavorite(product.id)}><Heart size={22} weight={favorites.includes(product.id) ? 'fill' : 'regular'}/></button>
      <button className="image-button" onClick={() => navigate('product')}>
        <img src={product.image} style={{ objectPosition: product.position || '50% 50%' }} alt={product.name}/>
      </button>
      <button className="quick" onClick={() => navigate('product')}>БЫСТРЫЙ ПРОСМОТР</button>
    </div>
    <button className="product-meta" onClick={() => navigate('product')}>
      <span>{product.name}</span><strong>{money(product.price)}</strong>
    </button>
  </article>;
}

function Notification({ notification, onClose }) {
  useEffect(() => {
    if (!notification) return undefined;
    const timer = window.setTimeout(onClose, 4200);
    return () => window.clearTimeout(timer);
  }, [notification]);
  if (!notification) return null;
  return <aside className="site-notification" role="status" aria-live="polite">
    <div className="notification-mark"><CheckCircle size={21} weight="light"/></div>
    <div><span>GARDA</span><h3>{notification.title}</h3><p>{notification.text}</p></div>
    <button aria-label="Закрыть уведомление" onClick={onClose}><X size={17}/></button>
    <i></i>
  </aside>;
}

function Newsletter() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  return <section className="newsletter">
    <div><h2>БУДЬТЕ В КУРСЕ</h2><p>Подпишитесь на новости, специальные предложения<br/>и закрытые события от GARDA.</p></div>
    {sent ? <div className="newsletter-success">Спасибо — письмо уже в пути.</div> : <form onSubmit={e => { e.preventDefault(); if (email) setSent(true); }}>
      <div><input type="email" required placeholder="Введите ваш e-mail" value={email} onChange={e => setEmail(e.target.value)}/><button>ПОДПИСАТЬСЯ</button></div>
      <small>Нажимая «Подписаться», вы соглашаетесь с нашей Политикой конфиденциальности.</small>
    </form>}
  </section>;
}

function QuickContact() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const closeOnEscape = event => event.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, []);

  return <aside className={`quick-contact${open ? ' open' : ''}`}>
    {open && <div className="quick-contact-panel" id="quick-contact-panel" role="dialog" aria-label="Быстрая связь с GARDA">
      <button className="quick-contact-close" aria-label="Закрыть способы связи" onClick={() => setOpen(false)}><X size={18}/></button>
      <span>БЫСТРАЯ СВЯЗЬ</span>
      <h2>МЫ РЯДОМ</h2>
      <p>Поможем подобрать размер, оформить заказ или ответим на вопрос.</p>
      <div className="quick-contact-links">
        <a href="https://t.me/+jDfbtw7BQg5kZGRi" target="_blank" rel="noreferrer"><TelegramLogo size={22} weight="light"/><span><strong>Telegram</strong><small>Написать консультанту</small></span></a>
        <a href="tel:+375447900359"><Phone size={22} weight="light"/><span><strong>Позвонить</strong><small>+375 44 790 03 59</small></span></a>
        <a href="mailto:garderobnaya11@gmail.com"><EnvelopeSimple size={22} weight="light"/><span><strong>E-mail</strong><small>Ответим в рабочее время</small></span></a>
      </div>
      <small className="quick-contact-hours">ЕЖЕДНЕВНО · 11:00–21:00</small>
    </div>}
    <button className="quick-contact-trigger" aria-expanded={open} aria-controls="quick-contact-panel" aria-label={open ? 'Закрыть быструю связь' : 'Открыть быструю связь'} onClick={() => setOpen(value => !value)}>
      {open ? <X size={23}/> : <ChatCircleDots size={24} weight="light"/>}<span>{open ? 'ЗАКРЫТЬ' : 'СВЯЗАТЬСЯ'}</span>
    </button>
  </aside>;
}

function Footer() {
  const columns = [
    ['ПОКУПАТЕЛЯМ', 'Доставка и оплата', 'Возврат и обмен', 'Таблица размеров', 'Уход за изделиями', 'Подарочные карты'],
    ['О БРЕНДЕ', 'О нас', 'Философия', 'Устойчивое развитие', 'Бутики', 'Пресс-центр'],
    ['ДОСТАВКА И ВОЗВРАТ', 'Доставка по Беларуси', 'Сроки и стоимость', 'Возврат и обмен', 'Международная доставка'],
    ['СОЦСЕТИ', 'Instagram', 'Facebook', 'Pinterest', 'Telegram'],
    ['КОНТАКТЫ', 'г. Гродно, ул. Стефана Батория, 8', '+375 44 790 03 59', 'garderobnaya11@gmail.com', 'Пн–Вс: 11:00 – 21:00'],
  ];
  return <footer>
    <Newsletter/>
    <div className="footer-grid">{columns.map(([title, ...items]) => <div key={title}><h3>{title}</h3>{items.map(x => <a href="#" key={x}>{x}</a>)}</div>)}</div>
    <div className="footer-bottom"><span>© 2026 GARDA. Все права защищены.</span><span>Политика конфиденциальности</span><span>Публичная оферта</span><span>Карта сайта</span></div>
  </footer>;
}

function Home({ navigate, favorites, toggleFavorite }) {
  const categories = [
    ['ПЛАТЬЯ', 'Платья', products[0], 'Платья'],
    ['БЛУЗКИ', 'Блузки', products[5], 'Топы'],
    ['ЖАКЕТЫ', 'Жакеты', products[6], 'Жакеты'],
    ['ЮБКИ И БРЮКИ', 'Юбки и брюки', products[2], 'Юбки|Брюки'],
  ];
  return <>
    <section className="hero">
      <img src={`${ASSETS}/hero-editorial.webp`} alt="Новая коллекция GARDA"/>
      <div className="hero-copy"><span>ОСЕНЬ — ЗИМА 2026</span><h1>ИСКУССТВО<br/>ОДЕВАТЬСЯ</h1><p>Женская одежда от производителя РБ</p><div className="hero-actions"><button className="black-button" onClick={() => navigate('catalog')}>СМОТРЕТЬ КАТАЛОГ</button><button className="hero-wholesale-button" onClick={() => navigate('wholesale')}>ОПТОВИКАМ</button></div></div>
    </section>
    <main className="site-width home-main">
      <section className="category-grid">{categories.map(([name, routeName, p, category]) => <button key={name} onClick={() => navigate(catalogRoute(routeName, category))}><img src={p.image} alt="" style={{objectPosition:p.position || '50% 30%'}}/><span>{name}</span></button>)}</section>
      <SectionTitle title="ПОДБОРКА ДЛЯ ВАС" onClick={() => navigate('catalog')}/>
      <div className="home-product-grid">{products.slice(0,4).map(p => <ProductCard key={p.id} product={p} navigate={navigate} favorites={favorites} toggleFavorite={toggleFavorite}/>)}</div>
      <section className="collection-banner">
        <img src={`${ASSETS}/product-white-blazer.webp`} alt="Коллекция Осень — Зима 2026"/>
        <div><span>КОЛЛЕКЦИЯ</span><h2>ОСЕНЬ — ЗИМА 2026</h2><p>Выразительные силуэты и продуманные фактуры<br/>для холодного сезона и многослойных образов.</p><button className="outline-button" onClick={() => navigate('catalog?name=Осень%20%2F%20Зима%202026')}>ОТКРЫТЬ КОЛЛЕКЦИЮ</button></div>
      </section>
      <SectionTitle title="НОВЫЕ ПОСТУПЛЕНИЯ" onClick={() => navigate('catalog')}/>
      <div className="home-product-grid">{products.slice(4,8).map(p => <ProductCard key={p.id} product={p} navigate={navigate} favorites={favorites} toggleFavorite={toggleFavorite}/>)}</div>
      <blockquote>“ СТИЛЬ — НЕ О ТРЕНДАХ.<br/>СТИЛЬ — О ВАС. ”</blockquote>
    </main>
    <div className="site-width"><Newsletter/></div><FooterWithoutNewsletter navigate={navigate}/>
  </>;
}

function FooterWithoutNewsletter({ navigate }) {
  const cols = [
    ['ПОКУПАТЕЛЯМ', ['Каталог', 'catalog'], ['Доставка и оплата', 'delivery'], ['Возврат', 'returns'], ['Публичная оферта', 'offer']],
    ['О БРЕНДЕ', ['О GARDA', 'brand'], ['Оптовикам', 'wholesale'], ['Контакты', 'contacts'], ['Конфиденциальность', 'privacy']],
    ['ДОСТАВКА И ВОЗВРАТ', ['Доставка по Беларуси', 'delivery'], ['Сроки и стоимость', 'delivery'], ['Способы оплаты', 'delivery'], ['Как оформить возврат', 'returns']],
    ['СОЦСЕТИ', ['Instagram', 'https://www.instagram.com/garda_atelier?igsh=aWRocml2Z3pxbDkw'], ['Telegram', 'https://t.me/+jDfbtw7BQg5kZGRi']],
    ['КОНТАКТЫ', ['г. Гродно, ул. Стефана Батория, 8', 'contacts'], ['+375 44 790 03 59', 'contacts'], ['+375 29 780 93 96', 'contacts'], ['garderobnaya11@gmail.com', 'contacts']],
  ];
  return <footer className="site-width footer-compact"><div className="footer-grid">{cols.map(([h,...items])=><div key={h}><h3>{h}</h3>{items.map(([label, route])=>route.startsWith('http')?<a href={route} target="_blank" rel="noreferrer" key={label}>{label}</a>:<button onClick={() => navigate(route)} key={label}>{label}</button>)}</div>)}</div><div className="footer-bottom"><span>© 2026 GARDA. Все права защищены.</span><button onClick={() => navigate('privacy')}>Политика конфиденциальности</button><button onClick={() => navigate('offer')}>Публичная оферта</button><button onClick={() => navigate('contacts')}>Контакты</button></div></footer>;
}

function SectionTitle({ title, onClick }) { return <div className="section-title"><h2>{title}</h2><button onClick={onClick}>СМОТРЕТЬ ВСЕ</button></div>; }

function Filters({ activeCats, setActiveCats, sizes, setSizes, colors, setColors, priceMin, setPriceMin, priceMax, setPriceMax, collections, setCollections }) {
  const cats = catalogMenu.map(([label, value]) => ({ label, values: value.split('|') }));
  const toggleCat = values => {
    const selected = values.every(value => activeCats.includes(value));
    setActiveCats(selected ? activeCats.filter(value => !values.includes(value)) : [...new Set([...activeCats, ...values])]);
  };
  const toggleSize = size => setSizes(sizes.includes(size) ? sizes.filter(x => x !== size) : [...sizes, size]);
  const toggleColor = color => setColors(colors.includes(color) ? colors.filter(item => item !== color) : [...colors, color]);
  const toggleCollection = collection => setCollections(collections.includes(collection) ? collections.filter(x => x !== collection) : [...collections, collection]);
  const minPosition = ((priceMin - PRICE_FLOOR) / (PRICE_CEILING - PRICE_FLOOR)) * 100;
  const maxPosition = ((priceMax - PRICE_FLOOR) / (PRICE_CEILING - PRICE_FLOOR)) * 100;
  return <aside className="filters">
    <h3>ФИЛЬТРЫ</h3>
    <FilterGroup title="КАТЕГОРИЯ">{cats.map(({label, values}) => <label key={label}><input type="checkbox" checked={values.every(value => activeCats.includes(value))} onChange={() => toggleCat(values)}/><span>{label}</span></label>)}</FilterGroup>
    <FilterGroup title="РАЗМЕР">{['XS','S','M','L','XL'].map(s => <label key={s}><input type="checkbox" checked={sizes.includes(s)} onChange={() => toggleSize(s)}/><span>{s}</span></label>)}</FilterGroup>
    <FilterGroup title="ЦВЕТ">{['Черный','Белый'].map(c => <label key={c}><input type="checkbox" checked={colors.includes(c)} onChange={()=>toggleColor(c)}/><i className={c==='Черный'?'swatch black':'swatch white'}></i><span>{c}</span></label>)}</FilterGroup>
    <FilterGroup title="ЦЕНА, BYN"><div className="price-boxes"><input aria-label="Минимальная цена, точное значение" type="number" min={PRICE_FLOOR} max={priceMax-PRICE_GAP} step="10" value={priceMin} onChange={e=>setPriceMin(Math.min(Math.max(Number(e.target.value),PRICE_FLOOR),priceMax-PRICE_GAP))}/><i>—</i><input aria-label="Максимальная цена, точное значение" type="number" min={priceMin+PRICE_GAP} max={PRICE_CEILING} step="10" value={priceMax} onChange={e=>setPriceMax(Math.max(Math.min(Number(e.target.value),PRICE_CEILING),priceMin+PRICE_GAP))}/></div><div className="dual-range"><div className="range-base"></div><div className="range-selected" style={{left:`${minPosition}%`,right:`${100-maxPosition}%`}}></div><input aria-label="Минимальная цена" className="range-input range-min" type="range" min={PRICE_FLOOR} max={PRICE_CEILING} step="10" value={priceMin} onChange={e=>setPriceMin(Math.min(Number(e.target.value),priceMax-PRICE_GAP))}/><input aria-label="Максимальная цена" className="range-input range-max" type="range" min={PRICE_FLOOR} max={PRICE_CEILING} step="10" value={priceMax} onChange={e=>setPriceMax(Math.max(Number(e.target.value),priceMin+PRICE_GAP))}/></div></FilterGroup>
    <FilterGroup title="КОЛЛЕКЦИЯ">{['Осень / Зима 2026','Весна / Лето 2026','Бестселлеры'].map(c=><label key={c}><input type="checkbox" checked={collections.includes(c)} onChange={() => toggleCollection(c)}/><span>{c}</span></label>)}</FilterGroup>
  </aside>;
}

function FilterGroup({ title, children }) {
  const [open, setOpen] = useState(true);
  return <div className="filter-group"><button onClick={()=>setOpen(!open)}><span>{title}</span>{open?<Minus/>:<Plus/>}</button>{open && <div>{children}</div>}</div>;
}

function Catalog({ navigate, favorites, toggleFavorite }) {
  const readCategory = () => {
    const query = window.location.hash.split('?')[1] || '';
    const params = new URLSearchParams(query);
    return { categories: (params.get('category') || '').split('|').filter(Boolean), name: params.get('name') || '' };
  };
  const initialCategory = readCategory();
  const [cats, setCats] = useState(initialCategory.categories); const [catalogName, setCatalogName] = useState(initialCategory.name); const [sizes, setSizes] = useState([]); const [colors, setColors] = useState([]); const [priceMin, setPriceMin] = useState(PRICE_FLOOR); const [priceMax, setPriceMax] = useState(PRICE_CEILING); const [collections, setCollections] = useState([]); const [sort, setSort] = useState('popular'); const [mobileFilters, setMobileFilters] = useState(false);
  const [appliedFilters, setAppliedFilters] = useState(() => ({ cats: initialCategory.categories, sizes: [], colors: [], priceMin: PRICE_FLOOR, priceMax: PRICE_CEILING, collections: [] }));
  useEffect(() => {
    const syncCategory = () => { const next = readCategory(); setCats(next.categories); setAppliedFilters(current => ({ ...current, cats: next.categories })); setCatalogName(next.name); };
    window.addEventListener('hashchange', syncCategory);
    return () => window.removeEventListener('hashchange', syncCategory);
  }, []);
  const matchesFilters = (product, filters) => (!filters.cats.length || filters.cats.includes(product.category)) && (!filters.sizes.length || filters.sizes.some(size => product.sizes.includes(size))) && (!filters.colors.length || filters.colors.includes(product.color)) && product.price >= filters.priceMin && product.price <= filters.priceMax && (!filters.collections.length || filters.collections.some(collection => product.collections.includes(collection)));
  const previewCount = useMemo(() => products.filter(product => matchesFilters(product, { cats, sizes, colors, priceMin, priceMax, collections })).length, [cats, sizes, colors, priceMin, priceMax, collections]);
  const shown = useMemo(() => {
    let list = products.filter(product => matchesFilters(product, appliedFilters));
    if (sort === 'low') list = [...list].sort((a,b)=>a.price-b.price);
    if (sort === 'high') list = [...list].sort((a,b)=>b.price-a.price);
    return list;
  }, [appliedFilters,sort]);
  const resetFilters = () => { setCats([]); setSizes([]); setColors([]); setPriceMin(PRICE_FLOOR); setPriceMax(PRICE_CEILING); setCollections([]); };
  const resetAndApplyFilters = () => { resetFilters(); setAppliedFilters({ cats: [], sizes: [], colors: [], priceMin: PRICE_FLOOR, priceMax: PRICE_CEILING, collections: [] }); };
  const selectedCategoryCount = catalogMenu.filter(([, value]) => value.split('|').every(category => appliedFilters.cats.includes(category))).length;
  const activeFilterCount = selectedCategoryCount + appliedFilters.sizes.length + appliedFilters.colors.length + appliedFilters.collections.length + (appliedFilters.priceMin !== PRICE_FLOOR || appliedFilters.priceMax !== PRICE_CEILING ? 1 : 0);
  const applyFilters = ({ scrollToResults = false } = {}) => {
    setAppliedFilters({ cats: [...cats], sizes: [...sizes], colors: [...colors], priceMin, priceMax, collections: [...collections] });
    setMobileFilters(false);
    if (scrollToResults) requestAnimationFrame(() => document.querySelector('.catalog-results')?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  };
  return <main className="site-width catalog-page">
    <div className="breadcrumbs">Главная&nbsp;&nbsp;/&nbsp;&nbsp;Каталог{catalogName ? <>&nbsp;&nbsp;/&nbsp;&nbsp;{catalogName}</> : null}</div>
    <h1>{catalogName ? catalogName.toUpperCase() : 'КАТАЛОГ'}</h1><p className="catalog-intro">Утончённая классика и современные силуэты для безупречного гардероба.</p>
    <div className="catalog-toolbar-mobile"><button onClick={()=>setMobileFilters(true)}>ФИЛЬТРЫ {activeFilterCount > 0 && <span className="filter-count">{activeFilterCount}</span>} <List/></button><select value={sort} onChange={e=>setSort(e.target.value)}><option value="popular">По популярности</option><option value="low">Сначала дешевле</option><option value="high">Сначала дороже</option></select></div>
    <div className="catalog-layout">
      <div className={mobileFilters ? 'mobile-filter-panel open' : 'mobile-filter-panel'}><button className="close" aria-label="Закрыть фильтры" onClick={()=>setMobileFilters(false)}><X/></button><Filters activeCats={cats} setActiveCats={setCats} sizes={sizes} setSizes={setSizes} colors={colors} setColors={setColors} priceMin={priceMin} setPriceMin={setPriceMin} priceMax={priceMax} setPriceMax={setPriceMax} collections={collections} setCollections={setCollections}/><div className="mobile-filter-actions"><button className="mobile-filter-reset" onClick={resetFilters}>СБРОСИТЬ</button><button className="mobile-filter-apply" onClick={()=>applyFilters({scrollToResults:true})}>ПРИМЕНИТЬ · {previewCount}</button></div></div>
      <div className="desktop-filter-shell"><Filters activeCats={cats} setActiveCats={setCats} sizes={sizes} setSizes={setSizes} colors={colors} setColors={setColors} priceMin={priceMin} setPriceMin={setPriceMin} priceMax={priceMax} setPriceMax={setPriceMax} collections={collections} setCollections={setCollections}/><div className="desktop-filter-actions"><button className="desktop-filter-reset" onClick={resetFilters}>СБРОСИТЬ</button><button className="desktop-filter-apply" onClick={()=>applyFilters()}>ПРИМЕНИТЬ · {previewCount}</button></div></div>
      <section className="catalog-results">
        <div className="catalog-toolbar"><span>Показано {shown.length} товаров</span><label>Сортировка: <select value={sort} onChange={e=>setSort(e.target.value)}><option value="popular">По популярности</option><option value="low">Сначала дешевле</option><option value="high">Сначала дороже</option></select></label></div>
        {shown.length ? <div className="catalog-grid">{shown.map(p=><ProductCard key={p.id} product={p} navigate={navigate} favorites={favorites} toggleFavorite={toggleFavorite}/>)}</div> : <div className="empty">Ничего не найдено.<button onClick={resetAndApplyFilters}>Сбросить фильтры</button></div>}
        <div className="pagination"><button><ArrowLeft/></button><button className="active">1</button><button>2</button><button>3</button><button><ArrowRight/></button></div>
      </section>
    </div>
    <Newsletter/><FooterWithoutNewsletter navigate={navigate}/>
  </main>;
}

function FavoritesPage({ navigate, favorites, toggleFavorite }) {
  const items = products.filter(product => favorites.includes(product.id));
  return <main className="site-width favorites-page">
    <div className="breadcrumbs">Главная&nbsp;&nbsp;/&nbsp;&nbsp;Избранное</div>
    <div className="favorites-heading"><div><h1>ИЗБРАННОЕ</h1><p>Сохранённые вещи, к которым хочется вернуться.</p></div><span>{items.length} {items.length === 1 ? 'товар' : 'товаров'}</span></div>
    {items.length ? <div className="catalog-grid favorites-grid">{items.map(product => <ProductCard key={product.id} product={product} navigate={navigate} favorites={favorites} toggleFavorite={toggleFavorite}/>)}</div> : <div className="empty-favorites"><Heart size={42}/><h2>ЗДЕСЬ ПОКА ПУСТО</h2><p>Нажмите на сердечко рядом с товаром, чтобы сохранить его здесь.</p><button onClick={() => navigate('catalog')}>ПЕРЕЙТИ В КАТАЛОГ</button></div>}
    <Newsletter/><FooterWithoutNewsletter navigate={navigate}/>
  </main>;
}

function ProductPage({ navigate, addToCart, favorites, toggleFavorite }) {
  const product = products[0]; const [size, setSize] = useState(''); const [qty, setQty] = useState(1); const [notice, setNotice] = useState(''); const [tab, setTab] = useState('Описание'); const [activeView, setActiveView] = useState(1);
  const galleryViews = [
    { label: 'Главный вид', position: '50% 50%', scale: 1 },
    { label: 'Вид в полный рост', position: '50% 55%', scale: 1 },
    { label: 'Силуэт платья', position: '50% 35%', scale: 1.32 },
    { label: 'Деталь ткани', position: '50% 18%', scale: 2.05 },
  ];
  const moveZoom = event => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--zoom-x', `${((event.clientX - rect.left) / rect.width) * 100}%`);
    event.currentTarget.style.setProperty('--zoom-y', `${((event.clientY - rect.top) / rect.height) * 100}%`);
  };
  const add = () => { if (!size) { setNotice('Выберите размер'); return; } addToCart(product,size,qty); setNotice('Добавлено в корзину'); };
  return <main className="site-width product-page">
    <div className="breadcrumbs">Главная&nbsp;&nbsp;/&nbsp;&nbsp;Каталог&nbsp;&nbsp;/&nbsp;&nbsp;Платья&nbsp;&nbsp;/&nbsp;&nbsp;Платье миди</div>
    <section className="product-hero">
      <div className="product-gallery">
        <button className="main-photo-frame" aria-label="Наведите, чтобы увеличить фотографию" onMouseMove={moveZoom}>
          <img className="main-photo" src={product.image} style={{objectPosition: galleryViews[activeView].position, '--view-scale': galleryViews[activeView].scale, '--zoom-scale': galleryViews[activeView].scale * 2.15}} alt={`${product.name} — ${galleryViews[activeView].label}`}/>
          <span className="zoom-label"><MagnifyingGlassPlus size={18}/> НАВЕДИТЕ ДЛЯ УВЕЛИЧЕНИЯ</span>
        </button>
        <div className="gallery-side">{galleryViews.slice(1).map((view, index) => <button key={view.label} className={`gallery-thumb ${activeView === index + 1 ? 'active' : ''}`} aria-label={`Показать: ${view.label}`} aria-pressed={activeView === index + 1} onClick={() => setActiveView(index + 1)}><img src={product.image} style={{objectPosition:view.position, '--thumb-scale': view.scale, '--thumb-hover-scale': view.scale * 1.025}} alt=""/></button>)}</div>
      </div>
      <div className="product-info"><h1>ПЛАТЬЕ МИДИ</h1><h2>620 BYN</h2><p>Элегантное платье миди из струящейся ткани с деликатным драпированным вырезом. Мягко подчёркивает силуэт и создаёт изысканный образ для любого случая.</p>
        <label className="option-label">ЦВЕТ: <span>Черный</span></label><button className="color-choice" aria-label="Черный цвет"></button>
        <label className="option-label">РАЗМЕР</label><div className="sizes">{['XS','S','M','L'].map(s=><button key={s} className={size===s?'selected':''} onClick={()=>{setSize(s);setNotice('')}}>{s}</button>)}</div>
        <button className="size-guide"><Ruler/> Таблица размеров</button>
        <label className="option-label">КОЛИЧЕСТВО</label><div className="quantity"><button onClick={()=>setQty(Math.max(1,qty-1))}>−</button><span>{qty}</span><button onClick={()=>setQty(qty+1)}>+</button></div>
        <button className="add-button" onClick={add}>ДОБАВИТЬ В КОРЗИНУ</button>{notice && <div className={`product-notice ${notice.includes('Добавлено')?'success':''}`}>{notice}</div>}
        <button className="favorite-line" onClick={()=>toggleFavorite(product.id)}><Heart weight={favorites.includes(product.id)?'fill':'regular'}/> {favorites.includes(product.id)?'В ИЗБРАННОМ':'В ИЗБРАННОЕ'}</button>
        <div className="service-notes"><div><Truck/><p>Доставка по всей Беларуси<small>Бесплатная доставка при заказе от 200 BYN</small></p></div><div><ArrowCounterClockwise/><p>Возврат и обмен<small>В течение 14 дней с момента получения заказа</small></p></div></div>
      </div>
    </section>
    <section className="details-tabs"><div>{['Описание','Состав и уход','Доставка и возврат'].map(t=><button key={t} className={tab===t?'active':''} onClick={()=>setTab(t)}>{t}</button>)}</div><p>{tab==='Описание'?'Платье миди выполнено из мягкой струящейся ткани сатинового переплетения. Деликатный вырез-качели и тонкие бретели создают женственный силуэт. Идеально для вечерних выходов и особых событий.':tab==='Состав и уход'?'Полиэстер 78%, вискоза 22%. Деликатная химчистка. Не отбеливать и не сушить в барабане.':'Доставка по Беларуси — 1–3 рабочих дня. Возврат возможен в течение 14 дней.'}</p></section>
    <section className="benefits"><div><Waves/><h3>МЯГКАЯ ЛИНИЯ СИЛУЭТА</h3><p>Текучая ткань красиво ложится по фигуре.</p></div><div><Star/><h3>ПРЕМИАЛЬНАЯ ТКАНЬ</h3><p>Матовая сатиновая ткань дарит комфорт.</p></div><div><CoatHanger/><h3>АККУРАТНАЯ ПОСАДКА</h3><p>Продуманный крой и тонкие бретели.</p></div><div><Heart/><h3>УНИВЕРСАЛЬНЫЙ ОБРАЗ</h3><p>Для вечеров, свиданий и особых случаев.</p></div></section>
    <section className="detail-banner"><img src={`${ASSETS}/hero-editorial.webp`} alt="Элегантность в деталях"/><div><h2>ЭЛЕГАНТНОСТЬ<br/>В ДЕТАЛЯХ</h2><p>Создано для моментов,<br/>которые запоминаются.</p></div></section>
    <h2 className="recommend-title">ВАМ ТАКЖЕ МОЖЕТ ПОНРАВИТЬСЯ</h2><div className="home-product-grid">{products.slice(1,5).map(p=><ProductCard key={p.id} product={p} navigate={navigate} favorites={favorites} toggleFavorite={toggleFavorite}/>)}</div>
    <Newsletter/><FooterWithoutNewsletter navigate={navigate}/>
  </main>;
}

function InformationPage({ type, navigate }) {
  const page = informationPages[type];
  if (!page) return null;
  return <main className="site-width information-page">
    <div className="breadcrumbs">Главная&nbsp;&nbsp;/&nbsp;&nbsp;{page.title}</div>
    <header className="information-hero">
      <span>{page.eyebrow}</span>
      <h1>{page.title}</h1>
      <p>{page.lead}</p>
    </header>
    {type === 'brand' && <section className="brand-editorial"><img src={`${ASSETS}/hero-editorial.webp`} alt="Коллекция GARDA"/><div><span>НАША ФИЛОСОФИЯ</span><h2>ОДЕЖДА,<br/>КОТОРАЯ ЖИВЁТ<br/>ВМЕСТЕ С ВАМИ</h2><p>Женственные линии, тактильные ткани и свобода движения — основа каждой коллекции GARDA.</p></div></section>}
    <article className={`information-content ${type === 'offer' ? 'legal-long' : ''}`}>
      {page.sections.map((section, index) => <section key={section.title}>
        <span>{String(index + 1).padStart(2, '0')}</span>
        <div><h2>{section.title}</h2>{section.paragraphs?.map(p => <p key={p}>{p}</p>)}{section.bullets && <ul>{section.bullets.map(item => <li key={item}>{item}</li>)}</ul>}{section.links && <div className="information-social-links">{section.links.map(link => <a href={link.href} target="_blank" rel="noreferrer" key={link.href}>{link.href.includes('instagram') ? <InstagramLogo size={22}/> : <TelegramLogo size={22}/>}<span>{link.label}</span><ArrowRight size={16}/></a>)}</div>}</div>
      </section>)}
    </article>
    <section className="information-contact"><div><span>ОСТАЛИСЬ ВОПРОСЫ?</span><h2>МЫ РЯДОМ</h2></div><p>Напишите нам на <strong>garderobnaya11@gmail.com</strong><br/>или позвоните: <a href="tel:+375447900359"><strong>+375 44 790 03 59 — Ольга</strong></a></p><button className="outline-button" onClick={() => navigate('contacts')}>ВСЕ КОНТАКТЫ</button></section>
    <Newsletter/><FooterWithoutNewsletter navigate={navigate}/>
  </main>;
}

function WholesalePage({ navigate, favorites, toggleFavorite }) {
  const wholesaleProducts = products.slice(0, 4).map((product, index) => ({ ...product, price: [123, 108, 75, 70][index] }));
  const [callbackPhone, setCallbackPhone] = useState('');
  const [callbackSent, setCallbackSent] = useState(false);
  const submitCallback = event => { event.preventDefault(); if (callbackPhone.trim()) setCallbackSent(true); };
  return <main className="site-width information-page wholesale-page">
    <div className="breadcrumbs">Главная&nbsp;&nbsp;/&nbsp;&nbsp;Оптовикам</div>
    <header className="information-hero"><span>ПАРТНЁРАМ</span><h1>ОПТОВЫМ ПОКУПАТЕЛЯМ</h1><p>Коллекции GARDA для магазинов, шоурумов и профессиональных партнёров.</p></header>
    <section className="wholesale-intro"><div><span>СОТРУДНИЧЕСТВО</span><h2>КАТАЛОГ ДЛЯ<br/>ОПТОВЫХ ПОКУПАТЕЛЕЙ</h2></div><p>Запросите актуальный оптовый прайс, размерные ряды и условия поставки. Менеджер поможет сформировать первую закупку и расскажет о доступных моделях.</p><div className="wholesale-contact-actions"><a className="black-button wholesale-call-button" href="tel:+375447900359">СВЯЗАТЬСЯ С МЕНЕДЖЕРОМ</a><a className="wholesale-phone" href="tel:+375447900359"><Phone size={18}/>+375 44 790 03 59 · Ольга</a>{callbackSent?<p className="callback-success"><CheckCircle size={18}/>Спасибо! Ольга свяжется с вами.</p>:<form className="callback-form" onSubmit={submitCallback}><label htmlFor="wholesale-callback">ИЛИ ОСТАВЬТЕ НОМЕР</label><div><input id="wholesale-callback" type="tel" required value={callbackPhone} onChange={event=>setCallbackPhone(event.target.value)} placeholder="+375 29 000 00 00"/><button type="submit">ЖДУ ЗВОНКА</button></div></form>}</div></section>
    <div className="section-title"><h2>ВЫБРАННЫЕ МОДЕЛИ</h2><button onClick={() => navigate('catalog')}>СМОТРЕТЬ КАТАЛОГ</button></div>
    <div className="home-product-grid wholesale-grid">{wholesaleProducts.map(product => <ProductCard key={product.id} product={product} navigate={navigate} favorites={favorites} toggleFavorite={toggleFavorite}/>)}</div>
    <section className="wholesale-steps"><div><span>01</span><h3>ЗАПРОС</h3><p>Расскажите о магазине и желаемом объёме закупки.</p></div><div><span>02</span><h3>ПОДБОРКА</h3><p>Получите актуальный прайс и список доступных моделей.</p></div><div><span>03</span><h3>ПОСТАВКА</h3><p>Согласуйте оплату, комплектацию и удобную доставку.</p></div></section>
    <Newsletter/><FooterWithoutNewsletter navigate={navigate}/>
  </main>;
}

function CartDrawer({ open, onClose, cart, setCart, onCheckout }) {
  const total = cart.reduce((s,x)=>s+x.price*x.qty,0);
  const change = (i,delta) => setCart(cart.map((x,n)=>n===i?{...x,qty:Math.max(1,x.qty+delta)}:x));
  return <><div className={`drawer-backdrop ${open?'open':''}`} onClick={onClose}></div><aside className={`cart-drawer ${open?'open':''}`}>
    <div className="drawer-head"><h2>КОРЗИНА <span>{cart.reduce((s,x)=>s+x.qty,0)}</span></h2><button onClick={onClose}><X/></button></div>
    {cart.length ? <><div className="cart-items">{cart.map((item,i)=><div className="cart-item" key={`${item.id}-${item.size}-${i}`}><img src={item.image} alt=""/><div><h3>{item.name}</h3><p>Размер: {item.size}</p><strong>{money(item.price)}</strong><div className="mini-qty"><button aria-label="Уменьшить количество" onClick={()=>change(i,-1)}><Minus/></button><span>{item.qty}</span><button aria-label="Увеличить количество" onClick={()=>change(i,1)}><Plus/></button></div></div><button className="remove" aria-label="Удалить товар" onClick={()=>setCart(cart.filter((_,n)=>n!==i))}><X/></button></div>)}</div><div className="drawer-total"><div><span>ИТОГО</span><strong>{money(total)}</strong></div><button onClick={onCheckout}>ОФОРМИТЬ ЗАКАЗ</button><small>Доставка рассчитывается на следующем шаге</small></div></> : <div className="empty-cart"><Bag size={44}/><h3>Корзина пока пуста</h3><p>Добавьте идеальные вещи из новой коллекции.</p><button onClick={onClose}>ПРОДОЛЖИТЬ ПОКУПКИ</button></div>}
  </aside></>;
}

function CheckoutOverlay({ open, onClose, cart, onComplete }) {
  const [delivery, setDelivery] = useState('courier');
  const [payment, setPayment] = useState('card');
  const [city, setCity] = useState('');
  const [complete, setComplete] = useState(false);
  const [order, setOrder] = useState('');
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping = delivery === 'courier' && subtotal < 200 ? 15 : 0;
  const cashAvailable = delivery === 'pickup' || city.trim().toLocaleLowerCase('ru').includes('гродно');
  useEffect(() => { if (!open) setComplete(false); }, [open]);
  useEffect(() => { if (payment === 'cash' && !cashAvailable) setPayment('cod'); }, [cashAvailable, payment]);
  if (!open) return null;
  const submit = e => {
    e.preventDefault();
    const number = `MN-${String(Date.now()).slice(-6)}`;
    setOrder(number); setComplete(true); onComplete();
  };
  return <div className="checkout-overlay">
    <button className="checkout-close" aria-label="Закрыть оформление" onClick={onClose}><X size={27}/></button>
    {complete ? <div className="checkout-success"><CheckCircle size={54}/><span>ЗАКАЗ ОФОРМЛЕН</span><h2>СПАСИБО ЗА ВАШ ВЫБОР</h2><p>Заказ <strong>{order}</strong> принят. Мы свяжемся с вами для подтверждения доставки.</p><button onClick={onClose}>ВЕРНУТЬСЯ В МАГАЗИН</button></div> : <div className="checkout-shell">
      <div className="checkout-main"><button className="checkout-back" onClick={onClose}><ArrowLeft/> ВЕРНУТЬСЯ В КОРЗИНУ</button><h1>ОФОРМЛЕНИЕ ЗАКАЗА</h1>
        <form id="checkout-form" onSubmit={submit}>
          <fieldset><legend>01&nbsp;&nbsp;КОНТАКТНЫЕ ДАННЫЕ</legend><div className="checkout-fields"><label>Имя<input name="name" required placeholder="Ваше имя"/></label><label>Телефон<input name="phone" required type="tel" placeholder="+375 29 000 00 00"/></label><label className="wide">E-mail<input name="email" required type="email" placeholder="name@example.com"/></label></div></fieldset>
          <fieldset><legend>02&nbsp;&nbsp;СПОСОБ ДОСТАВКИ</legend><div className="choice-grid"><label className={delivery==='courier'?'selected':''}><input type="radio" name="delivery" value="courier" checked={delivery==='courier'} onChange={()=>setDelivery('courier')}/><span>Курьером<small>1–3 рабочих дня</small></span><strong>{subtotal>=200?'Бесплатно':'15 BYN'}</strong></label><label className={delivery==='pickup'?'selected':''}><input type="radio" name="delivery" value="pickup" checked={delivery==='pickup'} onChange={()=>setDelivery('pickup')}/><span>Самовывоз<small>г. Гродно, ул. Гаражная, 6</small></span><strong>Бесплатно</strong></label></div>{delivery==='courier'&&<div className="checkout-fields address"><label className="wide">Город<input name="city" required value={city} onChange={event=>setCity(event.target.value)} placeholder="Например, Гродно"/></label><label className="wide">Адрес<input name="address" required placeholder="Улица, дом, квартира"/></label></div>}</fieldset>
          <fieldset><legend>03&nbsp;&nbsp;ОПЛАТА</legend><div className="choice-grid payment-grid"><label className={payment==='card'?'selected':''}><input type="radio" name="payment" value="card" checked={payment==='card'} onChange={()=>setPayment('card')}/><span>Банковской картой<small>После подтверждения заказа</small></span></label><label className={`${payment==='cash'?'selected ':''}${!cashAvailable?'disabled':''}`}><input type="radio" name="payment" value="cash" disabled={!cashAvailable} checked={payment==='cash'} onChange={()=>setPayment('cash')}/><span>Наличными при получении<small>{cashAvailable?'Доступно для заказа по Гродно':'Только для жителей Гродно'}</small></span></label><label className={payment==='cod'?'selected':''}><input type="radio" name="payment" value="cod" checked={payment==='cod'} onChange={()=>setPayment('cod')}/><span>Наложенный платёж<small>Оплата при получении отправления</small></span></label></div></fieldset>
        </form>
      </div>
      <aside className="checkout-summary"><h2>ВАШ ЗАКАЗ</h2><div className="checkout-items">{cart.map((item,i)=><div key={`${item.id}-${i}`}><img src={item.image} alt=""/><span>{item.name}<small>Размер {item.size} · {item.qty} шт.</small></span><strong>{money(item.price*item.qty)}</strong></div>)}</div><div className="summary-lines"><p><span>Товары</span><strong>{money(subtotal)}</strong></p><p><span>Доставка</span><strong>{shipping ? money(shipping) : 'Бесплатно'}</strong></p><p className="summary-total"><span>ИТОГО</span><strong>{money(subtotal+shipping)}</strong></p></div><button form="checkout-form" type="submit">ПОДТВЕРДИТЬ ЗАКАЗ</button><small className="checkout-terms">Нажимая кнопку, вы соглашаетесь с условиями публичной оферты.</small></aside>
    </div>}
  </div>;
}

export function App() {
  const getPage = () => (window.location.hash.replace('#/','').split('?')[0] || 'home');
  const initial = getPage();
  const [page,setPage] = useState(initial);
  const [cart,setCart] = useState(() => { try { const saved = JSON.parse(localStorage.getItem('garda-cart') || '[]'); return Array.isArray(saved) ? saved.map(item => ({...item, image: products.find(product => product.id === item.id)?.image || item.image})) : []; } catch { return []; } });
  const [cartOpen,setCartOpen] = useState(false); const [checkoutOpen,setCheckoutOpen] = useState(false);
  const [favorites,setFavorites] = useState(() => { try { return JSON.parse(localStorage.getItem('garda-favorites-v2') || '[1]'); } catch { return [1]; } });
  const [notification,setNotification] = useState(null);
  const navigate = next => { setPage(next.split('?')[0]); window.location.hash=`/${next}`; window.scrollTo({top:0,behavior:'smooth'}); };
  useEffect(()=>{ const h=()=>setPage(getPage()); window.addEventListener('hashchange',h); return()=>window.removeEventListener('hashchange',h); },[]);
  useEffect(()=>localStorage.setItem('garda-cart',JSON.stringify(cart)),[cart]);
  useEffect(()=>localStorage.setItem('garda-favorites-v2',JSON.stringify(favorites)),[favorites]);
  const notify = (title, text) => setNotification({ id: Date.now(), title, text });
  const addToCart = (product,size,qty) => { setCart(prev=>[...prev,{...product,size,qty}]); setCartOpen(true); notify('ДОБАВЛЕНО В КОРЗИНУ', `${product.name} · размер ${size} · ${qty} шт.`); };
  const toggleFavorite = id => {
    const product = products.find(item => item.id === id);
    const removing = favorites.includes(id);
    setFavorites(value => removing ? value.filter(item => item !== id) : [...value, id]);
    notify(removing ? 'УДАЛЕНО ИЗ ИЗБРАННОГО' : 'ДОБАВЛЕНО В ИЗБРАННОЕ', product?.name || 'Товар');
  };
  return <div className="app"><Header navigate={navigate} cartCount={cart.reduce((s,x)=>s+x.qty,0)} favoriteCount={favorites.length} onCart={()=>setCartOpen(true)}/>
    {page==='home' && <Home navigate={navigate} favorites={favorites} toggleFavorite={toggleFavorite}/>} {page==='catalog' && <Catalog navigate={navigate} favorites={favorites} toggleFavorite={toggleFavorite}/>} {page==='product' && <ProductPage navigate={navigate} addToCart={addToCart} favorites={favorites} toggleFavorite={toggleFavorite}/>} {page==='favorites' && <FavoritesPage navigate={navigate} favorites={favorites} toggleFavorite={toggleFavorite}/>} {['brand','delivery','returns','offer','privacy','contacts'].includes(page) && <InformationPage type={page} navigate={navigate}/>} {page==='wholesale' && <WholesalePage navigate={navigate} favorites={favorites} toggleFavorite={toggleFavorite}/>} 
    <QuickContact/><Notification key={notification?.id || 'empty'} notification={notification} onClose={()=>setNotification(null)}/><CartDrawer open={cartOpen} onClose={()=>setCartOpen(false)} cart={cart} setCart={setCart} onCheckout={()=>{setCartOpen(false);setCheckoutOpen(true)}}/><CheckoutOverlay open={checkoutOpen} onClose={()=>setCheckoutOpen(false)} cart={cart} onComplete={()=>setCart([])}/>
  </div>;
}
