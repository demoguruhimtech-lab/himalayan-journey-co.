import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowUpRight,
  CalendarDays,
  CarFront,
  Check,
  ChevronLeft,
  ChevronRight,
  Compass,
  Hotel,
  MapPin,
  Menu,
  MessageCircle,
  Mountain,
  Phone,
  Route as RouteIcon,
  Star,
  Users,
  X,
} from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";

import heroImage from "../assets/image-10.png";
import raftingImage from "../assets/image.png";
import fleetImage from "../assets/image-2.png";
import monasteryImage from "../assets/image-3.png";
import ridgeImage from "../assets/image-4.png";
import bridgeImage from "../assets/image-5.png";
import spitiImage from "../assets/image-6.png";
import mistyRoadImage from "../assets/image-7.png";
import snowCarImage from "../assets/image-9.png";
import mountainImage from "../assets/image-8.png";

export const Route = createFileRoute("/")({
  component: Index,
});

type EnquiryForm = {
  name: string;
  phone: string;
  email: string;
  destination: string;
  departure: string;
  startDate: string;
  endDate: string;
  travellers: string;
  adults: string;
  children: string;
  requirement: string;
  hotel: boolean;
  cab: boolean;
  message: string;
};

const initialForm: EnquiryForm = {
  name: "",
  phone: "",
  email: "",
  destination: "",
  departure: "",
  startDate: "",
  endDate: "",
  travellers: "",
  adults: "",
  children: "",
  requirement: "",
  hotel: false,
  cab: false,
  message: "",
};

const navItems = [
  ["About", "about"],
  ["Destinations", "destinations"],
  ["Packages", "packages"],
  ["Cab services", "cab-services"],
  ["Gallery", "gallery"],
  ["Contact", "contact"],
] as const;

const destinations = [
  {
    name: "Shimla",
    eyebrow: "The Queen of Hills",
    description: "Colonial charm, cedar forests and slow mountain mornings.",
    image: mistyRoadImage,
  },
  {
    name: "Spiti Valley",
    eyebrow: "The Middle Land",
    description: "Raw landscapes, remote villages and unforgettable road journeys.",
    image: spitiImage,
  },
  {
    name: "Manali",
    eyebrow: "Valleys of Wonder",
    description: "Fresh mountain air, adventure and easy-going holiday days.",
    image: ridgeImage,
  },
  {
    name: "Rohtang Region",
    eyebrow: "Above the Treeline",
    description: "Spectacular seasonal landscapes where the road meets the sky.",
    image: snowCarImage,
  },
  {
    name: "Himachal Pradesh",
    eyebrow: "A World to Wander",
    description: "Thoughtful journeys across the landscapes that make Himachal iconic.",
    image: mountainImage,
  },
  {
    name: "Khatu Shyam & Salasar",
    eyebrow: "Pilgrimage Journeys",
    description: "Considered travel arrangements for meaningful spiritual journeys.",
    image: monasteryImage,
  },
];

const packages = [
  { name: "Spiti Valley Adventure", type: "For the curious", description: "A Himalayan road trip through spectacular landscapes, remote mountain destinations and big-sky silence.", image: spitiImage },
  { name: "Shimla Holiday Package", type: "For slow explorers", description: "Discover Shimla and its surroundings with travel arrangements shaped around your pace.", image: mistyRoadImage },
  { name: "Manali & Rohtang Trip", type: "For mountain seekers", description: "A beautiful mountain getaway with scenic drives and customizable sightseeing.", image: ridgeImage },
  { name: "Honeymoon Packages", type: "For two", description: "Romantic holidays with thoughtful hotel and cab booking assistance from start to finish.", image: mountainImage },
  { name: "Family Holiday Packages", type: "For together time", description: "Comfortable, flexible holidays planned for families and groups of all kinds.", image: raftingImage },
  { name: "Pilgrimage Tours", type: "For meaningful journeys", description: "Travel arrangements for Khatu Shyam and Salasar Balaji journeys.", image: monasteryImage },
  { name: "Winter Spiti Group Tours", type: "For the adventurous", description: "Specialized seasonal group travel, always subject to weather and road conditions.", image: snowCarImage },
];

const services = [
  { icon: MapPin, title: "Local Shimla cab services", text: "Comfortable local sightseeing, planned around your day." },
  { icon: RouteIcon, title: "Outstation journeys", text: "Thoughtfully arranged long-distance mountain travel." },
  { icon: Mountain, title: "Spiti road trips", text: "Experience the high valleys with local mountain knowledge." },
  { icon: CarFront, title: "Transfers", text: "Manali, airport and railway station transfers made easy." },
  { icon: Users, title: "Family & group travel", text: "Flexible arrangements for the people you are travelling with." },
  { icon: Hotel, title: "Hotel assistance", text: "Bring your stay and transport planning together." },
];

const gallery = [
  { image: heroImage, alt: "A vehicle travelling a road through the Spiti mountains", label: "The open road" },
  { image: raftingImage, alt: "Travellers enjoying a river adventure in the mountains", label: "Find your adventure" },
  { image: fleetImage, alt: "Travel vehicles parked below dramatic mountain peaks", label: "Ready when you are" },
  { image: monasteryImage, alt: "A colorful Himalayan monastery surrounded by mountains", label: "Stories in every valley" },
  { image: bridgeImage, alt: "A suspension bridge crossing a rocky mountain gorge", label: "Beyond the familiar" },
  { image: spitiImage, alt: "A winding road across the expansive Spiti landscape", label: "The middle land" },
  { image: ridgeImage, alt: "A mountain ridge and paraglider beneath a moody sky", label: "Take the scenic route" },
  { image: mistyRoadImage, alt: "A car driving through a misty Himalayan road", label: "Closer to the clouds" },
  { image: snowCarImage, alt: "A car covered in snow on a mountain road", label: "Winter in the hills" },
  { image: mountainImage, alt: "Snow-covered Himalayan peaks behind tall trees", label: "Wild at heart" },
];

const destinationOptions = ["Shimla", "Spiti Valley", "Manali", "Rohtang", "Himachal Pradesh", "Khatu Shyam", "Salasar Balaji", "Multiple Destinations", "Other"];
const requirementOptions = ["Cab Only", "Hotel Only", "Hotel + Cab Package", "Honeymoon Package", "Family Package", "Group Tour", "Pilgrimage Tour", "Custom Travel Plan"];

function Index() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [form, setForm] = useState<EnquiryForm>(initialForm);
  const [formError, setFormError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>(".reveal");
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("is-visible")),
      { threshold: 0.1 },
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (selectedImage === null) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedImage(null);
      if (event.key === "ArrowRight") setSelectedImage((current) => current === null ? 0 : (current + 1) % gallery.length);
      if (event.key === "ArrowLeft") setSelectedImage((current) => current === null ? 0 : (current - 1 + gallery.length) % gallery.length);
    };
    document.body.classList.add("modal-open");
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.classList.remove("modal-open");
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedImage]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false);
  };

  const updateField = (field: keyof EnquiryForm, value: string | boolean) => {
    setForm((current) => ({ ...current, [field]: value }));
    setFormError("");
    setSubmitted(false);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const phoneDigits = form.phone.replace(/\D/g, "");
    if (!form.name.trim()) return setFormError("Please add your full name.");
    if (phoneDigits.length < 10) return setFormError("Please enter a valid WhatsApp or phone number.");
    if (!form.destination) return setFormError("Please choose a destination.");
    if (!form.startDate || !form.endDate || new Date(form.endDate) <= new Date(form.startDate)) return setFormError("Please choose valid travel dates, with the end date after the start date.");
    if (!form.travellers || Number(form.travellers) < 1) return setFormError("Please add at least one traveller.");

    const message = [
      "Hello Explore North India Travels, I would like to plan a trip.",
      "",
      `Name: ${form.name}`,
      `WhatsApp / Phone: ${form.phone}`,
      form.email ? `Email: ${form.email}` : "",
      `Destination: ${form.destination}`,
      form.departure ? `Departure from: ${form.departure}` : "",
      `Travel dates: ${form.startDate} to ${form.endDate}`,
      `Travellers: ${form.travellers} (Adults: ${form.adults || "Not specified"}, Children: ${form.children || "Not specified"})`,
      form.requirement ? `Requirement: ${form.requirement}` : "",
      `Hotel booking: ${form.hotel ? "Required" : "Not required"}`,
      `Cab: ${form.cab ? "Required" : "Not required"}`,
      form.message ? `Additional message: ${form.message}` : "",
    ].filter(Boolean).join("\n");

    setSubmitted(true);
    window.open(`https://wa.me/918219906343?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  };

  const activeGalleryItem = selectedImage === null ? null : gallery[selectedImage]!;

  return (
    <div className="site-shell">
      <header className={`site-header ${isScrolled ? "is-scrolled" : ""}`}>
        <button className="brand" onClick={() => scrollTo("home")} aria-label="Back to home">
          <span className="brand-mark"><Mountain size={21} strokeWidth={1.5} /></span>
          <span className="brand-copy"><strong>Explore North India</strong><small>Travels · Shimla</small></span>
        </button>
        <nav className={`main-nav ${mobileMenuOpen ? "is-open" : ""}`} aria-label="Main navigation">
          {navItems.map(([label, id]) => <button key={id} onClick={() => scrollTo(id)}>{label}</button>)}
          <button className="nav-cta" onClick={() => scrollTo("planner")}>Plan your journey <ArrowUpRight size={16} /></button>
        </nav>
        <button className="menu-toggle" onClick={() => setMobileMenuOpen((open) => !open)} aria-label={mobileMenuOpen ? "Close menu" : "Open menu"} aria-expanded={mobileMenuOpen}>{mobileMenuOpen ? <X /> : <Menu />}</button>
      </header>

      <main>
        <section id="home" className="hero-section">
          <img className="hero-image" src={heroImage} alt="A vehicle travelling through the dramatic Spiti Valley landscape" />
          <div className="hero-shade" />
          <div className="hero-content page-width">
            <p className="eyebrow hero-eyebrow">Discover the beauty of North India</p>
            <h1>Your journey begins<br /><em>where the mountains call.</em></h1>
            <p className="hero-description">Discover unforgettable Himalayan adventures with trusted local travel experts. From scenic Shimla escapes to thrilling Spiti Valley expeditions.</p>
            <div className="hero-actions">
              <button className="button button-gold" onClick={() => scrollTo("packages")}>Explore our tours <ArrowUpRight size={18} /></button>
              <button className="button button-ghost" onClick={() => scrollTo("planner")}>Plan your trip <ArrowDown size={17} /></button>
            </div>
          </div>
          <div className="hero-scroll"><span>Scroll to explore</span><ArrowDown size={17} /></div>
          <a className="floating-whatsapp" href="https://wa.me/918219906343" target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><MessageCircle size={24} /></a>
        </section>

        <section className="trust-strip">
          <div className="page-width trust-grid">
            <div className="trust-item"><span className="trust-star"><Star size={15} fill="currentColor" /></span><span><strong>5.0</strong><small>Google rating</small></span></div>
            <div className="trust-item"><span className="trust-number">30</span><span><strong>Reviews</strong><small>From our travellers</small></span></div>
            <div className="trust-item"><Compass size={22} /><span><strong>Local experts</strong><small>Rooted in Himachal</small></span></div>
            <div className="trust-item"><RouteIcon size={22} /><span><strong>Made for you</strong><small>Every journey, considered</small></span></div>
          </div>
        </section>

        <section id="about" className="section about-section page-width">
          <div className="about-visual reveal"><img src={raftingImage} alt="Travellers enjoying a rafting adventure in North India" /><span className="image-caption">Travel further. Feel more.</span><div className="about-stamp"><span>ENI</span><small>Himalayan<br />travel co.</small></div></div>
          <div className="about-copy reveal">
            <p className="eyebrow">The people behind the journey</p>
            <h2>More than a journey.<br /><em>It's an experience.</em></h2>
            <p className="section-lead">Explore North India Travels is a locally operated travel agency based in Shoghi, Himachal Pradesh. We help travellers discover the beauty of North India through customized holiday packages, reliable cab services, hotel bookings and memorable Himalayan road trips.</p>
            <div className="highlight-list">
              {["Local travel knowledge", "Customized itineraries", "Mountain driving experience", "Family, honeymoon & group travel", "Hotel and cab booking assistance", "Pilgrimage journeys"].map((item) => <span key={item}><Check size={15} />{item}</span>)}
            </div>
            <div className="founders"><span>In good company</span><strong>Bhupender Sharma & Yugal Sharma</strong><small>Managing the details that make a journey memorable.</small></div>
          </div>
        </section>

        <section id="destinations" className="section destinations-section dark-section">
          <div className="page-width">
            <div className="section-heading reveal"><div><p className="eyebrow gold-eyebrow">Where will you go next?</p><h2>Discover the mountains.<br /><em>Find your adventure.</em></h2></div><p>From familiar favourites to far-flung valleys, let the landscape set the pace.</p></div>
            <div className="destination-grid">{destinations.map((destination, index) => <article className={`destination-card reveal destination-${index + 1}`} key={destination.name}><img src={destination.image} alt={`${destination.name} mountain landscape`} loading="lazy" /><div className="card-overlay" /><div className="destination-content"><span>{destination.eyebrow}</span><h3>{destination.name}</h3><p>{destination.description}</p><button onClick={() => scrollTo("planner")}>Explore destination <ArrowUpRight size={15} /></button></div></article>)}</div>
          </div>
        </section>

        <section id="packages" className="section packages-section page-width">
          <div className="section-heading centered reveal"><p className="eyebrow">Journeys, your way</p><h2>Find the perfect journey<br /><em>for your travel style.</em></h2><p>Packages are customized according to travel dates, group size and requirements. Contact our team for current pricing.</p></div>
          <div className="package-grid">{packages.map((item) => <article className="package-card reveal" key={item.name}><div className="package-image"><img src={item.image} alt={`${item.name} travel experience`} loading="lazy" /><span>{item.type}</span></div><div className="package-content"><h3>{item.name}</h3><p>{item.description}</p><button className="text-link" onClick={() => scrollTo("planner")}>Enquire now <ArrowUpRight size={16} /></button></div></article>)}</div>
        </section>

        <section id="cab-services" className="section cab-section">
          <div className="cab-image-wrap"><img src={fleetImage} alt="Travel vehicles ready for mountain journeys" loading="lazy" /></div>
          <div className="cab-copy"><p className="eyebrow">The road, made easy</p><h2>Comfortable rides.<br /><em>Experienced mountain travel.</em></h2><p className="section-lead">From local sightseeing to long-distance Himalayan journeys, explore North India with customized cab arrangements.</p><div className="service-grid">{services.map(({ icon: Icon, title, text }) => <div className="service-item" key={title}><Icon size={20} /><span><strong>{title}</strong><small>{text}</small></span></div>)}</div><button className="button button-dark" onClick={() => scrollTo("planner")}>Get a cab quote <ArrowUpRight size={17} /></button></div>
        </section>

        <section className="section why-section dark-section">
          <div className="page-width why-layout"><div className="why-intro reveal"><p className="eyebrow gold-eyebrow">A better way to travel</p><h2>Travel with people<br /><em>who know the mountains.</em></h2><p>When every turn matters, local perspective changes everything. We keep the journey considered, cooperative and personal.</p></div><div className="why-grid">{["Local travel expertise", "Cooperative service", "Reasonable cab pricing", "Smooth mountain driving", "Customized travel plans", "Easy WhatsApp communication"].map((item, index) => <div className="why-item reveal" key={item}><span>0{index + 1}</span><Check size={17} /><strong>{item}</strong></div>)}</div></div>
        </section>

        <section className="experiences-section">
          <div className="experiences-heading page-width reveal"><p className="eyebrow">Go beyond the itinerary</p><h2>Special travel <em>experiences.</em></h2></div>
          <div className="experience-collage page-width"><div className="experience-tile large reveal"><img src={bridgeImage} alt="A mountain bridge connecting a remote valley" loading="lazy" /><span>Himalayan road trips</span></div><div className="experience-tile reveal"><img src={snowCarImage} alt="Winter travel through snow-covered mountains" loading="lazy" /><span>Winter Spiti adventures</span></div><div className="experience-tile reveal"><img src={monasteryImage} alt="Spiritual journey through a Himalayan monastery landscape" loading="lazy" /><span>Spiritual journeys</span></div><div className="experience-quote reveal"><span className="quote-mark">“</span><p>Every road in the Himalaya has a story. Take the time to hear it.</p><small>— Explore North India Travels</small></div></div>
        </section>

        <section id="gallery" className="section gallery-section page-width">
          <div className="section-heading reveal"><div><p className="eyebrow">Postcards from the road</p><h2>Moments from<br /><em>the mountains.</em></h2></div><p>A glimpse of the places, people and roads that make North India impossible to forget.</p></div>
          <div className="gallery-grid">{gallery.map((item, index) => <button className={`gallery-item gallery-item-${index + 1} reveal`} key={item.image} onClick={() => setSelectedImage(index)} aria-label={`Open ${item.label} image`}><img src={item.image} alt={item.alt} loading="lazy" /><span>{item.label}</span></button>)}</div>
        </section>

        <section className="review-section dark-section"><div className="page-width review-layout reveal"><div><p className="eyebrow gold-eyebrow">Loved by travellers</p><h2>Trusted by travellers.<br /><em>Remembered for the journey.</em></h2></div><div className="review-score"><div className="score-top"><strong>5.0</strong><span>/ 5</span></div><div className="stars" aria-label="Five out of five stars"><Star fill="currentColor" /><Star fill="currentColor" /><Star fill="currentColor" /><Star fill="currentColor" /><Star fill="currentColor" /></div><p>30 Google Reviews</p></div><div className="review-notes"><span><Check size={15} />Cooperative service</span><span><Check size={15} />Reasonable cab pricing</span><span><Check size={15} />Helpful arrangements</span><span><Check size={15} />Smooth mountain driving</span></div></div></section>

        <section id="planner" className="section planner-section page-width">
          <div className="planner-intro reveal"><p className="eyebrow">Your next chapter</p><h2>Let's plan your<br /><em>next adventure.</em></h2><p>Tell us where you want to go. Our travel team will help you explore suitable travel arrangements.</p><div className="planner-contact"><a href="tel:+918219906343"><Phone size={18} />+91 82199 06343</a><span><MessageCircle size={18} />WhatsApp is our fastest way to connect</span></div></div>
          <form className="enquiry-form reveal" onSubmit={handleSubmit} noValidate><div className="form-header"><span>01 / 02</span><h3>Tell us about your trip</h3><p>We will take it from here.</p></div><div className="form-grid"><label className="field wide"><span>Full name <b>*</b></span><input value={form.name} onChange={(event) => updateField("name", event.target.value)} placeholder="Your name" /></label><label className="field"><span>WhatsApp / phone <b>*</b></span><input value={form.phone} onChange={(event) => updateField("phone", event.target.value)} placeholder="+91" inputMode="tel" /></label><label className="field"><span>Email address</span><input value={form.email} onChange={(event) => updateField("email", event.target.value)} placeholder="you@example.com" type="email" /></label><label className="field"><span>Travel destination <b>*</b></span><select value={form.destination} onChange={(event) => updateField("destination", event.target.value)}><option value="">Choose a destination</option>{destinationOptions.map((option) => <option key={option}>{option}</option>)}</select></label><label className="field"><span>Departure location</span><input value={form.departure} onChange={(event) => updateField("departure", event.target.value)} placeholder="Where will you start from?" /></label><label className="field"><span>Travel start date <b>*</b></span><input value={form.startDate} onChange={(event) => updateField("startDate", event.target.value)} type="date" /></label><label className="field"><span>Travel end date <b>*</b></span><input value={form.endDate} min={form.startDate || undefined} onChange={(event) => updateField("endDate", event.target.value)} type="date" /></label><label className="field"><span>Number of travellers <b>*</b></span><input value={form.travellers} onChange={(event) => updateField("travellers", event.target.value)} placeholder="e.g. 4" type="number" min="1" /></label><label className="field"><span>Adults</span><input value={form.adults} onChange={(event) => updateField("adults", event.target.value)} placeholder="e.g. 2" type="number" min="0" /></label><label className="field"><span>Children</span><input value={form.children} onChange={(event) => updateField("children", event.target.value)} placeholder="e.g. 2" type="number" min="0" /></label><label className="field wide"><span>Travel requirement</span><select value={form.requirement} onChange={(event) => updateField("requirement", event.target.value)}><option value="">What can we arrange?</option>{requirementOptions.map((option) => <option key={option}>{option}</option>)}</select></label><div className="field-options wide"><span>Also required</span><div><label className="check-option"><input checked={form.hotel} onChange={(event) => updateField("hotel", event.target.checked)} type="checkbox" /><span><Check size={13} /></span>Hotel booking</label><label className="check-option"><input checked={form.cab} onChange={(event) => updateField("cab", event.target.checked)} type="checkbox" /><span><Check size={13} /></span>Cab arrangement</label></div></div><label className="field wide"><span>Additional message</span><textarea value={form.message} onChange={(event) => updateField("message", event.target.value)} placeholder="Tell us what would make this trip special..." rows={3} /></label></div>{formError && <p className="form-error" role="alert">{formError}</p>}{submitted && <p className="form-success" role="status"><Check size={16} /> Your enquiry is ready in WhatsApp. We have not confirmed a booking yet.</p>}<button className="button button-gold form-submit" type="submit">Send enquiry on WhatsApp <MessageCircle size={18} /></button><p className="form-note">By sending this enquiry, you are asking our team to contact you about suitable arrangements.</p></form>
        </section>

        <section id="contact" className="section contact-section dark-section"><div className="page-width contact-layout"><div className="contact-copy reveal"><p className="eyebrow gold-eyebrow">Start the conversation</p><h2>Let's get your<br /><em>journey moving.</em></h2><div className="contact-details"><div><MapPin size={19} /><span><strong>Explore North India Travels</strong><small>Housing Board Colony, Shoghi,<br />Himachal Pradesh 171219, India.</small></span></div><div><Phone size={19} /><span><strong>+91 82199 06343</strong><small>Call or WhatsApp our team</small></span></div><div><Star size={19} fill="currentColor" /><span><strong>5.0 / 5 · 30 Reviews</strong><small>Google rated travel service</small></span></div></div><div className="contact-actions"><a href="tel:+918219906343" className="button button-light"><Phone size={17} />Call now</a><a href="https://wa.me/918219906343" target="_blank" rel="noreferrer" className="button button-outline-light"><MessageCircle size={17} />WhatsApp us</a></div><div className="hours"><strong>Operating hours</strong><span>Monday – Saturday: Open 24 Hours</span><span>Sunday: 12:00 AM – 8:00 PM</span><small>Please confirm availability for specific bookings and travel arrangements.</small></div></div><div className="map-frame reveal"><iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3418.7403914453475!2d77.11635187608489!3d31.033481874440742!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x218b2cdf9350cad1%3A0x3b5765b62395ecd8!2sExplore%20North%20India%20Travels!5e0!3m2!1sen!2sin!4v1798798438313!5m2!1sen!2sin" title="Explore North India Travels on Google Maps" loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen /></div></div></section>
      </main>

      <footer className="site-footer"><div className="page-width footer-top"><div className="footer-brand"><span className="brand-mark"><Mountain size={21} strokeWidth={1.5} /></span><strong>EXPLORE NORTH INDIA<br />TRAVELS</strong><p>Discover more. Travel better.<br />Experience North India.</p></div><div className="footer-links"><strong>Explore</strong>{navItems.slice(0, 5).map(([label, id]) => <button key={id} onClick={() => scrollTo(id)}>{label}</button>)}</div><div className="footer-links"><strong>Contact</strong><a href="tel:+918219906343">+91 82199 06343</a><span>Housing Board Colony, Shoghi,<br />Himachal Pradesh 171219</span><a href="https://wa.me/918219906343" target="_blank" rel="noreferrer">Chat on WhatsApp <ArrowUpRight size={14} /></a></div><div className="footer-mark"><span>ENI</span><small>Himalayan<br />travel co.</small></div></div><div className="page-width footer-bottom"><span>© 2027 Explore North India Travels. All Rights Reserved.</span><span>Made for the mountains <Mountain size={14} /></span></div></footer>

      {activeGalleryItem !== null && <div className="lightbox" role="dialog" aria-modal="true" aria-label="Image gallery" onClick={() => setSelectedImage(null)}><button className="lightbox-close" onClick={() => setSelectedImage(null)} aria-label="Close gallery"><X /></button><button className="lightbox-arrow lightbox-prev" onClick={(event) => { event.stopPropagation(); setSelectedImage((current) => current === null ? gallery.length - 1 : (current - 1 + gallery.length) % gallery.length); }} aria-label="Previous image"><ChevronLeft /></button><div className="lightbox-content" onClick={(event) => event.stopPropagation()}><img src={activeGalleryItem.image} alt={activeGalleryItem.alt} /><span>{activeGalleryItem.label}</span></div><button className="lightbox-arrow lightbox-next" onClick={(event) => { event.stopPropagation(); setSelectedImage((current) => current === null ? 0 : (current + 1) % gallery.length); }} aria-label="Next image"><ChevronRight /></button></div>}
    </div>
  );
}
