import React, { useState, useEffect } from 'react';
import { PaywallPlan } from '../types';
import { DUMMY_PAYWALL_PLANS, MOCK_PAYMENT_STEPS } from '../utils';
import { playMeow, playPurr } from '../audio';
import { Lock, CreditCard, Sparkles, CheckCircle, Ticket, Heart, ShieldAlert, AlertCircle, ShoppingBag } from 'lucide-react';

interface PaywallModalProps {
  city: string;
  punCity: string;
  onSuccess: () => void;
  onIncrementPurchases: () => void;
}

export default function PaywallModal({
  city,
  punCity,
  onSuccess,
  onIncrementPurchases,
}: PaywallModalProps) {
  const [selectedPlan, setSelectedPlan] = useState<PaywallPlan>(DUMMY_PAYWALL_PLANS[0]);
  const [paymentPhase, setPaymentPhase] = useState<'idle' | 'cardNumber' | 'processing' | 'success'>('idle');
  
  // Fake Credit Card input states
  const [cardName, setCardName] = useState('Catnip Enthusiast');
  const [cardNumber, setCardNumber] = useState('4444 2222 9999 1111');
  const [cardExpiry, setCardExpiry] = useState('09/29');
  const [cardCvv, setCardCvv] = useState('NIP');
  
  // Custom billing terminal text steps
  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  // Cycle through funny payment logs
  useEffect(() => {
    if (paymentPhase === 'processing') {
      setCurrentStepIndex(0);
      const interval = setInterval(() => {
        setCurrentStepIndex(prev => {
          if (prev >= MOCK_PAYMENT_STEPS.length - 1) {
            clearInterval(interval);
            setTimeout(() => {
              setPaymentPhase('success');
              playPurr();
              onIncrementPurchases();
            }, 600);
            return prev;
          }
          return prev + 1;
        });
      }, 500);

      return () => clearInterval(interval);
    }
  }, [paymentPhase]);

  // Handle successful billing
  const handlePaymentSuccess = () => {
    playMeow();
    onSuccess();
  };

  return (
    <div id="paywall-container" className="bg-[#FFF8E7] border-4 border-art-brown rounded-none p-6 md:p-8 shadow-[8px_8px_0px_0px_#3D2B1F] relative overflow-hidden text-art-brown">
      
      {/* Absolute decorative warning banner strip */}
      <div className="absolute top-0 left-0 w-full bg-art-orange h-2 border-b-2 border-art-brown" />
      
      {paymentPhase === 'idle' && (
        <div id="paywall-plans-screen" className="flex flex-col gap-6 pt-2">
          {/* Header */}
          <div className="text-center max-w-xl mx-auto">
            <div className="mx-auto w-12 h-12 bg-art-yellow border-2 border-art-brown rounded-none flex items-center justify-center text-art-brown mb-4 shadow-[3px_3px_0px_0px_#3D2B1F]">
              <Lock className="w-5 h-5 stroke-[2.5]" />
            </div>
            <h2 className="text-2xl md:text-3xl font-black text-art-brown uppercase tracking-tight leading-none italic">
              🔒 FORECAST HELD UN-FUR-TUNATELY BEHIND <span className="underline decoration-art-orange decoration-4">PURR-CHASE WALL</span>
            </h2>
            <p className="text-xs text-art-brown/70 mt-2.5 font-mono font-bold uppercase tracking-wider">
              Secure Feline Connection &bull; Micro-Transactions Enabled
            </p>
            <p className="text-sm text-art-brown font-bold mt-4 leading-relaxed">
              Our Feline Meteorologists marked the forecast for <strong className="text-art-orange font-black italic uppercase">“{punCity}”</strong> as top-secret raw research intellectual property. Trade tokens below to reveal today's optimal napping conditions!
            </p>
          </div>

          {/* Pricing Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-2">
            {DUMMY_PAYWALL_PLANS.map((plan) => {
              const active = selectedPlan.id === plan.id;
              return (
                <button
                  key={plan.id}
                  onClick={() => {
                    setSelectedPlan(plan);
                    playMeow();
                  }}
                  className={`text-left rounded-none p-4 border-4 transition duration-200 cursor-pointer flex flex-col justify-between relative ${
                    active
                      ? 'bg-art-yellow border-art-brown shadow-[4px_4px_0px_0px_#3D2B1F]'
                      : 'bg-white border-art-brown/40 hover:border-art-brown hover:bg-white/80'
                  }`}
                >
                  {plan.badge && (
                    <span className="absolute -top-3.5 right-4 bg-art-orange text-white font-mono font-black uppercase text-[8px] tracking-widest px-2 py-1 border-2 border-art-brown shadow-[2px_2px_0px_0px_#3D2B1F]">
                      {plan.badge}
                    </span>
                  )}

                  <div>
                    <h3 className="text-xs font-black text-art-brown font-mono uppercase tracking-wider">{plan.name}</h3>
                    <p className="text-xs text-art-brown/85 mt-2 font-medium leading-normal">{plan.description}</p>
                  </div>

                  <div className="mt-5 pt-3 border-t-2 border-art-brown/20 w-full flex items-baseline justify-between">
                    <div>
                      <span className="text-lg font-black text-art-brown">{plan.price}</span>
                      {plan.savings && (
                        <p className="text-[10px] text-art-brown font-black uppercase tracking-tight italic">{plan.savings}</p>
                      )}
                    </div>
                    {active && (
                      <CheckCircle className="w-5 h-5 text-[#3a9e62] fill-white" />
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Checkout Footer */}
          <div className="pt-4 border-t-2 border-art-brown/20 flex flex-col md:flex-row items-center justify-between gap-4 mt-2">
            <div className="flex items-center gap-2 text-art-brown/75 text-xs font-mono font-bold">
              <ShieldAlert className="w-4 h-4 text-art-orange" />
              <span>No returns unless you can fit into the cardboard box.</span>
            </div>
            
            <button
              id="checkout-trigger"
              onClick={() => {
                setPaymentPhase('cardNumber');
                playPurr();
              }}
              className="px-6 py-4 w-full md:w-auto bg-[#FF8B13] hover:bg-[#ff9c34] text-white font-black uppercase text-xs tracking-wider rounded-none cursor-pointer border-4 border-art-brown shadow-[4px_4px_0px_0px_#3D2B1F] active:translate-y-0.5 active:shadow-[1px_1px_0px_0px_#3D2B1F] transition-all flex items-center justify-center gap-2"
            >
              <CreditCard className="w-4 h-4 stroke-[2.5]" />
              Unlock Forecast with Card ({selectedPlan.price})
            </button>
          </div>
        </div>
      )}

      {/* Credit Card Input Screen */}
      {paymentPhase === 'cardNumber' && (
        <div id="credit-card-form" className="max-w-md mx-auto flex flex-col gap-6 pt-2">
          <div className="text-center">
            <h3 className="text-xl font-black text-art-brown flex items-center justify-center gap-2 uppercase italic">
              💳 <span className="underline decoration-art-yellow decoration-4">CAT-PAY TERMINAL</span>
            </h3>
            <p className="text-xs text-art-brown/70 mt-1 font-mono font-bold">
              ENTERING SECURE SANDBOXED PORT {window.location.port || '3000'}
            </p>
          </div>

          {/* Visual Funny Credit Card */}
          <div className="bg-art-yellow p-5 rounded-none border-4 border-art-brown shadow-[6px_6px_0px_0px_#3D2B1F] relative overflow-hidden text-art-brown font-mono">
            {/* Hologram / Chip */}
            <div className="absolute top-2 right-2 flex gap-1">
              <div className="w-5 h-5 bg-white/40 rounded-sm border-2 border-art-brown" />
              <div className="w-5 h-5 bg-art-orange/20 rounded-sm border-2 border-art-brown" />
            </div>
            
            <div className="text-[10px] font-black tracking-widest text-art-brown/70 uppercase">KITTY CAPITAL</div>
            <div className="w-9 h-7 bg-white rounded-none border-2 border-art-brown my-3 flex items-center justify-center text-xs text-art-brown font-bold shadow-inner font-sans">
              🐾
            </div>

            <div className="text-lg md:text-xl font-black tracking-widest text-art-brown py-1 font-mono">
              {cardNumber || '•••• •••• •••• ••••'}
            </div>

            <div className="flex justify-between items-end mt-4">
              <div>
                <div className="text-[8px] text-art-brown/65 uppercase font-bold leading-none">Card Holder</div>
                <div className="text-xs font-extrabold uppercase">{cardName || 'Your Name'}</div>
              </div>
              <div className="flex gap-4">
                <div>
                  <div className="text-[8px] text-art-brown/65 uppercase font-bold leading-none">Expires</div>
                  <div className="text-xs font-extrabold">{cardExpiry || 'MM/YY'}</div>
                </div>
                <div>
                  <div className="text-[8px] text-art-brown/65 uppercase font-bold leading-none">CVV</div>
                  <div className="text-xs font-extrabold">{cardCvv || 'MEOW'}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Form Fields */}
          <div className="flex flex-col gap-3 text-xs md:text-sm">
            <div>
              <label className="block text-art-brown font-mono font-black uppercase mb-1">Name on card</label>
              <input
                type="text"
                value={cardName}
                onChange={(e) => setCardName(e.target.value)}
                placeholder="e.g. Cat McWhiskers"
                className="w-full bg-white border-2 border-art-brown text-art-brown p-2.5 outline-none focus:bg-art-cream font-bold"
              />
            </div>
            <div>
              <label className="block text-art-brown font-mono font-black uppercase mb-1">Card number</label>
              <input
                type="text"
                value={cardNumber}
                onChange={(e) => setCardNumber(e.target.value)}
                placeholder="4444 3333 2222 1111"
                className="w-full bg-white border-2 border-art-brown text-art-brown p-2.5 outline-none focus:bg-art-cream font-mono font-bold"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-art-brown font-mono font-black uppercase mb-1">Expiration Date</label>
                <input
                  type="text"
                  value={cardExpiry}
                  onChange={(e) => setCardExpiry(e.target.value)}
                  placeholder="09/29"
                  className="w-full bg-white border-2 border-art-brown text-art-brown p-2.5 outline-none focus:bg-art-cream font-mono font-bold"
                />
              </div>
              <div>
                <label className="block text-art-brown font-mono font-black uppercase mb-1">Security CVV</label>
                <input
                  type="text"
                  maxLength={4}
                  value={cardCvv}
                  onChange={(e) => setCardCvv(e.target.value)}
                  placeholder="NIP"
                  className="w-full bg-white border-2 border-art-brown text-art-brown p-2.5 outline-none focus:bg-art-cream font-mono font-bold"
                />
              </div>
            </div>
          </div>

          {/* Checkout Confirm/Cancel */}
          <div className="flex gap-3 mt-2">
            <button
              onClick={() => {
                setPaymentPhase('idle');
                playMeow();
              }}
              className="flex-1 p-3 bg-white hover:bg-art-cream text-art-brown border-2 border-art-brown text-xs font-black transition-all uppercase rounded-none"
            >
              Cancel
            </button>
            <button
              onClick={() => {
                setPaymentPhase('processing');
                playPurr();
              }}
              className="flex-1 p-3 bg-art-orange hover:bg-[#ff9c34] text-white border-2 border-art-brown text-xs font-black transition-all uppercase tracking-wider rounded-none shadow-[2px_2px_0px_0px_#3D2B1F]"
            >
              Pay {selectedPlan.price}
            </button>
          </div>
        </div>
      )}

      {/* Processing Shell */}
      {paymentPhase === 'processing' && (
        <div id="payment-loading-screen" className="max-w-md mx-auto text-center py-8">
          <div className="animate-spin rounded-none h-10 w-10 border-4 border-art-orange border-t-white mx-auto mb-6 shadow-[3px_3px_0px_0px_#3D2B1F]" />
          <h3 className="text-xl font-black text-art-brown uppercase tracking-tight italic">
            💳 PROCESSING BILLING...
          </h3>
          <p className="text-xs font-mono font-bold text-art-brown/65 uppercase mt-1">Transaction Node # {Math.floor(Math.random() * 900 + 100)}</p>

          <div id="processing-logs" className="mt-6 bg-white border-4 border-art-brown rounded-none p-4 text-left font-mono text-xs text-art-brown shadow-inner h-36 flex flex-col justify-end">
            <div className="space-y-1 overflow-hidden">
              {MOCK_PAYMENT_STEPS.slice(0, currentStepIndex + 1).map((step, idx) => (
                <div key={idx} className="flex items-center gap-1.5 animate-fadeIn font-extrabold text-[#3D2B1F]">
                  <span className="text-art-orange">&gt;&gt;</span>
                  <span className={idx === currentStepIndex ? 'text-art-orange font-black underline' : 'text-art-brown/80'}>{step}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Success Shell */}
      {paymentPhase === 'success' && (
        <div id="payment-success-screen" className="max-w-md mx-auto text-center py-6 flex flex-col items-center">
          <div className="w-16 h-16 bg-art-green border-4 border-art-brown rounded-none flex items-center justify-center text-[#3a9e62] mb-6 shadow-[4px_4px_0px_0px_#3D2B1F] animate-scaleIn">
            <CheckCircle className="w-8 h-8 stroke-[3]" />
          </div>
          <h3 className="text-2xl font-black text-art-brown uppercase tracking-tight leading-none italic">
            PURR-CHASE CONFIRMED!
          </h3>
          <p className="text-xs font-mono font-black text-[#FF8B13] uppercase mt-1">
            Transaction Code: TX_MEOW_{Math.floor(Math.random() * 89999 + 10000)}
          </p>

          <p className="text-sm text-art-brown font-bold my-6 leading-relaxed">
            Funds have been successfully retrieved from your couch cushion cardboard cache! The feline alliance honors your warm-place token transaction.
          </p>

          <button
            onClick={handlePaymentSuccess}
            className="w-full py-4 bg-art-green hover:bg-[#d0f3cf] border-4 border-art-brown text-art-brown font-black uppercase text-xs tracking-wider rounded-none cursor-pointer shadow-[4px_4px_0px_0px_#3D2B1F] active:translate-y-0.5 active:shadow-[1px_1px_0px_0px_#3D2B1F] transition-all flex items-center justify-center gap-2"
          >
            <ShoppingBag className="w-4 h-4 stroke-[2.5]" />
            Reveal Forecast for {punCity}!
          </button>
        </div>
      )}

    </div>
  );
}
