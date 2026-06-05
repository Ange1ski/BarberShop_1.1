import {
  ArrowUpRight,
  CalendarCheck,
  Clock,
  Instagram,
  MapPin,
  Phone,
  Scissors,
  ShieldCheck,
  Sparkles,
  Star
} from "lucide-react";

const services = [
  ["Авторская стрижка", "Точная форма, консультация по укладке и финальный стайлинг.", "4 200 ₽"],
  ["Стрижка и борода", "Комплексный образ: волосы, борода, горячее полотенце.", "6 300 ₽"],
  ["Королевское бритье", "Классическая опасная бритва, распаривание и уход.", "3 800 ₽"],
  ["Камуфляж седины", "Мягкое тонирование без эффекта окрашенных волос.", "3 400 ₽"],
  ["Премиум уход", "Очищение кожи головы, массаж, маска и укладка.", "4 600 ₽"]
];

const masters = [
  {
    name: "Александр Волков",
    role: "арт-директор",
    image: "https://images.unsplash.com/photo-1639511177364-0866c0da16fa?auto=format&fit=crop&w=900&q=80",
    text: "12 лет практики, сильная сторона - строгие формы и деловой стиль."
  },
  {
    name: "Марк Громов",
    role: "барбер-стилист",
    image: "https://images.unsplash.com/photo-1747830280502-f33d7305a714?auto=format&fit=crop&w=900&q=80",
    text: "Работает с бородой, текстурой и естественными небрежными укладками."
  },
  {
    name: "Илья Соколов",
    role: "мастер бритья",
    image: "https://images.unsplash.com/photo-1747352570145-75dec25ea0fb?auto=format&fit=crop&w=900&q=80",
    text: "Специалист по классическому бритью и уходовым ритуалам."
  }
];

const gallery = [
  "https://images.unsplash.com/photo-1669568921948-f0346e0ee73e?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1761148438883-e34e0289a214?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1702865272115-5afdbae975af?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1675599193990-33d71150902b?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1747830280502-f33d7305a714?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1614438865362-9137f7e3036e?auto=format&fit=crop&w=900&q=80"
];

const reviews = [
  {
    name: "Дмитрий К.",
    city: "Патриаршие пруды",
    text: "После первой записи понял, что наконец нашел место без суеты. Стрижка держит форму месяц, сервис очень взрослый."
  },
  {
    name: "Артем Н.",
    city: "Петроградская сторона",
    text: "Отдельно ценю, что мастер объясняет, какая длина подойдет под форму лица. Борода стала выглядеть аккуратно, но не искусственно."
  },
  {
    name: "Михаил С.",
    city: "Москва-Сити",
    text: "Захожу перед важными встречами. Здесь все четко: время, кофе, горячее полотенце, результат без сюрпризов."
  }
];

function SectionTitle({ eyebrow, title, text, tone = "dark" }) {
  const titleColor = tone === "light" ? "text-coal" : "text-bone";
  const textColor = tone === "light" ? "text-coal/64" : "text-smoke/70";

  return (
    <div className="mx-auto mb-12 max-w-3xl text-center">
      <p className="mb-3 text-xs font-bold uppercase tracking-[0.32em] text-brass">{eyebrow}</p>
      <h2 className={`font-display text-4xl font-semibold leading-tight sm:text-5xl ${titleColor}`}>{title}</h2>
      {text ? <p className={`mt-4 text-base leading-8 ${textColor}`}>{text}</p> : null}
    </div>
  );
}

export default function Home() {
  return (
    <main className="overflow-hidden bg-coal text-bone">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-coal/78 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <a href="#top" className="font-display text-2xl font-bold tracking-wide">
            Mansfield <span className="text-brass">Club</span>
          </a>
          <div className="hidden items-center gap-7 text-sm font-semibold text-smoke/80 md:flex">
            <a href="#services" className="transition hover:text-brass">Услуги</a>
            <a href="#masters" className="transition hover:text-brass">Мастера</a>
            <a href="#gallery" className="transition hover:text-brass">Галерея</a>
            <a href="#contacts" className="transition hover:text-brass">Контакты</a>
          </div>
          <a
            href="#booking"
            className="inline-flex items-center gap-2 rounded-full bg-brass px-5 py-3 text-sm font-extrabold text-coal transition hover:bg-bone"
          >
            Записаться
            <ArrowUpRight size={17} />
          </a>
        </nav>
      </header>

      <section id="top" className="relative min-h-screen pt-24">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1702865272115-5afdbae975af?auto=format&fit=crop&w=2200&q=85"
            alt="Интерьер премиального барбершопа"
            className="h-full w-full object-cover brightness-90 saturate-[0.82] contrast-110"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-coal via-coal/82 to-coal/25" />
          <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-coal to-transparent" />
        </div>
        <div className="relative mx-auto grid min-h-[calc(100vh-6rem)] max-w-7xl items-center gap-10 px-5 pb-14 pt-10 lg:grid-cols-[1.08fr_0.92fr] lg:px-8">
          <div className="max-w-3xl">
            <div className="mb-7 inline-flex items-center gap-3 border border-white/15 bg-white/8 px-4 py-2 text-xs font-bold uppercase tracking-[0.26em] text-smoke backdrop-blur">
              <Sparkles size={15} className="text-brass" />
              Москва / Санкт-Петербург
            </div>
            <h1 className="font-display text-6xl font-semibold leading-[0.95] text-bone sm:text-7xl lg:text-8xl">
              Мужской стиль без компромиссов
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-9 text-smoke/78">
              Mansfield Club - премиальный барбершоп для тех, кто ценит точную форму,
              спокойный сервис и атмосферу закрытого мужского клуба в центре города.
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <a
                href="#booking"
                className="inline-flex items-center justify-center gap-3 rounded-full bg-brass px-7 py-4 text-sm font-extrabold uppercase tracking-[0.16em] text-coal transition hover:bg-bone"
              >
                Забронировать визит
                <CalendarCheck size={18} />
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center gap-3 rounded-full border border-white/20 px-7 py-4 text-sm font-bold uppercase tracking-[0.16em] text-bone transition hover:border-brass hover:text-brass"
              >
                Смотреть цены
              </a>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
            {[
              ["4.9", "средняя оценка гостей"],
              ["45 мин", "среднее время стрижки"],
              ["7 дней", "работаем без выходных"]
            ].map(([value, label]) => (
              <div key={label} className="border border-white/12 bg-coal/58 p-5 shadow-glow backdrop-blur-md">
                <p className="font-display text-4xl font-semibold text-brass">{value}</p>
                <p className="mt-2 text-sm leading-6 text-smoke/68">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="bg-coal px-5 py-24 lg:px-8">
        <SectionTitle
          eyebrow="Услуги и цены"
          title="Ритуалы ухода с безупречной геометрией"
          text="Каждая услуга начинается с короткой консультации: мастер учитывает форму лица, рост волос, дресс-код и привычный ритм жизни."
        />
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="relative min-h-[440px] overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1675599193990-33d71150902b?auto=format&fit=crop&w=1200&q=80"
              alt="Мастер выполняет стрижку"
              className="h-full w-full object-cover brightness-90 saturate-[0.82] contrast-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-coal/82 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 border-l-2 border-brass pl-5">
              <p className="text-sm uppercase tracking-[0.28em] text-brass">Private room</p>
              <p className="mt-2 max-w-md text-2xl font-semibold">Для гостей доступны приватные кресла и барная карта.</p>
            </div>
          </div>
          <div className="divide-y divide-white/10 border border-white/10 bg-graphite/70">
            {services.map(([title, description, price]) => (
              <div key={title} className="grid gap-4 p-6 transition hover:bg-white/[0.04] sm:grid-cols-[1fr_auto]">
                <div>
                  <div className="flex items-center gap-3">
                    <Scissors size={18} className="text-brass" />
                    <h3 className="text-xl font-bold text-bone">{title}</h3>
                  </div>
                  <p className="mt-2 text-sm leading-7 text-smoke/65">{description}</p>
                </div>
                <p className="font-display text-3xl font-semibold text-brass">{price}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="masters" className="bg-bone px-5 py-24 text-coal lg:px-8">
        <SectionTitle
          eyebrow="Команда"
          title="Мастера с точным взглядом на образ"
          text="В команде только барберы с опытом в премиальном сегменте, регулярным обучением и вниманием к деталям."
          tone="light"
        />
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-3">
          {masters.map((master) => (
            <article key={master.name} className="bg-white shadow-[0_24px_60px_rgba(12,11,10,0.12)]">
              <img src={master.image} alt={master.name} className="h-80 w-full object-cover brightness-95 saturate-[0.82] contrast-105" />
              <div className="p-6">
                <p className="text-xs font-extrabold uppercase tracking-[0.24em] text-brass">{master.role}</p>
                <h3 className="mt-2 font-display text-3xl font-semibold">{master.name}</h3>
                <p className="mt-4 text-sm leading-7 text-coal/64">{master.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="gallery" className="px-5 py-24 lg:px-8">
        <SectionTitle
          eyebrow="Галерея"
          title="Работы, которые выглядят уверенно и через неделю"
          text="Мы не делаем эффект на один вечер: форма должна отрастать аккуратно и поддерживать образ между визитами."
        />
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-3 md:grid-cols-6">
          {gallery.map((image, index) => (
            <div
              key={image}
              className={`overflow-hidden ${index === 0 || index === 5 ? "md:col-span-2 md:row-span-2" : "md:col-span-2"}`}
            >
              <img
                src={image}
                alt={`Работа барбера ${index + 1}`}
                className="h-full min-h-56 w-full object-cover brightness-90 saturate-[0.82] contrast-110 transition duration-500 hover:scale-105"
              />
            </div>
          ))}
        </div>
      </section>

      <section className="bg-graphite px-5 py-24 lg:px-8">
        <SectionTitle
          eyebrow="Отзывы"
          title="Гости возвращаются за спокойствием и результатом"
        />
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-3">
          {reviews.map((review) => (
            <article key={review.name} className="border border-white/10 bg-coal/55 p-7">
              <div className="mb-5 flex gap-1 text-brass">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} size={17} fill="currentColor" />
                ))}
              </div>
              <p className="text-base leading-8 text-smoke/76">"{review.text}"</p>
              <div className="mt-7 border-t border-white/10 pt-5">
                <p className="font-bold text-bone">{review.name}</p>
                <p className="text-sm text-smoke/45">{review.city}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="contacts" className="grid bg-bone text-coal lg:grid-cols-[0.92fr_1.08fr]">
        <div className="px-5 py-20 lg:px-12 xl:px-20">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.32em] text-brass">Контакты</p>
          <h2 className="font-display text-4xl font-semibold leading-tight sm:text-5xl">Запишитесь на удобное время</h2>
          <p className="mt-5 max-w-xl text-base leading-8 text-coal/64">
            Администратор подтвердит запись, подберет мастера под задачу и напомнит о визите за день.
          </p>
          <div className="mt-10 grid gap-5">
            <div className="flex gap-4">
              <MapPin className="mt-1 text-brass" />
              <div>
                <p className="font-bold">Москва, Большая Дмитровка, 7/5</p>
                <p className="text-sm text-coal/58">5 минут от метро Охотный Ряд</p>
              </div>
            </div>
            <div className="flex gap-4">
              <Phone className="mt-1 text-brass" />
              <div>
                <p className="font-bold">+7 495 118-45-18</p>
                <p className="text-sm text-coal/58">Ежедневно с 10:00 до 22:00</p>
              </div>
            </div>
            <div className="flex gap-4">
              <Instagram className="mt-1 text-brass" />
              <div>
                <p className="font-bold">@mansfield.club</p>
                <p className="text-sm text-coal/58">Новые работы и свободные окна</p>
              </div>
            </div>
          </div>
          <div className="mt-12 grid gap-4 border-y border-coal/10 py-7 sm:grid-cols-2">
            <div className="flex items-center gap-3">
              <Clock className="text-brass" />
              <span className="font-semibold">Без ожидания по записи</span>
            </div>
            <div className="flex items-center gap-3">
              <ShieldCheck className="text-brass" />
              <span className="font-semibold">Гарантия коррекции 7 дней</span>
            </div>
          </div>
        </div>

        <div id="booking" className="bg-coal px-5 py-20 text-bone lg:px-12 xl:px-20">
          <form className="mx-auto max-w-2xl border border-white/10 bg-graphite p-6 shadow-glow sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-brass">Форма записи</p>
            <h3 className="mt-3 font-display text-4xl font-semibold">Оставьте заявку</h3>
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <label className="grid gap-2 text-sm font-semibold text-smoke/80">
                Имя
                <input className="border border-white/12 bg-coal px-4 py-3 outline-none transition focus:border-brass" placeholder="Иван" />
              </label>
              <label className="grid gap-2 text-sm font-semibold text-smoke/80">
                Телефон
                <input className="border border-white/12 bg-coal px-4 py-3 outline-none transition focus:border-brass" placeholder="+7 900 000-00-00" />
              </label>
              <label className="grid gap-2 text-sm font-semibold text-smoke/80">
                Услуга
                <select className="border border-white/12 bg-coal px-4 py-3 outline-none transition focus:border-brass" defaultValue="">
                  <option value="" disabled>Выберите услугу</option>
                  {services.map(([title]) => (
                    <option key={title}>{title}</option>
                  ))}
                </select>
              </label>
              <label className="grid gap-2 text-sm font-semibold text-smoke/80">
                День
                <input type="date" className="border border-white/12 bg-coal px-4 py-3 outline-none transition focus:border-brass" />
              </label>
              <label className="grid gap-2 text-sm font-semibold text-smoke/80 sm:col-span-2">
                Комментарий
                <textarea className="min-h-32 border border-white/12 bg-coal px-4 py-3 outline-none transition focus:border-brass" placeholder="Например: нужна стрижка перед мероприятием, бороду оставить плотной." />
              </label>
            </div>
            <button
              type="button"
              className="mt-7 inline-flex w-full items-center justify-center gap-3 rounded-full bg-brass px-7 py-4 text-sm font-extrabold uppercase tracking-[0.16em] text-coal transition hover:bg-bone"
            >
              Отправить заявку
              <ArrowUpRight size={18} />
            </button>
            <p className="mt-4 text-center text-xs leading-6 text-smoke/45">
              Нажимая кнопку, вы соглашаетесь на обработку данных для обратной связи.
            </p>
          </form>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-coal px-5 py-8 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 text-sm text-smoke/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Mansfield Club. Премиальный барбершоп.</p>
          <p>Сделано для уверенного мужского стиля.</p>
        </div>
      </footer>
    </main>
  );
}
