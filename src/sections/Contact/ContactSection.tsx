import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Info, Mail, Send, Share2 } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { buildWhatsAppChatUrl } from '../../config/siteConfig';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';
import { ContactAddress } from '../../components/ContactAddress/ContactAddress';
import { SocialMediaLinks } from '../../components/SocialMediaLinks/SocialMediaLinks';
import { WhatsAppIcon } from '../../components/WhatsAppChatButton/WhatsAppChatButton';

export const ContactSection: React.FC = () => {
  const { lang, t } = useLanguage();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [previewSubmitted, setPreviewSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPreviewSubmitted(true);
  };

  const whatsappUrl = buildWhatsAppChatUrl(lang);

  return (
    <section id="contact" className="relative py-20 sm:py-24 lg:py-28 bg-[#F5EFDF]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t.contact.eyebrow}
          title={t.contact.title}
          subtitle={t.contact.subtitle}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Visit Address, WhatsApp Click-to-Chat & Social Media Column */}
          <motion.div
            initial={{ opacity: 0.92, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 rounded-2xl border border-[#C6A15B]/45 bg-[#281713] text-[#FCFAF5] p-6 sm:p-8 shadow-xl space-y-5"
          >
            <h3 className="font-editorial text-2xl font-semibold text-[#FCFAF5]">
              {t.contact.detailsHeading}
            </h3>

            {/* Gurukula Address Component */}
            <ContactAddress />

            {/* WhatsApp Click-to-Chat CTA (Phone number intentionally never printed visibly) */}
            <div className="rounded-xl border border-[#C6A15B]/30 bg-[#1D0F0C]/65 p-4 sm:p-5">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t.whatsappWidget.ariaLabel}
                className="w-full inline-flex items-center justify-center gap-2.5 rounded-full bg-[#C6A15B] px-5 py-3 text-sm sm:text-base font-semibold text-[#281713] hover:bg-[#DFC388] transition-colors"
              >
                <WhatsAppIcon className="h-5 w-5 shrink-0" />
                <span>{t.contact.whatsappButton}</span>
              </a>
              <p className="mt-2.5 text-xs text-[#F5EFDF]/70 text-center leading-relaxed">
                {t.contact.whatsappHint}
              </p>
            </div>

            {/* Official Email Placeholder */}
            <div className="flex items-start gap-3.5 rounded-xl border border-[#C6A15B]/25 bg-[#1D0F0C]/65 p-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#C6A15B]/15 text-[#DFC388]">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-[#C6A15B]">
                  {t.contact.emailLabel}
                </p>
                <p className="mt-1 text-xs sm:text-sm text-[#F5EFDF]/70 italic">
                  {t.contact.emailPlaceholder}
                </p>
              </div>
            </div>

            {/* Social Media Section (YouTube & Instagram shown once URLs are configured) */}
            <div className="rounded-xl border border-[#C6A15B]/25 bg-[#1D0F0C]/65 p-4 sm:p-5">
              <div className="flex items-center gap-2.5 mb-3">
                <Share2 className="h-4 w-4 text-[#C6A15B]" aria-hidden="true" />
                <p className="text-xs font-medium uppercase tracking-wider text-[#C6A15B]">
                  {t.contact.socialHeading}
                </p>
              </div>
              <SocialMediaLinks
                variant="dark"
                showLabels
                emptyFallback={
                  <p className="text-xs sm:text-sm text-[#F5EFDF]/70 italic leading-relaxed">
                    {t.contact.socialPending}
                  </p>
                }
              />
            </div>
          </motion.div>

          {/* Static Contact Form Interface */}
          <motion.div
            initial={{ opacity: 0.92, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-7 rounded-2xl border border-[#C6A15B]/40 bg-[#FCFAF5] p-6 sm:p-8 shadow-sm"
          >
            <h3 className="font-editorial text-2xl font-semibold text-[#281713] mb-3">
              {t.contact.formHeading}
            </h3>

            <div className="mb-6 flex items-start gap-3 rounded-xl border border-[#C6A15B]/45 bg-[#F5EFDF] p-4 text-xs sm:text-sm text-[#281713]">
              <Info className="h-5 w-5 shrink-0 text-[#7F5F26] mt-0.5" aria-hidden="true" />
              <p className="leading-relaxed">{t.contact.formNotice}</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs sm:text-sm font-medium text-[#281713] mb-1.5"
                  >
                    {t.contact.nameField}
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t.contact.namePlaceholder}
                    className="w-full rounded-lg border border-[#C6A15B]/50 bg-white px-4 py-2.5 text-sm text-[#292B28] focus:border-[#281713] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs sm:text-sm font-medium text-[#281713] mb-1.5"
                  >
                    {t.contact.emailField}
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t.contact.emailFieldPlaceholder}
                    className="w-full rounded-lg border border-[#C6A15B]/50 bg-white px-4 py-2.5 text-sm text-[#292B28] focus:border-[#281713] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs sm:text-sm font-medium text-[#281713] mb-1.5"
                >
                  {t.contact.subjectField}
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder={t.contact.subjectPlaceholder}
                  className="w-full rounded-lg border border-[#C6A15B]/50 bg-white px-4 py-2.5 text-sm text-[#292B28] focus:border-[#281713] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs sm:text-sm font-medium text-[#281713] mb-1.5"
                >
                  {t.contact.messageField}
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t.contact.messagePlaceholder}
                  className="w-full rounded-lg border border-[#C6A15B]/50 bg-white px-4 py-2.5 text-sm text-[#292B28] focus:border-[#281713] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#281713] px-7 py-3 text-sm sm:text-base font-medium text-[#DFC388] hover:bg-[#3A221C] transition-colors cursor-pointer"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>{t.contact.submitButton}</span>
              </button>
            </form>

            {previewSubmitted && (
              <div
                role="status"
                className="mt-5 rounded-xl border border-[#C6A15B] bg-[#F5EFDF] p-4 text-sm text-[#281713]"
              >
                <p className="font-semibold">{t.contact.previewSubmittedTitle}</p>
                <p className="mt-1 text-xs sm:text-sm text-[#545550] leading-relaxed">
                  {t.contact.previewSubmittedText}
                </p>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
