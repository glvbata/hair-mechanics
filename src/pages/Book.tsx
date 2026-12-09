import { Phone, MapPin, Clock, Star, CheckCircle } from 'lucide-react';
import { useSEO } from '../utils/useSEO';
import { trackSMSClick, trackReviewClick, trackBookOnlineClick, handleCall } from '../utils/analytics';
import BookOnline from '../components/BookOnline';
import {
  ADDRESS,
  BOOK_ONLINE_SHORT,
  BOOKING_URL,
  HOURS,
  PHONE_DISPLAY,
  PHONE_SMS,
  PHONE_TEL,
  RATING,
  SERVICES,
  SITE_URL,
  SOCIAL,
} from '../constants/business';

const smsHref = `sms:${PHONE_SMS}?body=Hi, I'd like to book a haircut at Hair Mechanics`;

const reviews = [
  { name: 'Ricky M.', text: "I've been bouncing around looking for someone who can really cut my hair and do a really good job. Glen, the owner, is absolutely amazing with what he does. He really puts a lot of effort into making sure that you like what he's doing. The place is nice, clean, and roomy!" },
  { name: 'khon meckdara', text: "Glen is a great barber, he's been cutting my hair for years. The shop is very modern and clean. I'm glad that I found a barber that can cut my type of hair." },
];

const bookFAQSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Do I need an appointment at Hair Mechanics?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: `No appointment needed. Hair Mechanics takes walk-ins 7 days a week — ${HOURS.weekday}, ${HOURS.weekend}. To skip the wait, book a time online through Booksy.`,
      },
    },
    {
      '@type': 'Question',
      name: 'Can I book online at Hair Mechanics?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: `Yes. Book online through Booksy at ${BOOK_ONLINE_SHORT} — pick a service and a time. Walk-ins are still welcome.`,
      },
    },
    {
      '@type': 'Question',
      name: 'How much does a haircut cost at Hair Mechanics?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: SERVICES.map((s) => `${s.name} $${s.price}`).join(', ') + '.',
      },
    },
    {
      '@type': 'Question',
      name: 'How long does a haircut take?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Most haircuts take 30–45 minutes. A haircut and beard trim together typically takes 45–60 minutes.',
      },
    },
    {
      '@type': 'Question',
      name: 'What payment methods does Hair Mechanics accept?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Hair Mechanics accepts all major credit and debit cards, as well as cash.',
      },
    },
    {
      '@type': 'Question',
      name: 'Does Hair Mechanics cut kids\' hair?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: `Yes. Kids cuts (12 & under) are $${SERVICES.find((s) => s.slug === 'kids-cut')?.price}. Walk-ins welcome for all ages.`,
      },
    },
    {
      '@type': 'Question',
      name: 'Does Hair Mechanics do women\'s haircuts and color?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: `Yes. Stylists Kvitoslava and Carolina do women's cuts ($${SERVICES.find((s) => s.slug === 'womens-cut')?.price}), and Carolina also does hair color — call for color pricing.`,
      },
    },
    {
      '@type': 'Question',
      name: 'Where is Hair Mechanics located?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: `Hair Mechanics is at ${ADDRESS.full}. Free parking is available out front.`,
      },
    },
  ],
};

const BookPage = () => {
  useSEO({
    title: `Book a Haircut | Hair Mechanics Barber Shop Auburn, WA | ${PHONE_DISPLAY}`,
    description: `Book online or walk in at Hair Mechanics, Auburn's top barber shop. Haircuts, fades, beard trims and color for men, women and kids. Open 7 days. ${PHONE_DISPLAY}.`,
    canonical: `${SITE_URL}/book`,
    schema: bookFAQSchema,
    schemaId: 'book-faq-schema',
  });

  return (
    <div className="min-h-screen bg-dark-800 text-white">
      {/* Sticky CTA bar */}
      <div className="fixed top-0 w-full z-50 bg-dark-900 border-b border-dark-700 px-4 py-3">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <div className="flex items-center">
            <img src="/assets/Logo.png" alt="Hair Mechanics" className="h-8 w-auto rounded-md" />
            <span className="ml-2 font-bold tracking-wider text-sm sm:text-base">HAIR MECHANICS</span>
          </div>
          <button
            onClick={handleCall}
            className="bg-gold-500 text-gray-900 px-4 py-2 rounded-md font-medium hover:bg-gold-400 transition-colors inline-flex items-center text-sm sm:text-base"
          >
            <Phone className="h-4 w-4 mr-1.5" />
            Call Now
          </button>
        </div>
      </div>

      {/* Hero */}
      <section className="relative pt-20">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: 'image-set(url("/assets/HeroImage.webp") type("image/webp"), url("/assets/HeroImage.jpg") type("image/jpeg"))' }}
        >
          <div className="absolute inset-0 bg-dark-900/85"></div>
        </div>
        <div className="relative z-10 text-center px-4 py-16 sm:py-24">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold">
            <span className="text-gold-500">Auburn's Top-Rated Barber Shop</span>
          </h1>
          <p className="mt-4 text-lg sm:text-xl text-gray-300 max-w-md mx-auto">
            Walk-ins welcome. Expert haircuts, clean fades, and beard trims — open 7 days.
          </p>
          <button
            onClick={handleCall}
            className="mt-8 bg-gold-500 text-gray-900 px-8 py-4 rounded-md font-bold text-lg hover:bg-gold-400 transition-colors inline-flex items-center"
          >
            <Phone className="h-5 w-5 mr-2" />
            Call to Book: {PHONE_DISPLAY}
          </button>
          <div className="mt-3">
            <a
              href={smsHref}
              onClick={trackSMSClick}
              className="inline-flex items-center text-gold-500 hover:text-gold-400 font-medium text-lg"
            >
              💬 Or text us to book
            </a>
          </div>
          <div className="mt-2">
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackBookOnlineClick('book_hero')}
              className="inline-flex items-center text-gold-500 hover:text-gold-400 font-medium text-lg"
            >
              📅 Or book online
            </a>
          </div>
          <div className="mt-4 flex items-center justify-center text-gray-400 text-sm space-x-4">
            <span className="flex items-center"><Clock className="h-4 w-4 mr-1" /> Open 7 days a week</span>
            <span className="flex items-center"><MapPin className="h-4 w-4 mr-1" /> Auburn, WA</span>
          </div>
        </div>
      </section>

      <BookOnline placement="book_page" />

      {/* Why Hair Mechanics - quick trust signals */}
      <section className="py-12 bg-dark-900">
        <div className="max-w-3xl mx-auto px-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
            {[
              { label: 'Years in Business', value: '5+' },
              { label: 'Happy Clients', value: '2K+' },
              { label: 'Google Rating', value: `${RATING} ★` },
              { label: 'Open 7 Days', value: '✓' },
            ].map((stat, i) => (
              <div key={i}>
                <p className="text-2xl font-bold text-gold-500">{stat.value}</p>
                <p className="text-sm text-gray-400 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services & Pricing */}
      <section className="py-12 bg-dark-800">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-center mb-8">
            <span className="text-gold-500">Services & Pricing</span>
          </h2>
          <div className="space-y-3">
            {SERVICES.map((s) => (
              <div key={s.slug} className="flex justify-between items-center bg-gray-800 px-5 py-4 rounded-lg">
                <span className="font-medium">{s.name}</span>
                <span className="text-gold-500 font-bold text-lg">${s.price}</span>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <button
              onClick={handleCall}
              className="bg-gold-500 text-gray-900 px-8 py-3 rounded-md font-medium hover:bg-gold-400 transition-colors inline-flex items-center"
            >
              <Phone className="h-5 w-5 mr-2" />
              Book Your Cut
            </button>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-12 bg-dark-900">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-center mb-8">
            <span className="text-gold-500">What Our Clients Say</span>
          </h2>
          <div className="space-y-4">
            {reviews.map((r, i) => (
              <div key={i} className="bg-gray-800 p-5 rounded-lg">
                <div className="flex mb-2">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="h-4 w-4 text-gold-500 fill-current" />
                  ))}
                </div>
                <p className="text-gray-300 mb-2">"{r.text}"</p>
                <p className="text-sm font-medium text-gray-400">— {r.name}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-6">
            <a
              href={SOCIAL.review}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold-500 hover:text-gold-400 text-sm underline"
              onClick={trackReviewClick}
            >
              See all reviews on Google
            </a>
          </div>
        </div>
      </section>

      {/* Location + Map */}
      <section className="py-12 bg-dark-800">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-center mb-8">
            <span className="text-gold-500">Find Us</span>
          </h2>
          <div className="grid sm:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div className="flex items-start">
                <MapPin className="h-5 w-5 text-gold-500 mr-3 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium">{ADDRESS.street}</p>
                  <p className="text-gray-400">{ADDRESS.city}, {ADDRESS.region} {ADDRESS.postal}</p>
                </div>
              </div>
              <div className="flex items-start">
                <Phone className="h-5 w-5 text-gold-500 mr-3 mt-0.5 flex-shrink-0" />
                <a href={`tel:${PHONE_TEL}`} className="hover:text-gold-500 transition-colors">{PHONE_DISPLAY}</a>
              </div>
              <div className="flex items-start">
                <Clock className="h-5 w-5 text-gold-500 mr-3 mt-0.5 flex-shrink-0" />
                <div>
                  <p>{HOURS.weekday}</p>
                  <p>{HOURS.weekend}</p>
                </div>
              </div>
              <div className="mt-4 space-y-2">
                <div className="flex items-center text-sm text-gray-400">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                  Walk-ins welcome
                </div>
                <div className="flex items-center text-sm text-gray-400">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                  Free parking available
                </div>
                <div className="flex items-center text-sm text-gray-400">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                  All major cards accepted
                </div>
              </div>
            </div>
            <div className="rounded-lg overflow-hidden h-64 sm:h-auto">
              <iframe
                title="Hair Mechanics Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2706.5!2d-122.2289829!3d47.3190759!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x5490597faf9a7db9%3A0x2b1b86ed4f8db0cd!2sHair%20Mechanics%20LLC!5e0!3m2!1sen!2sus!4v1"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '250px' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 bg-gold-500">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Ready for a Fresh Cut?</h2>
          <p className="text-gray-800 mb-8 text-lg">Call now or walk in — we're open 7 days a week.</p>
          <button
            onClick={handleCall}
            className="bg-gray-900 text-white px-8 py-4 rounded-md font-bold text-lg hover:bg-gray-800 transition-colors inline-flex items-center"
          >
            <Phone className="h-5 w-5 mr-2" />
            {PHONE_DISPLAY}
          </button>
          <div className="mt-3">
            <a
              href={smsHref}
              onClick={trackSMSClick}
              className="text-gray-900 hover:text-gray-700 font-medium underline"
            >
              💬 Text us instead
            </a>
          </div>
        </div>
      </section>

      {/* Minimal footer */}
      <footer className="bg-dark-900 py-6 text-center text-gray-500 text-sm">
        <p>© {new Date().getFullYear()} Hair Mechanics. All rights reserved.</p>
        <a href="/" className="text-gold-500 hover:text-gold-400 text-xs mt-2 inline-block">Visit full website</a>
      </footer>
    </div>
  );
};

export default BookPage;