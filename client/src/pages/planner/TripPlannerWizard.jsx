import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { generateTripApi } from '../../api/trips';

export const TripPlannerWizard = ({ onNavigate, onTripGenerated }) => {
  const { token } = useAuth();
  const [step, setStep] = useState(1);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationStep, setGenerationStep] = useState(0);
  const [errorMsg, setErrorMsg] = useState(null);

  // Initial Empty Form State (No Hardcoded Defaults)
  const [form, setForm] = useState({
    fromLocation: '',
    destination: '',
    startDate: '',
    endDate: '',
    durationDays: 0,
    durationNights: 0,
    travelerType: 'Solo',
    travelersCount: 1,
    adultsCount: 1,
    childrenCount: 0,
    budget: '',
    budgetType: 'Total',
    budgetTier: 'Comfortable',
    transportPreference: 'Train',
    hotelPreference: 'Standard Hotel',
    hotelAmenities: ['Wi-Fi', 'Breakfast'],
    foodPreference: 'Local Food',
    restaurantTypes: [],
    interests: ['Nature', 'Sightseeing'],
    travelPace: 'Balanced',
    additionalNotes: ''
  });

  const updateForm = (key, val) => {
    setForm((prev) => ({ ...prev, [key]: val }));
  };

  const toggleArrayItem = (key, item) => {
    setForm((prev) => {
      const arr = prev[key] || [];
      if (arr.includes(item)) {
        return { ...prev, [key]: arr.filter((i) => i !== item) };
      } else {
        return { ...prev, [key]: [...arr, item] };
      }
    });
  };

  const handleDateChange = (start, end) => {
    const s = new Date(start);
    const e = new Date(end);
    if (!isNaN(s) && !isNaN(e) && e >= s) {
      const diffDays = Math.max(1, Math.ceil((e - s) / (1000 * 60 * 60 * 24)) + 1);
      const diffNights = Math.max(0, diffDays - 1);
      setForm((prev) => ({
        ...prev,
        startDate: start,
        endDate: end,
        durationDays: diffDays,
        durationNights: diffNights
      }));
    } else {
      setForm((prev) => ({ ...prev, startDate: start, endDate: end }));
    }
  };

  const handleNextStep = () => {
    setErrorMsg(null);
    if (step === 1 && (!form.fromLocation.trim() || !form.destination.trim())) {
      setErrorMsg('Please enter both your starting city and destination.');
      return;
    }
    if (step === 2 && (!form.startDate || !form.endDate)) {
      setErrorMsg('Please select your departure and return dates.');
      return;
    }
    if (step === 4 && (!form.budget || Number(form.budget) <= 0)) {
      setErrorMsg('Please enter your estimated budget amount.');
      return;
    }
    setStep((prev) => prev + 1);
  };

  const handleBuildTrip = async () => {
    setIsGenerating(true);
    setErrorMsg(null);

    const loadingSteps = [
      'Reading your travel choices',
      'Checking destination weather and places',
      'Matching hotels that fit your budget',
      'Finding local food and sightseeing spots',
      'Creating your daily trip plan'
    ];

    for (let i = 0; i < loadingSteps.length; i++) {
      setGenerationStep(i);
      await new Promise((resolve) => setTimeout(resolve, 500));
    }

    const payload = {
      ...form,
      fromLocation: form.fromLocation || 'Chennai',
      destination: form.destination || 'Munnar',
      budget: Number(form.budget) || 25000,
      startDate: form.startDate || new Date().toISOString().split('T')[0],
      endDate: form.endDate || new Date(Date.now() + 4 * 86400000).toISOString().split('T')[0]
    };

    const result = await generateTripApi(payload, token);
    if (result.success && result.data.trip) {
      if (onTripGenerated) {
        onTripGenerated(result.data.trip._id);
      } else {
        onNavigate('trips');
      }
    } else {
      setIsGenerating(false);
      setErrorMsg(result.error || 'Could not build trip plan. Please check your connection and try again.');
    }
  };

  const totalSteps = 9;

  if (isGenerating) {
    const stepsList = [
      'Reading your travel choices',
      'Checking destination weather and places',
      'Matching hotels that fit your budget',
      'Finding local food and sightseeing spots',
      'Creating your daily trip plan'
    ];

    return (
      <div className="min-h-[480px] flex flex-col items-center justify-center text-center p-8 md:p-12 bg-surface border border-outline-variant/30 rounded-2xl max-w-xl mx-auto my-8 shadow-sm">
        <div className="w-16 h-16 rounded-2xl bg-primary text-on-primary flex items-center justify-center mb-6 shadow-md animate-pulse">
          <span className="material-symbols-outlined text-[32px]">auto_awesome</span>
        </div>
        <h2 className="font-serif text-3xl text-primary font-bold mb-2">Creating Your Trip Plan</h2>
        <p className="text-xs sm:text-sm text-on-surface-variant font-sans mb-8 max-w-md">
          TripWise AI is building your personalized travel itinerary...
        </p>

        <div className="w-full space-y-3 text-left max-w-md bg-surface-container-low p-6 rounded-xl border border-outline-variant/30 font-sans">
          {stepsList.map((st, idx) => {
            const isDone = idx <= generationStep;
            return (
              <div key={idx} className={`flex items-center gap-3 text-xs sm:text-sm transition-opacity ${isDone ? 'opacity-100 font-semibold text-primary' : 'opacity-40 text-secondary'}`}>
                <span className="material-symbols-outlined text-primary text-base">{isDone ? 'check_circle' : 'radio_button_unchecked'}</span>
                <span>{st}</span>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto bg-surface border border-outline-variant/30 rounded-2xl p-6 sm:p-8 md:p-10 space-y-8 shadow-sm">
      {/* Header Stepper Bar */}
      <div className="flex justify-between items-center pb-6 border-b border-outline-variant/20">
        <div>
          <span className="text-xs font-sans font-bold uppercase tracking-wider text-secondary block mb-1">
            Step {step} of {totalSteps} — Plan a Trip
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl text-primary font-bold">Create Your Trip</h2>
        </div>
        <button 
          onClick={() => onNavigate('dashboard')} 
          className="text-xs font-sans font-semibold text-secondary hover:text-primary transition-colors px-3 py-1.5 rounded-lg border border-outline-variant/30"
        >
          Cancel
        </button>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-surface-container-high h-2 rounded-full overflow-hidden">
        <div className="bg-primary h-full transition-all duration-300 rounded-full" style={{ width: `${(step / totalSteps) * 100}%` }} />
      </div>

      {errorMsg && (
        <div className="p-4 bg-error-container/40 border border-error/30 text-error rounded-xl text-xs font-sans flex items-center gap-2">
          <span className="material-symbols-outlined text-base">error</span>
          <span>{errorMsg}</span>
        </div>
      )}

      {/* STEP 1: DESTINATION */}
      {step === 1 && (
        <div className="space-y-6">
          <div>
            <h3 className="font-serif text-2xl text-primary font-bold mb-1">Where are you going?</h3>
            <p className="text-xs sm:text-sm text-on-surface-variant font-sans">Enter your starting city and your destination.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 font-sans">
            <div>
              <label className="block text-xs font-bold text-primary mb-2">Starting From (City)</label>
              <input
                type="text"
                value={form.fromLocation}
                onChange={(e) => updateForm('fromLocation', e.target.value)}
                placeholder="e.g. Chennai, Bangalore, Mumbai"
                className="w-full h-12 px-4 rounded-xl border border-outline-variant/50 bg-background text-sm text-primary focus:outline-none focus:border-primary"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-primary mb-2">Destination (Place/City)</label>
              <input
                type="text"
                value={form.destination}
                onChange={(e) => updateForm('destination', e.target.value)}
                placeholder="e.g. Munnar, Ooty, Goa, Kerala"
                className="w-full h-12 px-4 rounded-xl border border-outline-variant/50 bg-background text-sm text-primary focus:outline-none focus:border-primary"
              />
            </div>
          </div>
        </div>
      )}

      {/* STEP 2: DATES */}
      {step === 2 && (
        <div className="space-y-6">
          <div>
            <h3 className="font-serif text-2xl text-primary font-bold mb-1">When are you traveling?</h3>
            <p className="text-xs sm:text-sm text-on-surface-variant font-sans">Select your start date and end date.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 font-sans">
            <div>
              <label className="block text-xs font-bold text-primary mb-2">Start Date</label>
              <input
                type="date"
                value={form.startDate}
                onChange={(e) => handleDateChange(e.target.value, form.endDate)}
                className="w-full h-12 px-4 rounded-xl border border-outline-variant/50 bg-background text-sm text-primary"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-primary mb-2">End Date</label>
              <input
                type="date"
                value={form.endDate}
                onChange={(e) => handleDateChange(form.startDate, e.target.value)}
                className="w-full h-12 px-4 rounded-xl border border-outline-variant/50 bg-background text-sm text-primary"
              />
            </div>
          </div>
          {form.durationDays > 0 && (
            <div className="p-4 bg-surface-container-low border border-outline-variant/30 rounded-xl text-center font-serif text-lg font-bold text-primary">
              {form.durationDays} Days / {form.durationNights} Nights Trip
            </div>
          )}
        </div>
      )}

      {/* STEP 3: TRAVELERS */}
      {step === 3 && (
        <div className="space-y-6">
          <div>
            <h3 className="font-serif text-2xl text-primary font-bold mb-1">Who is traveling?</h3>
            <p className="text-xs sm:text-sm text-on-surface-variant font-sans">Select who is coming on this trip.</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-sans">
            {['Solo', 'Couple', 'Family', 'Friends'].map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => updateForm('travelerType', type)}
                className={`p-4 rounded-xl border text-center transition-all ${
                  form.travelerType === type 
                    ? 'border-primary bg-primary text-on-primary font-bold shadow-sm' 
                    : 'border-outline-variant/50 text-secondary hover:border-primary/50'
                }`}
              >
                <span className="text-xs font-bold block">{type}</span>
              </button>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-4 font-sans">
            <div>
              <label className="block text-xs font-bold text-primary mb-2">Adults</label>
              <input
                type="number"
                min="1"
                value={form.adultsCount}
                onChange={(e) => {
                  const val = Math.max(1, Number(e.target.value));
                  updateForm('adultsCount', val);
                  updateForm('travelersCount', val + form.childrenCount);
                }}
                className="w-full h-12 px-4 rounded-xl border border-outline-variant/50 bg-background text-sm text-primary"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-primary mb-2">Children</label>
              <input
                type="number"
                min="0"
                value={form.childrenCount}
                onChange={(e) => {
                  const val = Math.max(0, Number(e.target.value));
                  updateForm('childrenCount', val);
                  updateForm('travelersCount', form.adultsCount + val);
                }}
                className="w-full h-12 px-4 rounded-xl border border-outline-variant/50 bg-background text-sm text-primary"
              />
            </div>
          </div>
        </div>
      )}

      {/* STEP 4: BUDGET */}
      {step === 4 && (
        <div className="space-y-6">
          <div>
            <h3 className="font-serif text-2xl text-primary font-bold mb-1">What is your budget?</h3>
            <p className="text-xs sm:text-sm text-on-surface-variant font-sans">Enter your total budget in Indian Rupees (₹).</p>
          </div>
          <div className="font-sans">
            <label className="block text-xs font-bold text-primary mb-2">Total Budget (₹)</label>
            <input
              type="number"
              step="1000"
              value={form.budget}
              onChange={(e) => updateForm('budget', e.target.value)}
              placeholder="e.g. 30000"
              className="w-full h-14 px-4 rounded-xl border border-outline-variant/50 bg-background text-2xl font-serif font-bold text-primary focus:outline-none focus:border-primary"
            />
          </div>
          <div className="font-sans">
            <label className="block text-xs font-bold text-primary mb-3">Budget Style</label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {['Budget', 'Comfortable', 'Premium', 'Luxury'].map((tier) => (
                <button
                  key={tier}
                  type="button"
                  onClick={() => updateForm('budgetTier', tier)}
                  className={`p-3.5 rounded-xl border text-xs font-bold transition ${
                    form.budgetTier === tier ? 'border-primary bg-primary text-on-primary' : 'border-outline-variant/50 text-secondary'
                  }`}
                >
                  {tier}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* STEP 5: TRANSPORTATION */}
      {step === 5 && (
        <div className="space-y-6">
          <div>
            <h3 className="font-serif text-2xl text-primary font-bold mb-1">How do you want to travel?</h3>
            <p className="text-xs sm:text-sm text-on-surface-variant font-sans">Choose your main mode of transport.</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 font-sans">
            {['Train', 'Flight', 'Bus', 'Private Car', 'Self Drive'].map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => updateForm('transportPreference', t)}
                className={`p-4 rounded-xl border text-xs font-bold transition ${
                  form.transportPreference === t ? 'border-primary bg-primary text-on-primary' : 'border-outline-variant/50 text-secondary'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* STEP 6: HOTEL & AMENITIES */}
      {step === 6 && (
        <div className="space-y-6">
          <div>
            <h3 className="font-serif text-2xl text-primary font-bold mb-1">Where do you want to stay?</h3>
            <p className="text-xs sm:text-sm text-on-surface-variant font-sans">Select hotel type and amenities.</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-sans">
            {['Budget Hotel', 'Standard Hotel', 'Resort', 'Boutique Hotel'].map((h) => (
              <button
                key={h}
                type="button"
                onClick={() => updateForm('hotelPreference', h)}
                className={`p-3.5 rounded-xl border text-xs font-bold transition ${
                  form.hotelPreference === h ? 'border-primary bg-primary text-on-primary' : 'border-outline-variant/50 text-secondary'
                }`}
              >
                {h}
              </button>
            ))}
          </div>
          <div className="font-sans">
            <label className="block text-xs font-bold text-primary mb-3">Amenities Needed</label>
            <div className="flex flex-wrap gap-2.5">
              {['Wi-Fi', 'Breakfast', 'Swimming Pool', 'AC Rooms', 'Balcony', 'Parking'].map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => toggleArrayItem('hotelAmenities', item)}
                  className={`px-4 py-2 rounded-xl border text-xs transition ${
                    form.hotelAmenities.includes(item) 
                      ? 'border-primary bg-primary text-on-primary font-bold' 
                      : 'border-outline-variant/40 text-secondary hover:border-primary/40'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* STEP 7: FOOD & INTERESTS */}
      {step === 7 && (
        <div className="space-y-6">
          <div>
            <h3 className="font-serif text-2xl text-primary font-bold mb-1">What food & places do you like?</h3>
            <p className="text-xs sm:text-sm text-on-surface-variant font-sans">Select your food preferences and travel interests.</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-4 font-sans">
            {['Local Food', 'Vegetarian', 'Non-Vegetarian', 'Cafes & Bistro', 'No Preference'].map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => updateForm('foodPreference', f)}
                className={`p-3 rounded-xl border text-xs font-bold transition ${
                  form.foodPreference === f ? 'border-primary bg-primary text-on-primary' : 'border-outline-variant/50 text-secondary'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
          <div className="font-sans">
            <label className="block text-xs font-bold text-primary mb-3">Things You Like To Do</label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {['Nature', 'Sightseeing', 'Culture', 'Photography', 'Shopping', 'Beaches', 'Waterfalls', 'Temples'].map((intr) => (
                <button
                  key={intr}
                  type="button"
                  onClick={() => toggleArrayItem('interests', intr)}
                  className={`p-3 rounded-xl border text-xs font-bold transition ${
                    form.interests.includes(intr) ? 'border-primary bg-primary text-on-primary' : 'border-outline-variant/50 text-secondary'
                  }`}
                >
                  {intr}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* STEP 8: TRAVEL PACE */}
      {step === 8 && (
        <div className="space-y-6">
          <div>
            <h3 className="font-serif text-2xl text-primary font-bold mb-1">How fast do you want to travel?</h3>
            <p className="text-xs sm:text-sm text-on-surface-variant font-sans">Choose how many places you want to visit each day.</p>
          </div>
          <div className="space-y-4 font-sans">
            {[
              { title: 'Relaxed', desc: 'Slow pace, 2 places per day with plenty of free time.' },
              { title: 'Balanced', desc: 'Normal pace, 3-4 places per day with good balance.' },
              { title: 'Packed', desc: 'Fast pace, visit maximum places each day.' }
            ].map((p) => (
              <div
                key={p.title}
                onClick={() => updateForm('travelPace', p.title)}
                className={`p-5 rounded-2xl border cursor-pointer transition ${
                  form.travelPace === p.title ? 'border-primary bg-surface-container-low font-semibold' : 'border-outline-variant/40 hover:border-primary/40'
                }`}
              >
                <h4 className="font-serif text-lg text-primary font-bold">{p.title} Pace</h4>
                <p className="text-xs text-secondary mt-1">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* STEP 9: REVIEW & GENERATE */}
      {step === 9 && (
        <div className="space-y-6">
          <div>
            <h3 className="font-serif text-2xl text-primary font-bold mb-1">Check your trip details</h3>
            <p className="text-xs sm:text-sm text-on-surface-variant font-sans">Review your choices before creating your plan.</p>
          </div>
          <div className="bg-surface-container-low p-6 rounded-2xl border border-outline-variant/30 space-y-3 text-xs sm:text-sm font-sans text-primary">
            <p><strong className="font-bold">Route:</strong> {form.fromLocation || 'Not specified'} → {form.destination || 'Not specified'}</p>
            <p><strong className="font-bold">Dates:</strong> {form.startDate || 'Not set'} to {form.endDate || 'Not set'} ({form.durationDays} Days / {form.durationNights} Nights)</p>
            <p><strong className="font-bold">Travelers:</strong> {form.travelersCount} Person ({form.travelerType})</p>
            <p><strong className="font-bold">Budget:</strong> ₹{form.budget ? Number(form.budget).toLocaleString() : 'Not set'} ({form.budgetTier})</p>
            <p><strong className="font-bold">Transport:</strong> {form.transportPreference}</p>
            <p><strong className="font-bold">Stay & Food:</strong> {form.hotelPreference} • {form.foodPreference}</p>
            <p><strong className="font-bold">Interests:</strong> {form.interests.length > 0 ? form.interests.join(', ') : 'General Sightseeing'}</p>
            <p><strong className="font-bold">Pace:</strong> {form.travelPace}</p>
          </div>

          <div className="font-sans">
            <label className="block text-xs font-bold text-primary mb-2">Special Requests (Optional)</label>
            <textarea
              rows="3"
              value={form.additionalNotes}
              onChange={(e) => updateForm('additionalNotes', e.target.value)}
              placeholder="e.g. Need quiet hotels, vegetarian restaurants nearby, or easy travel routes."
              className="w-full p-4 rounded-xl border border-outline-variant/50 bg-background text-xs sm:text-sm text-primary focus:outline-none focus:border-primary"
            />
          </div>
        </div>
      )}

      {/* Footer Navigation Buttons */}
      <div className="flex justify-between items-center pt-6 border-t border-outline-variant/20 font-sans">
        {step > 1 ? (
          <button
            type="button"
            onClick={() => setStep(step - 1)}
            className="px-6 py-3 border border-outline-variant/40 rounded-xl text-xs font-bold text-primary hover:bg-surface-container-low transition"
          >
            Back
          </button>
        ) : <div />}

        {step < totalSteps ? (
          <button
            type="button"
            onClick={handleNextStep}
            className="px-8 py-3.5 bg-primary text-on-primary font-bold rounded-xl text-xs sm:text-sm hover:bg-primary-container transition shadow-sm flex items-center gap-2"
          >
            <span>Next</span>
            <span className="material-symbols-outlined text-base">arrow_forward</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={handleBuildTrip}
            className="px-8 py-4 bg-primary text-on-primary font-bold rounded-xl text-xs sm:text-sm hover:bg-primary-container transition shadow-md flex items-center gap-2"
          >
            <span>Create My Trip Plan</span>
            <span className="material-symbols-outlined text-base">auto_awesome</span>
          </button>
        )}
      </div>
    </div>
  );
};


