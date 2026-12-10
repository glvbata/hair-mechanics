import { Link } from 'react-router-dom';
import PageLayout from '../components/PageLayout';
import HeroSection from '../components/HeroSection';
import CTABand from '../components/CTABand';
import PersonSchema from '../components/PersonSchema';
import { Phone, Scissors, Clock, MapPin } from 'lucide-react';
import { BARBER_IDS, SITE_URL } from '../constants/business';

const BarberKvitoslavaPage = () => (
  <PageLayout
    title="Kvitoslava | Hair Stylist at Hair Mechanics Auburn WA"
    description="Meet Kvitoslava, hair stylist at Hair Mechanics in Auburn, WA. Men's and women's haircuts. Book online or walk in — open 7 days a week."
    canonical={`${SITE_URL}/barber/kvitoslava`}
  >
    <PersonSchema
      id={BARBER_IDS.kvitoslava}
      name="Kvitoslava"
      jobTitle="Hair Stylist"
      description="Hair stylist at Hair Mechanics in Auburn, WA. Cuts men's and women's hair."
      image="kvitoslava.jpg"
      url={`${SITE_URL}/barber/kvitoslava`}
      knowsAbout={["Women's haircuts", "Men's haircuts", 'Hair styling']}
    />
    <HeroSection
      eyebrow="Meet Kvitoslava"
      subhead={null}
      description="Hair Stylist at Hair Mechanics — Auburn, WA."
      hideCta
    />

    {/* Profile */}
    <section className="py-16 bg-dark-900">
      <div className="max-w-3xl mx-auto px-4">
        <div className="bg-gray-800 rounded-lg overflow-hidden">
          {/* Photo */}
          <div className="aspect-[4/5] sm:aspect-[4/3] bg-dark-700 overflow-hidden">
            <picture>
              <source srcSet="/assets/kvitoslava.webp" type="image/webp" />
              <img
                src="/assets/kvitoslava.jpg"
                alt="Kvitoslava — Hair Stylist at Hair Mechanics"
                className="w-full h-full object-cover object-top"
                decoding="async"
                width="800"
                height="1000"
              />
            </picture>
          </div>

          <div className="p-8 sm:p-10">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gold-500">Kvitoslava</h2>
              <p className="text-gray-400 mt-1">Hair Stylist</p>
              <p className="text-gray-400 text-sm mt-1">Hair Mechanics — Auburn, WA</p>
            </div>

            <div className="space-y-4 text-gray-300 leading-relaxed">
              <p>
                Originally from Moldova, Kvitoslava cuts both men's and{' '}
                <Link to="/services/womens-cut" className="text-gold-500 hover:underline">women's hair</Link> at Hair
                Mechanics.
              </p>
              <p>
                Want a clean trim that keeps your length, or ready for a whole new look? Bring a photo or just
                describe it — Kvitoslava takes the time to understand what you're after before the first cut.
              </p>
              <p>
                Walk in any day — Hair Mechanics is open 7 days a week — or call ahead to check Kvitoslava is in.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* Quick facts */}
    <section className="py-12 bg-dark-800">
      <div className="max-w-3xl mx-auto px-4">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
          {[
            { icon: Scissors, label: 'Specialties', value: "Men's & Women's Cuts" },
            { icon: Clock, label: 'Open', value: '7 Days a Week' },
            { icon: MapPin, label: 'Location', value: 'Auburn, WA' },
            { icon: Phone, label: 'Walk-ins', value: 'Always Welcome' },
          ].map((item, i) => (
            <div key={i} className="flex flex-col items-center">
              <item.icon className="h-6 w-6 text-gold-500 mb-2" />
              <p className="text-sm font-bold">{item.value}</p>
              <p className="text-xs text-gray-400 mt-1">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <CTABand heading="Ready for a New Look?" subtext="Walk in or call — open 7 days a week." />
  </PageLayout>
);

export default BarberKvitoslavaPage;
