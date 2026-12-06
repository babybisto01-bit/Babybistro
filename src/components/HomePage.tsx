import {
  ArrowRight,
  Clock,
  Flame,
  HeartHandshake,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Plus,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import {
  formatPrice,
  IMAGES,
  MENU_CATEGORIES,
  MENU_ITEMS,
  MenuCategory,
  SPECIAL_OFFERS,
} from '../data/menuData';
import { buildWhatsAppUrl, SITE_CONFIG } from '../data/siteConfig';
import { FoodImage } from './FoodImage';
import { ProductCard } from './ProductCard';

interface HomePageProps {
  onExploreMenu: (category?: MenuCategory | 'All') => void;
}

const VALUE_PILLARS = [
  {
    icon: Flame,
    title: 'Freshly Prepared',
    description:
      'Every burger, bowl of Maggi, and crispy batch of fries is cooked fresh to order in our Meerut cloud kitchen.',
  },
  {
    icon: ShieldCheck,
    title: 'Quality Ingredients',
    description:
      'We pick crisp vegetables, rich dairy cheese, and clean cooking oils so every bite tastes wholesome and reliable.',
  },
  {
    icon: Sparkles,
    title: 'Great Taste',
    description:
      'Balanced spices, signature house sauces, and comforting Indian street-style flavours crafted to lift your mood.',
  },
  {
    icon: HeartHandshake,
    title: 'Friendly Service',
    description:
      'Quick WhatsApp ordering, responsive support, and neat spill-safe packaging built for effortless cravings.',
  },
];

export function HomePage({ onExploreMenu }: HomePageProps) {
  const { addItem, getItemQuantity, updateQuantity } = useCart();

  const bestsellers = MENU_ITEMS.filter((item) => item.isBestseller).slice(0, 6);

  const generalWhatsAppUrl = buildWhatsAppUrl(
    `Hi ${SITE_CONFIG.brandName}! I'd like to place an order from Meerut.`
  );

  return (
    <main>
      {/* HERO SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-12 md:pt-8 md:pb-16">
        <div className="bg-[#FFF4E8] rounded-3xl border border-[#432719]/10 p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-sm font-semibold text-[#C85310] mb-3 tracking-wide">
                {SITE_CONFIG.city} · Cloud Kitchen
              </p>

              <h1
                className="font-display font-extrabold text-[#432719] tracking-tight leading-[1.06] text-balance mb-5"
                style={{ fontSize: 'clamp(2.35rem, 4.5vw, 3.85rem)' }}
              >
                Good Food. Great Mood.
              </h1>

              <p className="text-base sm:text-lg text-[#292522]/80 leading-relaxed max-w-xl mb-8">
                {SITE_CONFIG.subTagline} Craving crispy burgers, loaded fries, steaming Maggi,
                or chilled thickshakes? Order straight from our kitchen in minutes.
              </p>

              <div className="flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onExploreMenu('All')}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-xl bg-[#F47B35] text-[#292522] font-bold text-base hover:bg-[#e56b24] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#432719] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Explore Menu</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <a
                  href={generalWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-xl border border-[#432719]/25 bg-white text-[#432719] font-semibold text-base hover:bg-[#432719] hover:text-[#FFFCF8] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#432719] whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Order on WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] lg:aspect-auto lg:h-full min-h-[260px] sm:min-h-[340px] rounded-2xl overflow-hidden bg-[#432719]/5 shadow-[0_20px_44px_-16px_rgba(67,39,25,0.22)]">
                <FoodImage
                  src={IMAGES.burgerFries}
                  alt="Gourmet crispy burger with melted cheese and golden fries from Baby Bistro"
                  label="Baby Bistro Burgers & Fries"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* POPULAR CATEGORIES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-sm font-semibold text-[#C85310] mb-1">Browse by Craving</p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#432719] text-balance">
              Popular Categories
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onExploreMenu('All')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#432719] hover:text-[#C85310] transition-colors self-start sm:self-auto whitespace-nowrap cursor-pointer"
          >
            <span>See all categories</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5">
          {MENU_CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => onExploreMenu(category.id)}
              className="group text-left bg-white rounded-2xl border border-[#432719]/10 overflow-hidden transition-transform duration-150 hover:-translate-y-0.5 hover:shadow-[0_12px_24px_-12px_rgba(67,39,25,0.16)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F47B35] cursor-pointer"
            >
              <div className="aspect-[4/3] w-full bg-[#FFF4E8] overflow-hidden">
                <FoodImage
                  src={category.image}
                  alt={category.title}
                  label={category.title}
                  className="transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-3.5">
                <h3 className="font-display font-bold text-base text-[#292522] leading-snug truncate">
                  {category.title}
                </h3>
                <p className="text-xs text-[#292522]/60 mt-0.5">{category.itemCountLabel}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* BESTSELLERS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-sm font-semibold text-[#C85310] mb-1">Most Ordered</p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#432719] text-balance">
              Kitchen Bestsellers
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onExploreMenu('All')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#432719] hover:text-[#C85310] transition-colors self-start sm:self-auto whitespace-nowrap cursor-pointer"
          >
            <span>Open full menu</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {bestsellers.map((item) => (
            <ProductCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      {/* SPECIAL OFFERS & COMBOS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="bg-[#432719] text-[#FFFCF8] rounded-3xl p-6 sm:p-10 lg:p-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-sm font-semibold text-[#F47B35] mb-1.5">
                Special Offers & Combos
              </p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#FFFCF8] text-balance">
                Meal Deals Made for Sharing
              </h2>
            </div>
            <p className="text-sm text-[#FFF4E8]/80 max-w-md leading-relaxed">
              Pair your favourite burgers, Maggi, and shakes with value-packed combo boxes. Combo
              prices remain editable placeholders until published.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SPECIAL_OFFERS.map((combo) => {
              const qty = getItemQuantity(combo.id);
              return (
                <article
                  key={combo.id}
                  className="flex flex-col bg-[#FFFCF8] text-[#292522] rounded-2xl overflow-hidden"
                >
                  <div className="aspect-[4/3] w-full bg-[#FFF4E8] overflow-hidden">
                    <FoodImage
                      src={combo.image}
                      alt={combo.name}
                      label={combo.name}
                    />
                  </div>
                  <div className="flex flex-col flex-1 p-5">
                    <p className="text-xs font-semibold text-[#C85310] mb-1">
                      {combo.offerTag || 'Special Combo'}
                    </p>
                    <h3 className="font-display font-bold text-lg text-[#432719] mb-1.5">
                      {combo.name}
                    </h3>
                    <p className="text-sm text-[#292522]/75 leading-relaxed mb-5 flex-1">
                      {combo.description}
                    </p>

                    <div className="flex items-center justify-between gap-3 pt-3 border-t border-[#432719]/10">
                      <span className="font-display font-bold text-base text-[#432719] tabular-nums">
                        {formatPrice(combo.price)}
                      </span>

                      {qty === 0 ? (
                        <button
                          type="button"
                          onClick={() => addItem(combo)}
                          className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-4 py-2 rounded-xl bg-[#F47B35] text-[#292522] font-semibold text-sm hover:bg-[#e56b24] transition-colors cursor-pointer whitespace-nowrap"
                        >
                          <Plus className="w-4 h-4" aria-hidden="true" />
                          <span>Add Combo</span>
                        </button>
                      ) : (
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => updateQuantity(combo.id, -1)}
                            className="w-9 h-9 rounded-lg bg-[#FFF4E8] text-[#432719] font-bold hover:bg-[#F47B35]/20 cursor-pointer"
                            aria-label={`Remove one ${combo.name}`}
                          >
                            -
                          </button>
                          <span className="font-semibold text-sm tabular-nums min-w-[1.25rem] text-center">
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(combo.id, 1)}
                            className="w-9 h-9 rounded-lg bg-[#432719] text-[#FFFCF8] font-bold hover:bg-[#593522] cursor-pointer"
                            aria-label={`Add one more ${combo.name}`}
                          >
                            +
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE BABY BISTRO (ABOUT US) */}
      <section
        id="about"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 scroll-mt-20"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#C85310] mb-1.5">Why Choose Baby Bistro</p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#432719] text-balance mb-4">
              Honest Comfort Food Crafted Fresh in Meerut
            </h2>
            <p className="text-base text-[#292522]/80 leading-relaxed mb-6">
              Baby Bistro is built around a simple promise: fast food should feel fresh, warm, and
              dependable. Operating as a dedicated cloud kitchen in Meerut, Uttar Pradesh, we focus
              all our energy on crisp textures, balanced sauces, and hygienic packing.
            </p>
            <div className="rounded-2xl bg-[#FFF4E8] border border-[#432719]/10 p-5 space-y-2.5 text-sm text-[#292522]/85">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C85310] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{SITE_CONFIG.addressDisplay}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#C85310] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Hours: {SITE_CONFIG.businessHours}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {VALUE_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="bg-white rounded-2xl border border-[#432719]/10 p-6"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#FFF4E8] text-[#C85310] flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display font-bold text-lg text-[#432719] mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-[#292522]/75 leading-relaxed">{pillar.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CUSTOMER REVIEWS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="mb-8">
          <p className="text-sm font-semibold text-[#C85310] mb-1">Customer Reviews</p>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#432719] text-balance">
            Voices from Food Lovers in Meerut
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SITE_CONFIG.testimonials.map((review) => (
            <blockquote
              key={review.id}
              className="flex flex-col justify-between bg-[#FFF4E8] rounded-2xl border border-[#432719]/10 p-6"
            >
              <div>
                <p className="text-xs font-medium text-[#C85310] mb-2">{review.orderedItem}</p>
                <h3 className="font-display font-bold text-lg text-[#432719] mb-2">
                  {review.headline}
                </h3>
                <p className="text-sm sm:text-base text-[#292522]/85 leading-relaxed mb-6">
                  {review.quote}
                </p>
              </div>
              <footer className="pt-4 border-t border-[#432719]/10 text-sm">
                <p className="font-display font-bold text-[#432719]">{review.customerName}</p>
                <p className="text-xs text-[#292522]/65 mt-0.5">{review.locality}</p>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section
        id="contact"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 scroll-mt-20"
      >
        <div className="bg-white rounded-3xl border border-[#432719]/10 p-6 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-xl">
            <p className="text-sm font-semibold text-[#C85310] mb-1.5">Contact & Quick Orders</p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#432719] text-balance mb-3">
              Hungry? Reach Baby Bistro Directly
            </h2>
            <p className="text-sm sm:text-base text-[#292522]/75 leading-relaxed mb-6">
              Place your order online through our menu cart or send us a direct WhatsApp message for
              party trays, college snacks, and custom meal requests in Meerut.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-[#292522]/85">
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#C85310] shrink-0" aria-hidden="true" />
                <a
                  href={`tel:+${SITE_CONFIG.whatsappDigits}`}
                  className="tabular-nums hover:text-[#C85310] transition-colors"
                >
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#C85310] shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${SITE_CONFIG.emailDisplay}`}
                  className="truncate hover:text-[#C85310] transition-colors"
                >
                  {SITE_CONFIG.emailDisplay}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-[#C85310] shrink-0" aria-hidden="true" />
                <span>{SITE_CONFIG.city}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#C85310] shrink-0" aria-hidden="true" />
                <span>{SITE_CONFIG.businessHours}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
            <a
              href={generalWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-xl bg-[#F47B35] text-[#292522] font-bold text-sm hover:bg-[#e56b24] transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={() => onExploreMenu('All')}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-xl bg-[#432719] text-[#FFFCF8] font-semibold text-sm hover:bg-[#593522] transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>Browse Full Menu</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
