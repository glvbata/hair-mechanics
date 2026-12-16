import React from 'react';
import { MapPin, Phone, Mail, Clock, CalendarCheck, Instagram, Facebook } from 'lucide-react';
import { trackBookOnlineClick, trackDirectionsClick, trackReviewClick } from '../utils/analytics';
import { ADDRESS, BOOKING_URL, EMAIL, HOURS, PHONE_DISPLAY, SOCIAL } from '../constants/business';

// At-a-glance facts next to the address. AI answer engines and people both
// look for these before picking a shop. Same facts as the FAQ and the
// amenityFeature / paymentAccepted fields in the index.html schema.
const GOOD_TO_KNOW = [
  'Open 7 days',
  'Walk-ins welcome',
  'Free parking',
  'Cards, cash, Apple Pay & Google Pay',
  'Wheelchair accessible',
];

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="block w-10 h-0.5 bg-gold-500"></span>
              <span className="font-display text-gold-500 text-sm tracking-[0.3em] uppercase">Visit Us</span>
            </div>
            <h2 className="font-display font-bold uppercase leading-none text-white mb-8"
              style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}>
              Find <span className="text-gold-500">Us</span>
            </h2>
            
            <div className="space-y-6">
              <div className="flex items-center">
                <MapPin className="h-6 w-6 text-gold-500 mr-4" />
                <p itemProp="address">{ADDRESS.full}, United States</p>
              </div>
              <div className="flex items-center">
                <Phone className="h-6 w-6 text-gold-500 mr-4" />
                <p itemProp="telephone">{PHONE_DISPLAY}</p>
              </div>
              <div className="flex items-center">
                <Mail className="h-6 w-6 text-gold-500 mr-4" />
                <p itemProp="email">{EMAIL}</p>
              </div>
              <div className="flex items-center">
                <Clock className="h-6 w-6 text-gold-500 mr-4" />
                <div itemProp="openingHours">
                  <p>Weekdays: {HOURS.weekday.replace('Mon–Fri ', '')}</p>
                  <p>Weekends: {HOURS.weekend.replace('Sat–Sun ', '')}</p>
                </div>
              </div>
              <div className="flex items-center">
                <CalendarCheck className="h-6 w-6 text-gold-500 mr-4" />
                <a
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gold-500 hover:text-gold-400 underline underline-offset-4"
                  onClick={() => trackBookOnlineClick('contact')}
                >
                  Book online on Booksy
                </a>
              </div>
            </div>

            <ul className="flex flex-wrap gap-2 mt-6" aria-label="Good to know">
              {GOOD_TO_KNOW.map((fact) => (
                <li key={fact} className="text-xs text-gray-300 bg-dark-700 px-3 py-1 rounded-full">
                  {fact}
                </li>
              ))}
            </ul>

            <div className="flex space-x-4 mt-8">
              <a href={SOCIAL.instagram} target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-gold-500" aria-label="Follow us on Instagram">
                <Instagram className="h-6 w-6" />
              </a>
              <a href={SOCIAL.facebook} target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-gold-500" aria-label="Like us on Facebook">
                <Facebook className="h-6 w-6" />
              </a>
              <a href={SOCIAL.tiktok} target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-gold-500" aria-label="Follow us on TikTok">

                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  width="24" 
                  height="24" 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="2" 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  className="h-6 w-6"
                >
                  <path d="M9 12a4 4 0 1 0 0 8 4 4 0 0 0 0-8z"/>
                  <path d="M15 8a4 4 0 1 0 0-8 4 4 0 0 0 0 8z"/>
                  <path d="M15 8v8a4 4 0 0 1-4 4"/>
                  <line x1="15" y1="4" x2="15" y2="12"/>
                </svg>
              </a>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 mt-8">
              <a
                href={SOCIAL.directions}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center bg-gray-700 hover:bg-gray-600 text-white px-5 py-2.5 rounded-md text-sm font-medium transition-colors"
                onClick={trackDirectionsClick}
              >
                <MapPin className="h-4 w-4 mr-2" />
                Get Directions
              </a>
              <a
                href={SOCIAL.review}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center bg-gold-500 hover:bg-gold-400 text-dark-900 px-5 py-2.5 rounded-md text-sm font-medium transition-colors"
                onClick={trackReviewClick}
              >
                ⭐ Leave Us a Review
              </a>
            </div>
          </div>
          <div className="rounded-lg overflow-hidden h-80 md:h-auto">
            <iframe
              title="Hair Mechanics Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2706.5!2d-122.2289829!3d47.3190759!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x5490597faf9a7db9%3A0x2b1b86ed4f8db0cd!2sHair%20Mechanics%20LLC!5e0!3m2!1sen!2sus!4v1"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '320px' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;