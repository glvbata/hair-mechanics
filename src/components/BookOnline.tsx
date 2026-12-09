import { CalendarCheck } from 'lucide-react';
import { BOOKING_URL } from '../constants/business';
import { trackBookOnlineClick } from '../utils/analytics';

interface BookOnlineProps {
  /** GA4 `source` on booking_click — which page/section sent the visitor. */
  placement: string;
  heading?: string;
  subtext?: string;
  /** Section background, so the block alternates with its neighbours. */
  bg?: string;
}

/**
 * "Book online" block: Booksy button for everyone, plus a scan-to-book QR on
 * desktop (someone browsing on a laptop books on their phone). The QR is
 * hidden on mobile — you can't scan your own screen.
 */
const BookOnline = ({
  placement,
  heading = 'Book Online',
  subtext = 'Pick your stylist, service and time on Booksy. Walk-ins still welcome.',
  bg = 'bg-dark-800',
}: BookOnlineProps) => (
  <section className={`py-12 ${bg}`}>
    <div className="max-w-3xl mx-auto px-4">
      <div className="bg-gray-800 rounded-lg p-6 sm:p-8 flex flex-col sm:flex-row items-center gap-6 sm:gap-10 text-center sm:text-left">
        <div className="flex-1">
          <h2 className="text-2xl font-bold text-gold-500">{heading}</h2>
          <p className="text-gray-300 mt-2">{subtext}</p>
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackBookOnlineClick(placement)}
            className="mt-5 bg-gold-500 text-gray-900 px-6 py-3 rounded-md font-bold hover:bg-gold-400 transition-colors inline-flex items-center"
          >
            <CalendarCheck className="h-5 w-5 mr-2" />
            Book on Booksy
          </a>
        </div>
        <div className="hidden sm:block flex-shrink-0 text-center">
          <img
            src="/assets/booksy-qr.svg"
            alt="QR code — scan to book online at Hair Mechanics"
            width={144}
            height={144}
            className="w-36 h-36 rounded-md bg-white p-1"
            loading="lazy"
            decoding="async"
          />
          <p className="text-xs text-gray-400 mt-2">Scan to book on your phone</p>
        </div>
      </div>
    </div>
  </section>
);

export default BookOnline;
