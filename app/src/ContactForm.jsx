import { useState } from 'react';

const inputClasses =
  'w-full rounded-xl border border-stone-300 bg-white/90 px-4 py-3 text-stone-900 placeholder:text-stone-400 text-sm shadow-xs transition duration-200 outline-none focus:border-amber-700 focus:bg-white focus:ring-3 focus:ring-amber-700/15';

export default function ContactForm() {
  const [state, setState] = useState('idle');

  async function submit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    setState('sending');

    try {
      const formData = new FormData(form);
      const data = Object.fromEntries(formData);

      // Honeypot check
      if (data.website) {
        setState('sent');
        form.reset();
        return;
      }

      const body = {
        project_code: import.meta.env.VITE_PROJECT_CODE,
        ...data,
      };

      // Relatif api/lead (CLAUDE.md kurali) ve /api/lead yedegi
      let res = await fetch('api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      }).catch(() => null);

      if (!res || !res.ok) {
        res = await fetch('/api/lead', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(body),
        });
      }

      if (!res.ok) {
        throw new Error(String(res.status));
      }

      form.reset();
      setState('sent');
    } catch {
      setState('error');
    }
  }

  return (
    <div className="rounded-3xl border border-stone-200/90 bg-stone-50/90 p-6 sm:p-8 shadow-sm backdrop-blur-xs">
      <div className="mb-6">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-900">
          <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
            <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
          </svg>
          Mesaj İletin
        </span>
        <h3 className="mt-2 text-2xl font-serif font-bold text-stone-900">Bize Ulaşın</h3>
        <p className="mt-1 text-sm text-stone-600">
          Öneri, çekirdek talebi veya konsept hakkında merak ettikleriniz için yazın; en kısa sürede yanıtlayalım.
        </p>
      </div>

      <form onSubmit={submit} className="space-y-4">
        <div>
          <label htmlFor="contact-name" className="block text-xs font-semibold uppercase tracking-wider text-stone-700 mb-1.5">
            Adınız Soyadınız <span className="text-amber-800">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            required
            maxLength={120}
            autoComplete="name"
            placeholder="Örn: Deniz Yılmaz"
            className={inputClasses}
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-email" className="block text-xs font-semibold uppercase tracking-wider text-stone-700 mb-1.5">
              E-posta Adresi <span className="text-amber-800">*</span>
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              maxLength={200}
              autoComplete="email"
              placeholder="deniz@ornek.com"
              className={inputClasses}
            />
          </div>

          <div>
            <label htmlFor="contact-phone" className="block text-xs font-semibold uppercase tracking-wider text-stone-700 mb-1.5">
              Telefon <span className="text-xs font-normal text-stone-500">(İsteğe bağlı)</span>
            </label>
            <input
              id="contact-phone"
              name="phone"
              type="tel"
              maxLength={40}
              autoComplete="tel"
              placeholder="05xx xxx xx xx"
              className={inputClasses}
            />
          </div>
        </div>

        <div>
          <label htmlFor="contact-topic" className="block text-xs font-semibold uppercase tracking-wider text-stone-700 mb-1.5">
            Konu
          </label>
          <select id="contact-topic" name="subject" defaultValue="Genel Bilgi" className={inputClasses}>
            <option value="Genel Bilgi">Genel Bilgi / Merak Ettikleriniz</option>
            <option value="Çekirdek Siparişi">Taze Kavrum Çekirdek Siparişi</option>
            <option value="Masa & Çalışma">Grup Çalışması / Masa Durumu</option>
            <option value="Geri Bildirim">Konsept Geri Bildirimi</option>
          </select>
        </div>

        <div>
          <label htmlFor="contact-message" className="block text-xs font-semibold uppercase tracking-wider text-stone-700 mb-1.5">
            Mesajınız <span className="text-amber-800">*</span>
          </label>
          <textarea
            id="contact-message"
            name="message"
            required
            rows={4}
            maxLength={4000}
            placeholder="Kahveleriniz, etkinlikler veya konsept hakkında mesajınızı buraya yazabilirsiniz..."
            className={inputClasses}
          />
        </div>

        {/* Spam Honeypot */}
        <input
          name="website"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="absolute -left-[9999px] opacity-0"
        />

        <button
          type="submit"
          disabled={state === 'sending'}
          className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-stone-900 px-6 py-3.5 text-sm font-semibold text-stone-100 transition duration-200 hover:bg-amber-900 focus:outline-none focus:ring-3 focus:ring-amber-700/30 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60 shadow-sm"
        >
          {state === 'sending' ? (
            <>
              <svg className="h-4 w-4 animate-spin text-white" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
              </svg>
              Gönderiliyor…
            </>
          ) : (
            <>
              <span>Mesajı Gönder</span>
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="22" y1="2" x2="11" y2="13" />
                <polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>
            </>
          )}
        </button>

        <div role="status" aria-live="polite" className="min-h-[2.5rem] pt-1">
          {state === 'sent' && (
            <div className="flex items-center gap-2 rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
              <svg className="h-5 w-5 shrink-0 text-emerald-700" viewBox="0 0 24 24" fill="currentColor">
                <path fillRule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm13.36-1.814a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.74-5.25z" clipRule="evenodd" />
              </svg>
              <span>Mesajınız başarıyla iletildi. İlginiz için teşekkür ederiz!</span>
            </div>
          )}
          {state === 'error' && (
            <div className="flex items-center gap-2 rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-900">
              <svg className="h-5 w-5 shrink-0 text-red-700" viewBox="0 0 24 24" fill="currentColor">
                <path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zm-1.75 6a.75.75 0 011.5 0v5.5a.75.75 0 01-1.5 0v-5.5zm1.75 8.5a1 1 0 10-2 0 1 1 0 002 0z" clipRule="evenodd" />
              </svg>
              <span>Mesajınız şu anda gönderilemedi. Lütfen kısa bir süre sonra tekrar deneyin.</span>
            </div>
          )}
        </div>
      </form>

      <p className="mt-3 text-center text-xs text-stone-500">
        * Bu bir deneme sitesidir. Gönderilen mesajlar konsept testi amacıyla sisteme kaydedilir.
      </p>
    </div>
  );
}
