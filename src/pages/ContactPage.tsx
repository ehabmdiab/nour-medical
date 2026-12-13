import React, { useState } from 'react';
import { Phone, Mail, MapPin, Printer, Smartphone } from 'lucide-react';
import { COMPANY_CONTACT } from '../data/companyData';
import { useLanguage } from '../i18n';

export const ContactPage: React.FC = () => {
  const { t } = useLanguage();

  const productOptions = [
    { value: 'Radiology Devices', label: t('contact.optRadiology') },
    { value: 'Medical Equipment', label: t('contact.optEquipment') },
    { value: 'Central Sterilization Equipment', label: t('contact.optSterilization') },
    { value: 'Consumables & Spare Parts', label: t('contact.optConsumables') },
    { value: 'Maintenance & Technical Support', label: t('contact.optMaintenance') },
    { value: 'Annual Maintenance Contract', label: t('contact.optAmc') },
    { value: 'Other', label: t('contact.optOther') },
  ];

  const [formData, setFormData] = useState({
    name: '',
    organization: '',
    email: '',
    phone: '',
    interest: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ): void => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError('');

    try {
      const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
      if (!accessKey) throw new Error(t('contact.formConfigError'));

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `Website inquiry: ${formData.interest}`,
          name: formData.name,
          organization: formData.organization,
          email: formData.email,
          phone: formData.phone,
          interest: formData.interest,
          message: formData.message,
        }),
      });
      const result: { success?: boolean } = await response.json();
      if (!response.ok || !result.success) throw new Error(t('contact.formError'));
      setSubmitted(true);
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : t('contact.formError'));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {/* Page Header */}
      <section className="bg-gradient-to-b from-white to-warm-white bg-[image:var(--bg-hero-light)] hero-section-pad pb-14 md:pb-16 relative overflow-hidden border-b border-gray-light">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(10,22,40,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(10,22,40,0.03)_1px,transparent_1px)] bg-[size:60px_60px] pointer-events-none" />
        <div className="absolute -right-[6%] -top-[18%] w-[680px] h-[680px] rounded-full bg-[radial-gradient(circle,rgba(249,115,22,0.035)_0%,rgba(251,146,60,0.015)_42%,transparent_72%)] pointer-events-none" />

        <div className="container relative z-10">
          <div className="section-label">
            {t('contact.heroBadge')}
          </div>
          <h1 className="font-heading text-[clamp(2.25rem,3.6vw,3.375rem)] font-bold text-navy tracking-tight leading-[1.16] max-w-[1040px] mb-6">
            {t('contact.title')}
          </h1>
          <p className="font-body text-base md:text-lg leading-[1.7] text-navy max-w-[860px]">
            {t('contact.subtitle')}
          </p>
        </div>
      </section>

      {/* Contact Layout */}
      <section className="py-[var(--section-gap)] bg-white">
        <div className="container">
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] gap-12 lg:gap-24 items-start">
            {/* Contact Details Column */}
            <div className="min-w-0">
              <div className="section-label mb-10">{t('contact.detailsLabel')}</div>

              <div className="flex flex-col gap-8">
                <div>
                  <div className="font-mono text-sm tracking-widest uppercase text-navy font-bold mb-2.5">
                    {t('contact.headOffice')}
                  </div>
                  <div className="flex gap-3 items-start">
                    <MapPin size={18} className="text-orange-accent shrink-0 mt-1" />
                    <span className="font-body text-base text-navy leading-relaxed">
                      {t('contact.address')}
                    </span>
                  </div>
                </div>

                <div>
                  <div className="font-mono text-sm tracking-widest uppercase text-navy font-bold mb-2.5">
                    {t('contact.telephone')}
                  </div>
                  {COMPANY_CONTACT.phone.map((ph) => (
                    <div key={ph} className="flex gap-3 items-center mb-1.5">
                      <Phone size={16} className="text-orange-accent shrink-0" />
                      <a
                        href={`tel:${ph.replace(/\s/g, '')}`}
                        className="hover-underline font-body text-base text-navy no-underline"
                      >
                        {ph}
                      </a>
                    </div>
                  ))}
                </div>

                <div>
                  <div className="font-mono text-sm tracking-widest uppercase text-navy font-bold mb-2.5">
                    {t('contact.mobile')}
                  </div>
                  {COMPANY_CONTACT.mobile.map((m) => (
                    <div key={m} className="flex gap-3 items-center mb-1.5">
                      <Smartphone size={16} className="text-orange-accent shrink-0" />
                      <a
                        href={`tel:${m.replace(/\s/g, '')}`}
                        className="hover-underline font-body text-base text-navy no-underline"
                      >
                        {m}
                      </a>
                    </div>
                  ))}
                </div>

                <div>
                  <div className="font-mono text-sm tracking-widest uppercase text-navy font-bold mb-2.5">
                    {t('contact.fax')}
                  </div>
                  <div className="flex gap-3 items-center">
                    <Printer size={16} className="text-orange-accent shrink-0" />
                    <span className="font-body text-base text-navy">
                      {COMPANY_CONTACT.fax}
                    </span>
                  </div>
                </div>

                <div>
                  <div className="font-mono text-sm tracking-widest uppercase text-navy font-bold mb-2.5">
                    {t('contact.email')}
                  </div>
                  <div className="flex gap-3 items-center">
                    <Mail size={16} className="text-orange-accent shrink-0" />
                    <a
                      href={`mailto:${COMPANY_CONTACT.email}`}
                      className="hover-underline font-body text-base text-navy no-underline break-all"
                    >
                      {COMPANY_CONTACT.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form Column */}
            <div className="min-w-0">
              <div className="section-label mb-10">{t('contact.formTitle')}</div>

              {submitted ? (
                <div className="p-12 px-10 border border-gray-light rounded text-center">
                  <div className="w-12 h-12 rounded-full bg-orange-subtle flex items-center justify-center mx-auto mb-5 text-orange-accent text-2xl font-bold">
                    ✓
                  </div>
                  <h3 className="font-heading text-2xl font-bold text-navy mb-3">
                    {t('contact.successTitle')}
                  </h3>
                  <p className="font-body text-base text-navy leading-relaxed">
                    {t('contact.successMessage')}
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-6"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-name" className="form-label">
                        {t('contact.formName')} <span className="text-blue-medical">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        name="name"
                        className="form-input"
                        placeholder={t('contact.formNamePlaceholder')}
                        value={formData.name}
                        onChange={handleChange}
                        required
                        autoComplete="name"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-org" className="form-label">
                        {t('contact.formOrg')} <span className="text-blue-medical">*</span>
                      </label>
                      <input
                        id="contact-org"
                        type="text"
                        name="organization"
                        className="form-input"
                        placeholder={t('contact.formOrgPlaceholder')}
                        value={formData.organization}
                        onChange={handleChange}
                        required
                        autoComplete="organization"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-email" className="form-label">
                        {t('contact.formEmail')} <span className="text-blue-medical">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        name="email"
                        className="form-input"
                        placeholder={t('contact.formEmailPlaceholder')}
                        value={formData.email}
                        onChange={handleChange}
                        required
                        autoComplete="email"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-phone" className="form-label">
                        {t('contact.formPhone')} <span className="text-blue-medical">*</span>
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        name="phone"
                        className="form-input"
                        placeholder={t('contact.formPhonePlaceholder')}
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        autoComplete="tel"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-interest" className="form-label">
                      {t('contact.formInterest')} <span className="text-blue-medical">*</span>
                    </label>
                    <select
                      id="contact-interest"
                      name="interest"
                      className="form-input cursor-pointer"
                      value={formData.interest}
                      onChange={handleChange}
                      required
                    >
                      <option value="">{t('contact.formInterestPlaceholder')}</option>
                      {productOptions.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />

                  <div>
                    <label htmlFor="contact-message" className="form-label">
                      {t('contact.formMessage')} <span className="text-blue-medical">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      className="form-input resize-y min-h-[140px]"
                      placeholder={t('contact.formMessagePlaceholder')}
                      rows={6}
                      value={formData.message}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  {submitError && (
                    <p role="alert" className="font-body text-sm text-red-700">{submitError}</p>
                  )}

                  <button
                    type="submit"
                    className="btn btn-primary self-start"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? t('contact.sending') : t('contact.sendInquiry')}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
