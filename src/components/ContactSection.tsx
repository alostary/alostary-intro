import { ArrowRight, Mail, MapPin, MessageCircle, Instagram } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

function isConfiguredValue(value: string): boolean {
  return Boolean(value && !value.startsWith('[INSERT'));
}

export function ContactSection() {
  const { email, whatsapp, instagramLabel, instagramUrl, location } = siteConfig.contact;
  const hasEmail = isConfiguredValue(email);
  const hasWhatsapp = isConfiguredValue(whatsapp);
  const hasInstagram = Boolean(instagramUrl) || isConfiguredValue(instagramLabel);

  return (
    <section
      id="contact"
      className="border-b border-[#F0DFD0] bg-white py-20 sm:py-24"
      aria-labelledby="contact-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-[13px] font-medium text-[#8F4E00]">Contact</p>
            <h2
              id="contact-heading"
              className="mt-3 font-editorial text-[clamp(1.9rem,3vw,2.5rem)] font-normal leading-[1.18] text-[#020120]"
            >
              Have questions before applying?
            </h2>
            <p className="mt-4 max-w-[44ch] text-[15px] leading-[1.7] text-[#554336]">
              Reach out to discuss your products, ask about the pre-launch timeline, or start
              a conversation about becoming an early creator in Bikaner.
            </p>
            <div className="mt-7">
              <a
                href="#apply"
                className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap border-b-2 border-[#FF8812] pb-1 text-[15px] font-semibold text-[#020120] transition-colors hover:border-[#D96700] hover:text-[#8F4E00]"
              >
                Go to Creator Application
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <dl className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div className="border border-[#F0DFD0] bg-[#FFF7EF] p-6">
                <dt className="flex items-center gap-2 text-[13px] font-medium text-[#8F4E00]">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Official Email
                </dt>
                <dd className="mt-3 break-words">
                  {hasEmail ? (
                    <a
                      href={`mailto:${email}`}
                      className="text-[15px] font-medium text-[#020120] underline decoration-[#F0DFD0] underline-offset-4 hover:decoration-[#D96700]"
                    >
                      {email}
                    </a>
                  ) : (
                    <span className="font-mono text-[13px] text-[#554336]">{email}</span>
                  )}
                </dd>
              </div>

              <div className="border border-[#F0DFD0] bg-[#FFF7EF] p-6">
                <dt className="flex items-center gap-2 text-[13px] font-medium text-[#8F4E00]">
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp
                </dt>
                <dd className="mt-3 break-words">
                  {hasWhatsapp ? (
                    <a
                      href={`https://wa.me/${whatsapp.replace(/\D/g, '')}`}
                      className="text-[15px] font-medium text-[#020120] underline decoration-[#F0DFD0] underline-offset-4 hover:decoration-[#D96700]"
                    >
                      {whatsapp}
                    </a>
                  ) : (
                    <span className="font-mono text-[13px] text-[#554336]">{whatsapp}</span>
                  )}
                </dd>
              </div>

              <div className="border border-[#F0DFD0] bg-[#FFF7EF] p-6">
                <dt className="flex items-center gap-2 text-[13px] font-medium text-[#8F4E00]">
                  <Instagram className="h-4 w-4" aria-hidden="true" />
                  Instagram
                </dt>
                <dd className="mt-3 break-words">
                  {hasInstagram && instagramUrl ? (
                    <a
                      href={instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[15px] font-medium text-[#020120] underline decoration-[#F0DFD0] underline-offset-4 hover:decoration-[#D96700]"
                    >
                      {instagramLabel}
                    </a>
                  ) : (
                    <span className="font-mono text-[13px] text-[#554336]">
                      {instagramLabel}
                    </span>
                  )}
                </dd>
              </div>

              <div className="border border-[#F0DFD0] bg-[#FFF7EF] p-6">
                <dt className="flex items-center gap-2 text-[13px] font-medium text-[#8F4E00]">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  Location
                </dt>
                <dd className="mt-3 text-[15px] font-medium text-[#020120]">{location}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
