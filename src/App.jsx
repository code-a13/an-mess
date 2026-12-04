import { useEffect, useState } from 'react';
import {
  Phone,
  MessageCircle,
  Sun,
  Utensils,
  Moon,
  Clock,
  AlertCircle,
  Sparkles,
} from 'lucide-react';
import {
  MESS_INFO,
  UI_TEXT,
  CANCELLATION_RULES,
  WEEKLY_MENU,
} from './data/menuData';

function getUpcomingMealKey() {
  const hour = new Date().getHours();
  if (hour < 10) return 'breakfast';
  if (hour < 15) return 'lunch';
  return 'dinner';
}

function buildWhatsAppUrl(phone, text) {
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}

function VegBadge({ isNonVeg, label }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-bold text-stone-800 shadow-sm backdrop-blur-xs">
      <span
        className={`flex h-3.5 w-3.5 items-center justify-center rounded-[3px] border-[1.5px] ${
          isNonVeg ? 'border-red-600' : 'border-emerald-600'
        }`}
      >
        <span
          className={`h-1.5 w-1.5 rounded-full ${
            isNonVeg ? 'bg-red-600' : 'bg-emerald-600'
          }`}
        />
      </span>
      {label}
    </span>
  );
}

export default function App() {
  const todayIndex = new Date().getDay();
  const upcomingMeal = getUpcomingMealKey();

  const [lang, setLang] = useState(
    () => localStorage.getItem('an-mess-lang') || 'en'
  );
  const [selectedDayIndex, setSelectedDayIndex] = useState(todayIndex);

  useEffect(() => {
    localStorage.setItem('an-mess-lang', lang);
    document.documentElement.lang = lang;
  }, [lang]);

  const activeDay =
    WEEKLY_MENU.find((d) => d.dayIndex === selectedDayIndex) || WEEKLY_MENU[0];
  const isTodaySelected = activeDay.dayIndex === todayIndex;

  const mealSlots = [
    { key: 'breakfast', icon: Sun, label: UI_TEXT.breakfast[lang] },
    { key: 'lunch', icon: Utensils, label: UI_TEXT.lunch[lang] },
    { key: 'dinner', icon: Moon, label: UI_TEXT.dinner[lang] },
  ];

  return (
    <div
      className={`min-h-screen bg-stone-50 pb-24 md:pb-12 ${
        lang === 'ta' ? 'font-tamil leading-relaxed' : ''
      }`}
    >
      {/* Hero Banner with Photo & Floating Language Toggle */}
      <header className="relative overflow-hidden bg-emerald-950 text-white">
        <img
          src={MESS_INFO.heroImage}
          alt={MESS_INFO.name[lang]}
          className="absolute inset-0 h-full w-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-emerald-950 via-emerald-950/70 to-emerald-950/40" />

        <div className="relative mx-auto max-w-4xl px-4 pb-8 pt-4 sm:pb-10 sm:pt-5">
          {/* Top Bar */}
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-emerald-100 backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-amber-300" />
              {UI_TEXT.freshDaily[lang]}
            </span>

            {/* EN / தமிழ் Toggle */}
            <div
              className="flex rounded-full border border-white/20 bg-black/30 p-1 text-xs font-semibold backdrop-blur-md"
              role="group"
              aria-label="Language toggle"
            >
              <button
                onClick={() => setLang('en')}
                className={`rounded-full px-3 py-1 transition ${
                  lang === 'en'
                    ? 'bg-white text-emerald-950 shadow-sm'
                    : 'text-white/80 hover:text-white'
                }`}
              >
                EN
              </button>
              <button
                onClick={() => setLang('ta')}
                className={`rounded-full px-3 py-1 transition ${
                  lang === 'ta'
                    ? 'bg-white text-emerald-950 shadow-sm'
                    : 'text-white/80 hover:text-white'
                }`}
              >
                தமிழ்
              </button>
            </div>
          </div>

          {/* Brand Title & Quick Contact */}
          <div className="mt-6 flex flex-col justify-between gap-4 sm:mt-8 sm:flex-row sm:items-end">
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                {MESS_INFO.name[lang]}
              </h1>
              <p className="mt-1 text-sm font-medium text-amber-300 sm:text-base">
                {MESS_INFO.tagline[lang]}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {MESS_INFO.phones.map((p) => (
                <a
                  key={p.raw}
                  href={`tel:+${p.raw}`}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-2 text-xs font-semibold text-white backdrop-blur-md transition hover:bg-white/25"
                >
                  <Phone className="h-3.5 w-3.5 text-amber-300" />
                  {p.display}
                </a>
              ))}
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-4xl space-y-7 px-4 pt-6">
        {/* Day Selector Tabs */}
        <section>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-bold uppercase tracking-wider text-stone-500">
              {UI_TEXT.weeklyMenu[lang]}
            </h2>
            {!isTodaySelected && (
              <button
                onClick={() => setSelectedDayIndex(todayIndex)}
                className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800 transition hover:bg-emerald-200"
              >
                ← {UI_TEXT.today[lang]}
              </button>
            )}
          </div>

          <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:grid sm:grid-cols-7 sm:px-0">
            {WEEKLY_MENU.map((day) => {
              const isSelected = day.dayIndex === selectedDayIndex;
              const isToday = day.dayIndex === todayIndex;

              return (
                <button
                  key={day.dayIndex}
                  onClick={() => setSelectedDayIndex(day.dayIndex)}
                  className={`relative flex shrink-0 flex-col items-center justify-center rounded-2xl border px-4 py-2.5 text-sm font-bold transition sm:px-2 ${
                    isSelected
                      ? 'border-emerald-700 bg-emerald-700 text-white shadow-md shadow-emerald-700/20'
                      : 'border-stone-200 bg-white text-stone-700 hover:border-emerald-300 hover:bg-emerald-50/40'
                  }`}
                >
                  <span>{day.short[lang]}</span>
                  {isToday && (
                    <span
                      className={`mt-1 h-1.5 w-1.5 rounded-full ${
                        isSelected ? 'bg-amber-300' : 'bg-emerald-600'
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </section>

        {/* Active Day Photo Meal Cards */}
        <section className="space-y-4">
          <div className="flex items-center gap-2.5">
            <h3 className="text-2xl font-extrabold text-stone-900">
              {activeDay.full[lang]}
            </h3>
            {isTodaySelected && (
              <span className="rounded-full bg-emerald-100 px-3 py-0.5 text-xs font-bold text-emerald-800">
                {UI_TEXT.today[lang]}
              </span>
            )}
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {mealSlots.map(({ key, icon: Icon, label }) => {
              const meal = activeDay.meals[key];
              const isHighlighted = isTodaySelected && key === upcomingMeal;

              return (
                <article
                  key={key}
                  className={`group overflow-hidden rounded-2xl border bg-white transition duration-200 ${
                    isHighlighted
                      ? 'border-emerald-600 shadow-lg shadow-emerald-900/10 ring-1 ring-emerald-600'
                      : 'border-stone-200 shadow-xs hover:shadow-md'
                  }`}
                >
                  {/* Meal Photo */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-gradient-to-br from-emerald-800 to-amber-700">
                    <img
                      src={meal.image}
                      alt={meal[lang]}
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/15" />

                    {/* Top Badges */}
                    <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2">
                      <VegBadge
                        isNonVeg={meal.isNonVeg}
                        label={
                          meal.isNonVeg
                            ? UI_TEXT.nonVeg[lang]
                            : UI_TEXT.veg[lang]
                        }
                      />

                      {isHighlighted && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-amber-400 px-2.5 py-1 text-[11px] font-extrabold text-stone-950 shadow-sm">
                          <Clock className="h-3 w-3" />
                          {UI_TEXT.upNext[lang]}
                        </span>
                      )}
                    </div>

                    {/* Meal Slot Label on Image */}
                    <div className="absolute bottom-2.5 left-3 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-white drop-shadow">
                      <Icon className="h-3.5 w-3.5 text-amber-300" />
                      {label}
                    </div>
                  </div>

                  {/* Meal Description */}
                  <div className="p-4">
                    <p className="text-base font-semibold text-stone-900">
                      {meal[lang]}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Cancellation Notice & One-Tap WhatsApp Buttons */}
        <section className="rounded-3xl border border-amber-200 bg-gradient-to-br from-amber-50 to-orange-50/50 p-5 shadow-xs sm:p-6">
          <div className="mb-4 flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-amber-100 text-amber-700">
              <AlertCircle className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-amber-950">
                {UI_TEXT.noticeTitle[lang]}
              </h2>
              <p className="mt-0.5 text-sm text-amber-900/80">
                {UI_TEXT.noticeDesc[lang]}
              </p>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            {CANCELLATION_RULES.map((rule) => (
              <div
                key={rule.id}
                className="flex flex-col justify-between gap-3 rounded-2xl border border-amber-200/80 bg-white p-4 shadow-2xs"
              >
                <div>
                  <p className="font-bold text-stone-900">{rule.meal[lang]}</p>
                  <p className="mt-0.5 text-xs font-medium text-stone-600">
                    {rule.cutoff[lang]}
                  </p>
                </div>

                <a
                  href={buildWhatsAppUrl(
                    MESS_INFO.primaryWhatsapp,
                    rule.waMessage[lang]
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-emerald-700 px-3 py-2.5 text-xs font-bold text-white transition hover:bg-emerald-800 active:scale-[0.98]"
                >
                  <MessageCircle className="h-4 w-4" />
                  {UI_TEXT.informWhatsapp[lang]}
                </a>
              </div>
            ))}
          </div>

          <p className="mt-4 text-center text-xs font-semibold text-amber-900/75">
            {UI_TEXT.cooperate[lang]}
          </p>
        </section>

        {/* Footer */}
        <footer className="pb-4 text-center text-xs text-stone-500">
          <p className="font-bold text-stone-700">
            {MESS_INFO.name[lang]} — {MESS_INFO.tagline[lang]}
          </p>
          <div className="mt-1.5 flex justify-center gap-4">
            {MESS_INFO.phones.map((p) => (
              <a
                key={p.raw}
                href={`tel:+${p.raw}`}
                className="font-medium underline hover:text-emerald-700"
              >
                {p.display}
              </a>
            ))}
          </div>
        </footer>
      </main>

      {/* Fixed Bottom Action Bar (Mobile Only) */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-stone-200 bg-white/95 px-4 py-2.5 shadow-[0_-4px_16px_rgba(0,0,0,0.06)] backdrop-blur md:hidden">
        <div className="mx-auto grid max-w-4xl grid-cols-2 gap-3">
          <a
            href={`tel:+${MESS_INFO.phones[0].raw}`}
            className="flex items-center justify-center gap-2 rounded-xl border-2 border-emerald-700 bg-white py-2.5 text-sm font-bold text-emerald-800 active:scale-[0.98]"
          >
            <Phone className="h-4 w-4" />
            {UI_TEXT.callNow[lang]}
          </a>
          <a
            href={buildWhatsAppUrl(
              MESS_INFO.primaryWhatsapp,
              lang === 'ta' ? 'வணக்கம் ஏ.என். மெஸ்!' : 'Hello A.N. Mess!'
            )}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-2 rounded-xl bg-emerald-700 py-2.5 text-sm font-bold text-white active:scale-[0.98]"
          >
            <MessageCircle className="h-4 w-4" />
            {UI_TEXT.whatsapp[lang]}
          </a>
        </div>
      </div>
    </div>
  );
}