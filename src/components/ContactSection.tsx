import { FormEvent, useState } from 'react';
import { CircleCheck, Clock, Mail, MapPin, X } from 'lucide-react';
import {
  SERVICE_CATEGORIES,
  SERVICE_CATEGORY_LABELS,
  TRANSLATIONS,
} from '../data/translations';
import { Language, ServiceCategory } from '../types';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ContactSectionProps {
  lang: Language;
  selectedCategory: ServiceCategory;
  onCategoryChange: (category: ServiceCategory) => void;
  attachedContext: string;
  onClearAttachedContext: () => void;
}

export function ContactSection({
  lang,
  selectedCategory,
  onCategoryChange,
  attachedContext,
  onClearAttachedContext,
}: ContactSectionProps) {
  const [fullName, setFullName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [referenceId, setReferenceId] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMsg('');

    const combinedMessage = attachedContext
      ? `${message.trim()}\n\n--- Attached Trade Desk Specs ---\n${attachedContext}`.trim()
      : message.trim();

    if (
      fullName.trim().length < 2 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
      combinedMessage.length < 5
    ) {
      setErrorMsg(TRANSLATIONS.contact.form.validationError[lang]);
      return;
    }

    setIsSubmitting(true);
    try {
      const payload = {
        fullName: fullName.trim(),
        companyName: companyName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        serviceCategory: selectedCategory,
        message: combinedMessage,
        language: lang,
        attachedContext: attachedContext || undefined,
      };

      let recordedRef: string | null = null;
      const apiRes = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (apiRes.ok) {
        const data = await apiRes.json();
        if (data.referenceId) {
          recordedRef = data.referenceId;
        }
      } else if (apiRes.status === 404 || apiRes.status === 405) {
        const generatedRef = `IKR-2026-${Math.floor(1000 + Math.random() * 9000)}`;
        const formspreeRes = await fetch('https://formspree.io/f/xpppvrzb', {
          method: 'POST',
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            referenceId: generatedRef,
            name: payload.fullName,
            company: payload.companyName,
            email: payload.email,
            phone: payload.phone,
            service: payload.serviceCategory,
            message: payload.message,
            language: payload.language,
          }),
        });
        if (formspreeRes.ok) {
          recordedRef = generatedRef;
        }
      } else {
        const errData = await apiRes.json().catch(() => ({}));
        setErrorMsg(errData.error || TRANSLATIONS.contact.form.validationError[lang]);
        return;
      }

      if (!recordedRef) {
        setErrorMsg(TRANSLATIONS.contact.form.validationError[lang]);
        return;
      }

      setReferenceId(recordedRef);
      setFullName('');
      setCompanyName('');
      setEmail('');
      setPhone('');
      setMessage('');
      onClearAttachedContext();
    } catch {
      setErrorMsg(TRANSLATIONS.contact.form.validationError[lang]);
    } finally {
      setIsSubmitting(false);
    }
  };

  const buildWhatsappQuoteHref = () => {
    const serviceLabel = SERVICE_CATEGORY_LABELS[selectedCategory][lang];
    const header =
      lang === 'ar'
        ? 'IKRAMOVA INVEST — طلب عرض سعر عبر واتساب'
        : lang === 'fr'
          ? 'IKRAMOVA INVEST — Demande de devis via WhatsApp'
          : 'IKRAMOVA INVEST — Quote Request via WhatsApp';

    const lines: string[] = [header, ''];
    lines.push(
      lang === 'ar'
        ? `الخدمة المطلوبة: ${serviceLabel}`
        : lang === 'fr'
          ? `Service demandé : ${serviceLabel}`
          : `Service: ${serviceLabel}`
    );

    if (fullName.trim()) {
      lines.push(
        lang === 'ar'
          ? `الاسم: ${fullName.trim()}`
          : lang === 'fr'
            ? `Nom : ${fullName.trim()}`
            : `Name: ${fullName.trim()}`
      );
    }
    if (companyName.trim()) {
      lines.push(
        lang === 'ar'
          ? `الشركة: ${companyName.trim()}`
          : lang === 'fr'
            ? `Entreprise : ${companyName.trim()}`
            : `Company: ${companyName.trim()}`
      );
    }
    if (email.trim()) {
      lines.push(
        lang === 'ar'
          ? `البريد: ${email.trim()}`
          : lang === 'fr'
            ? `Email : ${email.trim()}`
            : `Email: ${email.trim()}`
      );
    }
    if (phone.trim()) {
      lines.push(
        lang === 'ar'
          ? `الهاتف: ${phone.trim()}`
          : lang === 'fr'
            ? `Téléphone : ${phone.trim()}`
            : `Phone: ${phone.trim()}`
      );
    }
    if (message.trim()) {
      lines.push('');
      lines.push(message.trim());
    }
    if (attachedContext) {
      lines.push('');
      lines.push(attachedContext);
    }

    return `https://wa.me/213558712714?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  return (
    <section id="contact" className="scroll-mt-24 py-16 sm:py-24 bg-white border-t border-stone-200">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold tracking-wider text-[#9A6E3A] mb-2">
            {TRANSLATIONS.contact.kicker[lang]}
          </p>
          <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#121B22]">
            {TRANSLATIONS.contact.title[lang]}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <aside className="lg:col-span-5 bg-[#F2EDE4] text-[#121B22] border border-stone-300 rounded-xl p-7 sm:p-8 flex flex-col justify-between">
            <div>
              <h3 className="font-display text-xl font-bold text-[#121B22] mb-3">
                {TRANSLATIONS.contact.deskTitle[lang]}
              </h3>
              <p className="text-sm text-[#4B5563] leading-relaxed mb-8">
                {TRANSLATIONS.contact.deskDesc[lang]}
              </p>

              <div className="space-y-6 text-sm">
                <div className="flex items-start gap-3.5">
                  <Mail className="w-5 h-5 text-[#9A6E3A] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs text-[#6B7280] mb-0.5">
                      {TRANSLATIONS.contact.emailLabel[lang]}
                    </p>
                    <a
                      href="mailto:ikramova.invest@gmail.com"
                      className="font-semibold text-[#121B22] hover:text-[#9A6E3A] transition-colors"
                    >
                      ikramova.invest@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <WhatsAppIcon className="w-5 h-5 text-[#15803D] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs text-[#6B7280] mb-0.5">
                      {TRANSLATIONS.contact.whatsappLabel[lang]}
                    </p>
                    <a
                      href="https://wa.me/213558712714"
                      target="_blank"
                      rel="noopener noreferrer"
                      dir="ltr"
                      className="font-mono-tabular font-semibold text-[#121B22] hover:text-[#9A6E3A] transition-colors inline-block"
                    >
                      (+213) 558 712 714
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-[#9A6E3A] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs text-[#6B7280] mb-0.5">
                      {TRANSLATIONS.contact.addressLabel[lang]}
                    </p>
                    <p className="font-medium text-[#2C353D] leading-relaxed">
                      {TRANSLATIONS.contact.addressValue[lang]}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="w-5 h-5 text-[#9A6E3A] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs text-[#6B7280] mb-0.5">
                      {TRANSLATIONS.contact.hoursLabel[lang]}
                    </p>
                    <p className="font-medium text-[#2C353D]">
                      {TRANSLATIONS.contact.hoursValue[lang]}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-8 mt-8 border-t border-stone-300 text-xs font-medium text-[#6B7280]">
              EXW · FOB · CFR · CIF · Algiers / Bejaia / Oran / Skikda
            </div>
          </aside>

          <div className="lg:col-span-7 bg-[#F8F7F4] border border-stone-200 rounded-xl p-7 sm:p-8 flex flex-col justify-center">
            {referenceId ? (
              <div className="bg-white border border-stone-200 rounded-xl p-8 text-center">
                <CircleCheck className="w-10 h-10 text-emerald-700 mx-auto mb-4" />
                <h3 className="font-display text-xl font-bold text-[#121B22] mb-2">
                  {TRANSLATIONS.contact.form.successTitle[lang]}
                </h3>
                <p className="text-sm text-[#4B5563] mb-3">
                  {TRANSLATIONS.contact.form.successBody[lang]}
                </p>
                <p className="font-mono-tabular text-lg font-bold text-[#9A6E3A] mb-6">
                  {referenceId}
                </p>
                <button
                  type="button"
                  onClick={() => setReferenceId(null)}
                  className="px-5 py-2.5 text-sm font-semibold text-white bg-[#121B22] hover:bg-[#9A6E3A] rounded-lg transition-colors cursor-pointer"
                >
                  {TRANSLATIONS.contact.form.newRequest[lang]}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                {attachedContext && (
                  <div className="bg-white border border-[#9A6E3A]/60 ring-2 ring-[#9A6E3A]/15 rounded-lg p-4 shadow-xs">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-xs font-semibold text-[#9A6E3A]">
                        {TRANSLATIONS.contact.form.attachedBanner[lang]}
                      </span>
                      <button
                        type="button"
                        onClick={onClearAttachedContext}
                        className="inline-flex items-center gap-1 text-xs font-medium text-stone-500 hover:text-[#121B22] cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                        <span>{TRANSLATIONS.contact.form.clearAttached[lang]}</span>
                      </button>
                    </div>
                    <pre className="text-xs font-mono-tabular text-[#2C353D] whitespace-pre-wrap leading-relaxed">
                      {attachedContext}
                    </pre>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="q-name"
                      className="block text-xs font-semibold text-[#121B22] mb-1.5"
                    >
                      {TRANSLATIONS.contact.form.name[lang]} *
                    </label>
                    <input
                      id="q-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full h-11 px-3.5 bg-white border border-stone-300 rounded-lg text-sm text-[#121B22] focus:outline-none focus:border-[#9A6E3A]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="q-company"
                      className="block text-xs font-semibold text-[#121B22] mb-1.5"
                    >
                      {TRANSLATIONS.contact.form.company[lang]}
                    </label>
                    <input
                      id="q-company"
                      type="text"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      className="w-full h-11 px-3.5 bg-white border border-stone-300 rounded-lg text-sm text-[#121B22] focus:outline-none focus:border-[#9A6E3A]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="q-email"
                      className="block text-xs font-semibold text-[#121B22] mb-1.5"
                    >
                      {TRANSLATIONS.contact.form.email[lang]} *
                    </label>
                    <input
                      id="q-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full h-11 px-3.5 bg-white border border-stone-300 rounded-lg text-sm text-[#121B22] focus:outline-none focus:border-[#9A6E3A]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="q-phone"
                      className="block text-xs font-semibold text-[#121B22] mb-1.5"
                    >
                      {TRANSLATIONS.contact.form.phone[lang]}
                    </label>
                    <input
                      id="q-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full h-11 px-3.5 bg-white border border-stone-300 rounded-lg text-sm font-mono-tabular text-[#121B22] focus:outline-none focus:border-[#9A6E3A]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="q-service"
                    className="block text-xs font-semibold text-[#121B22] mb-1.5"
                  >
                    {TRANSLATIONS.contact.form.service[lang]}
                  </label>
                  <select
                    id="q-service"
                    value={selectedCategory}
                    onChange={(e) => onCategoryChange(e.target.value as ServiceCategory)}
                    className="w-full h-11 px-3.5 bg-white border border-stone-300 rounded-lg text-sm text-[#121B22] focus:outline-none focus:border-[#9A6E3A]"
                  >
                    {SERVICE_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {SERVICE_CATEGORY_LABELS[cat][lang]}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="q-message"
                    className="block text-xs font-semibold text-[#121B22] mb-1.5"
                  >
                    {TRANSLATIONS.contact.form.message[lang]} {!attachedContext && '*'}
                  </label>
                  <textarea
                    id="q-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full p-3.5 bg-white border border-stone-300 rounded-lg text-sm text-[#121B22] focus:outline-none focus:border-[#9A6E3A]"
                  />
                </div>

                {errorMsg && (
                  <p role="alert" className="text-sm font-medium text-red-700">
                    {errorMsg}
                  </p>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 px-5 text-sm font-semibold text-white bg-[#9A6E3A] hover:bg-[#7D572B] disabled:opacity-60 rounded-lg transition-colors cursor-pointer"
                  >
                    {isSubmitting
                      ? TRANSLATIONS.contact.form.submitting[lang]
                      : TRANSLATIONS.contact.form.submit[lang]}
                  </button>

                  <a
                    href={buildWhatsappQuoteHref()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 text-sm font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-lg transition-colors"
                  >
                    <WhatsAppIcon className="w-4 h-4 shrink-0" />
                    <span>{TRANSLATIONS.contact.form.sendWhatsapp[lang]}</span>
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
