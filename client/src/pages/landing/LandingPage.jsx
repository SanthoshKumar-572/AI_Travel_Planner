import React, { useState, useEffect } from 'react';

export const LandingPage = ({ onNavigate }) => {
  const [activeNav, setActiveNav] = useState('explore');

  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        { id: 'destinations', name: 'explore' },
        { id: 'how-it-works', name: 'how-it-works' },
        { id: 'stories', name: 'stories' },
      ];

      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveNav(section.name);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, name, targetId) => {
    e.preventDefault();
    setActiveNav(name);
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="font-body-md antialiased bg-ivory-bg text-on-surface selection:bg-secondary-fixed selection:text-on-secondary-fixed min-h-screen">
      <style>{`
        .journal-line {
          position: relative;
        }
        .journal-line::before {
          content: '';
          position: absolute;
          left: 0;
          top: 0;
          bottom: 0;
          width: 1px;
          background-color: #E8EAE3;
        }
        .route-path {
          stroke-dasharray: 4 4;
          animation: dash 20s linear infinite;
        }
        @keyframes dash {
          to {
            stroke-dashoffset: -1000;
          }
        }
        .hover-underline {
          position: relative;
        }
        .hover-underline::after {
          content: '';
          position: absolute;
          width: 100%;
          transform: scaleX(0);
          height: 1px;
          bottom: 0;
          left: 0;
          background-color: currentColor;
          transform-origin: bottom right;
          transition: transform 0.25s ease-out;
        }
        .hover-underline:hover::after {
          transform: scaleX(1);
          transform-origin: bottom left;
        }
      `}</style>

      {/* TopNavBar */}
      <nav className="sticky top-0 z-50 bg-ivory-bg border-b border-mist-divider w-full px-6 md:px-margin-page py-4 max-w-7xl mx-auto flex justify-between items-center duration-300 ease-in-out">
        <div className="flex items-center gap-8 md:gap-12">
          <div 
            onClick={() => onNavigate('landing')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <img 
              src="/logo.png" 
              alt="TripWise AI Logo" 
              className="h-10 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
            <span className="font-headline-md text-headline-md text-primary italic">
              TripWise <span className="font-label-mono text-xs uppercase tracking-widest not-italic text-secondary">AI</span>
            </span>
          </div>

          <div className="hidden md:flex gap-8">
            <a 
              href="#destinations" 
              onClick={(e) => handleNavClick(e, 'explore', 'destinations')}
              className={`pb-1 font-label-mono text-label-mono transition-all duration-300 relative ${
                activeNav === 'explore' 
                  ? 'text-primary border-b-2 border-primary' 
                  : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              Explore
            </a>
            <a 
              href="#destinations" 
              onClick={(e) => handleNavClick(e, 'destinations', 'destinations')}
              className={`pb-1 font-label-mono text-label-mono transition-all duration-300 relative ${
                activeNav === 'destinations' 
                  ? 'text-primary border-b-2 border-primary' 
                  : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              Destinations
            </a>
            <a 
              href="#how-it-works" 
              onClick={(e) => handleNavClick(e, 'how-it-works', 'how-it-works')}
              className={`pb-1 font-label-mono text-label-mono transition-all duration-300 relative ${
                activeNav === 'how-it-works' 
                  ? 'text-primary border-b-2 border-primary' 
                  : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              How It Works
            </a>
            <a 
              href="#stories" 
              onClick={(e) => handleNavClick(e, 'stories', 'stories')}
              className={`pb-1 font-label-mono text-label-mono transition-all duration-300 relative ${
                activeNav === 'stories' 
                  ? 'text-primary border-b-2 border-primary' 
                  : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              Travel Ideas
            </a>
          </div>
        </div>

        <div className="flex items-center gap-4 sm:gap-6">
          <button 
            onClick={() => onNavigate('login')}
            className="text-primary font-label-mono text-label-mono hover-underline"
          >
            Sign In
          </button>
          <button 
            onClick={() => onNavigate('register')}
            className="bg-secondary text-on-secondary px-5 sm:px-6 py-2.5 sm:py-3 rounded font-label-mono text-label-mono hover:bg-opacity-90 transition-all shadow-sm flex items-center gap-2"
          >
            <span>Get Started</span>
          </button>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <section className="relative h-[85vh] min-h-[550px] w-full max-w-7xl mx-auto md:px-margin-page py-4 md:py-stack-md">
          <div className="relative w-full h-full overflow-hidden border border-mist-divider">
            <img 
              className="absolute inset-0 w-full h-full object-cover" 
              alt="Misty tea plantations in Munnar, rolling green hills" 
              src="/hero-bg.jpg"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/75 via-primary/30 to-transparent" />
            <div className="absolute bottom-0 left-0 p-6 md:p-12 w-full max-w-3xl">
              <span className="font-label-mono text-label-mono text-on-secondary mb-4 block tracking-widest">KERALA · INDIA</span>
              <h1 className="font-headline-xl text-headline-xl text-on-secondary mb-6 leading-tight">
                Go somewhere<br />worth remembering.
              </h1>
              <p className="font-body-lg text-body-lg text-on-secondary/90 mb-8 max-w-xl">
                Thoughtfully crafted AI itineraries for the discerning traveler. We build journeys that prioritize discovery over rushing.
              </p>
              <div className="flex flex-wrap gap-4 items-center">
                <button 
                  onClick={() => onNavigate('plan')}
                  className="bg-secondary text-on-secondary px-8 py-4 rounded font-label-mono text-label-mono hover:bg-opacity-90 transition-all flex items-center gap-2 shadow-sm"
                >
                  <span>Plan My Trip</span>
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </button>
                <a 
                  href="#destinations" 
                  className="text-on-secondary font-label-mono text-label-mono hover-underline px-4 py-4 flex items-center gap-2"
                >
                  <span>Explore Destinations</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Destination Explorer */}
        <section className="py-stack-lg max-w-7xl mx-auto px-6 md:px-margin-page" id="destinations">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="font-headline-lg text-headline-lg text-primary mb-2">Curated Escapes</h2>
              <p className="font-body-md text-body-md text-on-surface-variant">Where thoughtful explorers go.</p>
            </div>
            <button 
              onClick={() => onNavigate('register')}
              className="hidden md:flex text-primary font-label-mono text-label-mono items-center gap-1 hover-underline"
            >
              <span>View All Directory</span> 
              <span className="material-symbols-outlined text-sm">north_east</span>
            </button>
          </div>

          <div className="flex overflow-x-auto gap-6 pb-8 snap-x hide-scrollbar" style={{ scrollbarWidth: 'none' }}>
            {/* Destination 1 */}
            <div 
              onClick={() => onNavigate('register')}
              className="group relative flex-none w-[280px] md:w-[320px] aspect-[3/4] snap-start overflow-hidden border border-mist-divider cursor-pointer"
            >
              <img 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                alt="Lush green tea gardens of Munnar" 
                src="/hero-bg.jpg"
              />
              <div className="absolute inset-0 bg-primary/20 group-hover:bg-primary/40 transition-colors duration-500" />
              <div className="absolute inset-x-0 bottom-0 p-6 flex flex-col justify-end h-full">
                <h3 className="font-headline-md text-headline-md text-on-secondary mb-1">Munnar</h3>
                <p className="font-label-mono text-label-mono text-on-secondary/80 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  5 Days · 4 Nights <span className="material-symbols-outlined align-middle text-sm ml-1">arrow_forward</span>
                </p>
              </div>
            </div>

            {/* Destination 2 */}
            <div 
              onClick={() => onNavigate('register')}
              className="group relative flex-none w-[280px] md:w-[320px] aspect-[3/4] snap-start overflow-hidden border border-mist-divider cursor-pointer"
            >
              <img 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                alt="Mountain scenery in Ooty" 
                src="https://images.pexels.com/photos/3408744/pexels-photo-3408744.jpeg?auto=compress&cs=tinysrgb&w=800"
              />
              <div className="absolute inset-0 bg-primary/20 group-hover:bg-primary/40 transition-colors duration-500" />
              <div className="absolute inset-x-0 bottom-0 p-6 flex flex-col justify-end h-full">
                <h3 className="font-headline-md text-headline-md text-on-secondary mb-1">Ooty</h3>
                <p className="font-label-mono text-label-mono text-on-secondary/80 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  4 Days · 3 Nights <span className="material-symbols-outlined align-middle text-sm ml-1">arrow_forward</span>
                </p>
              </div>
            </div>

            {/* Destination 3 */}
            <div 
              onClick={() => onNavigate('register')}
              className="group relative flex-none w-[280px] md:w-[320px] aspect-[3/4] snap-start overflow-hidden border border-mist-divider cursor-pointer"
            >
              <img 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                alt="Fort Kochi heritage streets" 
                src="https://images.pexels.com/photos/1007427/pexels-photo-1007427.jpeg?auto=compress&cs=tinysrgb&w=800"
              />
              <div className="absolute inset-0 bg-primary/20 group-hover:bg-primary/40 transition-colors duration-500" />
              <div className="absolute inset-x-0 bottom-0 p-6 flex flex-col justify-end h-full">
                <h3 className="font-headline-md text-headline-md text-on-secondary mb-1">Kochi</h3>
                <p className="font-label-mono text-label-mono text-on-secondary/80 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  3 Days · 2 Nights <span className="material-symbols-outlined align-middle text-sm ml-1">arrow_forward</span>
                </p>
              </div>
            </div>

            {/* Destination 4 */}
            <div 
              onClick={() => onNavigate('register')}
              className="group relative flex-none w-[280px] md:w-[320px] aspect-[3/4] snap-start overflow-hidden border border-mist-divider cursor-pointer"
            >
              <img 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                alt="Intricate architecture in Jaipur" 
                src="https://images.pexels.com/photos/3581369/pexels-photo-3581369.jpeg?auto=compress&cs=tinysrgb&w=800"
              />
              <div className="absolute inset-0 bg-primary/20 group-hover:bg-primary/40 transition-colors duration-500" />
              <div className="absolute inset-x-0 bottom-0 p-6 flex flex-col justify-end h-full">
                <h3 className="font-headline-md text-headline-md text-on-secondary mb-1">Jaipur</h3>
                <p className="font-label-mono text-label-mono text-on-secondary/80 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  6 Days · 5 Nights <span className="material-symbols-outlined align-middle text-sm ml-1">arrow_forward</span>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Travel Stories (Asymmetric Layout) */}
        <section className="py-stack-xl max-w-7xl mx-auto px-6 md:px-margin-page border-t border-mist-divider" id="stories">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-grid">
            <div className="md:col-span-4 flex flex-col justify-center mb-8 md:mb-0 pr-0 md:pr-8">
              <span className="font-label-mono text-label-mono text-outline uppercase tracking-wider mb-4">Travel Stories</span>
              <h2 className="font-headline-lg text-headline-lg text-primary mb-6 leading-tight">Pages from the field.</h2>
              <p className="font-body-md text-body-md text-on-surface-variant mb-8">
                Our AI model and editorial system explore the nuances of each destination, looking past the obvious to find the authentic pulse of a place.
              </p>
              <button 
                onClick={() => onNavigate('register')}
                className="text-primary font-label-mono text-label-mono items-center gap-2 hover-underline w-max flex"
              >
                <span>Read the Journal</span>
                <span className="material-symbols-outlined align-middle text-sm">arrow_forward</span>
              </button>
            </div>
            <div className="md:col-span-8">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
                {/* Large Feature */}
                <div className="col-span-2 row-span-2 group relative overflow-hidden border border-mist-divider aspect-[4/3] md:aspect-auto">
                  <img 
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
                    alt="Munnar tea plantations morning light" 
                    src="https://images.pexels.com/photos/2583852/pexels-photo-2583852.jpeg?auto=compress&cs=tinysrgb&w=800"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent" />
                  <div className="absolute bottom-0 left-0 p-6 w-full">
                    <span className="font-label-mono text-label-mono text-on-secondary mb-2 block">ESSAY · KERALA</span>
                    <h3 className="font-headline-md text-headline-md text-on-secondary">The Quiet Hills of Munnar</h3>
                  </div>
                </div>
                {/* Small Square */}
                <div className="col-span-1 row-span-1 group relative overflow-hidden border border-mist-divider aspect-square hidden md:block">
                  <img 
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
                    alt="Kochi colonial architecture details" 
                    src="https://images.pexels.com/photos/1007427/pexels-photo-1007427.jpeg?auto=compress&cs=tinysrgb&w=800"
                  />
                  <div className="absolute inset-0 bg-primary/20" />
                </div>
                {/* Small Horizontal */}
                <div className="col-span-2 md:col-span-1 row-span-1 group relative overflow-hidden border border-mist-divider aspect-[2/1] md:aspect-square">
                  <img 
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
                    alt="Artisan craft work in Jaipur" 
                    src="https://images.pexels.com/photos/3581369/pexels-photo-3581369.jpeg?auto=compress&cs=tinysrgb&w=800"
                  />
                  <div className="absolute inset-0 bg-primary/20" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works (Minimalist Steps) */}
        <section className="py-stack-xl bg-surface-container-low border-y border-mist-divider" id="how-it-works">
          <div className="max-w-7xl mx-auto px-6 md:px-margin-page">
            <div className="text-center mb-16">
              <h2 className="font-headline-lg text-headline-lg text-primary mb-4">The Process</h2>
              <p className="font-body-md text-body-md text-on-surface-variant max-w-xl mx-auto">A methodical approach to crafting your perfect departure.</p>
            </div>
            <div className="relative">
              {/* SVG Route Line */}
              <svg className="hidden md:block absolute top-12 left-1/2 -translate-x-1/2 w-[80%] h-32 pointer-events-none" fill="none" viewBox="0 0 800 100" xmlns="http://www.w3.org/2000/svg">
                <path className="route-path" d="M 0,50 Q 200,10 400,50 T 800,50" fill="none" stroke="#c6c6cd" strokeWidth="1" />
              </svg>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center relative z-10">
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 bg-ivory-bg border border-mist-divider rounded-full flex items-center justify-center font-headline-md text-headline-md text-primary mb-6 shadow-sm">
                    01
                  </div>
                  <h3 className="font-headline-md text-headline-md text-primary mb-3 text-lg">Consultation</h3>
                  <p className="font-body-md text-body-md text-on-surface-variant">Share your preferences, pace, and interests. Google Gemini AI listens first, plans second.</p>
                </div>
                <div className="flex flex-col items-center mt-0 md:mt-8">
                  <div className="w-16 h-16 bg-ivory-bg border border-mist-divider rounded-full flex items-center justify-center font-headline-md text-headline-md text-primary mb-6 shadow-sm">
                    02
                  </div>
                  <h3 className="font-headline-md text-headline-md text-primary mb-3 text-lg">Curation</h3>
                  <p className="font-body-md text-body-md text-on-surface-variant">TripWise algorithms design a balanced itinerary, selecting specific lodgings and Pexels photography.</p>
                </div>
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 bg-primary text-on-primary border border-primary rounded-full flex items-center justify-center font-headline-md text-headline-md mb-6 shadow-sm">
                    03
                  </div>
                  <h3 className="font-headline-md text-headline-md text-primary mb-3 text-lg">Departure</h3>
                  <p className="font-body-md text-body-md text-on-surface-variant">Travel with a beautifully bound physical and digital executive PDF journal detailing your days.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Trip Preview / Itinerary Journal Style */}
        <section className="py-stack-xl max-w-7xl mx-auto px-6 md:px-margin-page">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5 flex flex-col justify-center">
              <h2 className="font-headline-lg text-headline-lg text-primary mb-6">Your journey,<br />beautifully organized.</h2>
              <p className="font-body-md text-body-md text-on-surface-variant mb-8">
                We ditch the chaotic spreadsheets for a clean, chronological ledger. Every detail is considered, from weather forecasts to daily budget tracking.
              </p>
              <div className="bg-surface-container-low border border-mist-divider p-6 mb-8 w-full max-w-sm">
                <span className="font-label-mono text-label-mono text-outline uppercase tracking-wider block mb-4 border-b border-mist-divider pb-2">Day 02 Overview</span>
                <ul className="space-y-4">
                  <li className="flex justify-between items-center">
                    <span className="font-body-md text-body-md text-on-surface-variant">Forecast</span>
                    <span className="font-label-mono text-label-mono text-primary flex items-center gap-1">22°C <span class="material-symbols-outlined text-sm">wb_sunny</span></span>
                  </li>
                  <li className="flex justify-between items-center">
                    <span className="font-body-md text-body-md text-on-surface-variant">Pace</span>
                    <span className="font-label-mono text-label-mono text-amber-highlight">Moderate</span>
                  </li>
                  <li className="flex justify-between items-center">
                    <span className="font-body-md text-body-md text-on-surface-variant">Est. Daily Budget</span>
                    <span className="font-label-mono text-label-mono text-primary">₹4,200</span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="lg:col-span-7 pl-0 lg:pl-12">
              <div className="border border-mist-divider bg-ivory-bg p-8 md:p-12 shadow-sm relative">
                {/* Decorative top edge like a notepad */}
                <div className="absolute top-0 left-0 w-full h-2 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPgo8cmVjdCB3aWR0aD0iOCIgaGVpZ2h0PSI4IiBmaWxsPSIjRkRGQ0Y5IiAvPgo8Y2lyY2xlIGN4PSI0IiBjeT0iNCIgcj0iMiIgZmlsbD0iI0U4RUFFMyIgLz4KPC9zdmc+')] bg-repeat-x" />
                <div className="mb-8 border-b border-mist-divider pb-4 flex justify-between items-end mt-4">
                  <div>
                    <span className="font-label-mono text-label-mono text-outline block mb-1">THURSDAY, OCT 12</span>
                    <h3 className="font-headline-md text-headline-md text-primary">The High Estates</h3>
                  </div>
                  <span className="font-label-mono text-label-mono text-outline">MUNNAR</span>
                </div>
                <div className="space-y-8 journal-line pl-6 ml-2">
                  {/* Item 1 */}
                  <div className="relative">
                    <div className="absolute -left-[31px] top-1 w-3 h-3 rounded-full border-2 border-secondary bg-ivory-bg" />
                    <div className="flex flex-col md:flex-row md:items-baseline gap-2 md:gap-6 mb-1">
                      <span className="font-label-mono text-label-mono text-secondary w-16 shrink-0">07:30</span>
                      <h4 className="font-headline-md text-lg text-primary">Breakfast at Windermere</h4>
                    </div>
                    <p className="font-body-md text-body-md text-on-surface-variant md:ml-22">Local appam and stew overlooking the valley mist.</p>
                  </div>
                  {/* Item 2 */}
                  <div className="relative">
                    <div className="absolute -left-[31px] top-1 w-3 h-3 rounded-full border-2 border-amber-highlight bg-ivory-bg" />
                    <div className="flex flex-col md:flex-row md:items-baseline gap-2 md:gap-6 mb-1">
                      <span className="font-label-mono text-label-mono text-amber-highlight w-16 shrink-0">09:00</span>
                      <h4 className="font-headline-md text-lg text-primary">Kolukkumalai Tea Walk</h4>
                    </div>
                    <p className="font-body-md text-body-md text-on-surface-variant md:ml-22 mb-3">Guided walk through the world's highest organic tea estate. Moderate incline, wear sturdy boots.</p>
                    <img 
                      className="w-full md:w-2/3 h-32 object-cover border border-mist-divider md:ml-22" 
                      alt="Tea plantation green leaves" 
                      src="https://images.pexels.com/photos/2583852/pexels-photo-2583852.jpeg?auto=compress&cs=tinysrgb&w=600"
                    />
                  </div>
                  {/* Item 3 */}
                  <div className="relative">
                    <div className="absolute -left-[31px] top-1 w-3 h-3 rounded-full border-2 border-primary bg-ivory-bg" />
                    <div className="flex flex-col md:flex-row md:items-baseline gap-2 md:gap-6 mb-1">
                      <span className="font-label-mono text-label-mono text-primary w-16 shrink-0">13:30</span>
                      <h4 className="font-headline-md text-lg text-primary">Planter's Lunch</h4>
                    </div>
                    <p className="font-body-md text-body-md text-on-surface-variant md:ml-22">Traditional Kerala thali served on banana leaf at the estate bungalow.</p>
                  </div>
                </div>
                <div className="mt-12 pt-6 border-t border-mist-divider flex justify-between items-center">
                  <span className="font-label-mono text-label-mono text-outline">PAGE 04</span>
                  <div className="flex gap-2">
                    <span className="w-2 h-2 rounded-full bg-mist-divider" />
                    <span className="w-2 h-2 rounded-full bg-secondary" />
                    <span className="w-2 h-2 rounded-full bg-mist-divider" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-stack-xl border-t border-mist-divider">
          <div className="w-full px-6 md:px-margin-page max-w-7xl mx-auto">
            <div className="relative w-full aspect-[21/9] min-h-[380px] border border-mist-divider overflow-hidden flex items-center justify-center">
              <img 
                className="absolute inset-0 w-full h-full object-cover" 
                alt="Winding mountain road amidst lush green forests" 
                src="https://images.pexels.com/photos/3408744/pexels-photo-3408744.jpeg?auto=compress&cs=tinysrgb&w=1600"
              />
              <div className="absolute inset-0 bg-primary/50" />
              <div className="relative z-10 text-center p-8 max-w-2xl">
                <h2 className="font-headline-xl text-headline-xl text-on-secondary mb-6">Your next journey starts here.</h2>
                <button 
                  onClick={() => onNavigate('plan')}
                  className="inline-block bg-secondary text-on-secondary px-8 py-4 rounded font-label-mono text-label-mono hover:bg-opacity-90 transition-all shadow-sm"
                >
                  Begin Planning
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-ivory-bg border-t border-mist-divider bg-surface-container-low px-6 md:px-margin-page py-stack-lg max-w-7xl mx-auto transition-all duration-200">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter-grid">
          <div className="md:col-span-1 flex flex-col justify-between h-full">
            <div>
              <div 
                onClick={() => onNavigate('landing')}
                className="flex items-center gap-3 cursor-pointer group mb-6"
              >
                <img src="/logo.png" alt="TripWise AI Logo" className="h-8 w-auto object-contain" />
                <span className="font-headline-md text-headline-md text-primary italic">TripWise</span>
              </div>
              <p className="font-body-md text-body-md text-on-surface-variant max-w-xs mb-8">
                Thoughtful itineraries for the discerning traveler.
              </p>
            </div>
            <p className="font-label-mono text-label-mono text-on-surface-variant">
              © TripWise AI Editorial. All rights reserved.
            </p>
          </div>
          <div className="md:col-span-1">
            <h4 className="font-label-mono text-label-mono text-primary mb-4 uppercase tracking-wider">Explore</h4>
            <ul className="space-y-3 font-body-md text-body-md">
              <li><a onClick={() => onNavigate('register')} className="text-on-surface-variant hover:text-amber-highlight transition-colors cursor-pointer" href="#destinations">Destinations</a></li>
              <li><a onClick={() => onNavigate('register')} className="text-on-surface-variant hover:text-amber-highlight transition-colors cursor-pointer" href="#stories">Travel Ideas</a></li>
              <li><a onClick={() => onNavigate('register')} className="text-on-surface-variant hover:text-amber-highlight transition-colors cursor-pointer" href="#how-it-works">How It Works</a></li>
            </ul>
          </div>
          <div className="md:col-span-1">
            <h4 className="font-label-mono text-label-mono text-primary mb-4 uppercase tracking-wider">Account</h4>
            <ul className="space-y-3 font-body-md text-body-md">
              <li><button onClick={() => onNavigate('login')} className="text-on-surface-variant hover:text-amber-highlight transition-colors">Sign In</button></li>
              <li><button onClick={() => onNavigate('register')} className="text-on-surface-variant hover:text-amber-highlight transition-colors">Create Account</button></li>
            </ul>
          </div>
          <div className="md:col-span-1 flex flex-col justify-between items-start md:items-end">
            <div className="w-full text-left md:text-right mb-8 md:mb-0">
              <h4 className="font-label-mono text-label-mono text-primary mb-4 uppercase tracking-wider">Legal</h4>
              <ul className="space-y-3 font-body-md text-body-md">
                <li><button onClick={() => onNavigate('login')} className="text-on-surface-variant hover:text-amber-highlight transition-colors">Privacy Policy</button></li>
                <li><button onClick={() => onNavigate('login')} className="text-on-surface-variant hover:text-amber-highlight transition-colors">Terms of Service</button></li>
              </ul>
            </div>
            <span className="font-label-mono text-label-mono text-outline block">
              10.0889° N · 77.0595° E
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
};
