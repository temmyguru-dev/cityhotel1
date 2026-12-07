import { useState } from 'react';
import {
  ArrowUpRight,
  BedDouble,
  CalendarDays,
  Check,
  ChevronDown,
  Clock3,
  Coffee,
  MapPin,
  Menu,
  Music2,
  Phone,
  Sparkles,
  Star,
  Utensils,
  Wifi,
  X,
} from 'lucide-react';

const PHONE = '2347033557976';
const photos = {
  hero: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=2200&q=88',
  room: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=85',
  dining:
    'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=85',
  lounge:
    'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1200&q=85',
  pool: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=85',
  suite:
    'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=85',
};

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [arrival, setArrival] = useState('');
  const [departure, setDeparture] = useState('');
  const [guests, setGuests] = useState('2 guests');
  const [room, setRoom] = useState('Any available room');

  const bookingMessage = () => {
    const message =
      'Hello City Walk Hotel, I would like to make a booking enquiry.\nCheck-in: ' +
      (arrival || 'To be confirmed') +
      '\nCheck-out: ' +
      (departure || 'To be confirmed') +
      '\nGuests: ' +
      guests +
      '\nRoom preference: ' +
      room;
    window.open(
      'https://wa.me/' + PHONE + '?text=' + encodeURIComponent(message),
      '_blank',
      'noopener,noreferrer'
    );
  };

  const enquiry = (subject: string) =>
    window.open(
      'https://wa.me/' +
        PHONE +
        '?text=' +
        encodeURIComponent(
          'Hello City Walk Hotel, I would like to enquire about ' +
            subject +
            '.'
        ),
      '_blank',
      'noopener,noreferrer'
    );

  return (
    <main>
      <div className="topline">
        <span>YOUR CITY. YOUR ESCAPE.</span>
        <span className="top-contact">
          <MapPin size={13} /> 21 Brigadier Ademulegun Rd, Ondo <i />{' '}
          <a href="tel:+2347033557976">0703 355 7976</a>
        </span>
      </div>
      <header className="header">
        <a className="brand" href="#home" aria-label="City Walk Hotel home">
          <span className="brand-mark">CW</span>
          <span className="brand-name">
            CITY WALK<small>HOTEL · ONDO</small>
          </span>
        </a>
        <button
          className="mobile-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
        <nav className={menuOpen ? 'nav open' : 'nav'}>
          <a href="#stay" onClick={() => setMenuOpen(false)}>
            Stay
          </a>
          <a href="#experience" onClick={() => setMenuOpen(false)}>
            Experience
          </a>
          <a href="#dining" onClick={() => setMenuOpen(false)}>
            Dining
          </a>
          <a href="#gallery" onClick={() => setMenuOpen(false)}>
            Gallery
          </a>
          <a href="#location" onClick={() => setMenuOpen(false)}>
            Find us
          </a>
          <button
            className="nav-book"
            onClick={() => enquiry('room availability')}
          >
            BOOK YOUR STAY <ArrowUpRight size={15} />
          </button>
        </nav>
      </header>

      <section
        className="hero"
        id="home"
        style={{
          backgroundImage:
            'linear-gradient(90deg, rgba(15,24,21,.82) 0%, rgba(15,24,21,.48) 48%, rgba(15,24,21,.12) 100%), url(' +
            photos.hero +
            ')',
        }}
      >
        <div className="hero-content">
          <div className="eyebrow light">
            <span /> A WARM WELCOME IN ONDO
          </div>
          <h1>
            Make room
            <br />
            for <em>good living.</em>
          </h1>
          <p>
            Come for the comfort. Stay for the moments. Discover a welcoming
            place to rest, dine and unwind at the heart of Ondo.
          </p>
          <div className="hero-actions">
            <a className="button cream" href="#stay">
              EXPLORE THE HOTEL <ArrowUpRight size={16} />
            </a>
            <a className="text-link" href="#experience">
              <span className="play">↗</span> Discover City Walk
            </a>
          </div>
        </div>
        <div className="hero-note">
          <span className="note-line" /> MORE THAN A PLACE TO SLEEP{' '}
          <span>01 / 04</span>
        </div>
      </section>

      <section className="booking-wrap" aria-label="Booking enquiry">
        <div className="booking-intro">
          <span className="eyebrow">PLAN YOUR VISIT</span>
          <h2>Your stay starts here.</h2>
        </div>
        <div className="booking-fields">
          <label>
            <span>
              <CalendarDays size={15} /> CHECK IN
            </span>
            <input
              type="date"
              value={arrival}
              onChange={e => setArrival(e.target.value)}
            />
          </label>
          <label>
            <span>
              <CalendarDays size={15} /> CHECK OUT
            </span>
            <input
              type="date"
              value={departure}
              min={arrival || undefined}
              onChange={e => setDeparture(e.target.value)}
            />
          </label>
          <label>
            <span>
              <BedDouble size={15} /> GUESTS
            </span>
            <select value={guests} onChange={e => setGuests(e.target.value)}>
              <option>1 guest</option>
              <option>2 guests</option>
              <option>3 guests</option>
              <option>4 guests</option>
              <option>5+ guests</option>
            </select>
          </label>
          <label>
            <span>
              <Sparkles size={15} /> ROOM TYPE
            </span>
            <select value={room} onChange={e => setRoom(e.target.value)}>
              <option>Any available room</option>
              <option>Standard room</option>
              <option>Signature room</option>
            </select>
          </label>
          <button className="button dark" onClick={bookingMessage}>
            CHECK AVAILABILITY <ArrowUpRight size={16} />
          </button>
        </div>
        <p className="booking-foot">
          A quick WhatsApp enquiry — our team will help confirm availability and
          rates.
        </p>
      </section>

      <section className="intro section-pad" id="stay">
        <div className="intro-copy">
          <div className="eyebrow">
            <span /> THE CITY WALK FEELING
          </div>
          <h2>
            A little pause.
            <br />
            <em>A lot to enjoy.</em>
          </h2>
          <p>
            Whether you are visiting Ondo for business, a weekend away or a
            special celebration, City Walk Hotel brings the essentials together:
            a comfortable stay, thoughtful hospitality, good food and a lively
            place to connect.
          </p>
          <a className="under-link" href="#experience">
            GET TO KNOW US <ArrowUpRight size={15} />
          </a>
        </div>
        <div className="intro-image">
          <img src={photos.room} alt="Warm, inviting hotel room" />
          <div className="image-caption">
            <strong>Feel at home, away from home.</strong>
            <span>YOUR COMFORT IS OUR PRIORITY</span>
          </div>
        </div>
        <div className="intro-stamp">
          <span>STAY</span>
          <b>·</b>
          <span>RELAX</span>
          <b>·</b>
          <span>REPEAT</span>
        </div>
      </section>

      <section className="experience section-pad" id="experience">
        <div className="section-heading">
          <div>
            <div className="eyebrow light">
              <span /> THE CITY WALK EXPERIENCE
            </div>
            <h2>
              Everything you need.
              <br />
              <em>All in one place.</em>
            </h2>
          </div>
          <p>
            From a restful night to a memorable evening, find your own rhythm at
            City Walk.
          </p>
        </div>
        <div className="feature-grid">
          <article className="feature-card feature-large">
            <img src={photos.suite} alt="Comfortable hotel accommodation" />
            <div className="feature-overlay">
              <span>01 / REST</span>
              <h3>
                Stay a little
                <br />
                longer.
              </h3>
              <p>
                Settle into a welcoming space and make yourself comfortable.
              </p>
              <a
                href="#booking"
                onClick={e => {
                  e.preventDefault();
                  enquiry('room options and rates');
                }}
              >
                EXPLORE ROOMS <ArrowUpRight size={15} />
              </a>
            </div>
          </article>
          <article className="feature-card">
            <img src={photos.dining} alt="Restaurant dining experience" />
            <div className="feature-overlay">
              <span>02 / TASTE</span>
              <h3>
                Good food.
                <br />
                Good company.
              </h3>
              <p>Make time for a satisfying meal at our restaurant.</p>
              <a href="#dining">
                DISCOVER DINING <ArrowUpRight size={15} />
              </a>
            </div>
          </article>
          <article className="feature-card">
            <img src={photos.lounge} alt="Stylish lounge atmosphere" />
            <div className="feature-overlay">
              <span>03 / UNWIND</span>
              <h3>
                When the night
                <br />
                comes alive.
              </h3>
              <p>Step into the energy of Citywalk 2.0 Lounge.</p>
              <a href="#dining">
                EXPLORE THE LOUNGE <ArrowUpRight size={15} />
              </a>
            </div>
          </article>
        </div>
      </section>

      <section className="amenities section-pad">
        <div className="amenities-title">
          <div className="eyebrow">
            <span /> THE LITTLE DETAILS
          </div>
          <h2>
            Made for an
            <br />
            <em>easy stay.</em>
          </h2>
          <p>
            The comforts and conveniences that help make every visit feel
            effortless.
          </p>
        </div>
        <div className="amenity-list">
          <div>
            <span className="amenity-icon">
              <BedDouble />
            </span>
            <span>
              <b>Comfortable rooms</b>
              <small>A welcoming space to recharge.</small>
            </span>
            <Check />
          </div>
          <div>
            <span className="amenity-icon">
              <Utensils />
            </span>
            <span>
              <b>On-site restaurant</b>
              <small>Good food, close at hand.</small>
            </span>
            <Check />
          </div>
          <div>
            <span className="amenity-icon">
              <Music2 />
            </span>
            <span>
              <b>Citywalk 2.0 Lounge</b>
              <small>Music, nightlife and special events.</small>
            </span>
            <Check />
          </div>
          <div>
            <span className="amenity-icon">
              <Coffee />
            </span>
            <span>
              <b>Breakfast</b>
              <small>Ask our team about breakfast options.</small>
            </span>
            <Check />
          </div>
          <div>
            <span className="amenity-icon">
              <Wifi />
            </span>
            <span>
              <b>Guest conveniences</b>
              <small>Parking and laundry service available.</small>
            </span>
            <Check />
          </div>
        </div>
      </section>

      <section className="dining section-pad" id="dining">
        <div className="dining-photo">
          <img src={photos.lounge} alt="City lounge and nightlife atmosphere" />
          <div className="photo-tag">THE NIGHT HAS A PLACE</div>
        </div>
        <div className="dining-copy">
          <div className="eyebrow">
            <span /> AFTER HOURS AT CITY WALK
          </div>
          <h2>
            Stay for the
            <br />
            <em>good times.</em>
          </h2>
          <p>
            Citywalk 2.0 Lounge brings a lively social side to your City Walk
            experience. Look out for music nights, parties and special events,
            all close to your stay.
          </p>
          <div className="event-note">
            <Music2 />
            <span>
              <b>Citywalk 2.0 Lounge</b>
              <small>Music · Social nights · Special events</small>
            </span>
          </div>
          <button
            className="button dark"
            onClick={() => enquiry('lounge events and opening hours')}
          >
            ASK ABOUT EVENTS <ArrowUpRight size={16} />
          </button>
        </div>
      </section>

      <section className="gallery section-pad" id="gallery">
        <div className="gallery-head">
          <div>
            <div className="eyebrow">
              <span /> A GLIMPSE OF CITY WALK
            </div>
            <h2>
              Good moments <em>live here.</em>
            </h2>
          </div>
          <span className="gallery-count">THE CITY WALK COLLECTION — 01</span>
        </div>
        <div className="gallery-grid">
          <img
            className="g-one"
            src={photos.hero}
            alt="Hotel exterior and hospitality"
          />
          <img className="g-two" src={photos.room} alt="Hotel room" />
          <img
            className="g-three"
            src={photos.dining}
            alt="Restaurant dining"
          />
          <img className="g-four" src={photos.pool} alt="Relaxing hotel pool" />
          <img
            className="g-five"
            src={photos.suite}
            alt="Hotel suite interior"
          />
        </div>
        <p className="gallery-disclaimer">
          Images are illustrative. Contact the hotel for current room and
          facility details.
        </p>
      </section>

      <section className="visit" id="location">
        <div className="visit-copy">
          <div className="eyebrow light">
            <span /> COME FIND US
          </div>
          <h2>
            Your next stop
            <br />
            is <em>City Walk.</em>
          </h2>
          <p>
            21 Brigadier Ademulegun Road,
            <br />
            Ondo 234351, Ondo State, Nigeria.
          </p>
          <div className="visit-actions">
            <a
              className="button cream"
              href="https://www.google.com/maps/search/?api=1&query=City+Walk+Hotel%2C+21+Brigadier+Ademulegun+Road%2C+Ondo"
              target="_blank"
              rel="noreferrer"
            >
              GET DIRECTIONS <ArrowUpRight size={16} />
            </a>
            <a className="phone-link" href="tel:+2347033557976">
              <Phone size={16} /> 0703 355 7976
            </a>
          </div>
        </div>
        <div className="map-panel">
          <div className="map-card">
            <MapPin size={25} />
            <b>CITY WALK HOTEL</b>
            <span>21 Brigadier Ademulegun Rd, Ondo</span>
            <a
              href="https://www.google.com/maps/search/?api=1&query=City+Walk+Hotel%2C+21+Brigadier+Ademulegun+Road%2C+Ondo"
              target="_blank"
              rel="noreferrer"
            >
              OPEN IN MAPS <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </section>

      <section className="practical section-pad">
        <div>
          <Clock3 />
          <span>
            <b>Check-in</b>
            <small>From 2:00 PM</small>
          </span>
        </div>
        <div>
          <Clock3 />
          <span>
            <b>Check-out</b>
            <small>By 12:00 PM (noon)</small>
          </span>
        </div>
        <div>
          <Star />
          <span>
            <b>Need a hand?</b>
            <small>Call or WhatsApp our team</small>
          </span>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-top">
          <a className="brand brand-light" href="#home">
            <span className="brand-mark">CW</span>
            <span className="brand-name">
              CITY WALK<small>HOTEL · ONDO</small>
            </span>
          </a>
          <p>
            A place to stay. A place to connect.
            <br />A little more to experience.
          </p>
          <button
            className="button cream"
            onClick={() => enquiry('a reservation')}
          >
            MAKE AN ENQUIRY <ArrowUpRight size={16} />
          </button>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} CITY WALK HOTEL. ALL RIGHTS RESERVED.
          </span>
          <span>21 BRIGADIER ADEMULEGUN RD, ONDO</span>
          <a
            href="https://www.instagram.com/citywalkhotel/"
            target="_blank"
            rel="noreferrer"
          >
            FOLLOW OUR JOURNEY ↗
          </a>
        </div>
      </footer>
      <a
        className="whatsapp-float"
        href={
          'https://wa.me/' +
          PHONE +
          '?text=' +
          encodeURIComponent(
            'Hello City Walk Hotel, I would like to make an enquiry.'
          )
        }
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with City Walk Hotel on WhatsApp"
      >
        ✆
      </a>
    </main>
  );
}

export default App;
