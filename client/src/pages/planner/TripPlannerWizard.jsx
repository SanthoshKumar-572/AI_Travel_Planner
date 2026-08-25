import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { generateTripApi } from '../../api/trips';
import { Check, Loader2 } from 'lucide-react';

export const TripPlannerWizard = ({ onNavigate, onTripGenerated }) => {
  const { token } = useAuth();
  const [step, setStep] = useState(1);
  const [isGenerating, setIsGenerating] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);

  // Dynamic state-based generation progress steps
  const [generationSteps, setGenerationSteps] = useState([
    { id: 1, title: 'Reading your travel choices', status: 'pending' },
    { id: 2, title: 'Checking destination weather and places', status: 'pending' },
    { id: 3, title: 'Calculating estimated baseline costs', status: 'pending' },
    { id: 4, title: 'Finding local food and sightseeing spots', status: 'pending' },
    { id: 5, title: 'Creating your daily trip plan', status: 'pending' }
  ]);

  // Form State with explicit Budget Preference Selection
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
    transportPreference: 'Train',
    hotelPreference: 'Standard Hotel',
    hotelAmenities: ['Wi-Fi', 'Breakfast'],
    foodPreference: 'Local Food',
    restaurantTypes: [],
    interests: ['Nature', 'Sightseeing'],
    travelPace: 'Balanced',
    additionalNotes: '',
    budgetOption: 'Automatic', // 'Automatic' | 'Budget' | 'Balanced' | 'Luxury' | 'Custom'
    customBudget: ''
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

  const handleTravelerTypeChange = (type) => {
    setForm((prev) => {
      let adults = prev.adultsCount;
      let children = prev.childrenCount;

      if (type === 'Solo') {
        adults = 1;
        children = 0;
      } else if (type === 'Couple') {
        adults = 2;
        children = 0;
      } else if (type === 'Family') {
        adults = prev.adultsCount > 1 ? prev.adultsCount : 2;
        children = prev.childrenCount > 0 ? prev.childrenCount : 1;
      } else if (type === 'Friends') {
        adults = prev.adultsCount > 1 ? prev.adultsCount : 3;
        children = 0;
      }

      return {
        ...prev,
        travelerType: type,
        adultsCount: adults,
        childrenCount: children,
        travelersCount: adults + children
      };
    });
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
    if (step === 3 && (form.adultsCount + form.childrenCount) <= 0) {
      setErrorMsg('Please select at least 1 traveler for your trip.');
      return;
    }
    if (step === 8 && form.budgetOption === 'Custom') {
      if (!form.customBudget || isNaN(form.customBudget) || Number(form.customBudget) <= 0) {
        setErrorMsg('Please enter a valid target budget amount in ₹ INR.');
        return;
      }
    }
    setStep((prev) => prev + 1);
  };

  const handleBuildTrip = async () => {
    setIsGenerating(true);
    setErrorMsg(null);

    // Initial state: Step 1 starts processing, others pending
    setGenerationSteps([
      { id: 1, title: 'Reading your travel choices', status: 'processing' },
      { id: 2, title: 'Checking destination weather and places', status: 'pending' },
      { id: 3, title: 'Calculating estimated baseline costs', status: 'pending' },
      { id: 4, title: 'Finding local food and sightseeing spots', status: 'pending' },
      { id: 5, title: 'Creating your daily trip plan', status: 'pending' }
    ]);

    const updateStepStatus = (activeIdx, activeStatus) => {
      setGenerationSteps((prev) =>
        prev.map((stepItem, idx) => {
          if (idx < activeIdx) return { ...stepItem, status: 'completed' };
          if (idx === activeIdx) return { ...stepItem, status: activeStatus };
          return { ...stepItem, status: 'pending' };
        })
      );
    };

    const payload = {
      ...form,
      fromLocation: form.fromLocation || 'Chennai',
      destination: form.destination || 'Munnar',
      startDate: form.startDate || new Date().toISOString().split('T')[0],
      endDate: form.endDate || new Date(Date.now() + 4 * 86400000).toISOString().split('T')[0],
      budgetTier: form.budgetOption === 'Budget' ? 'Budget' 
        : form.budgetOption === 'Luxury' ? 'Premium' 
        : form.budgetOption === 'Balanced' ? 'Comfortable' 
        : 'Comfortable',
      budget: form.budgetOption === 'Custom' && form.customBudget ? Number(form.customBudget) : 0,
      budgetType: 'Total'
    };

    try {
      // Step 1: Processing -> Complete, Step 2 Processing
      await new Promise((r) => setTimeout(r, 600));
      updateStepStatus(1, 'processing');

      // Step 2: Processing -> Complete, Step 3 Processing
      await new Promise((r) => setTimeout(r, 700));
      updateStepStatus(2, 'processing');

      // Trigger API call concurrently
      const apiPromise = generateTripApi(payload, token);

      // Step 3: Processing -> Complete, Step 4 Processing
      await new Promise((r) => setTimeout(r, 750));
      updateStepStatus(3, 'processing');

      // Step 4: Processing -> Complete, Step 5 Processing
      await new Promise((r) => setTimeout(r, 700));
      updateStepStatus(4, 'processing');

      const result = await apiPromise;

      if (result.success && result.data.trip) {
        // Step 5 Completed -> All 5 steps completed!
        setGenerationSteps((prev) => prev.map((s) => ({ ...s, status: 'completed' })));

        // Pause 750ms so user sees all 5 green checkmarks & "✓ Your trip is ready!"
        await new Promise((r) => setTimeout(r, 750));

        if (onTripGenerated) {
          onTripGenerated(result.data.trip._id);
        } else {
          onNavigate('trips');
        }
      } else {
        setIsGenerating(false);
        setErrorMsg(result.error || 'Could not build trip plan. Please check your connection and try again.');
      }
    } catch (err) {
      setIsGenerating(false);
      setErrorMsg('An unexpected error occurred during trip generation.');
    }
  };

  const totalSteps = 9;

  if (isGenerating) {
    const allCompleted = generationSteps.every((s) => s.status === 'completed');

    return (
      <div className="min-h-[480px] flex flex-col items-center justify-center text-center p-8 md:p-12 bg-[#F8F6F1] border border-[#E2DFD7] rounded-3xl max-w-xl mx-auto my-8 shadow-sm font-sans">
        <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-sm transition-all duration-500 ${
          allCompleted ? 'bg-[#4B8561] text-white scale-110' : 'bg-[#4B8561]/10 text-[#4B8561] animate-pulse'
        }`}>
          {allCompleted ? (
            <Check className="w-8 h-8 stroke-[3]" />
          ) : (
            <span className="material-symbols-outlined text-[32px]">auto_awesome</span>
          )}
        </div>

        {allCompleted ? (
          <h2 className="font-serif text-2xl sm:text-3xl text-[#4B8561] font-bold mb-2 flex items-center justify-center gap-2">
            <span>✓ Your trip is ready!</span>
          </h2>
        ) : (
          <h2 className="font-serif text-2xl sm:text-3xl text-[#1F2921] font-bold mb-2">
            Creating Your Trip Plan
          </h2>
        )}

        <p className="text-xs sm:text-sm text-[#6E756F] font-normal mb-8 max-w-md">
          {allCompleted 
            ? 'Redirecting to your personalized travel itinerary...' 
            : 'TripWise AI is building your personalized travel itinerary...'}
        </p>

        <div className="w-full space-y-3.5 text-left max-w-md bg-white p-6 rounded-2xl border border-[#E2DFD7] shadow-2xs font-sans">
          {generationSteps.map((st, idx) => {
            const isCompleted = st.status === 'completed';
            const isProcessing = st.status === 'processing';
            const isPending = st.status === 'pending';

            return (
              <div 
                key={st.id} 
                className={`flex items-center justify-between gap-3 text-xs sm:text-sm p-1 transition-all duration-300 ${
                  isCompleted ? 'text-[#1F2921] font-medium' : isProcessing ? 'text-[#1F2921] font-semibold' : 'text-[#8C928D]'
                }`}
              >
                <div className="flex items-center gap-3">
                  {isCompleted && (
                    <div className="w-5 h-5 rounded-full bg-[#4B8561] text-white flex items-center justify-center shrink-0 transition-transform duration-300 scale-110 shadow-2xs">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </div>
                  )}
                  {isProcessing && (
                    <div className="w-5 h-5 rounded-full border-2 border-[#4B8561] text-[#4B8561] flex items-center justify-center shrink-0">
                      <Loader2 className="w-3 h-3 animate-spin" />
                    </div>
                  )}
                  {isPending && (
                    <div className="w-5 h-5 rounded-full border border-[#C5C2BA] text-[#8C928D] flex items-center justify-center text-[10px] font-bold shrink-0">
                      {idx + 1}
                    </div>
                  )}
                  <span className={isProcessing ? 'text-[#1F2921]' : isPending ? 'text-[#8C928D]' : 'text-[#1F2921]'}>
                    {st.title}
                  </span>
                </div>

                {isProcessing && (
                  <span className="text-[11px] text-[#4B8561] font-medium bg-[#E8F2EC] px-2.5 py-0.5 rounded-full animate-pulse shrink-0">
                    In progress...
                  </span>
                )}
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
                onClick={() => handleTravelerTypeChange(type)}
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
                min="0"
                value={form.adultsCount}
                onChange={(e) => {
                  const val = Math.max(0, Number(e.target.value));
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

      {/* STEP 4: TRANSPORTATION */}
      {step === 4 && (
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

      {/* STEP 5: HOTEL & AMENITIES */}
      {step === 5 && (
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

      {/* STEP 6: FOOD & INTERESTS */}
      {step === 6 && (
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

      {/* STEP 7: TRAVEL PACE */}
      {step === 7 && (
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

      {/* STEP 8: BUDGET PREFERENCE OPTION */}
      {step === 8 && (
        <div className="space-y-6">
          <div>
            <h3 className="font-serif text-2xl text-primary font-bold mb-1">Which budget option do you prefer?</h3>
            <p className="text-xs sm:text-sm text-on-surface-variant font-sans">Select how you want TripWise AI to calculate your trip budget before generating your plan.</p>
          </div>

          <div className="space-y-3 font-sans">
            {[
              {
                id: 'Automatic',
                icon: 'auto_awesome',
                badge: 'Recommended',
                title: 'AI Smart Auto-Estimate',
                desc: 'Let AI calculate the realistic cost automatically based on your destination, stay & transport choices.'
              },
              {
                id: 'Budget',
                icon: 'savings',
                badge: 'Maximum Savings',
                title: 'Budget-Friendly (Economical)',
                desc: 'Focus on saving money with clean value stays, shared transport & budget dining.'
              },
              {
                id: 'Balanced',
                icon: 'balance',
                badge: 'Popular',
                title: 'Balanced Comfort (Standard)',
                desc: 'Best balance of comfort & cost with standard hotel stay and sightseeing highlights.'
              },
              {
                id: 'Luxury',
                icon: 'hotel_class',
                badge: 'Premium Experience',
                title: 'Luxury & Premium',
                desc: 'Top resort stay, private AC transfers, gourmet dining and premium experiences.'
              },
              {
                id: 'Custom',
                icon: 'tune',
                badge: 'Custom Budget',
                title: 'Custom Target Budget',
                desc: 'Specify your exact maximum total budget amount in ₹ INR.'
              }
            ].map((option) => {
              const isSelected = form.budgetOption === option.id;
              return (
                <div
                  key={option.id}
                  onClick={() => updateForm('budgetOption', option.id)}
                  className={`p-4 sm:p-5 rounded-2xl border cursor-pointer transition-all ${
                    isSelected
                      ? 'border-primary bg-surface-container-low font-semibold shadow-sm'
                      : 'border-outline-variant/40 hover:border-primary/40'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                      isSelected ? 'bg-primary text-on-primary' : 'bg-surface-container-high text-secondary'
                    }`}>
                      <span className="material-symbols-outlined text-xl">{option.icon}</span>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <h4 className="font-serif text-base sm:text-lg text-primary font-bold">{option.title}</h4>
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">
                          {option.badge}
                        </span>
                      </div>
                      <p className="text-xs text-secondary leading-relaxed">{option.desc}</p>

                      {option.id === 'Custom' && isSelected && (
                        <div className="mt-4 pt-3 border-t border-outline-variant/30" onClick={(e) => e.stopPropagation()}>
                          <label className="block text-xs font-bold text-primary mb-2">Enter Total Target Budget (₹ INR)</label>
                          <div className="relative max-w-xs">
                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-bold text-secondary">₹</span>
                            <input
                              type="number"
                              min="1000"
                              step="500"
                              value={form.customBudget}
                              onChange={(e) => updateForm('customBudget', e.target.value)}
                              placeholder="e.g. 20000"
                              className="w-full h-11 pl-9 pr-4 rounded-xl border border-outline-variant/50 bg-background text-sm text-primary focus:outline-none focus:border-primary font-sans"
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* STEP 9: REVIEW & CALCULATE PLAN */}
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

            <div className="p-3 bg-primary/10 border border-primary/20 rounded-xl text-primary font-medium flex items-center justify-between flex-wrap gap-2">
              <div>
                <span className="block text-[11px] font-bold uppercase tracking-wider text-secondary">Selected Budget Option</span>
                <span className="font-bold text-sm">
                  {form.budgetOption === 'Automatic' && '🤖 AI Smart Auto-Estimate'}
                  {form.budgetOption === 'Budget' && '💰 Budget-Friendly (Economical)'}
                  {form.budgetOption === 'Balanced' && '⚖️ Balanced Comfort (Standard)'}
                  {form.budgetOption === 'Luxury' && '⭐ Luxury & Premium'}
                  {form.budgetOption === 'Custom' && `🎯 Custom Target (₹${Number(form.customBudget || 0).toLocaleString()})`}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setStep(8)}
                className="text-xs font-bold text-primary underline hover:opacity-80"
              >
                Change Option
              </button>
            </div>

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
