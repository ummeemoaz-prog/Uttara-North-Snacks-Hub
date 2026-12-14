import { useEffect, useState } from 'react';
import { Minus, Plus, Users, Utensils } from 'lucide-react';
import {
  PackOption,
  SnackItem,
  formatTaka,
  makeSkuId,
  toBengaliDigits,
} from '../data/menu';

interface MenuCardProps {
  item: SnackItem;
  cart: Record<string, number>;
  onUpdateSku: (skuId: string, delta: number) => void;
}

export function MenuCard({ item, cart, onUpdateSku }: MenuCardProps) {
  const [imageError, setImageError] = useState(false);
  const [selectedPackId, setSelectedPackId] = useState<PackOption['packId']>('single');

  useEffect(() => {
    setImageError(false);
  }, [item.image]);

  const activePack =
    item.packages.find((p) => p.packId === selectedPackId) ?? item.packages[0];
  const activeSkuId = makeSkuId(item.id, activePack.packId);
  const activeQty = cart[activeSkuId] ?? 0;

  const totalItemQty = item.packages.reduce(
    (sum, p) => sum + (cart[makeSkuId(item.id, p.packId)] ?? 0),
    0
  );

  return (
    <article className="group flex flex-col bg-white border border-[#0E3A2A]/12 rounded-2xl overflow-hidden transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_-12px_rgba(14,58,42,0.16)]">
      <div className="relative aspect-[4/3] w-full bg-[#EFECE3] overflow-hidden">
        {!imageError ? (
          <img
            key={item.image}
            src={item.image}
            alt={item.altBn}
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#0E3A2A] to-[#154E39] p-6 text-center text-[#F4DFAA]">
            <Utensils className="h-8 w-8 opacity-80" aria-hidden="true" />
            <span className="font-display text-base font-semibold">{item.nameBn}</span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2 text-xs font-medium text-[#56665E]">
          <div className="flex items-center gap-1.5 min-w-0 truncate">
            <span>{item.categoryLabelBn}</span>
            <span aria-hidden="true">·</span>
            <span>{activePack.portionDetailBn}</span>
          </div>
          <span className="inline-flex items-center gap-1 text-[#0E3A2A] font-semibold shrink-0">
            <Users className="h-3.5 w-3.5 text-[#A97719]" aria-hidden="true" />
            {activePack.servingsBn}
          </span>
        </div>

        <h3 className="mt-1.5 font-display text-xl font-bold leading-snug text-[#0E3A2A]">
          {item.nameBn}
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-[#42524A] flex-1">
          {item.descriptionBn}
        </p>

        {/* Package / Serving Size Selector */}
        <div className="mt-4">
          <div className="flex items-center justify-between text-xs text-[#56665E] mb-1.5">
            <span>প্যাকেজ ও লোকসংখ্যা</span>
            {activePack.savingsBn && (
              <span className="font-semibold text-[#A97719]">{activePack.savingsBn}</span>
            )}
          </div>

          <div
            role="radiogroup"
            aria-label={`${item.nameBn} প্যাকেজ বাছাই`}
            className="grid grid-cols-3 gap-1 rounded-xl border border-[#0E3A2A]/12 bg-[#FAF8F2] p-1"
          >
            {item.packages.map((pack) => {
              const isSelected = pack.packId === activePack.packId;
              const packCount = cart[makeSkuId(item.id, pack.packId)] ?? 0;
              return (
                <button
                  key={pack.packId}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => setSelectedPackId(pack.packId)}
                  className={`min-h-[42px] rounded-lg px-1.5 py-1.5 text-center transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#0E3A2A] text-[#FBF4E1] shadow-sm'
                      : 'text-[#42524A] hover:bg-[#EFECE3] hover:text-[#0E3A2A]'
                  }`}
                >
                  <span className="block text-[11px] font-bold leading-tight whitespace-nowrap">
                    {pack.servingsBn}
                  </span>
                  <span
                    className={`block text-[11px] tabular-nums leading-tight mt-0.5 whitespace-nowrap ${
                      isSelected ? 'text-[#DFB14B]' : 'text-[#56665E]'
                    }`}
                  >
                    {formatTaka(pack.price)}
                    {packCount > 0 ? ` (${toBengaliDigits(packCount)})` : ''}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-[#0E3A2A]/10 flex items-center justify-between gap-3">
          <div>
            <span className="block text-xs text-[#56665E]">
              {activePack.labelBn} · {activePack.servingsBn}
            </span>
            <span className="text-lg font-bold text-[#0E3A2A] tabular-nums">
              {formatTaka(activePack.price)}
            </span>
          </div>

          {activeQty === 0 ? (
            <button
              type="button"
              onClick={() => onUpdateSku(activeSkuId, 1)}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-[#0E3A2A] text-[#FBF4E1] text-sm font-semibold hover:bg-[#154E39] active:scale-[0.98] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8922A] whitespace-nowrap shrink-0 cursor-pointer"
            >
              যোগ করুন
            </button>
          ) : (
            <div
              className="inline-flex items-center rounded-xl border border-[#C8922A]/50 bg-[#FBF4E1] p-1"
              role="group"
              aria-label={`${item.nameBn} ${activePack.labelBn} সংখ্যা`}
            >
              <button
                type="button"
                onClick={() => onUpdateSku(activeSkuId, -1)}
                aria-label={`${item.nameBn} ${activePack.labelBn} কমান`}
                className="flex h-9 w-9 items-center justify-center rounded-lg text-[#0E3A2A] hover:bg-[#F4DFAA]/70 transition-colors focus-visible:outline-2 focus-visible:outline-[#0E3A2A] cursor-pointer"
              >
                <Minus className="h-4 w-4" aria-hidden="true" />
              </button>
              <span className="min-w-[3.25rem] px-1 text-center text-sm font-bold text-[#0E3A2A] tabular-nums">
                {toBengaliDigits(activeQty)} টি
              </span>
              <button
                type="button"
                onClick={() => onUpdateSku(activeSkuId, 1)}
                aria-label={`${item.nameBn} ${activePack.labelBn} বাড়ান`}
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0E3A2A] text-[#FBF4E1] hover:bg-[#154E39] transition-colors focus-visible:outline-2 focus-visible:outline-[#C8922A] cursor-pointer"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>

        {totalItemQty > activeQty && (
          <p className="mt-2 text-xs text-[#A97719] font-medium">
            এই আইটেমের অন্য প্যাকেটসহ মোট {toBengaliDigits(totalItemQty)}টি নির্বাচিত আছে
          </p>
        )}
      </div>
    </article>
  );
}
