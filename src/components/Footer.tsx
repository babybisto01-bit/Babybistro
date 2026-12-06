import { Clock, Instagram, Mail, MapPin, MessageCircle, Phone, Youtube } from 'lucide-react';
import { buildWhatsAppUrl, SITE_CONFIG } from '../data/siteConfig';
import { ActiveView } from './Header';

interface FooterProps {
  onNavigate: (view: ActiveView, sectionId?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const whatsAppUrl = buildWhatsAppUrl(
    `Hi ${SITE_CONFIG.brandName}! I would like to know more / place an order.`
  );

  return (
    <footer className="bg-[#432719] text-[#FFF4E8] mt-12 pb-20 md:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home', 'top');
              }}
              className="font-display font-extrabold text-2xl text-[#FFFCF8] inline-block mb-3"
            >
              Baby <span className="text-[#F47B35]">Bistro</span>
            </a>
            <p className="font-display font-semibold text-base text-[#F47B35] mb-2">
              {SITE_CONFIG.tagline}
            </p>
            <p className="text-sm text-[#FFF4E8]/80 leading-relaxed max-w-sm mb-5">
              {SITE_CONFIG.subTagline} Serving freshly cooked comfort food from our cloud kitchen in{' '}
              {SITE_CONFIG.city}.
            </p>

            <div className="flex items-center gap-3">
              <a
                href={SITE_CONFIG.social.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Baby Bistro on Instagram"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/10 text-xs font-semibold text-[#FFFCF8] hover:bg-[#F47B35] hover:text-[#292522] transition-colors"
              >
                <Instagram className="w-4 h-4" aria-hidden="true" />
                <span>Instagram</span>
              </a>
              <a
                href={SITE_CONFIG.social.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Baby Bistro on YouTube"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/10 text-xs font-semibold text-[#FFFCF8] hover:bg-[#F47B35] hover:text-[#292522] transition-colors"
              >
                <Youtube className="w-4 h-4" aria-hidden="true" />
                <span>YouTube</span>
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-3">
            <h3 className="font-display font-bold text-sm uppercase tracking-wider text-[#F47B35] mb-4">
              Quick Navigation
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FFF4E8]/85">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'top')}
                  className="hover:text-[#F47B35] transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('menu')}
                  className="hover:text-[#F47B35] transition-colors cursor-pointer"
                >
                  Our Menu
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'about')}
                  className="hover:text-[#F47B35] transition-colors cursor-pointer"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'contact')}
                  className="hover:text-[#F47B35] transition-colors cursor-pointer"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Contact & WhatsApp Ordering */}
          <div className="md:col-span-4">
            <h3 className="font-display font-bold text-sm uppercase tracking-wider text-[#F47B35] mb-4">
              Contact & Location
            </h3>
            <ul className="space-y-3 text-sm text-[#FFF4E8]/85 mb-5">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#F47B35] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{SITE_CONFIG.addressDisplay}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#F47B35] shrink-0" aria-hidden="true" />
                <a
                  href={`tel:+${SITE_CONFIG.whatsappDigits}`}
                  className="tabular-nums hover:text-[#F47B35] transition-colors"
                >
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#F47B35] shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${SITE_CONFIG.emailDisplay}`}
                  className="truncate hover:text-[#F47B35] transition-colors"
                >
                  {SITE_CONFIG.emailDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#F47B35] shrink-0" aria-hidden="true" />
                <span>{SITE_CONFIG.businessHours}</span>
              </li>
            </ul>

            <a
              href={whatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-[#F47B35] text-[#292522] font-bold text-sm hover:bg-[#e56b24] transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Order via WhatsApp</span>
            </a>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#FFF4E8]/65">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.brandName} · {SITE_CONFIG.city}, India
          </p>
          <p>Freshly prepared cloud kitchen orders · Kanker Khera, Meerut</p>
        </div>
      </div>
    </footer>
  );
}
