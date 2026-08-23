import React, { useState } from 'react';
import { PlaceDetailsModal } from '../../components/common/PlaceDetailsModal';

export const ExplorePage = ({ onNavigate }) => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedPlace, setSelectedPlace] = useState(null);

  const categories = ['All', 'Hill Stations', 'Coast & Beaches', 'Heritage & Culture', 'Monsoon Trails'];

  const destinations = [
    {
      id: 1,
      name: 'Munnar & Nilgiri Hills',
      category: 'Hill Stations',
      tagline: 'Mist-clad tea plantations, estate bungalows, and quiet mountain air.',
      description: 'Explore green rolling hills, historic tea processing museums, and cool mountain weather.',
      estBudget: '₹45,000',
      image: 'https://images.pexels.com/photos/1583244/pexels-photo-1583244.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      id: 2,
      name: 'Ooty & Coonoor',
      category: 'Monsoon Trails',
      tagline: 'Colonial charm, Nilgiri mountain railway, and pine forest walks.',
      description: 'Ride the Nilgiri steam toy train, wander around Ooty Botanical Gardens, and enjoy serene lake views.',
      estBudget: '₹38,000',
      image: 'https://images.pexels.com/photos/3408744/pexels-photo-3408744.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      id: 3,
      name: 'Pondicherry Coast',
      category: 'Coast & Beaches',
      tagline: 'French quarter villas, seaside promenades, and artisanal bakeries.',
      description: 'Walk through French colonial streets, visit Auroville, and enjoy sunset promenades by the beach.',
      estBudget: '₹35,000',
      image: 'https://images.pexels.com/photos/10070972/pexels-photo-10070972.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      id: 4,
      name: 'Kerala Backwaters',
      category: 'Coast & Beaches',
      tagline: 'Private luxury houseboats gliding through palm-fringed lagoons.',
      description: 'Relax on a private houseboat cruising through Alleppey backwater canals with authentic traditional food.',
      estBudget: '₹55,000',
      image: 'https://images.pexels.com/photos/962464/pexels-photo-962464.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      id: 5,
      name: 'Madurai & Chettinad',
      category: 'Heritage & Culture',
      tagline: 'Dravidian stone temples, grand Chettinad mansions, and spice trails.',
      description: 'Marvel at Meenakshi Amman Temple stone carvings and explore ancient Chettinad heritage mansions.',
      estBudget: '₹32,000',
      image: 'https://images.pexels.com/photos/2161467/pexels-photo-2161467.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      id: 6,
      name: 'Coorg Coffee Estates',
      category: 'Hill Stations',
      tagline: 'Private plantation stays, spice gardens, and cascading waterfalls.',
      description: 'Stay inside lush green coffee plantations, visit Abbey Falls, and savor fresh estate brewed coffee.',
      estBudget: '₹40,000',
      image: 'https://images.pexels.com/photos/247599/pexels-photo-247599.jpeg?auto=compress&cs=tinysrgb&w=800'
    }
  ];

  const filtered = selectedCategory === 'All'
    ? destinations
    : destinations.filter((d) => d.category === selectedCategory);

  return (
    <div className="space-y-12">
      {/* Editorial Header */}
      <div className="border-b border-outline-variant/30 pb-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <span className="text-xs font-sans font-semibold uppercase tracking-widest text-secondary block mb-2">
            Curated Portfolio
          </span>
          <h1 className="font-serif text-4xl md:text-5xl text-primary leading-tight">
            Curated Locales & Regions
          </h1>
          <p className="text-sm text-on-surface-variant mt-2 max-w-xl">
            Explore seasonal travel destinations across South India selected for cultural authenticity and luxury. Click any place to view detailed travel info!
          </p>
        </div>

        <button
          onClick={() => onNavigate('plan')}
          className="bg-primary text-on-primary border border-outline-variant/30 px-8 py-3.5 text-xs font-sans font-semibold uppercase tracking-widest hover:bg-primary-container transition-colors shadow-sm"
        >
          Draft Custom Plan
        </button>
      </div>

      {/* Category Tabs */}
      <div className="flex overflow-x-auto gap-3 pb-2 text-xs font-sans uppercase tracking-wider border-b border-outline-variant/20">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-5 py-2.5 transition-colors shrink-0 ${
              selectedCategory === cat
                ? 'bg-primary text-on-primary font-semibold'
                : 'text-secondary hover:text-primary bg-surface-container-low border border-outline-variant/30'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Asymmetric Gallery Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {filtered.map((dest) => (
          <div
            key={dest.id}
            onClick={() => setSelectedPlace(dest)}
            className="group cursor-pointer bg-surface border border-outline-variant/30 overflow-hidden hover:border-primary/50 transition-all duration-300 rounded-2xl shadow-sm hover:shadow-md"
          >
            <div className="overflow-hidden aspect-[4/3] bg-surface-variant relative">
              <img
                src={dest.image}
                alt={dest.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute top-3 left-3 bg-surface/90 backdrop-blur-md px-3 py-1 text-[10px] font-sans font-semibold uppercase tracking-widest text-primary border border-outline-variant/40 rounded-full">
                {dest.category}
              </div>
            </div>

            <div className="p-6 space-y-3">
              <div className="flex justify-between items-baseline">
                <h3 className="font-serif text-2xl text-primary group-hover:text-tertiary-container transition-colors">
                  {dest.name}
                </h3>
                <span className="font-serif text-sm font-semibold text-primary">{dest.estBudget}</span>
              </div>
              <p className="text-xs text-on-surface-variant leading-relaxed">
                {dest.tagline}
              </p>
              <div className="pt-3 border-t border-outline-variant/20 flex justify-between items-center text-xs font-sans font-semibold uppercase tracking-widest text-primary group-hover:translate-x-1 transition-transform">
                <span>View Place Details</span>
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Place Details Modal */}
      <PlaceDetailsModal 
        place={selectedPlace} 
        destination={selectedPlace?.name || ''} 
        onClose={() => setSelectedPlace(null)} 
        onOpenChat={(prompt) => {
          setSelectedPlace(null);
          onNavigate('assistant');
        }} 
      />
    </div>
  );
};


