import React, { useState } from 'react';
import { Mail, CheckCircle2 } from 'lucide-react';

export default function NewsletterBanner() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email && email.includes('@')) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative -mb-24 z-20">
      {/* Floating Black Card */}
      <div className="bg-black rounded-3xl sm:rounded-4xl p-6 sm:p-12 text-white shadow-2xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Title */}
          <div className="lg:col-span-7">
            <h3 className="font-integral text-3xl sm:text-5xl font-black text-white leading-tight uppercase">
              STAY UP TO DATE ABOUT OUR LATEST OFFERS
            </h3>
          </div>

          {/* Right Email Form */}
          <div className="lg:col-span-5 space-y-3.5">
            {subscribed ? (
              <div className="p-4 bg-white/10 rounded-full flex items-center justify-center gap-2 text-white text-sm font-medium">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <span>Thank you! You are on the VIP offer frequency.</span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3">
                <div className="relative">
                  <Mail className="w-5 h-5 text-black/40 absolute left-4 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="w-full bg-white text-black placeholder-black/40 rounded-full pl-12 pr-4 py-3.5 text-sm outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-full bg-white hover:bg-neutral-100 text-black font-semibold text-sm transition-colors cursor-pointer shadow"
                >
                  Subscribe to Newsletter
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
