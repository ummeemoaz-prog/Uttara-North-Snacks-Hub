import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  Clock,
  Facebook,
  MapPin,
  MessageCircle,
  Minus,
  Phone,
  Plus,
  ShoppingBag,
  Users,
  Utensils,
} from 'lucide-react';
import { MenuCard } from './components/MenuCard';
import { OrderSection } from './components/OrderSection';
import {
  BRAND_NAME,
  BRAND_SLOGAN,
  CATALOG_MAP,
  COMBO_PACKAGES,
  FACEBOOK_URL,
  MENU_ITEMS,
  MenuCategory,
  PHONE_DISPLAY,
  WHATSAPP_NUMBER,
  formatTaka,
  toBengaliDigits,
} from './data/menu';

const INITIAL_CART: Record<string, number> = {
  'velpuri:single': 1,
};

const HERO_PACKAGING_PRIMARY = './assets/aistudio/image_3d802efe.png';
const HERO_PACKAGING_FUCHKA = './assets/aistudio/Gemini_Generated_Image_y2ct87y2ct87y2ct_4b340199.jpeg';
const SPREAD_SHOWCASE_IMAGE = './assets/aistudio/Gemini_Generated_Image_abkm82abkm82abkm_2a32d1f7.jpeg';

const FILTER_TABS: { id: MenuCategory; label: string }[] = [
  { id: 'all', label: 'সব মেনু' },
  { id: 'street', label: 'স্ট্রিট স্ন্যাক্স' },
  { id: 'special', label: 'হালিম স্পেশাল' },
];

export default function App() {
  const [cart, setCart] = useState<Record<string, number>>(INITIAL_CART);
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('all');
  const [primaryImgError, setPrimaryImgError] = useState(false);
  const [openBoxImgError, setOpenBoxImgError] = useState(false);

  const handleUpdateSku = (skuId: string, delta: number) => {
    setCart((prev) => {
      const current = prev[skuId] ?? 0;
      const nextValue = Math.max(0, Math.min(50, current + delta));
      if (nextValue === 0) {
        const rest = { ...prev };
        delete rest[skuId];
        return rest;
      }
      return { ...prev, [skuId]: nextValue };
    });
  };

  const handleResetOrder = () => {
    setCart({});
  };

  const filteredItems = useMemo(() => {
    if (activeCategory === 'all') return MENU_ITEMS;
    return MENU_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const totalPackets = useMemo(
    () => Object.values(cart).reduce((sum, q) => sum + q, 0),
    [cart]
  );

  const totalSubtotal = useMemo(
    () =>
      Object.entries(cart).reduce((sum, [skuId, qty]) => {
        const entry = CATALOG_MAP[skuId];
        return sum + (entry ? entry.price * qty : 0);
      }, 0),
    [cart]
  );

  const quickWhatsAppUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `আসসালামু আলাইকুম! ${BRAND_NAME} থেকে খাবারের বিষয়ে জানতে ও অর্ডার করতে চাই।`
  )}`;

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F2] text-[#11241B]">
      {/* Top Bar: 3-Zone Contract */}
      <header className="bg-[#0E3A2A] text-[#FAF8F2] border-b border-[#DFB14B]/20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="inline-flex items-center gap-2.5 font-display text-base sm:text-xl font-bold tracking-tight text-[#F4DFAA] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DFB14B]"
          >
            <img
              src="./assets/brand_logo.png"
              alt="উত্তরা উত্তর স্ন্যাক্স হাব লোগো"
              referrerPolicy="no-referrer"
              className="h-9 w-9 sm:h-10 sm:w-10 rounded-full object-cover shrink-0 ring-1 ring-[#DFB14B]/50 bg-[#FAF8F2]"
            />
            <span>{BRAND_NAME}</span>
          </a>

          <nav
            aria-label="প্রধান নেভিগেশন"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#E5EFEA]/90"
          >
            <a
              href="#menu"
              className="hover:text-[#F4DFAA] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              মেনু ও দাম
            </a>
            <a
              href="#specialties"
              className="hover:text-[#F4DFAA] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              বিশেষত্ব
            </a>
            <a
              href="#order"
              className="hover:text-[#F4DFAA] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              অর্ডার ফর্ম
            </a>
            <a
              href="#contact"
              className="hover:text-[#F4DFAA] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              যোগাযোগ
            </a>
          </nav>

          <div className="flex items-center shrink-0">
            <a
              href="#order"
              className="inline-flex min-h-[40px] items-center justify-center rounded-xl bg-[#DFB14B] px-4 py-2 text-xs sm:text-sm font-bold text-[#082319] hover:bg-[#F4DFAA] transition-colors whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4DFAA]"
            >
              {totalPackets > 0
                ? `অর্ডার (${toBengaliDigits(totalPackets)})`
                : 'অর্ডার করুন'}
            </a>
          </div>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* Hero Section */}
        <section className="bg-[#0E3A2A] text-[#FAF8F2]">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-10 pb-12 md:pt-14 md:pb-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
              <div className="lg:col-span-5 flex flex-col justify-center">
                <p className="text-base sm:text-lg font-semibold text-[#DFB14B]">
                  {BRAND_SLOGAN}
                </p>

                <h1 className="mt-3 font-display text-[clamp(2rem,3.6vw,3.15rem)] font-bold leading-[1.2] text-[#FAF8F2] text-balance">
                  উত্তরার খাঁটি ফুচকা, চটপটি, ভেলপুরি ও শাহী হালিম
                </h1>

                <p className="mt-4 text-base leading-relaxed text-[#E5EFEA]/90 max-w-xl">
                  প্রতিদিন বিকেলে নিজস্ব তাজা মশলা, খাঁটি তেঁতুল ও স্বাস্থ্যসম্মত ফুড-গ্রেড
                  প্যাকেজিংয়ে তৈরি—উত্তরা উত্তর ও সেক্টর ১ থেকে ১৮-তে দ্রুত হোম ডেলিভারি।
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-[#F4DFAA]/85">
                  <span>উত্তরা, ঢাকা</span>
                  <span aria-hidden="true">·</span>
                  <span>প্রতিদিন বিকাল ৪টা – রাত ১১টা</span>
                  <span aria-hidden="true">·</span>
                  <span>ক্যাশ অন ডেলিভারি</span>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <a
                    href="#menu"
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#DFB14B] px-5 py-3 text-sm sm:text-base font-bold text-[#082319] hover:bg-[#F4DFAA] active:scale-[0.99] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4DFAA]"
                  >
                    মেনু দেখুন ও অর্ডার করুন
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>

                  <a
                    href={quickWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#DFB14B]/40 px-4 py-3 text-sm font-semibold text-[#F4DFAA] hover:bg-[#154E39] transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    হোয়াটসঅ্যাপে অর্ডার
                  </a>
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch">
                <figure className="relative h-full min-h-[250px] sm:min-h-[340px] w-full overflow-hidden rounded-2xl border border-[#DFB14B]/30 bg-[#082319]">
                  {!primaryImgError ? (
                    <>
                      <img
                        src={HERO_PACKAGING_PRIMARY}
                        alt="উত্তরা উত্তর স্ন্যাক্স হাব-এর লোগো ও স্লোগানযুক্ত ব্র্যান্ডেড ভেলপুরি বক্স এবং কাগজের ব্যাগ"
                        referrerPolicy="no-referrer"
                        onError={() => setPrimaryImgError(true)}
                        className="h-full w-full object-cover aspect-[4/3] sm:aspect-auto"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#082319]/85 via-[#082319]/15 to-transparent"
                      />
                    </>
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center text-[#F4DFAA]">
                      <Utensils className="h-9 w-9 opacity-85" aria-hidden="true" />
                      <p className="font-display text-lg font-bold">{BRAND_NAME}</p>
                    </div>
                  )}

                  <figcaption className="absolute bottom-3.5 left-4 right-4 text-[#FAF8F2]">
                    <p className="text-xs font-medium text-[#DFB14B]">সিল করা ভেলপুরি প্যাক</p>
                    <p className="text-sm font-bold">ব্র্যান্ডেড বক্স ও ক্যারি ব্যাগ</p>
                  </figcaption>
                </figure>

                <figure className="relative h-full min-h-[250px] sm:min-h-[340px] w-full overflow-hidden rounded-2xl border border-[#DFB14B]/30 bg-[#082319]">
                  {!openBoxImgError ? (
                    <>
                      <img
                        src={HERO_PACKAGING_FUCHKA}
                        alt="উত্তরা উত্তর স্ন্যাক্স হাব-এর ব্র্যান্ডেড ফুচকা বক্স এবং কাগজের ক্যারি ব্যাগ"
                        referrerPolicy="no-referrer"
                        onError={() => setOpenBoxImgError(true)}
                        className="h-full w-full object-cover aspect-[4/3] sm:aspect-auto"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#082319]/85 via-[#082319]/15 to-transparent"
                      />
                    </>
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center text-[#F4DFAA]">
                      <Utensils className="h-9 w-9 opacity-85" aria-hidden="true" />
                      <p className="font-display text-lg font-bold">ব্র্যান্ডেড ফুচকা প্যাক</p>
                    </div>
                  )}

                  <figcaption className="absolute bottom-3.5 left-4 right-4 text-[#FAF8F2]">
                    <p className="text-xs font-medium text-[#DFB14B]">সিল করা ফুচকা প্যাক</p>
                    <p className="text-sm font-bold">মচমচে ফুচকা ও ক্যারি ব্যাগ</p>
                  </figcaption>
                </figure>
              </div>
            </div>

            {/* Full-width 4-column Summary Strip below Hero Split */}
            <div className="mt-10 pt-8 border-t border-[#DFB14B]/20 grid grid-cols-2 lg:grid-cols-4 gap-6">
              <div>
                <p className="text-xs font-medium text-[#DFB14B]">প্রস্তুতি মান</p>
                <p className="mt-1 text-sm sm:text-base font-semibold text-[#FAF8F2]">
                  ১০০% প্রতিদিন তাজা উপকরণ
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-[#DFB14B]">ডেলিভারি সময়</p>
                <p className="mt-1 text-sm sm:text-base font-semibold text-[#FAF8F2] tabular-nums">
                  ৪৫ মিনিটে উত্তরায় ডেলিভারি
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-[#DFB14B]">প্যাকেজিং</p>
                <p className="mt-1 text-sm sm:text-base font-semibold text-[#FAF8F2]">
                  আলাদা টক-ঝাল ও ফুড বক্স
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-[#DFB14B]">ফ্রি ডেলিভারি</p>
                <p className="mt-1 text-sm sm:text-base font-semibold text-[#FAF8F2] tabular-nums">
                  ৳ ৫০০+ অর্ডারে ফ্রি ডেলিভারি
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Menu & Pricing Section */}
        <section
          id="menu"
          aria-labelledby="menu-heading"
          className="py-16 md:py-24 bg-[#FAF8F2]"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-xl">
                <p className="text-xs font-semibold tracking-wide text-[#A97719]">
                  আমাদের মেনু ও প্যাকেট মূল্য
                </p>
                <h2
                  id="menu-heading"
                  className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#0E3A2A] text-balance"
                >
                  পছন্দের স্ন্যাক্স ও প্যাকেট সংখ্যা বাছাই করুন
                </h2>
              </div>

              <div
                role="tablist"
                aria-label="মেনু ফিল্টার"
                className="inline-flex items-center gap-1 rounded-xl border border-[#0E3A2A]/12 bg-[#F2EFE5] p-1 self-start md:self-auto"
              >
                {FILTER_TABS.map((tab) => {
                  const isActive = activeCategory === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveCategory(tab.id)}
                      className={`min-h-[40px] rounded-lg px-4 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? 'bg-[#0E3A2A] text-[#FBF4E1] shadow-sm'
                          : 'text-[#42524A] hover:text-[#0E3A2A]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredItems.map((item) => (
                <MenuCard
                  key={item.id}
                  item={item}
                  cart={cart}
                  onUpdateSku={handleUpdateSku}
                />
              ))}
            </div>

            {/* Serving-size Group Combo Packages */}
            <div className="mt-16 pt-12 border-t border-[#0E3A2A]/12">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold tracking-wide text-[#A97719]">
                    কতজন খাবেন সেই হিসেবে রেডি প্যাকেজ
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-[#0E3A2A]">
                    একসাথে আড্ডা ও ফ্যামিলি কম্বো প্যাকেজ
                  </h3>
                </div>
                <p className="text-sm text-[#56665E]">
                  সবগুলো আইটেম একসাথে সাশ্রয়ী দামে · ২ থেকে ৮ জনের জন্য
                </p>
              </div>

              <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
                {COMBO_PACKAGES.map((combo) => {
                  const qty = cart[combo.id] ?? 0;
                  return (
                    <article
                      key={combo.id}
                      className="flex flex-col rounded-2xl border border-[#0E3A2A]/14 bg-white p-6 transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_-12px_rgba(14,58,42,0.14)]"
                    >
                      <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[#56665E]">
                        <span className="inline-flex items-center gap-1.5 text-[#0E3A2A]">
                          <Users className="h-4 w-4 text-[#A97719]" aria-hidden="true" />
                          {combo.servingsBn}
                        </span>
                        <span className="text-[#A97719]">{combo.noteBn.split('·')[0].trim()}</span>
                      </div>

                      <h4 className="mt-2 font-display text-xl font-bold text-[#0E3A2A]">
                        {combo.nameBn}
                      </h4>

                      <ul className="mt-4 space-y-2 text-sm text-[#42524A] flex-1">
                        {combo.contentsBn.map((line) => (
                          <li key={line} className="flex items-start gap-2">
                            <Check
                              className="h-4 w-4 text-[#154E39] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{line}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-6 pt-4 border-t border-[#0E3A2A]/10 flex items-center justify-between gap-3">
                        <div>
                          <span className="block text-xs text-[#56665E] line-through tabular-nums">
                            {formatTaka(combo.regularPrice)}
                          </span>
                          <span className="text-xl font-bold text-[#0E3A2A] tabular-nums">
                            {formatTaka(combo.price)}
                          </span>
                        </div>

                        {qty === 0 ? (
                          <button
                            type="button"
                            onClick={() => handleUpdateSku(combo.id, 1)}
                            className="min-h-[44px] px-4 py-2 rounded-xl bg-[#0E3A2A] text-[#FBF4E1] text-sm font-semibold hover:bg-[#154E39] active:scale-[0.98] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            কম্বো যোগ করুন
                          </button>
                        ) : (
                          <div
                            className="inline-flex items-center rounded-xl border border-[#C8922A]/50 bg-[#FBF4E1] p-1"
                            role="group"
                            aria-label={`${combo.nameBn} সংখ্যা`}
                          >
                            <button
                              type="button"
                              onClick={() => handleUpdateSku(combo.id, -1)}
                              aria-label={`${combo.nameBn} কমান`}
                              className="flex h-9 w-9 items-center justify-center rounded-lg text-[#0E3A2A] hover:bg-[#F4DFAA]/70 transition-colors cursor-pointer"
                            >
                              <Minus className="h-4 w-4" aria-hidden="true" />
                            </button>
                            <span className="min-w-[3.25rem] px-1 text-center text-sm font-bold text-[#0E3A2A] tabular-nums">
                              {toBengaliDigits(qty)} টি
                            </span>
                            <button
                              type="button"
                              onClick={() => handleUpdateSku(combo.id, 1)}
                              aria-label={`${combo.nameBn} বাড়ান`}
                              className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0E3A2A] text-[#FBF4E1] hover:bg-[#154E39] transition-colors cursor-pointer"
                            >
                              <Plus className="h-4 w-4" aria-hidden="true" />
                            </button>
                          </div>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Specialties, Packaging & Local Proof Section */}
        <section
          id="specialties"
          aria-labelledby="specialties-heading"
          className="py-16 md:py-20 bg-[#F2EFE5] border-t border-[#0E3A2A]/10"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5">
                <p className="text-xs font-semibold tracking-wide text-[#A97719]">
                  আমাদের প্যাকেজিং ও স্টল
                </p>
                <h2
                  id="specialties-heading"
                  className="mt-2 font-display text-3xl font-bold text-[#0E3A2A] text-balance"
                >
                  পরিচ্ছন্নতা আর ঘরোয়া স্বাদের অঙ্গীকার
                </h2>
                <p className="mt-3 text-base text-[#42524A] leading-relaxed">
                  রাস্তার ধারের অস্বাস্থ্যকর ধুলোবালি ছাড়াই ঘরোয়া পরিচ্ছন্নতায় তৈরি হয়ে
                  আমাদের ব্র্যান্ডেড ৪-কম্পার্টমেন্ট ফুড-গ্রেড বক্সে পৌঁছে যায় প্রতিটি অর্ডার।
                </p>

                <figure className="mt-8 rounded-2xl border border-[#0E3A2A]/12 bg-white p-6">
                  <blockquote className="text-sm sm:text-base leading-relaxed text-[#11241B]">
                    “বাসায় মেহমান এলে উত্তরার মধ্যে এত মচমচে ফুচকা আর আলাদা তেঁতুল টক
                    পাওয়া দারুণ স্বস্তির। হালিমের ঘ্রাণ আর প্যাকেজিং দুটোই চমৎকার।”
                  </blockquote>
                  <figcaption className="mt-4 text-xs font-semibold text-[#56665E]">
                    সাদিয়া আফরিন · সেক্টর ১১, উত্তরা
                  </figcaption>
                </figure>
              </div>

              <div className="lg:col-span-7 divide-y divide-[#0E3A2A]/12 border-y border-[#0E3A2A]/12">
                <div className="py-6">
                  <h3 className="font-display text-xl font-bold text-[#0E3A2A]">
                    ০১. খাঁটি তেঁতুল ও হাতে ভাজা নিজস্ব মশলা
                  </h3>
                  <p className="mt-2 text-sm sm:text-base text-[#42524A] leading-relaxed">
                    কোনো কৃত্রিম সাইট্রিক অ্যাসিড বা রং ছাড়াই পাকা তেঁতুল, ধনে-জিরা ও
                    শুকনা মরিচ ভেজে প্রতিদিন টক ও ভাজা মশলা তৈরি করা হয়।
                  </p>
                </div>

                <div className="py-6">
                  <h3 className="font-display text-xl font-bold text-[#0E3A2A]">
                    ০২. আলাদা টক ও ৪-কম্পার্টমেন্ট ফুড-গ্রেড প্যাক
                  </h3>
                  <p className="mt-2 text-sm sm:text-base text-[#42524A] leading-relaxed">
                    ফুচকা ও ভেলপুরি যেন ডেলিভারির পথে নরম না হয়ে যায়, সেজন্য পুর, কাঁচা
                    সালাদ এবং তেঁতুলের টক আলাদা এয়ারটাইট চেম্বারে পরিবেশন করা হয়।
                  </p>
                </div>

                <div className="py-6">
                  <h3 className="font-display text-xl font-bold text-[#0E3A2A]">
                    ০৩. উত্তরা জুড়ে দ্রুত সন্ধ্যা ডেলিভারি ও স্টল পিক-আপ
                  </h3>
                  <p className="mt-2 text-sm sm:text-base text-[#42524A] leading-relaxed">
                    বিকাল ৪টা থেকে রাত ১১টা পর্যন্ত উত্তরা উত্তর, দিয়াবাড়ি এবং সেক্টর
                    ১–১৮ পর্যন্ত গরম হালিম ও টাটকা স্ন্যাক্স পৌঁছে দিই।
                  </p>
                </div>
              </div>
            </div>

            {/* Counter & Platter Photo Showcase */}
            <div className="mt-12 pt-10 border-t border-[#0E3A2A]/10">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
                <h3 className="font-display text-2xl font-bold text-[#0E3A2A]">
                  আমাদের প্রতিদিনের আয়োজন ও কাউন্টার
                </h3>
                <p className="text-xs sm:text-sm text-[#56665E]">
                  তাজা প্রস্তুতি · উত্তরা উত্তর পিক-আপ স্টল · দ্রুত ডেলিভারি
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <figure className="bg-white border border-[#0E3A2A]/12 rounded-2xl overflow-hidden flex flex-col">
                  <div className="aspect-[4/3] w-full bg-[#EFECE3] overflow-hidden">
                    <img
                      src={SPREAD_SHOWCASE_IMAGE}
                      alt="উত্তরা উত্তর স্ন্যাক্স হাব-এর ফুচকা, ভেলপুরি, চটপটি ও শাহী হালিমের ব্র্যান্ডেড ৪-ইন-১ কম্বো বক্স এবং ক্যারি ব্যাগ"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <figcaption className="p-5 flex-1">
                    <p className="font-display text-lg font-bold text-[#0E3A2A]">
                      একসাথে চার পদের আসল স্বাদ
                    </p>
                    <p className="mt-1 text-sm text-[#42524A] leading-relaxed">
                      ব্র্যান্ডেড ট্রে-বক্সে আলাদা আলাদা ফুচকা, ভেলপুরি, চটপটি ও গরম শাহী মাটন হালিম—সব আইটেম একসাথে তাজা ও মচমচে।
                    </p>
                  </figcaption>
                </figure>

                <figure className="bg-white border border-[#0E3A2A]/12 rounded-2xl overflow-hidden flex flex-col">
                  <div className="aspect-[4/3] w-full bg-[#EFECE3] overflow-hidden">
                    <img
                      src="./assets/aistudio/Gemini_Generated_Image_iv6bgfiv6bgfiv6b_37078577.jpeg"
                      alt="উত্তরায় উত্তরা উত্তর স্ন্যাক্স হাব-এর সাইনবোর্ডসহ লাইভ স্টল ও ক্রেতাদের পিক-আপ লাইন"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <figcaption className="p-5 flex-1">
                    <p className="font-display text-lg font-bold text-[#0E3A2A]">
                      উত্তরা উত্তর পিক-আপ স্টল
                    </p>
                    <p className="mt-1 text-sm text-[#42524A] leading-relaxed">
                      হোম ডেলিভারির পাশাপাশি সরাসরি আমাদের কাউন্টার থেকেও সিল করা ফুড-গ্রেড বক্স সংগ্রহ করার সুবিধা।
                    </p>
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Order Form Section */}
        <OrderSection
          cart={cart}
          onUpdateSku={handleUpdateSku}
          onResetOrder={handleResetOrder}
        />

        {/* Contact & Social Links Section */}
        <section
          id="contact"
          aria-labelledby="contact-heading"
          className="py-14 md:py-16 bg-[#0E3A2A] text-[#FAF8F2]"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6">
                <p className="text-xs font-semibold text-[#DFB14B]">
                  সরাসরি যোগাযোগ ও সোশ্যাল পেজ
                </p>
                <h2
                  id="contact-heading"
                  className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#FAF8F2]"
                >
                  হোয়াটসঅ্যাপ বা ফেসবুকে সরাসরি মেসেজ করুন
                </h2>
                <div className="mt-5 space-y-2.5 text-sm text-[#E5EFEA]/90">
                  <p className="flex items-center gap-2.5">
                    <MapPin className="h-4 w-4 text-[#DFB14B] shrink-0" aria-hidden="true" />
                    <span>উত্তরা উত্তর (মেট্রো স্টেশন সংলগ্ন), সেক্টর ১৫-১১, উত্তরা, ঢাকা</span>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <Clock className="h-4 w-4 text-[#DFB14B] shrink-0" aria-hidden="true" />
                    <span>প্রতিদিন বিকাল ৪:০০ – রাত ১১:০০ পর্যন্ত</span>
                  </p>
                  <p className="flex items-center gap-2.5 tabular-nums">
                    <Phone className="h-4 w-4 text-[#DFB14B] shrink-0" aria-hidden="true" />
                    <a
                      href={`tel:+${WHATSAPP_NUMBER}`}
                      className="hover:text-[#F4DFAA] underline underline-offset-4"
                    >
                      হটলাইন: {PHONE_DISPLAY}
                    </a>
                  </p>
                </div>
              </div>

              <div className="lg:col-span-6 flex flex-col sm:flex-row lg:justify-end gap-4">
                <a
                  href={quickWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl bg-[#DFB14B] px-6 py-3 text-sm font-bold text-[#082319] hover:bg-[#F4DFAA] transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  হোয়াটসঅ্যাপে চ্যাট করুন
                </a>

                <a
                  href={FACEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl border border-[#DFB14B]/45 bg-[#154E39] px-6 py-3 text-sm font-bold text-[#FAF8F2] hover:bg-[#1C6449] transition-colors whitespace-nowrap"
                >
                  <Facebook className="h-5 w-5 text-[#F4DFAA]" aria-hidden="true" />
                  ফেসবুক পেজ ভিজিট করুন
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="bg-[#082319] text-[#E5EFEA]/80 border-t border-[#DFB14B]/15 pb-20 md:pb-8 pt-8">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm">
          <div className="flex items-center gap-2 text-center sm:text-left">
            <span className="font-display font-bold text-[#F4DFAA]">{BRAND_NAME}</span>
            <span aria-hidden="true">·</span>
            <span>{BRAND_SLOGAN}</span>
          </div>
          <p className="text-[#E5EFEA]/65">
            © ২০২৬ {BRAND_NAME}। সর্বস্বত্ব সংরক্ষিত।
          </p>
        </div>
      </footer>

      {/* Mobile Compact Sticky Bar (< 10% viewport height) */}
      {totalPackets > 0 && (
        <div className="md:hidden fixed bottom-0 inset-x-0 z-40 border-t border-[#DFB14B]/30 bg-[#082319]/95 backdrop-blur px-4 py-2.5">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 text-[#FAF8F2] min-w-0">
              <ShoppingBag className="h-4 w-4 text-[#DFB14B] shrink-0" aria-hidden="true" />
              <div className="text-xs leading-tight truncate">
                <span className="font-bold tabular-nums">
                  {toBengaliDigits(totalPackets)} প্যাকেট
                </span>
                <span className="mx-1.5 text-[#DFB14B]" aria-hidden="true">
                  ·
                </span>
                <span className="font-bold text-[#F4DFAA] tabular-nums">
                  {formatTaka(totalSubtotal)}
                </span>
              </div>
            </div>
            <a
              href="#order"
              className="inline-flex min-h-[40px] items-center justify-center rounded-lg bg-[#DFB14B] px-4 py-2 text-xs font-bold text-[#082319] hover:bg-[#F4DFAA] whitespace-nowrap shrink-0"
            >
              অর্ডার ফর্মে যান
            </a>
          </div>
        </div>
      )}
    </div>
  );
}

