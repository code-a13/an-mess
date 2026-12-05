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
  Share2,
  CalendarDays,
  LayoutGrid,
  Check,
  X,
  ShieldCheck,
  ChefHat,
  CalendarRange,
  ZoomIn,
} from 'lucide-react';
import {
  MESS_INFO,
  HIGHLIGHTS,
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

function getTodayIso() {
  return new Date().toISOString().split('T')[0];
}

function buildWhatsAppUrl(phone, text) {
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}

function splitDishes(text) {
  return text
    .split(/,|&/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function VegBadge({ isNonVeg, label, compact = false }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full font-bold ${
        compact
          ? 'bg-stone-100 px-2 py-0.5 text-[10px] text-stone-700'
          : 'bg-white/95 px-2.5 py-1 text-[11px] text-stone-800 shadow-sm backdrop-blur-xs'
      }`}
    >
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

function FoodImage({ src, alt, className = '' }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="relative h-full w-full bg-stone-200">
      {!loaded && (
        <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-stone-200 via-stone-100 to-stone-200" />
      )}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        onError={(e) => {
          setLoaded(true);
          e.currentTarget.style.display = 'none';
        }}
        className={`h-full w-full object-cover transition duration-500 ${
          loaded ? 'opacity-100' : 'opacity-0'
        } ${className}`}
      />
    </div>
  );
}

export default function App() {
  const now = new Date();
  const todayIndex = now.getDay();
  const currentHour = now.getHours();
  const upcomingMeal = getUpcomingMealKey();

  const [lang, setLang] = useState(
    () => localStorage.getItem('an-mess-lang') || 'en'
  );
  const [selectedDayIndex, setSelectedDayIndex] = useState(todayIndex);
  const [viewMode, setViewMode] = useState('day'); // 'day' | 'week'
  const [dietFilter, setDietFilter] = useState('all'); // 'all' | 'veg' | 'nonveg'
  const [cancelTab, setCancelTab] = useState('single'); // 'single' | 'period'
  const [customerName, setCustomerName] = useState(
    () => localStorage.getItem('an-mess-name') || ''
  );
  const [fromDate, setFromDate] = useState(getTodayIso());
  const [toDate, setToDate] = useState(getTodayIso());
  const [copied, setCopied] = useState(false);
  const [showCallSheet, setShowCallSheet] = useState(false);
  const [previewMeal, setPreviewMeal] = useState(null);

  useEffect(() => {
    localStorage.setItem('an-mess-lang', lang);
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    localStorage.setItem('an-mess-name', customerName);
  }, [customerName]);

  const activeDay =
    WEEKLY_MENU.find((d) => d.dayIndex === selectedDayIndex) || WEEKLY_MENU[0];
  const isTodaySelected = activeDay.dayIndex === todayIndex;

  const mealSlots = [
    { key: 'breakfast', icon: Sun, label: UI_TEXT.breakfast[lang] },
    { key: 'lunch', icon: Utensils, label: UI_TEXT.lunch[lang] },
    { key: 'dinner', icon: Moon, label: UI_TEXT.dinner[lang] },
  ];

  const highlightIcons = {
    home: ChefHat,
    fresh: ShieldCheck,
    menu: Utensils,
  };

  function matchesDiet(meal) {
    if (dietFilter === 'veg') return !meal.isNonVeg;
    if (dietFilter === 'nonveg') return meal.isNonVeg;
    return true;
  }

  async function handleShare() {
    const shareData = {
      title: `${MESS_INFO.name[lang]} — ${MESS_INFO.tagline[lang]}`,
      text:
        lang === 'ta'
          ? 'ஏ.என். மெஸ் வாராந்திர உணவுப் பட்டியல் (தமிழ் & English)'
          : 'Check out A.N. Mess weekly menu (Tamil & English)!',
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch {
        // cancelled
      }
    }

    await navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  function buildPeriodMessage() {
    const namePart = customerName.trim();
    if (lang === 'ta') {
      return `வணக்கம் ஏ.என். மெஸ்${
        namePart ? ` (${namePart})` : ''
      }, எனக்கு ${fromDate} முதல் ${toDate} வரை உணவு தேவையில்லை. குறித்துக்கொள்ளவும்.`;
    }
    return `Hello A.N. Mess${
      namePart ? ` (from ${namePart})` : ''
    }, I will not require food from ${fromDate} to ${toDate}. Please note.`;
  }

  const filteredDaySlots = mealSlots.filter(({ key }) =>
    matchesDiet(activeDay.meals[key])
  );

  return (
    <div
      className={`min-h-screen w-full overflow-x-clip pb-28 md:pb-14 ${
        lang === 'ta' ? 'font-tamil leading-relaxed' : ''
      }`}
    >
      {/* Hero Banner with Banana Leaf Meals Photo */}
      <header className="relative overflow-hidden bg-emerald-950 text-white">
        <img
          src={MESS_INFO.heroImage}
          alt={MESS_INFO.name[lang]}
          className="absolute inset-0 h-full w-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-emerald-950/60 via-emerald-950/75 to-emerald-950" />

        <div className="relative mx-auto max-w-5xl px-4 pb-12 pt-4 sm:pb-14 sm:pt-5">
          {/* Top Utility Row */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex max-w-[180px] items-center gap-1.5 truncate rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-100 backdrop-blur-md sm:max-w-none sm:px-3 sm:text-xs">
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-amber-300" />
              <span className="truncate">{UI_TEXT.freshDaily[lang]}</span>
            </span>

            <div className="flex shrink-0 items-center gap-2">
              <button
                onClick={handleShare}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/25 px-2.5 py-1.5 text-xs font-semibold text-white backdrop-blur-md transition hover:bg-white/20 sm:px-3"
                aria-label={UI_TEXT.share[lang]}
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-amber-300" />
                    <span className="hidden sm:inline">{UI_TEXT.copied[lang]}</span>
                  </>
                ) : (
                  <>
                    <Share2 className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">{UI_TEXT.share[lang]}</span>
                  </>
                )}
              </button>

              {/* EN / தமிழ் Toggle */}
              <div
                className="flex rounded-full border border-white/20 bg-black/35 p-1 text-xs font-bold backdrop-blur-md"
                role="group"
                aria-label="Language toggle"
              >
                <button
                  onClick={() => setLang('en')}
                  className={`rounded-full px-2.5 py-1 transition sm:px-3 ${
                    lang === 'en'
                      ? 'bg-white text-emerald-950 shadow-sm'
                      : 'text-white/80 hover:text-white'
                  }`}
                >
                  EN
                </button>
                <button
                  onClick={() => setLang('ta')}
                  className={`rounded-full px-2.5 py-1 transition sm:px-3 ${
                    lang === 'ta'
                      ? 'bg-white text-emerald-950 shadow-sm'
                      : 'text-white/80 hover:text-white'
                  }`}
                >
                  தமிழ்
                </button>
              </div>
            </div>
          </div>

          {/* Brand & Quick Actions */}
          <div className="mt-7 flex flex-col justify-between gap-5 sm:mt-9 sm:flex-row sm:items-end">
            <div>
              <h1 className="text-3xl font-black tracking-tight sm:text-5xl">
                {MESS_INFO.name[lang]}
              </h1>
              <p className="mt-1.5 text-base font-semibold text-amber-300 sm:text-lg">
                {MESS_INFO.tagline[lang]}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {MESS_INFO.phones.map((p) => (
                <a
                  key={p.raw}
                  href={`tel:+${p.raw}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-2 text-xs font-bold text-white backdrop-blur-md transition hover:bg-white/20"
                >
                  <Phone className="h-3.5 w-3.5 text-amber-300" />
                  {p.display}
                </a>
              ))}
              <a
                href="#skip-meal"
                className="inline-flex items-center gap-1.5 rounded-full bg-amber-400 px-4 py-2 text-xs font-extrabold text-stone-950 shadow-sm transition hover:bg-amber-300"
              >
                <AlertCircle className="h-3.5 w-3.5" />
                {UI_TEXT.skipMealCta[lang]}
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Overlapping Trust Highlights */}
      <div className="relative z-10 mx-auto -mt-7 max-w-5xl px-4">
        <div className="grid grid-cols-3 gap-2 rounded-2xl border border-stone-200/80 bg-white p-3 shadow-lg shadow-stone-900/5 sm:gap-4 sm:p-4">
          {HIGHLIGHTS.map((item) => {
            const Icon = highlightIcons[item.id];
            return (
              <div
                key={item.id}
                className="flex min-w-0 flex-col items-center text-center sm:flex-row sm:items-center sm:gap-3 sm:text-left"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 sm:h-11 sm:w-11">
                  <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                </div>
                <div className="mt-1.5 min-w-0 sm:mt-0">
                  <p className="text-[11px] font-bold leading-tight text-stone-900 sm:text-sm">
                    {item.title[lang]}
                  </p>
                  <p className="hidden text-xs text-stone-500 sm:block">
                    {item.sub[lang]}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <main className="mx-auto max-w-5xl space-y-8 px-4 pt-7">
        {/* Controls: View Mode + Veg/Non-Veg Filter */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            {/* Day / Full Week Switch */}
            <div className="inline-flex rounded-2xl border border-stone-200 bg-white p-1 shadow-2xs">
              <button
                onClick={() => setViewMode('day')}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                  viewMode === 'day'
                    ? 'bg-emerald-800 text-white shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                <CalendarDays className="h-3.5 w-3.5" />
                {UI_TEXT.dayView[lang]}
              </button>
              <button
                onClick={() => setViewMode('week')}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                  viewMode === 'week'
                    ? 'bg-emerald-800 text-white shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                {UI_TEXT.fullWeek[lang]}
              </button>
            </div>

            {/* Veg / Non-Veg Filter Pills */}
            <div className="inline-flex items-center gap-1 rounded-2xl border border-stone-200 bg-white p-1 shadow-2xs">
              {[
                { id: 'all', label: UI_TEXT.all[lang], dot: null },
                { id: 'veg', label: UI_TEXT.veg[lang], dot: 'bg-emerald-600' },
                { id: 'nonveg', label: UI_TEXT.nonVeg[lang], dot: 'bg-red-600' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => setDietFilter(opt.id)}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                    dietFilter === opt.id
                      ? 'bg-stone-900 text-white'
                      : 'text-stone-600 hover:bg-stone-100'
                  }`}
                >
                  {opt.dot && (
                    <span className={`h-2 w-2 rounded-full ${opt.dot}`} />
                  )}
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* DAY VIEW */}
          {viewMode === 'day' && (
            <div className="space-y-5">
              {/* Swipeable Day Tabs */}
              <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:grid sm:grid-cols-7 sm:px-0">
                {WEEKLY_MENU.map((day) => {
                  const isSelected = day.dayIndex === selectedDayIndex;
                  const isToday = day.dayIndex === todayIndex;
                  const hasNonVeg =
                    day.meals.breakfast.isNonVeg ||
                    day.meals.lunch.isNonVeg ||
                    day.meals.dinner.isNonVeg;

                  return (
                    <button
                      key={day.dayIndex}
                      onClick={() => setSelectedDayIndex(day.dayIndex)}
                      className={`relative flex shrink-0 flex-col items-center justify-center rounded-2xl border px-4 py-3 text-sm font-bold transition sm:px-2 ${
                        isSelected
                          ? 'border-emerald-800 bg-emerald-800 text-white shadow-md shadow-emerald-900/20'
                          : 'border-stone-200 bg-white text-stone-700 hover:border-emerald-300 hover:bg-emerald-50/40'
                      }`}
                    >
                      <span>{day.short[lang]}</span>
                      <div className="mt-1.5 flex items-center gap-1">
                        {isToday && (
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              isSelected ? 'bg-amber-300' : 'bg-emerald-600'
                            }`}
                          />
                        )}
                        {hasNonVeg && (
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              isSelected ? 'bg-red-300' : 'bg-red-500'
                            }`}
                          />
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Active Day Header */}
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <h2 className="text-2xl font-black text-stone-900 sm:text-3xl">
                    {activeDay.full[lang]}
                  </h2>
                  {isTodaySelected && (
                    <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-extrabold text-emerald-800">
                      {UI_TEXT.today[lang]}
                    </span>
                  )}
                </div>

                {!isTodaySelected && (
                  <button
                    onClick={() => setSelectedDayIndex(todayIndex)}
                    className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800 hover:bg-emerald-200"
                  >
                    ← {UI_TEXT.today[lang]}
                  </button>
                )}
              </div>

              {/* Photo Meal Cards */}
              {filteredDaySlots.length === 0 ? (
                <div className="rounded-3xl border border-dashed border-stone-300 bg-white p-8 text-center text-sm font-semibold text-stone-500">
                  {UI_TEXT.noMatch[lang]}
                </div>
              ) : (
                <div
                  key={`${activeDay.dayIndex}-${dietFilter}`}
                  className="animate-fade-up grid grid-cols-1 gap-4 sm:grid-cols-3"
                >
                  {filteredDaySlots.map(({ key, icon: Icon, label }) => {
                    const meal = activeDay.meals[key];
                    const dishes = splitDishes(meal[lang]);
                    const isHighlighted =
                      isTodaySelected && key === upcomingMeal;

                    return (
                      <article
                        key={key}
                        className={`group flex min-w-0 flex-col overflow-hidden rounded-3xl border bg-white transition duration-200 ${
                          isHighlighted
                            ? 'border-emerald-600 shadow-xl shadow-emerald-900/10 ring-1 ring-emerald-600'
                            : 'border-stone-200/90 shadow-xs hover:shadow-md'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() =>
                            setPreviewMeal({
                              ...meal,
                              slotLabel: label,
                              dayName: activeDay.full[lang],
                            })
                          }
                          className="relative aspect-[16/10] w-full overflow-hidden text-left"
                        >
                          <FoodImage
                            src={meal.image}
                            alt={meal[lang]}
                            className="group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/20" />

                          <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2">
                            <VegBadge
                              isNonVeg={meal.isNonVeg}
                              label={
                                meal.isNonVeg
                                  ? UI_TEXT.nonVeg[lang]
                                  : UI_TEXT.veg[lang]
                              }
                            />

                            {isHighlighted ? (
                              <span className="inline-flex items-center gap-1 rounded-full bg-amber-400 px-2.5 py-1 text-[11px] font-extrabold text-stone-950 shadow-sm">
                                <Clock className="h-3 w-3" />
                                {UI_TEXT.upNext[lang]}
                              </span>
                            ) : (
                              <span className="rounded-full bg-black/40 p-1.5 text-white/90 backdrop-blur-xs">
                                <ZoomIn className="h-3.5 w-3.5" />
                              </span>
                            )}
                          </div>

                          <div className="absolute bottom-3 left-3.5 inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-white drop-shadow">
                            <Icon className="h-4 w-4 text-amber-300" />
                            {label}
                          </div>
                        </button>

                        {/* Dish Title & Chips */}
                        <div className="flex flex-1 flex-col justify-between p-4">
                          <p className="break-words text-base font-bold text-stone-900">
                            {meal[lang]}
                          </p>

                          <div className="mt-3 flex flex-wrap gap-1.5">
                            {dishes.map((dish, i) => (
                              <span
                                key={i}
                                className="rounded-lg bg-stone-100 px-2.5 py-1 text-xs font-semibold text-stone-700"
                              >
                                {dish}
                              </span>
                            ))}
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* FULL WEEK VIEW (Mobile-Responsive) */}
          {viewMode === 'week' && (
            <div className="animate-fade-up grid grid-cols-1 gap-3 sm:grid-cols-2">
              {WEEKLY_MENU.map((day) => {
                const visibleSlots = mealSlots.filter(({ key }) =>
                  matchesDiet(day.meals[key])
                );
                if (visibleSlots.length === 0) return null;

                const isToday = day.dayIndex === todayIndex;
                return (
                  <div
                    key={day.dayIndex}
                    className={`min-w-0 overflow-hidden rounded-3xl border bg-white p-4 shadow-2xs ${
                      isToday
                        ? 'border-emerald-600 ring-1 ring-emerald-600'
                        : 'border-stone-200/90'
                    }`}
                  >
                    <div className="mb-3 flex items-center justify-between gap-2 border-b border-stone-100 pb-2.5">
                      <h3 className="text-lg font-extrabold text-stone-900">
                        {day.full[lang]}
                      </h3>
                      {isToday && (
                        <span className="shrink-0 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-800">
                          {UI_TEXT.today[lang]}
                        </span>
                      )}
                    </div>

                    <div className="space-y-3 text-sm">
                      {visibleSlots.map(({ key, icon: Icon, label }) => {
                        const meal = day.meals[key];
                        return (
                          <div
                            key={key}
                            onClick={() =>
                              setPreviewMeal({
                                ...meal,
                                slotLabel: label,
                                dayName: day.full[lang],
                              })
                            }
                            className="flex cursor-pointer items-start gap-3 rounded-2xl p-1.5 transition hover:bg-stone-50"
                          >
                            <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl">
                              <FoodImage src={meal.image} alt={meal[lang]} />
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="flex flex-wrap items-center justify-between gap-1">
                                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase text-stone-400">
                                  <Icon className="h-3.5 w-3.5 text-emerald-700" />
                                  {label}
                                </span>
                                {meal.isNonVeg && (
                                  <VegBadge
                                    isNonVeg
                                    label={UI_TEXT.nonVeg[lang]}
                                    compact
                                  />
                                )}
                              </div>
                              <p className="mt-0.5 break-words font-bold leading-snug text-stone-800">
                                {meal[lang]}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Smart Cancellation & Leave Period Builder */}
        <section
          id="skip-meal"
          className="scroll-mt-6 rounded-3xl border border-amber-200/90 bg-gradient-to-br from-amber-50 via-orange-50/40 to-white p-5 shadow-sm sm:p-7"
        >
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-amber-100 text-amber-700">
                <AlertCircle className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-lg font-extrabold text-amber-950 sm:text-xl">
                  {UI_TEXT.noticeTitle[lang]}
                </h2>
                <p className="mt-0.5 text-sm text-amber-900/80">
                  {UI_TEXT.noticeDesc[lang]}
                </p>
              </div>
            </div>

            <div className="inline-flex self-start rounded-xl border border-amber-200 bg-white p-1 text-xs font-bold">
              <button
                onClick={() => setCancelTab('single')}
                className={`rounded-lg px-3 py-1.5 transition ${
                  cancelTab === 'single'
                    ? 'bg-amber-500 text-white'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                {UI_TEXT.singleMealTab[lang]}
              </button>
              <button
                onClick={() => setCancelTab('period')}
                className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 transition ${
                  cancelTab === 'period'
                    ? 'bg-amber-500 text-white'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                <CalendarRange className="h-3.5 w-3.5" />
                {UI_TEXT.periodTab[lang]}
              </button>
            </div>
          </div>

          <div className="mt-4">
            <label className="mb-1 block text-xs font-bold text-stone-600">
              {UI_TEXT.yourName[lang]}
            </label>
            <input
              type="text"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder={UI_TEXT.namePlaceholder[lang]}
              className="w-full rounded-xl border border-amber-200 bg-white px-3.5 py-2.5 text-sm font-medium text-stone-900 outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20 sm:max-w-xs"
            />
          </div>

          {cancelTab === 'single' ? (
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {CANCELLATION_RULES.map((rule) => {
                const isClosed =
                  rule.cutoffHour !== null && currentHour >= rule.cutoffHour;
                const statusText =
                  rule.cutoffHour === null
                    ? UI_TEXT.forTomorrow[lang]
                    : isClosed
                      ? UI_TEXT.cutoffPassed[lang]
                      : UI_TEXT.openNow[lang];

                return (
                  <div
                    key={rule.id}
                    className="flex flex-col justify-between gap-3 rounded-2xl border border-amber-200/80 bg-white p-4 shadow-2xs"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-extrabold text-stone-900">
                          {rule.meal[lang]}
                        </p>
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                            isClosed
                              ? 'bg-stone-100 text-stone-500'
                              : 'bg-emerald-50 text-emerald-700'
                          }`}
                        >
                          {statusText}
                        </span>
                      </div>
                      <p className="mt-1 text-xs font-medium text-stone-500">
                        {rule.cutoff[lang]}
                      </p>
                    </div>

                    <a
                      href={buildWhatsAppUrl(
                        MESS_INFO.primaryWhatsapp,
                        rule.waTemplate[lang](customerName.trim())
                      )}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-emerald-700 px-3 py-2.5 text-xs font-bold text-white transition hover:bg-emerald-800 active:scale-[0.98]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      {UI_TEXT.informWhatsapp[lang]}
                    </a>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="mt-4 rounded-2xl border border-amber-200/80 bg-white p-4 shadow-2xs">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold text-stone-600">
                    {UI_TEXT.fromDate[lang]}
                  </label>
                  <input
                    type="date"
                    value={fromDate}
                    min={getTodayIso()}
                    onChange={(e) => {
                      setFromDate(e.target.value);
                      if (e.target.value > toDate) setToDate(e.target.value);
                    }}
                    className="w-full rounded-xl border border-stone-200 px-3 py-2.5 text-sm font-semibold text-stone-800 outline-none focus:border-emerald-600"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-stone-600">
                    {UI_TEXT.toDate[lang]}
                  </label>
                  <input
                    type="date"
                    value={toDate}
                    min={fromDate}
                    onChange={(e) => setToDate(e.target.value)}
                    className="w-full rounded-xl border border-stone-200 px-3 py-2.5 text-sm font-semibold text-stone-800 outline-none focus:border-emerald-600"
                  />
                </div>
              </div>

              <a
                href={buildWhatsAppUrl(
                  MESS_INFO.primaryWhatsapp,
                  buildPeriodMessage()
                )}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 px-4 py-3 text-sm font-bold text-white transition hover:bg-emerald-800 active:scale-[0.98]"
              >
                <MessageCircle className="h-4 w-4" />
                {UI_TEXT.sendLeaveWhatsapp[lang]}
              </a>
            </div>
          )}

          <p className="mt-5 text-center text-xs font-semibold text-amber-900/75">
            {UI_TEXT.cooperate[lang]}
          </p>
        </section>

        {/* Footer */}
        <footer className="border-t border-stone-200/80 pt-6 text-center text-xs text-stone-500">
          <p className="text-sm font-extrabold text-stone-800">
            {MESS_INFO.name[lang]} — {MESS_INFO.tagline[lang]}
          </p>
          <div className="mt-2 flex justify-center gap-4">
            {MESS_INFO.phones.map((p) => (
              <a
                key={p.raw}
                href={`tel:+${p.raw}`}
                className="font-semibold text-emerald-800 underline underline-offset-2 hover:text-emerald-600"
              >
                {p.display}
              </a>
            ))}
          </div>
        </footer>
      </main>

      {/* Mobile Bottom Action Bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-stone-200 bg-white/95 px-4 py-2.5 shadow-[0_-6px_20px_rgba(0,0,0,0.08)] backdrop-blur-md md:hidden">
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-3">
          <button
            onClick={() => setShowCallSheet(true)}
            className="flex items-center justify-center gap-2 rounded-xl border-2 border-emerald-800 bg-white py-2.5 text-sm font-bold text-emerald-900 active:scale-[0.98]"
          >
            <Phone className="h-4 w-4" />
            {UI_TEXT.callNow[lang]}
          </button>
          <a
            href={buildWhatsAppUrl(
              MESS_INFO.primaryWhatsapp,
              lang === 'ta' ? 'வணக்கம் ஏ.என். மெஸ்!' : 'Hello A.N. Mess!'
            )}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-2 rounded-xl bg-emerald-800 py-2.5 text-sm font-bold text-white active:scale-[0.98]"
          >
            <MessageCircle className="h-4 w-4" />
            {UI_TEXT.whatsapp[lang]}
          </a>
        </div>
      </div>

      {/* Tap-to-Zoom Dish Photo Lightbox */}
      {previewMeal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
          onClick={() => setPreviewMeal(null)}
        >
          <div
            className="animate-fade-up w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[4/3] bg-stone-900">
              <img
                src={previewMeal.image}
                alt={previewMeal[lang]}
                className="h-full w-full object-cover"
              />
              <button
                onClick={() => setPreviewMeal(null)}
                className="absolute right-3 top-3 rounded-full bg-black/60 p-2 text-white backdrop-blur-xs"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="absolute bottom-3 left-3">
                <VegBadge
                  isNonVeg={previewMeal.isNonVeg}
                  label={
                    previewMeal.isNonVeg
                      ? UI_TEXT.nonVeg[lang]
                      : UI_TEXT.veg[lang]
                  }
                />
              </div>
            </div>
            <div className="p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                {previewMeal.dayName} • {previewMeal.slotLabel}
              </p>
              <p className="mt-1 text-lg font-extrabold text-stone-900">
                {previewMeal.en}
              </p>
              <p className="font-tamil mt-0.5 text-sm font-semibold text-stone-600">
                {previewMeal.ta}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Dual-Number Call Sheet */}
      {showCallSheet && (
        <div
          className="fixed inset-0 z-50 flex items-end bg-black/50 backdrop-blur-xs md:hidden"
          onClick={() => setShowCallSheet(false)}
        >
          <div
            className="animate-fade-up w-full rounded-t-3xl bg-white p-5 pb-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-base font-extrabold text-stone-900">
                {UI_TEXT.chooseNumber[lang]}
              </h3>
              <button
                onClick={() => setShowCallSheet(false)}
                className="rounded-full bg-stone-100 p-1.5 text-stone-600"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="space-y-2.5">
              {MESS_INFO.phones.map((p) => (
                <a
                  key={p.raw}
                  href={`tel:+${p.raw}`}
                  className="flex items-center justify-between rounded-2xl border border-stone-200 bg-stone-50 px-4 py-3.5 font-bold text-stone-900 active:bg-emerald-50"
                >
                  <span className="flex items-center gap-3">
                    <Phone className="h-4 w-4 text-emerald-700" />
                    {p.display}
                  </span>
                  <span className="text-xs font-semibold text-stone-500">
                    {p.label[lang]}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}