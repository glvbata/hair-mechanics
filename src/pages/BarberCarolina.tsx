import { Link } from 'react-router-dom';
import PageLayout from '../components/PageLayout';
import HeroSection from '../components/HeroSection';
import CTABand from '../components/CTABand';
import PersonSchema from '../components/PersonSchema';
import { Scissors, Clock, MapPin, Smile } from 'lucide-react';
import { BARBER_IDS, SITE_URL } from '../constants/business';

const BarberCarolinaPage = () => (
  <PageLayout
    title="Carolina | Stylist & Colorist at Hair Mechanics Auburn WA"
    description="Meet Carolina, stylist and colorist at Hair Mechanics in Auburn, WA. Women's cuts, hair color, men's cuts and kids' cuts. Book online or walk in, 7 days."
    canonical={`${SITE_URL}/barber/carolina`}
  >
    <PersonSchema
      id={BARBER_IDS.carolina}
      name="Carolina"
      jobTitle="Hair Stylist & Colorist"
      description="Hair stylist and colorist at Hair Mechanics in Auburn, WA. Specializes in women's cuts and hair color; also cuts men's and kids' hair."
      image="carolina.jpg"
      url={`${SITE_URL}/barber/carolina`}
      knowsAbout={["Women's haircuts", 'Hair coloring', "Men's haircuts", "Kids' haircuts"]}
    />
    <HeroSection
      eyebrow="Meet Carolina"
      subhead={null}
      description="Hair Stylist & Colorist at Hair Mechanics — Auburn, WA."
      hideCta
    />

    {/* Profile */}
    <section className="py-16 bg-dark-900">
      <div className="max-w-3xl mx-auto px-4">
        <div className="bg-gray-800 rounded-lg overflow-hidden">
          {/* Photo */}
          <div className="aspect-[4/5] sm:aspect-[4/3] bg-dark-700 overflow-hidden">
            <picture>
              <source srcSet="/assets/carolina.webp" type="image/webp" />
              <img
                src="/assets/carolina.jpg"
                alt="Carolina — Hair Stylist & Colorist at Hair Mechanics"
                className="w-full h-full object-cover object-[50%_40%]"
                decoding="async"
                width="800"
                height="1000"
              />
            </picture>
          </div>

          <div className="p-8 sm:p-10">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gold-500">Carolina</h2>
              <p className="text-gray-400 mt-1">Hair Stylist &amp; Colorist</p>
              <p className="text-gray-400 text-sm mt-1">Hair Mechanics — Auburn, WA</p>
            </div>

            <div className="space-y-4 text-gray-300 leading-relaxed">
              <p>
                Originally from Mexico, Carolina specializes in{' '}
                <Link to="/services/womens-cut" className="text-gold-500 hover:underline">women's cuts</Link> and hair
                color — and cuts men's hair too.
              </p>
              <p>
                Patient and great with kids, Carolina makes a little one's haircut easy on everyone, kid and parent
                alike. See our{' '}
                <Link to="/services/kids-cut" className="text-gold-500 hover:underline">kids' cuts</Link>.
              </p>
              <p>
                Walk in any day — Hair Mechanics is open 7 days a week — or call ahead to check Carolina is in.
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
            { icon: Scissors, label: 'Specialties', value: 'Cuts & Color' },
            { icon: Smile, label: 'Kids', value: 'Great With Kids' },
            { icon: Clock, label: 'Open', value: '7 Days a Week' },
            { icon: MapPin, label: 'Location', value: 'Auburn, WA' },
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

    <CTABand heading="Ready for a Fresh Look?" subtext="Walk in or call — open 7 days a week." />
  </PageLayout>
);

export default BarberCarolinaPage;
