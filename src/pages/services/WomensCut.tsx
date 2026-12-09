import { Link } from 'react-router-dom';
import PageLayout from '../../components/PageLayout';
import ServiceSchema from '../../components/ServiceSchema';
import HeroSection from '../../components/HeroSection';
import CTABand from '../../components/CTABand';
import { PHONE_DISPLAY, SITE_URL, getService } from '../../constants/business';

const svc = getService('womens-cut')!;
const url = `${SITE_URL}/services/womens-cut`;

const stylists = [
  { name: 'Kvitoslava', slug: '/barber/kvitoslava', image: '/assets/kvitoslava', note: "Women's and men's cuts" },
  { name: 'Carolina', slug: '/barber/carolina', image: '/assets/carolina', note: "Women's cuts and hair color" },
];

const WomensCutPage = () => (
  <PageLayout
    title={`Women's Haircuts Auburn WA | $${svc.price} | Hair Mechanics`}
    description={`Women's haircuts at Hair Mechanics in Auburn, WA from stylists Kvitoslava and Carolina — plus hair color. $${svc.price}. Walk-ins welcome, open 7 days. Call ${PHONE_DISPLAY}.`}
    canonical={url}
  >
    <ServiceSchema
      name="Women's Haircut"
      description="Women's haircuts with consultation, cut and styling at Hair Mechanics in Auburn, WA."
      price={svc.price.toFixed(2)}
      url={url}
    />
    <HeroSection
      eyebrow="Women's Haircuts"
      description="Cuts and color from our stylists, Kvitoslava and Carolina. Walk-ins welcome, open 7 days."
      ctaLabel={`Call to Book: ${PHONE_DISPLAY}`}
    />

    <section className="py-16 bg-dark-900">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-2xl font-bold text-gold-500 text-center mb-10">What's Included</h2>
        <div className="grid sm:grid-cols-3 gap-6">
          {[
            { name: 'Consultation', desc: "Tell us what you're after, or bring a photo." },
            { name: 'Cut', desc: 'A trim that keeps your length, or a whole new shape.' },
            { name: 'Styling', desc: 'Finished and styled before you leave the chair.' },
          ].map((s) => (
            <div key={s.name} className="bg-gray-800 p-6 rounded-lg">
              <h3 className="text-lg font-bold mb-2">{s.name}</h3>
              <p className="text-gray-400 text-sm">{s.desc}</p>
            </div>
          ))}
        </div>
        <div className="text-center mt-10">
          <div className="bg-gray-800 rounded-lg p-6 inline-block">
            <p className="text-4xl font-bold text-gold-500">${svc.price}</p>
            <p className="text-gray-400 mt-2">Women's cut</p>
          </div>
          <p className="text-gray-400 text-sm mt-4">Hair color with Carolina — call for pricing.</p>
        </div>
      </div>
    </section>

    <section className="py-16 bg-dark-800">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-2xl font-bold text-gold-500 text-center mb-10">Your Stylists</h2>
        <div className="grid grid-cols-2 gap-6 max-w-xl mx-auto">
          {stylists.map((s) => (
            <Link
              key={s.slug}
              to={s.slug}
              className="group bg-gray-800 rounded-lg overflow-hidden hover:ring-2 hover:ring-gold-500 transition-all duration-200"
            >
              <div className="aspect-[4/5] overflow-hidden bg-dark-700">
                <picture>
                  <source srcSet={`${s.image}.webp`} type="image/webp" />
                  <img
                    src={`${s.image}.jpg`}
                    alt={`${s.name} — stylist at Hair Mechanics`}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                    decoding="async"
                    width="800"
                    height="1000"
                  />
                </picture>
              </div>
              <div className="p-4">
                <p className="font-bold text-gold-500">{s.name}</p>
                <p className="text-gray-400 text-sm mt-1">{s.note}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>

    <CTABand heading="Ready for a Fresh Cut?" subtext="Walk-ins welcome — open 7 days a week in Auburn." />
  </PageLayout>
);

export default WomensCutPage;
