import { Link } from 'react-router-dom';
import { Scissors } from 'lucide-react';
import PageLayout from '../components/PageLayout';
import HeroSection from '../components/HeroSection';
import BookOnline from '../components/BookOnline';
import { SITE_URL } from '../constants/business';

const barbers = [
  {
    name: 'Glen Celestial',
    title: 'Owner & Lead Barber',
    bio: 'The man behind Hair Mechanics. Glen built this shop from the ground up on word-of-mouth and repeat clients. Known for clean fades, precision beard work, and making every client feel at home.',
    specialties: ['Fades', 'Beard Work', 'Classic Cuts'],
    image: '/assets/glen profile.png',
    slug: '/barber',
    aspect: 'aspect-[4/5]',
    objectPosition: 'object-center',
  },
  {
    name: 'Akshat Rait',
    title: 'Barber',
    bio: 'Akshat brings a sharp eye for detail and a passion for modern styles. Whether it\'s a taper, a skin fade, or a full style-up, he delivers consistent, clean results every time.',
    specialties: ['Tapers', 'Skin Fades', 'Modern Styles'],
    image: '/assets/akshat.jpg',
    slug: '/barber/akshat',
    aspect: 'aspect-[4/5]',
    objectPosition: 'object-center',
  },
  {
    name: 'Kvitoslava',
    title: 'Hair Stylist',
    bio: 'Originally from Moldova, Kvitoslava cuts both men\'s and women\'s hair. Bring a photo or just describe what you want — from a clean trim to a whole new look, Kvitoslava takes the time to get it right.',
    specialties: ['Women\'s Cuts', 'Men\'s Cuts'],
    image: '/assets/kvitoslava.jpg',
    slug: '/barber/kvitoslava',
    aspect: 'aspect-[4/5]',
    objectPosition: 'object-top',
  },
  {
    name: 'Carolina',
    title: 'Hair Stylist & Colorist',
    bio: 'Originally from Mexico, Carolina specializes in women\'s cuts and hair color, and cuts men\'s hair too. Patient and great with kids — a good pick for a little one\'s haircut.',
    specialties: ['Women\'s Cuts', 'Hair Color', 'Men\'s Cuts', 'Kids'],
    image: '/assets/carolina.jpg',
    slug: '/barber/carolina',
    aspect: 'aspect-[4/5]',
    objectPosition: 'object-top',
  },
];

const TeamPage = () => (
  <PageLayout
    title="Meet the Team | Hair Mechanics Auburn WA"
    description="Meet the Hair Mechanics team in Auburn, WA: barbers Glen and Akshat, stylists Kvitoslava and Carolina. Men's, women's and kids' cuts, plus hair color."
    canonical={`${SITE_URL}/team`}
  >
    <HeroSection
      eyebrow="Our Team"
      subhead={null}
      description="Barbers and stylists for men, women and kids — and a shop that treats you like a regular, every time."
      hideCta
    />

    {/* Barber cards */}
    <section className="py-16 bg-dark-900">
      <div className="max-w-5xl mx-auto px-4">
        <div className="grid sm:grid-cols-2 gap-8">
          {barbers.map((barber) => (
            <Link
              key={barber.slug}
              to={barber.slug}
              className="group bg-gray-800 rounded-lg overflow-hidden hover:ring-2 hover:ring-gold-500 transition-all duration-200"
            >
              <div className={`${barber.aspect} overflow-hidden bg-dark-700`}>
                <picture>
                  <source
                    srcSet={barber.image.replace(/\.(png|jpg|jpeg)$/i, '.webp')}
                    type="image/webp"
                  />
                  <img
                    src={barber.image}
                    alt={barber.name}
                    className={`w-full h-full object-cover ${barber.objectPosition} group-hover:scale-105 transition-transform duration-500`}
                    loading="lazy"
                    decoding="async"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = 'none';
                    }}
                  />
                </picture>
              </div>
              <div className="p-6">
                <h2 className="text-xl font-bold text-gold-500">{barber.name}</h2>
                <p className="text-gray-400 text-sm mt-1 mb-3">{barber.title}</p>
                <p className="text-gray-300 text-sm leading-relaxed mb-4">{barber.bio}</p>
                <div className="flex flex-wrap gap-2">
                  {barber.specialties.map((s) => (
                    <span key={s} className="text-xs bg-dark-800 text-gray-300 px-3 py-1 rounded-full flex items-center gap-1">
                      <Scissors className="h-3 w-3 text-gold-500" />{s}
                    </span>
                  ))}
                </div>
                <p className="text-gold-500 text-sm font-medium mt-4 group-hover:underline">
                  View profile →
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>

    <BookOnline
      placement="team"
      heading="Book With Your Stylist"
      subtext="Choose your stylist, service and time on Booksy — or just walk in."
    />
  </PageLayout>
);

export default TeamPage;
