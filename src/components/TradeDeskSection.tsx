import { useEffect, useState } from 'react';
import { ArrowDownRight, Plus, Trash2 } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import {
  CATALOG_ITEMS,
  ORIGIN_HUBS,
  ORIGIN_LABELS,
  SHIPPING_MODES,
  SHIPPING_MODE_LABELS,
  SITE_ASSETS,
  TRANSLATIONS,
} from '../data/translations';
import {
  FreightEstimate,
  Language,
  OemGrade,
  OemLineItem,
  OemSystemCategory,
  OriginHub,
  ServiceCategory,
  ShippingMode,
  ToolTab,
} from '../types';
import { calculateFreightSpecs } from '../utils/freight';

interface TradeDeskSectionProps {
  lang: Language;
  activeTab: ToolTab;
  onTabChange: (tab: ToolTab) => void;
  onTransferToQuote: (category: ServiceCategory, context: string) => void;
}

function createOemLineItem(): OemLineItem {
  return {
    id: Math.random().toString(36).slice(2, 9),
    oemNumber: '',
    vehicleOrMachine: '',
    category: 'engine',
    grade: 'genuine',
    quantity: 10,
  };
}

export function TradeDeskSection({
  lang,
  activeTab,
  onTabChange,
  onTransferToQuote,
}: TradeDeskSectionProps) {
  const [origin, setOrigin] = useState<OriginHub>('china');
  const [mode, setMode] = useState<ShippingMode>('sea_lcl');
  const [volumeCbm, setVolumeCbm] = useState<number>(3);
  const [weightKg, setWeightKg] = useState<number>(450);
  const [goodsType, setGoodsType] = useState<string>('');
  const [includeInspection, setIncludeInspection] = useState<boolean>(true);
  const [estimate, setEstimate] = useState<FreightEstimate>(() =>
    calculateFreightSpecs({
      origin: 'china',
      mode: 'sea_lcl',
      volumeCbm: 3,
      weightKg: 450,
      goodsType: '',
      includeInspection: true,
    })
  );

  useEffect(() => {
    setEstimate(
      calculateFreightSpecs({
        origin,
        mode,
        volumeCbm,
        weightKg,
        goodsType,
        includeInspection,
      })
    );
  }, [origin, mode, volumeCbm, weightKg, goodsType, includeInspection]);

  const [oemRows, setOemRows] = useState<OemLineItem[]>(() => [createOemLineItem()]);
  const [oemError, setOemError] = useState<string>('');
  const [catalogFilter, setCatalogFilter] = useState<'all' | 'footwear' | 'apparel'>('all');

  const buildFreightSummary = () => {
    const originText = ORIGIN_LABELS[origin][lang];
    const modeText = SHIPPING_MODE_LABELS[mode][lang];
    const goodsText =
      goodsType.trim() ||
      (lang === 'ar'
        ? 'بضائع تجارية عامة'
        : lang === 'fr'
          ? 'Marchandise générale'
          : 'General Commercial Cargo');
    const inspectionText = includeInspection
      ? TRANSLATIONS.tools.freightForm.inspectionYes[lang]
      : TRANSLATIONS.tools.freightForm.inspectionNo[lang];

    if (lang === 'ar') {
      return [
        `بلد / ميناء المصدر: ${originText}`,
        `نمط الشحن: ${modeText}`,
        `الحجم: ${volumeCbm} م³ | الوزن: ${weightKg} كغ`,
        `وحدة الاحتساب: ${estimate.billableUnits} ${estimate.billableUnitLabel}`,
        `البضاعة: ${goodsText}`,
        `التخليص الجمركي: ${TRANSLATIONS.tools.freightForm.customsIncluded.ar}`,
        `المعاينة الفنية: ${inspectionText}`,
        `العبور التقديري: ${estimate.transitDaysMin}–${estimate.transitDaysMax} أيام`,
        'طلب التسعيرة: طلب عرض سعر شامل وسري',
      ].join('\n');
    }

    if (lang === 'fr') {
      return [
        `Origine : ${originText}`,
        `Mode : ${modeText}`,
        `Volume : ${volumeCbm} m³ | Poids : ${weightKg} KG`,
        `Base facturable : ${estimate.billableUnits} ${estimate.billableUnitLabel}`,
        `Marchandise : ${goodsText}`,
        `Dédouanement : ${TRANSLATIONS.tools.freightForm.customsIncluded.fr}`,
        `Inspection usine : ${inspectionText}`,
        `Délai estimé : ${estimate.transitDaysMin}–${estimate.transitDaysMax} jours`,
        'Demande : Tarif tout compris confidentiel demandé',
      ].join('\n');
    }

    return [
      `Origin: ${originText}`,
      `Mode: ${modeText}`,
      `Volume: ${volumeCbm} CBM | Weight: ${weightKg} KG`,
      `Billable Basis: ${estimate.billableUnits} ${estimate.billableUnitLabel}`,
      `Goods: ${goodsText}`,
      `Customs Clearance: ${TRANSLATIONS.tools.freightForm.customsIncluded.en}`,
      `Pre-Shipment Inspection: ${inspectionText}`,
      `Estimated Transit: ${estimate.transitDaysMin}-${estimate.transitDaysMax} days`,
      'Rate Request: Private all-inclusive quote requested',
    ].join('\n');
  };

  const whatsappHeader =
    lang === 'ar'
      ? 'IKRAMOVA INVEST — طلب تسعيرة شحن دولي'
      : lang === 'fr'
        ? 'IKRAMOVA INVEST — Demande de devis fret'
        : 'IKRAMOVA INVEST — Freight Quote Request';

  const whatsappFreightHref = `https://wa.me/213558712714?text=${encodeURIComponent(
    `${whatsappHeader}\n\n${buildFreightSummary()}`
  )}`;

  const handleAddOemRow = () => {
    setOemRows((prev) => [...prev, createOemLineItem()]);
    setOemError('');
  };

  const handleUpdateOemRow = <K extends keyof OemLineItem>(
    id: string,
    field: K,
    value: OemLineItem[K]
  ) => {
    setOemRows((prev) =>
      prev.map((row) => (row.id === id ? { ...row, [field]: value } : row))
    );
    setOemError('');
  };

  const handleRemoveOemRow = (id: string) => {
    setOemRows((prev) => (prev.length > 1 ? prev.filter((row) => row.id !== id) : prev));
  };

  const handleSubmitOemList = () => {
    const validRows = oemRows.filter(
      (row) => row.oemNumber.trim().length > 0 || row.vehicleOrMachine.trim().length > 0
    );

    if (validRows.length === 0) {
      setOemError(
        lang === 'ar'
          ? 'يرجى إدخال رقم قطعة (OEM) أو اسم المركبة في سطر واحد على الأقل.'
          : lang === 'fr'
            ? 'Veuillez saisir au moins une référence OEM ou un véhicule.'
            : 'Please enter at least one OEM reference number or vehicle/machine model.'
      );
      return;
    }

    const formatted = validRows
      .map((row, idx) => {
        const categoryLabel = TRANSLATIONS.tools.oemForm.categories[row.category][lang];
        const gradeLabel = TRANSLATIONS.tools.oemForm.grades[row.grade][lang];
        if (lang === 'ar') {
          return `${idx + 1}. رقم OEM: ${row.oemNumber || 'غير محدد'} | المركبة/الآلة: ${
            row.vehicleOrMachine || 'غير محددة'
          } | التصنيف: ${categoryLabel} | الدرجة: ${gradeLabel} | الكمية: ${row.quantity}`;
        }
        if (lang === 'fr') {
          return `${idx + 1}. Réf. OEM : ${row.oemNumber || 'N/D'} | Véhicule/Machine : ${
            row.vehicleOrMachine || 'N/D'
          } | Système : ${categoryLabel} | Qualité : ${gradeLabel} | Qté : ${row.quantity}`;
        }
        return `${idx + 1}. OEM: ${row.oemNumber || 'N/A'} | Vehicle/Machine: ${
          row.vehicleOrMachine || 'N/A'
        } | System: ${categoryLabel} | Grade: ${gradeLabel} | Qty: ${row.quantity}`;
      })
      .join('\n');

    const oemHeader =
      lang === 'ar'
        ? 'طلب تسعير قطع غيار (OEM):'
        : lang === 'fr'
          ? 'Demande de devis pièces OEM :'
          : 'OEM Spare Parts Request:';

    onTransferToQuote('parts', `${oemHeader}\n${formatted}`);
  };

  const filteredCatalog =
    catalogFilter === 'all'
      ? CATALOG_ITEMS
      : CATALOG_ITEMS.filter((item) => item.category === catalogFilter);

  const isContainerMode = mode === 'container_20' || mode === 'container_40hc';

  return (
    <section id="tools" className="scroll-mt-24 py-16 sm:py-24 bg-white border-t border-stone-200">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#9A6E3A] mb-2">
              {TRANSLATIONS.tools.kicker[lang]}
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#121B22]">
              {TRANSLATIONS.tools.title[lang]}
            </h2>
          </div>

          {activeTab !== 'freight' && (
            <button
              type="button"
              onClick={() => onTabChange('freight')}
              className="self-start sm:self-auto text-xs sm:text-sm font-semibold text-[#9A6E3A] hover:text-[#7D572B] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {TRANSLATIONS.capabilities.cards.freight.action[lang]}
            </button>
          )}
        </div>

        {activeTab === 'freight' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 bg-[#F8F7F4] border border-stone-200 rounded-xl p-6 sm:p-8 flex flex-col justify-between gap-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="freight-origin"
                    className="block text-xs font-semibold text-[#121B22] mb-2"
                  >
                    {TRANSLATIONS.tools.freightForm.origin[lang]}
                  </label>
                  <select
                    id="freight-origin"
                    value={origin}
                    onChange={(e) => setOrigin(e.target.value as OriginHub)}
                    className="w-full h-11 px-3.5 bg-white border border-stone-300 rounded-lg text-sm text-[#121B22] focus:outline-none focus:border-[#9A6E3A]"
                  >
                    {ORIGIN_HUBS.map((hub) => (
                      <option key={hub} value={hub}>
                        {ORIGIN_LABELS[hub][lang]}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="freight-mode"
                    className="block text-xs font-semibold text-[#121B22] mb-2"
                  >
                    {TRANSLATIONS.tools.freightForm.mode[lang]}
                  </label>
                  <select
                    id="freight-mode"
                    value={mode}
                    onChange={(e) => setMode(e.target.value as ShippingMode)}
                    className="w-full h-11 px-3.5 bg-white border border-stone-300 rounded-lg text-sm text-[#121B22] focus:outline-none focus:border-[#9A6E3A]"
                  >
                    {SHIPPING_MODES.map((m) => (
                      <option key={m} value={m}>
                        {SHIPPING_MODE_LABELS[m][lang]}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="freight-cbm"
                    className="block text-xs font-semibold text-[#121B22] mb-2"
                  >
                    {TRANSLATIONS.tools.freightForm.volume[lang]}
                  </label>
                  <input
                    id="freight-cbm"
                    type="number"
                    min={0.5}
                    max={120}
                    step={0.5}
                    disabled={isContainerMode}
                    value={volumeCbm}
                    onChange={(e) =>
                      setVolumeCbm(Math.max(0.5, Number(e.target.value) || 0.5))
                    }
                    className="w-full h-11 px-3.5 bg-white border border-stone-300 rounded-lg text-sm font-mono-tabular text-[#121B22] disabled:bg-stone-100 disabled:text-stone-400 focus:outline-none focus:border-[#9A6E3A]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="freight-weight"
                    className="block text-xs font-semibold text-[#121B22] mb-2"
                  >
                    {TRANSLATIONS.tools.freightForm.weight[lang]}
                  </label>
                  <input
                    id="freight-weight"
                    type="number"
                    min={1}
                    max={50000}
                    step={10}
                    disabled={isContainerMode}
                    value={weightKg}
                    onChange={(e) =>
                      setWeightKg(Math.max(1, Number(e.target.value) || 1))
                    }
                    className="w-full h-11 px-3.5 bg-white border border-stone-300 rounded-lg text-sm font-mono-tabular text-[#121B22] disabled:bg-stone-100 disabled:text-stone-400 focus:outline-none focus:border-[#9A6E3A]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="freight-goods"
                  className="block text-xs font-semibold text-[#121B22] mb-2"
                >
                  {TRANSLATIONS.tools.freightForm.goods[lang]}
                </label>
                <input
                  id="freight-goods"
                  type="text"
                  value={goodsType}
                  onChange={(e) => setGoodsType(e.target.value)}
                  placeholder={TRANSLATIONS.tools.freightForm.goodsPlaceholder[lang]}
                  className="w-full h-11 px-3.5 bg-white border border-stone-300 rounded-lg text-sm text-[#121B22] placeholder:text-stone-400 focus:outline-none focus:border-[#9A6E3A]"
                />
              </div>

              <label className="flex items-start gap-3 p-4 bg-white border border-stone-200 rounded-lg cursor-pointer hover:border-[#9A6E3A] transition-colors">
                <input
                  type="checkbox"
                  checked={includeInspection}
                  onChange={(e) => setIncludeInspection(e.target.checked)}
                  className="mt-0.5 w-4 h-4 accent-[#9A6E3A] cursor-pointer"
                />
                <span className="text-xs sm:text-sm font-medium text-[#121B22] leading-snug">
                  {TRANSLATIONS.tools.freightForm.inspectionToggle[lang]}
                </span>
              </label>

              {mode === 'air' && (
                <p className="text-xs text-[#4B5563]">
                  {TRANSLATIONS.tools.freightForm.volumetricNote[lang]}
                </p>
              )}
            </div>

            <div className="relative overflow-hidden lg:col-span-5 bg-[#121B22] text-white rounded-xl pt-4 px-5 pb-5 sm:pt-5 sm:px-6 sm:pb-6 min-h-[530px] lg:min-h-[560px] flex flex-col justify-between gap-6">
              <img
                src={SITE_ASSETS.freightSummaryBg}
                alt=""
                aria-hidden="true"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover object-[24%_68%] opacity-60 grayscale contrast-115 brightness-90 pointer-events-none select-none"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-b from-[#121B22]/70 via-[#121B22]/20 to-[#0C2133]/80 pointer-events-none"
              />

              <div className="relative z-10">
                <p className="text-[11px] font-semibold tracking-wider text-[#E2C298] mb-0.5">
                  {ORIGIN_LABELS[origin][lang]}
                </p>
                <h3 className="font-display text-lg font-bold text-white mb-3">
                  {TRANSLATIONS.tools.freightForm.summaryTitle[lang]}
                </h3>

                <dl className="space-y-1.5 text-xs sm:text-[13px] border-b border-white/15 pb-3 mb-3">
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-stone-300">
                      {TRANSLATIONS.tools.freightForm.billableBasis[lang]}
                    </dt>
                    <dd className="font-mono-tabular font-medium text-white">
                      {estimate.billableUnits} {estimate.billableUnitLabel}
                    </dd>
                  </div>

                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-stone-300">
                      {TRANSLATIONS.tools.freightForm.transitEstimate[lang]}
                    </dt>
                    <dd className="font-mono-tabular font-medium text-white">
                      {estimate.transitDaysMin}–{estimate.transitDaysMax}{' '}
                      {TRANSLATIONS.tools.freightForm.days[lang]}
                    </dd>
                  </div>

                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-stone-300">
                      {TRANSLATIONS.tools.freightForm.customsLabel[lang]}
                    </dt>
                    <dd className="font-medium text-white">
                      {TRANSLATIONS.tools.freightForm.customsIncluded[lang]}
                    </dd>
                  </div>

                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-stone-300">
                      {TRANSLATIONS.tools.freightForm.inspectionStatusLabel[lang]}
                    </dt>
                    <dd className="font-medium text-white">
                      {includeInspection
                        ? TRANSLATIONS.tools.freightForm.inspectionYes[lang]
                        : TRANSLATIONS.tools.freightForm.inspectionNo[lang]}
                    </dd>
                  </div>
                </dl>

                <div className="mb-1.5">
                  <p className="text-[11px] text-stone-300 mb-0.5">
                    {TRANSLATIONS.tools.freightForm.rateStatusTitle[lang]}
                  </p>
                  <p className="font-display text-base sm:text-lg font-bold text-[#E2C298]">
                    {TRANSLATIONS.tools.freightForm.rateStatusBadge[lang]}
                  </p>
                </div>

                <p className="text-[11px] text-stone-200 leading-tight mb-0">
                  {TRANSLATIONS.tools.freightForm.disclaimer[lang]}
                </p>
              </div>

              <div className="relative z-10 space-y-3">
                <button
                  type="button"
                  onClick={() =>
                    onTransferToQuote(
                      includeInspection ? 'inspection' : 'freight',
                      buildFreightSummary()
                    )
                  }
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#9A6E3A] hover:bg-[#B4844A] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                >
                  <ArrowDownRight className="w-4 h-4" />
                  <span>{TRANSLATIONS.tools.freightForm.transferBtn[lang]}</span>
                </button>

                <a
                  href={whatsappFreightHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white border border-white/25 hover:bg-white/10 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>{TRANSLATIONS.tools.freightForm.whatsappBtn[lang]}</span>
                </a>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'oem' && (
          <div className="bg-[#F8F7F4] border border-stone-200 rounded-xl p-6 sm:p-8">
            <p className="text-sm text-[#4B5563] max-w-2xl mb-6">
              {TRANSLATIONS.tools.oemForm.subtitle[lang]}
            </p>

            <div className="space-y-4 mb-6">
              {oemRows.map((row) => (
                <div
                  key={row.id}
                  className="bg-white border border-stone-200 rounded-lg p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 items-end"
                >
                  <div className="lg:col-span-3">
                    <label className="block text-xs font-semibold text-[#121B22] mb-1.5">
                      {TRANSLATIONS.tools.oemForm.partNumber[lang]}
                    </label>
                    <input
                      type="text"
                      value={row.oemNumber}
                      onChange={(e) =>
                        handleUpdateOemRow(row.id, 'oemNumber', e.target.value)
                      }
                      placeholder="e.g. 04E115561H"
                      className="w-full h-10 px-3 bg-[#F8F7F4] border border-stone-300 rounded-md text-sm font-mono-tabular text-[#121B22] focus:outline-none focus:border-[#9A6E3A]"
                    />
                  </div>

                  <div className="lg:col-span-3">
                    <label className="block text-xs font-semibold text-[#121B22] mb-1.5">
                      {TRANSLATIONS.tools.oemForm.vehicle[lang]}
                    </label>
                    <input
                      type="text"
                      value={row.vehicleOrMachine}
                      onChange={(e) =>
                        handleUpdateOemRow(row.id, 'vehicleOrMachine', e.target.value)
                      }
                      placeholder="e.g. Renault Master / Caterpillar"
                      className="w-full h-10 px-3 bg-[#F8F7F4] border border-stone-300 rounded-md text-sm text-[#121B22] focus:outline-none focus:border-[#9A6E3A]"
                    />
                  </div>

                  <div className="lg:col-span-2">
                    <label className="block text-xs font-semibold text-[#121B22] mb-1.5">
                      {TRANSLATIONS.tools.oemForm.category[lang]}
                    </label>
                    <select
                      value={row.category}
                      onChange={(e) =>
                        handleUpdateOemRow(
                          row.id,
                          'category',
                          e.target.value as OemSystemCategory
                        )
                      }
                      className="w-full h-10 px-2.5 bg-[#F8F7F4] border border-stone-300 rounded-md text-xs text-[#121B22] focus:outline-none focus:border-[#9A6E3A]"
                    >
                      {Object.entries(TRANSLATIONS.tools.oemForm.categories).map(
                        ([key, label]) => (
                          <option key={key} value={key}>
                            {label[lang]}
                          </option>
                        )
                      )}
                    </select>
                  </div>

                  <div className="lg:col-span-2">
                    <label className="block text-xs font-semibold text-[#121B22] mb-1.5">
                      {TRANSLATIONS.tools.oemForm.grade[lang]}
                    </label>
                    <select
                      value={row.grade}
                      onChange={(e) =>
                        handleUpdateOemRow(row.id, 'grade', e.target.value as OemGrade)
                      }
                      className="w-full h-10 px-2.5 bg-[#F8F7F4] border border-stone-300 rounded-md text-xs text-[#121B22] focus:outline-none focus:border-[#9A6E3A]"
                    >
                      {Object.entries(TRANSLATIONS.tools.oemForm.grades).map(
                        ([key, label]) => (
                          <option key={key} value={key}>
                            {label[lang]}
                          </option>
                        )
                      )}
                    </select>
                  </div>

                  <div className="lg:col-span-1">
                    <label className="block text-xs font-semibold text-[#121B22] mb-1.5">
                      {TRANSLATIONS.tools.oemForm.qty[lang]}
                    </label>
                    <input
                      type="number"
                      min={1}
                      value={row.quantity}
                      onChange={(e) =>
                        handleUpdateOemRow(
                          row.id,
                          'quantity',
                          Math.max(1, Number(e.target.value) || 1)
                        )
                      }
                      className="w-full h-10 px-2.5 bg-[#F8F7F4] border border-stone-300 rounded-md text-sm font-mono-tabular text-[#121B22] focus:outline-none focus:border-[#9A6E3A]"
                    />
                  </div>

                  <div className="lg:col-span-1 flex justify-end">
                    <button
                      type="button"
                      onClick={() => handleRemoveOemRow(row.id)}
                      disabled={oemRows.length === 1}
                      aria-label="Remove part row"
                      className="h-10 w-10 inline-flex items-center justify-center rounded-md border border-stone-200 text-stone-500 hover:text-red-700 hover:border-red-200 disabled:opacity-35 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {oemError && (
              <p role="alert" className="text-sm font-medium text-red-700 mb-4">
                {oemError}
              </p>
            )}

            <div className="flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={handleAddOemRow}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#121B22] bg-white border border-stone-300 hover:border-[#9A6E3A] rounded-lg transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>{TRANSLATIONS.tools.oemForm.addRow[lang]}</span>
              </button>

              <button
                type="button"
                onClick={handleSubmitOemList}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#9A6E3A] hover:bg-[#7D572B] rounded-lg transition-colors cursor-pointer"
              >
                <ArrowDownRight className="w-4 h-4" />
                <span>{TRANSLATIONS.tools.oemForm.transferBtn[lang]}</span>
              </button>
            </div>
          </div>
        )}

        {activeTab === 'catalog' && (
          <div>
            <div className="flex items-center gap-2 mb-6">
              {(['all', 'footwear', 'apparel'] as const).map((filterKey) => {
                const filterLabels = {
                  all: TRANSLATIONS.tools.catalogView.filterAll[lang],
                  footwear: TRANSLATIONS.tools.catalogView.filterFootwear[lang],
                  apparel: TRANSLATIONS.tools.catalogView.filterApparel[lang],
                };
                return (
                  <button
                    key={filterKey}
                    type="button"
                    onClick={() => setCatalogFilter(filterKey)}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                      catalogFilter === filterKey
                        ? 'bg-[#121B22] text-white'
                        : 'bg-stone-100 text-[#4B5563] hover:text-[#121B22]'
                    }`}
                  >
                    {filterLabels[filterKey]}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {filteredCatalog.map((item) => (
                <article
                  key={item.id}
                  className="bg-[#F8F7F4] border border-stone-200 rounded-xl overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="aspect-[4/3] bg-stone-200 overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.name[lang]}
                        referrerPolicy="no-referrer"
                        className={`w-full h-full object-cover ${
                          item.id === 'eu-seasonal-apparel'
                            ? 'object-[center_62%]'
                            : item.id === 'eu-leather-footwear'
                              ? 'object-[center_60%]'
                              : 'object-center'
                        }`}
                      />
                    </div>

                    <div className="p-6">
                      <p className="text-xs text-[#9A6E3A] font-semibold mb-1.5">
                        {item.originLabel[lang]} · {item.incoterms}
                      </p>
                      <h3 className="font-display text-lg font-bold text-[#121B22] mb-2">
                        {item.name[lang]}
                      </h3>
                      <p className="text-sm text-[#4B5563] leading-relaxed mb-5">
                        {item.description[lang]}
                      </p>

                      <dl className="space-y-2 text-xs border-t border-stone-200 pt-4 text-[#2C353D]">
                        <div className="flex justify-between gap-2">
                          <dt className="text-stone-500">
                            {TRANSLATIONS.tools.catalogView.moq[lang]}
                          </dt>
                          <dd className="font-mono-tabular font-semibold">{item.moq[lang]}</dd>
                        </div>
                        <div className="flex justify-between gap-2">
                          <dt className="text-stone-500">
                            {TRANSLATIONS.tools.catalogView.sizes[lang]}
                          </dt>
                          <dd className="font-mono-tabular font-semibold">
                            {item.sizeRange[lang]}
                          </dd>
                        </div>
                        <div className="flex justify-between gap-2">
                          <dt className="text-stone-500">
                            {TRANSLATIONS.tools.catalogView.packaging[lang]}
                          </dt>
                          <dd className="font-medium">{item.packaging[lang]}</dd>
                        </div>
                      </dl>
                    </div>
                  </div>

                  <div className="px-6 pb-6">
                    <button
                      type="button"
                      onClick={() => {
                        const lotSummary =
                          lang === 'ar'
                            ? `طلب تسعيرة صنف جملة:\nالصنف: ${item.name.ar}\nالمصدر: ${item.originLabel.ar}\nالحد الأدنى: ${item.moq.ar}\nالمقاسات: ${item.sizeRange.ar}\nشروط الشحن: ${item.incoterms}`
                            : lang === 'fr'
                              ? `Demande de devis lot gros :\nArticle : ${item.name.fr}\nOrigine : ${item.originLabel.fr}\nQMC : ${item.moq.fr}\nTailles : ${item.sizeRange.fr}\nIncoterms : ${item.incoterms}`
                              : `Wholesale Lot Quote Request:\nItem: ${item.name.en}\nOrigin: ${item.originLabel.en}\nMOQ: ${item.moq.en}\nSize Run: ${item.sizeRange.en}\nIncoterms: ${item.incoterms}`;
                        onTransferToQuote('apparel', lotSummary);
                      }}
                      className="w-full py-2.5 px-4 text-xs font-semibold text-white bg-[#121B22] hover:bg-[#9A6E3A] rounded-lg transition-colors cursor-pointer"
                    >
                      {TRANSLATIONS.tools.catalogView.requestLot[lang]}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
