import { FormEvent, useMemo, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
} from 'lucide-react';
import {
  BRAND_NAME,
  CATALOG_MAP,
  CatalogEntry,
  DELIVERY_FEE,
  MENU_ITEMS,
  UTTARA_SECTORS,
  WHATSAPP_NUMBER,
  formatTaka,
  makeSkuId,
  normalizePhoneDigits,
  toBengaliDigits,
} from '../data/menu';

interface OrderSectionProps {
  cart: Record<string, number>;
  onUpdateSku: (skuId: string, delta: number) => void;
  onResetOrder: () => void;
}

interface SelectedCartLine {
  entry: CatalogEntry;
  qty: number;
}

interface ConfirmedOrder {
  orderCode: string;
  customerName: string;
  phone: string;
  sector: string;
  houseNo: string;
  roadNo: string;
  flatNo: string;
  landmark: string;
  spiceLevel: string;
  notes: string;
  items: SelectedCartLine[];
  subtotal: number;
  deliveryFee: number;
  total: number;
}

const SPICE_OPTIONS = [
  'স্বাভাবিক ঝাল ও টক',
  'কম ঝাল',
  'বেশি ঝাল',
  'টক আলাদা বক্সে',
];

export function OrderSection({
  cart,
  onUpdateSku,
  onResetOrder,
}: OrderSectionProps) {
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [sector, setSector] = useState(UTTARA_SECTORS[0]);
  const [houseNo, setHouseNo] = useState('');
  const [roadNo, setRoadNo] = useState('');
  const [flatNo, setFlatNo] = useState('');
  const [landmark, setLandmark] = useState('');
  const [spiceLevel, setSpiceLevel] = useState(SPICE_OPTIONS[0]);
  const [notes, setNotes] = useState('');
  const [deliveryChargeInput, setDeliveryChargeInput] = useState(String(DELIVERY_FEE));
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<ConfirmedOrder | null>(null);

  const selectedItems = useMemo<SelectedCartLine[]>(() => {
    return Object.entries(cart)
      .filter(([, qty]) => qty > 0)
      .map(([skuId, qty]) => {
        const entry = CATALOG_MAP[skuId];
        return entry ? { entry, qty } : null;
      })
      .filter((line): line is SelectedCartLine => line !== null);
  }, [cart]);

  const totalPackets = useMemo(
    () => selectedItems.reduce((sum, line) => sum + line.qty, 0),
    [selectedItems]
  );

  const subtotal = useMemo(
    () =>
      selectedItems.reduce((sum, line) => sum + line.entry.price * line.qty, 0),
    [selectedItems]
  );

  const parsedDeliveryCharge = useMemo(() => {
    const digits = normalizePhoneDigits(deliveryChargeInput);
    if (!digits) return 0;
    return Math.min(2000, Number(digits));
  }, [deliveryChargeInput]);

  const deliveryFee = subtotal === 0 ? 0 : parsedDeliveryCharge;
  const total = subtotal + deliveryFee;

  const formatAddressParts = (
    h: string,
    r: string,
    f: string,
    l: string
  ): string => {
    const parts = [
      h.trim() ? `বাসা: ${h.trim()}` : '',
      r.trim() ? `রোড: ${r.trim()}` : '',
      f.trim() ? `ফ্ল্যাট: ${f.trim()}` : '',
      l.trim() ? `পরিচিত স্থান: ${l.trim()}` : '',
    ].filter(Boolean);
    return parts.join(', ');
  };

  const buildWhatsAppUrl = (order?: ConfirmedOrder) => {
    const activeItems = order ? order.items : selectedItems;
    const activeSubtotal = order ? order.subtotal : subtotal;
    const activeDelivery = order ? order.deliveryFee : deliveryFee;
    const activeTotal = order ? order.total : total;

    const formattedAddress = order
      ? formatAddressParts(
          order.houseNo,
          order.roadNo,
          order.flatNo,
          order.landmark
        )
      : formatAddressParts(houseNo, roadNo, flatNo, landmark);

    const lines = [
      `আসসালামু আলাইকুম! ${BRAND_NAME}-এ নতুন অর্ডার:`,
      order ? `অর্ডার কোড: #${order.orderCode}` : '',
      '',
      'অর্ডারকৃত প্যাকেজ:',
      ...(activeItems.length > 0
        ? activeItems.map(
            ({ entry, qty }) =>
              `• ${entry.titleBn} (${entry.packLabelBn} · ${entry.servingsBn}) × ${toBengaliDigits(
                qty
              )}টি = ${formatTaka(entry.price * qty)}`
          )
        : ['• (প্যাকেজ ও সংখ্যা অনুগ্রহ করে লিখুন)']),
      '',
      `খাবারের বিল: ${formatTaka(activeSubtotal)}`,
      `ডেলিভারি চার্জ: ${
        activeDelivery === 0 && activeSubtotal > 0
          ? 'ফ্রি'
          : formatTaka(activeDelivery)
      }`,
      `সর্বমোট বিল: ${formatTaka(activeTotal)}`,
      '',
      `কাস্টমারের নাম: ${
        (order ? order.customerName : customerName.trim()) || 'উল্লেখ করা হয়নি'
      }`,
      `মোবাইল নম্বর: ${
        (order ? order.phone : phone.trim()) || 'উল্লেখ করা হয়নি'
      }`,
      `এলাকা: ${order ? order.sector : sector}`,
      `ঠিকানা: ${formattedAddress || 'উল্লেখ করা হয়নি'}`,
      `স্বাদ পছন্দ: ${order ? order.spiceLevel : spiceLevel}`,
      (order ? order.notes : notes.trim())
        ? `বিশেষ নোট: ${order ? order.notes : notes.trim()}`
        : '',
    ].filter((line, idx, arr) => !(line === '' && arr[idx - 1] === ''));

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      lines.join('\n')
    )}`;
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    setFormError(null);

    if (totalPackets === 0) {
      setFormError('অনুগ্রহ করে কমপক্ষে ১টি প্যাকেট বা কম্বো প্যাকেজ নির্বাচন করুন।');
      return;
    }

    if (customerName.trim().length < 2) {
      setFormError('অনুগ্রহ করে কাস্টমারের সঠিক নাম লিখুন।');
      return;
    }

    const cleanedPhone = normalizePhoneDigits(phone);
    if (!/^01[3-9]\d{8}$/.test(cleanedPhone)) {
      setFormError(
        'অনুগ্রহ করে সঠিক ১১ সংখ্যার বাংলাদেশি মোবাইল নম্বর দিন (যেমন: 017XXXXXXXX)।'
      );
      return;
    }

    if (houseNo.trim().length < 1 || roadNo.trim().length < 1) {
      setFormError('ডেলিভারির জন্য বাসা নম্বর এবং রোড নম্বর লিখুন।');
      return;
    }

    const randomCode = `UUSH-${Math.floor(1000 + Math.random() * 9000)}`;
    setConfirmedOrder({
      orderCode: randomCode,
      customerName: customerName.trim(),
      phone: phone.trim(),
      sector,
      houseNo: houseNo.trim(),
      roadNo: roadNo.trim(),
      flatNo: flatNo.trim(),
      landmark: landmark.trim(),
      spiceLevel,
      notes: notes.trim(),
      items: selectedItems,
      subtotal,
      deliveryFee,
      total,
    });
  };

  const handleStartNewOrder = () => {
    setConfirmedOrder(null);
    setFormError(null);
    onResetOrder();
  };

  return (
    <section
      id="order"
      aria-labelledby="order-heading"
      className="py-16 md:py-24 bg-[#FAF8F2] border-t border-[#0E3A2A]/10"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-[#A97719]">
            অনলাইন অর্ডার ও হোম ডেলিভারি
          </p>
          <h2
            id="order-heading"
            className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#0E3A2A] text-balance"
          >
            নির্বাচিত প্যাকেজ ও আপনার ঠিকানা দিন
          </h2>
          <p className="mt-3 text-base text-[#42524A] leading-relaxed">
            উত্তরা সেক্টর ১ থেকে ১৮ এবং উত্তরা উত্তর এলাকায় গরম গরম খাবার পৌঁছে যাবে
            ৪৫ মিনিটের মধ্যে। মূল্য পরিশোধ করতে পারবেন হাতে পেয়ে (ক্যাশ অন ডেলিভারি)।
          </p>
        </div>

        {confirmedOrder ? (
          <div className="mt-10 rounded-2xl border border-[#0E3A2A]/20 bg-white p-6 sm:p-8 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#0E3A2A]/10">
              <div className="flex items-start gap-3">
                <CheckCircle2
                  className="h-7 w-7 text-[#154E39] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-semibold text-[#A97719]">
                    অর্ডার গ্রহণ করা হয়েছে · কোড #{confirmedOrder.orderCode}
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-bold text-[#0E3A2A]">
                    ধন্যবাদ, {confirmedOrder.customerName}! আপনার অর্ডার কনফার্ম হয়েছে
                  </h3>
                </div>
              </div>
              <span className="text-sm font-medium text-[#42524A] tabular-nums whitespace-nowrap">
                সর্বমোট বিল:{' '}
                <strong className="text-[#0E3A2A]">
                  {formatTaka(confirmedOrder.total)}
                </strong>
              </span>
            </div>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h4 className="text-sm font-bold text-[#0E3A2A]">অর্ডারকৃত প্যাকেজ</h4>
                <ul className="mt-3 divide-y divide-[#0E3A2A]/10 border-y border-[#0E3A2A]/10">
                  {confirmedOrder.items.map(({ entry, qty }) => (
                    <li
                      key={entry.skuId}
                      className="flex items-center justify-between gap-3 py-3 text-sm"
                    >
                      <div>
                        <span className="block text-[#11241B] font-semibold">
                          {entry.titleBn} × {toBengaliDigits(qty)}টি
                        </span>
                        <span className="text-xs text-[#56665E]">
                          {entry.packLabelBn} · {entry.servingsBn}
                        </span>
                      </div>
                      <span className="font-semibold text-[#0E3A2A] tabular-nums shrink-0">
                        {formatTaka(entry.price * qty)}
                      </span>
                    </li>
                  ))}
                  <li className="flex items-center justify-between py-3 text-sm text-[#42524A]">
                    <span>উত্তরা ডেলিভারি চার্জ</span>
                    <span className="font-medium tabular-nums">
                      {confirmedOrder.deliveryFee === 0
                        ? 'ফ্রি'
                        : formatTaka(confirmedOrder.deliveryFee)}
                    </span>
                  </li>
                  <li className="flex items-center justify-between py-3 text-base font-bold text-[#0E3A2A]">
                    <span>সর্বমোট (ক্যাশ অন ডেলিভারি)</span>
                    <span className="tabular-nums">
                      {formatTaka(confirmedOrder.total)}
                    </span>
                  </li>
                </ul>
              </div>

              <div className="space-y-3 text-sm text-[#42524A]">
                <h4 className="text-sm font-bold text-[#0E3A2A]">ডেলিভারি তথ্য</h4>
                <p>
                  <span className="text-[#56665E]">নাম:</span>{' '}
                  <strong className="text-[#11241B]">{confirmedOrder.customerName}</strong>
                </p>
                <p>
                  <span className="text-[#56665E]">মোবাইল:</span>{' '}
                  <strong className="text-[#11241B] tabular-nums">
                    {confirmedOrder.phone}
                  </strong>
                </p>
                <p>
                  <span className="text-[#56665E]">ঠিকানা:</span>{' '}
                  <strong className="text-[#11241B]">
                    {confirmedOrder.sector},{' '}
                    {formatAddressParts(
                      confirmedOrder.houseNo,
                      confirmedOrder.roadNo,
                      confirmedOrder.flatNo,
                      confirmedOrder.landmark
                    )}
                  </strong>
                </p>
                <p>
                  <span className="text-[#56665E]">স্বাদ পছন্দ:</span>{' '}
                  <strong className="text-[#11241B]">{confirmedOrder.spiceLevel}</strong>
                </p>
                {confirmedOrder.notes && (
                  <p>
                    <span className="text-[#56665E]">নোট:</span>{' '}
                    <strong className="text-[#11241B]">{confirmedOrder.notes}</strong>
                  </p>
                )}

                <div className="pt-4 flex flex-wrap gap-3">
                  <a
                    href={buildWhatsAppUrl(confirmedOrder)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#0E3A2A] px-5 py-2.5 text-sm font-semibold text-[#FBF4E1] hover:bg-[#154E39] transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    হোয়াটসঅ্যাপে রসিদ পাঠান
                  </a>
                  <button
                    type="button"
                    onClick={handleStartNewOrder}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-[#0E3A2A]/20 bg-white px-5 py-2.5 text-sm font-semibold text-[#0E3A2A] hover:bg-[#F2EFE5] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    নতুন অর্ডার করুন
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Selected Packages & Bill Breakdown */}
            <div className="lg:col-span-5 rounded-2xl border border-[#0E3A2A]/12 bg-white p-5 sm:p-6">
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#0E3A2A]/10">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="h-5 w-5 text-[#A97719]" aria-hidden="true" />
                  <h3 className="font-display text-lg font-bold text-[#0E3A2A]">
                    নির্বাচিত প্যাকেজ ({toBengaliDigits(totalPackets)})
                  </h3>
                </div>
                {totalPackets > 0 && (
                  <button
                    type="button"
                    onClick={onResetOrder}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#56665E] hover:text-[#991B1B] transition-colors cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    সব মুছুন
                  </button>
                )}
              </div>

              {selectedItems.length > 0 ? (
                <div className="divide-y divide-[#0E3A2A]/10">
                  {selectedItems.map(({ entry, qty }) => (
                    <div
                      key={entry.skuId}
                      className="flex items-center justify-between gap-3 py-4"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-[#0E3A2A] truncate">
                          {entry.titleBn}
                        </p>
                        <p className="text-xs text-[#56665E] mt-0.5">
                          {entry.packLabelBn} · {entry.servingsBn}
                        </p>
                        <p className="text-xs font-semibold text-[#0E3A2A] tabular-nums mt-0.5">
                          {formatTaka(entry.price)} × {toBengaliDigits(qty)} ={' '}
                          {formatTaka(entry.price * qty)}
                        </p>
                      </div>

                      <div className="inline-flex items-center rounded-lg border border-[#0E3A2A]/15 bg-[#FAF8F2] p-0.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => onUpdateSku(entry.skuId, -1)}
                          aria-label={`${entry.titleBn} ${entry.packLabelBn} কমান`}
                          className="flex h-9 w-9 items-center justify-center rounded-md text-[#0E3A2A] hover:bg-[#E5EFEA] transition-colors cursor-pointer"
                        >
                          <Minus className="h-4 w-4" aria-hidden="true" />
                        </button>
                        <span className="w-8 text-center text-sm font-bold text-[#0E3A2A] tabular-nums">
                          {toBengaliDigits(qty)}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateSku(entry.skuId, 1)}
                          aria-label={`${entry.titleBn} ${entry.packLabelBn} বাড়ান`}
                          className="flex h-9 w-9 items-center justify-center rounded-md text-[#0E3A2A] hover:bg-[#E5EFEA] transition-colors cursor-pointer"
                        >
                          <Plus className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="py-6 text-center">
                  <p className="text-sm text-[#56665E]">
                    এখনো কোনো প্যাকেট যোগ করা হয়নি। দ্রুত ১ প্যাকেট যোগ করুন:
                  </p>
                </div>
              )}

              {/* Quick 1-packet add buttons */}
              <div className="pt-4 border-t border-[#0E3A2A]/10">
                <p className="text-xs font-semibold text-[#56665E] mb-2.5">
                  দ্রুত ১ প্যাকেট যোগ করুন (১–২ জন / ২–৩ জন):
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {MENU_ITEMS.map((item) => {
                    const singlePack = item.packages[0];
                    const skuId = makeSkuId(item.id, singlePack.packId);
                    return (
                      <button
                        key={skuId}
                        type="button"
                        onClick={() => onUpdateSku(skuId, 1)}
                        className="flex items-center justify-between gap-2 rounded-xl border border-[#0E3A2A]/15 bg-[#FAF8F2] px-3 py-2 text-left text-xs font-semibold text-[#0E3A2A] hover:border-[#0E3A2A]/40 hover:bg-[#F2EFE5] transition-colors cursor-pointer"
                      >
                        <span className="truncate">{item.nameBn.split(' ').slice(-1)[0]}</span>
                        <span className="tabular-nums text-[#A97719] shrink-0">
                          + {formatTaka(singlePack.price)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-[#0E3A2A]/10 space-y-3 text-sm">
                <div className="flex items-center justify-between text-[#42524A]">
                  <span>খাবারের মূল্য</span>
                  <span className="font-semibold text-[#0E3A2A] tabular-nums">
                    {formatTaka(subtotal)}
                  </span>
                </div>

                <div className="rounded-xl border border-[#0E3A2A]/12 bg-[#FAF8F2] p-3">
                  <div className="flex items-center justify-between gap-3">
                    <label
                      htmlFor="delivery-charge-input"
                      className="text-xs sm:text-sm font-semibold text-[#0E3A2A]"
                    >
                      ডেলিভারি চার্জ যোগ করুন (৳)
                    </label>
                    <div className="relative flex items-center">
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute left-3 text-sm font-semibold text-[#56665E]"
                      >
                        ৳
                      </span>
                      <input
                        id="delivery-charge-input"
                        name="deliveryCharge"
                        type="text"
                        inputMode="numeric"
                        value={deliveryChargeInput}
                        onChange={(e) => setDeliveryChargeInput(e.target.value)}
                        placeholder="0"
                        className="w-24 min-h-[40px] rounded-lg border border-[#0E3A2A]/25 bg-white pl-7 pr-3 py-1.5 text-right text-sm font-bold text-[#0E3A2A] tabular-nums focus:border-[#0E3A2A] focus:outline-none focus:ring-2 focus:ring-[#C8922A]/40"
                      />
                    </div>
                  </div>

                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {[
                      { label: 'ফ্রি / পিক-আপ (৳ ০)', value: '0' },
                      { label: 'উত্তরা (৳ ২০)', value: '20' },
                      { label: 'দূরবর্তী (৳ ৪০)', value: '40' },
                    ].map((preset) => {
                      const isActive =
                        String(parsedDeliveryCharge) === preset.value;
                      return (
                        <button
                          key={preset.value}
                          type="button"
                          onClick={() => setDeliveryChargeInput(preset.value)}
                          className={`min-h-[32px] rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                            isActive
                              ? 'bg-[#0E3A2A] text-[#FBF4E1]'
                              : 'bg-white text-[#42524A] border border-[#0E3A2A]/15 hover:border-[#0E3A2A]/40'
                          }`}
                        >
                          {preset.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-3 border-t border-[#0E3A2A]/12 flex items-center justify-between text-base font-bold text-[#0E3A2A]">
                  <span>সর্বমোট পরিশোধযোগ্য</span>
                  <span className="text-xl tabular-nums">{formatTaka(total)}</span>
                </div>
              </div>
            </div>

            {/* Right Column: Customer Details Form */}
            <form
              onSubmit={handleSubmit}
              noValidate
              className="lg:col-span-7 rounded-2xl border border-[#0E3A2A]/12 bg-white p-5 sm:p-8"
            >
              <h3 className="font-display text-xl font-bold text-[#0E3A2A]">
                কাস্টমারের তথ্য
              </h3>
              <p className="mt-1 text-sm text-[#56665E]">
                সঠিক ডেলিভারির জন্য আপনার নাম, চালু মোবাইল নম্বর এবং উত্তরার ঠিকানা দিন।
              </p>

              {formError && (
                <div
                  role="alert"
                  className="mt-5 flex items-start gap-2.5 rounded-xl border border-[#B91C1C]/30 bg-[#FEF2F2] px-4 py-3 text-sm text-[#991B1B]"
                >
                  <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{formError}</span>
                </div>
              )}

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="customer-name"
                    className="block text-sm font-semibold text-[#0E3A2A]"
                  >
                    আপনার নাম <span className="text-[#A97719]">*</span>
                  </label>
                  <input
                    id="customer-name"
                    name="customerName"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="যেমন: তানভীর আহমেদ"
                    className="mt-1.5 w-full min-h-[46px] rounded-xl border border-[#0E3A2A]/20 bg-[#FAF8F2] px-4 py-2.5 text-sm text-[#11241B] placeholder:text-[#7A8A82] focus:border-[#0E3A2A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C8922A]/40"
                  />
                </div>

                <div>
                  <label
                    htmlFor="customer-phone"
                    className="block text-sm font-semibold text-[#0E3A2A]"
                  >
                    মোবাইল নম্বর <span className="text-[#A97719]">*</span>
                  </label>
                  <input
                    id="customer-phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="যেমন: 017XXXXXXXX"
                    className="mt-1.5 w-full min-h-[46px] rounded-xl border border-[#0E3A2A]/20 bg-[#FAF8F2] px-4 py-2.5 text-sm text-[#11241B] placeholder:text-[#7A8A82] tabular-nums focus:border-[#0E3A2A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C8922A]/40"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="customer-sector"
                    className="block text-sm font-semibold text-[#0E3A2A]"
                  >
                    উত্তরা এলাকা / সেক্টর
                  </label>
                  <select
                    id="customer-sector"
                    name="sector"
                    value={sector}
                    onChange={(e) => setSector(e.target.value)}
                    className="mt-1.5 w-full min-h-[46px] rounded-xl border border-[#0E3A2A]/20 bg-[#FAF8F2] px-4 py-2.5 text-sm text-[#11241B] focus:border-[#0E3A2A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C8922A]/40"
                  >
                    {UTTARA_SECTORS.map((sec) => (
                      <option key={sec} value={sec}>
                        {sec}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2 pt-1">
                  <p className="text-sm font-semibold text-[#0E3A2A] mb-3">
                    বিস্তারিত ডেলিভারি ঠিকানা <span className="text-[#A97719]">*</span>
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="address-house"
                        className="block text-xs font-semibold text-[#42524A]"
                      >
                        বাসা / হোল্ডিং নম্বর <span className="text-[#A97719]">*</span>
                      </label>
                      <input
                        id="address-house"
                        name="houseNo"
                        type="text"
                        required
                        value={houseNo}
                        onChange={(e) => setHouseNo(e.target.value)}
                        placeholder="যেমন: বাসা ১২"
                        className="mt-1.5 w-full min-h-[46px] rounded-xl border border-[#0E3A2A]/20 bg-[#FAF8F2] px-4 py-2.5 text-sm text-[#11241B] placeholder:text-[#7A8A82] focus:border-[#0E3A2A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C8922A]/40"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="address-road"
                        className="block text-xs font-semibold text-[#42524A]"
                      >
                        রোড নম্বর <span className="text-[#A97719]">*</span>
                      </label>
                      <input
                        id="address-road"
                        name="roadNo"
                        type="text"
                        required
                        value={roadNo}
                        onChange={(e) => setRoadNo(e.target.value)}
                        placeholder="যেমন: রোড ০৭"
                        className="mt-1.5 w-full min-h-[46px] rounded-xl border border-[#0E3A2A]/20 bg-[#FAF8F2] px-4 py-2.5 text-sm text-[#11241B] placeholder:text-[#7A8A82] focus:border-[#0E3A2A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C8922A]/40"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="address-flat"
                        className="block text-xs font-semibold text-[#42524A]"
                      >
                        ফ্ল্যাট / তলা
                      </label>
                      <input
                        id="address-flat"
                        name="flatNo"
                        type="text"
                        value={flatNo}
                        onChange={(e) => setFlatNo(e.target.value)}
                        placeholder="যেমন: ফ্ল্যাট ৪বি / ৩য় তলা"
                        className="mt-1.5 w-full min-h-[46px] rounded-xl border border-[#0E3A2A]/20 bg-[#FAF8F2] px-4 py-2.5 text-sm text-[#11241B] placeholder:text-[#7A8A82] focus:border-[#0E3A2A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C8922A]/40"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="address-landmark"
                        className="block text-xs font-semibold text-[#42524A]"
                      >
                        আশেপাশের পরিচিত স্থান
                      </label>
                      <input
                        id="address-landmark"
                        name="landmark"
                        type="text"
                        value={landmark}
                        onChange={(e) => setLandmark(e.target.value)}
                        placeholder="যেমন: মসজিদ বা মেট্রোর পাশে"
                        className="mt-1.5 w-full min-h-[46px] rounded-xl border border-[#0E3A2A]/20 bg-[#FAF8F2] px-4 py-2.5 text-sm text-[#11241B] placeholder:text-[#7A8A82] focus:border-[#0E3A2A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C8922A]/40"
                      />
                    </div>
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <span className="block text-sm font-semibold text-[#0E3A2A]">
                    ঝাল ও টকের পছন্দ
                  </span>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {SPICE_OPTIONS.map((option) => {
                      const active = spiceLevel === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setSpiceLevel(option)}
                          className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                            active
                              ? 'bg-[#0E3A2A] text-[#FBF4E1]'
                              : 'bg-[#FAF8F2] text-[#42524A] border border-[#0E3A2A]/15 hover:border-[#0E3A2A]/40'
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="order-notes"
                    className="block text-sm font-semibold text-[#0E3A2A]"
                  >
                    অতিরিক্ত নোট (ঐচ্ছিক)
                  </label>
                  <input
                    id="order-notes"
                    name="notes"
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="যেমন: গেটে এসে কল দেবেন, অতিরিক্ত লেবু"
                    className="mt-1.5 w-full min-h-[46px] rounded-xl border border-[#0E3A2A]/20 bg-[#FAF8F2] px-4 py-2.5 text-sm text-[#11241B] placeholder:text-[#7A8A82] focus:border-[#0E3A2A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C8922A]/40"
                  />
                </div>
              </div>

              <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <button
                  type="submit"
                  className="inline-flex min-h-[48px] flex-1 items-center justify-center rounded-xl bg-[#0E3A2A] px-6 py-3 text-sm font-bold text-[#FBF4E1] hover:bg-[#154E39] active:scale-[0.99] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8922A] whitespace-nowrap cursor-pointer"
                >
                  অর্ডার কনফার্ম করুন ({formatTaka(total)})
                </button>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#C8922A] bg-[#FBF4E1] px-5 py-3 text-sm font-bold text-[#0E3A2A] hover:bg-[#F4DFAA] transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4 text-[#0E3A2A]" aria-hidden="true" />
                  হোয়াটসঅ্যাপে অর্ডার
                </a>
              </div>
            </form>
          </div>
        )}
      </div>
    </section>
  );
}
