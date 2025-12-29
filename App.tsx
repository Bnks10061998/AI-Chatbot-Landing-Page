
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import ChatWidget from './components/ChatWidget';
import DemoModal from './components/DemoModal';
import { FEATURES, PRICING, TESTIMONIALS, FAQS, INTEGRATIONS } from './constants';

const App: React.FC = () => {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
      setShowScrollTop(window.scrollY > 400);
    };

    const handleInternalLinkClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest('a');
      if (anchor && anchor.hash && anchor.origin === window.location.origin) {
        e.preventDefault();
        const element = document.querySelector(anchor.hash);
        if (element) {
          const top = element.getBoundingClientRect().top + window.pageYOffset - 80;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    document.addEventListener('click', handleInternalLinkClick);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('click', handleInternalLinkClick);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background Blobs */}
      <div className="blob -top-24 -left-24"></div>
      <div className="blob top-1/2 -right-24 opacity-50"></div>
      
      <Navbar />

      {/* Hero Section */}
      <header className="pt-32 pb-48 px-6 overflow-hidden relative min-h-[95vh] flex items-center">
        {/* Subtle Background Waves */}
        <div className="absolute inset-0 z-0 pointer-events-none opacity-20">
          <svg className="absolute w-[200%] h-full top-0 left-0 animate-drift-slow" viewBox="0 0 1000 1000" preserveAspectRatio="none">
            <path d="M0,500 C150,400 350,600 500,500 C650,400 850,600 1000,500 L1000,1000 L0,1000 Z" fill="url(#grad1)" opacity="0.1" />
            <path d="M0,600 C200,500 400,700 600,600 C800,500 1000,700 1200,600 L1200,1000 L0,1000 Z" fill="url(#grad1)" opacity="0.05" />
            <defs>
              <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" style={{ stopColor: '#6366f1', stopOpacity: 1 }} />
                <stop offset="100%" style={{ stopColor: '#a855f7', stopOpacity: 1 }} />
              </linearGradient>
            </defs>
          </svg>
          <svg className="absolute w-[200%] h-full top-20 left-0 animate-drift" viewBox="0 0 1000 1000" preserveAspectRatio="none">
            <path d="M0,550 C200,450 400,650 600,550 C800,450 1000,650 1200,550 L1200,1000 L0,1000 Z" fill="url(#grad2)" opacity="0.08" />
            <defs>
              <linearGradient id="grad2" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" style={{ stopColor: '#4f46e5', stopOpacity: 1 }} />
                <stop offset="100%" style={{ stopColor: '#c084fc', stopOpacity: 1 }} />
              </linearGradient>
            </defs>
          </svg>
        </div>

        <div className="container mx-auto grid lg:grid-cols-2 gap-12 items-center relative z-20">
          <div className="text-center lg:text-left space-y-8 max-w-2xl mx-auto lg:mx-0">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-bold uppercase tracking-widest">
              <span className="flex h-2 w-2 rounded-full bg-indigo-400 animate-pulse"></span>
              <span>Next-Gen AI Technology</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold leading-[1.1] tracking-tight">
              Revolutionize Customer <br />
              <span className="gradient-text">Support with AI</span>
            </h1>
            <p className="text-xl text-gray-400 leading-relaxed max-w-xl mx-auto lg:mx-0">
              Meet Nova, your 24/7 intelligent assistant. Automate 80% of your support queries and boost customer satisfaction instantly.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-6">
              <a href="#pricing" className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-full font-bold text-lg shadow-xl shadow-indigo-600/20 transition-all hover:-translate-y-1 flex items-center justify-center">
                Try for Free
              </a>
              <button 
                onClick={() => setIsDemoModalOpen(true)}
                className="w-full sm:w-auto glass hover:bg-white/10 px-8 py-4 rounded-full font-bold text-lg transition-all flex items-center justify-center space-x-2"
              >
                <span>Request a Demo</span>
                <i className="fa-solid fa-play text-xs"></i>
              </button>
            </div>
            <div className="flex items-center justify-center lg:justify-start space-x-4 pt-4">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map(i => (
                  <img key={i} src={`https://picsum.photos/seed/${i + 10}/40/40`} className="w-10 h-10 rounded-full border-2 border-[#0b0f19]" alt="user" />
                ))}
              </div>
              <p className="text-sm text-gray-500 font-medium">Joined by <span className="text-white">10k+</span> businesses worldwide</p>
            </div>
          </div>

          <div className="relative mt-12 lg:mt-0 perspective-1000">
            <div 
              className="relative z-10 animate-float"
              style={{ 
                transform: `translateY(${scrollY * 0.2}px) rotateX(${scrollY * 0.015}deg) rotateY(${scrollY * -0.01}deg)`,
                transition: 'transform 0.15s ease-out'
              }}
            >
              <ChatWidget />
            </div>
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-purple-500/20 rounded-full blur-2xl"></div>
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-indigo-500/20 rounded-full blur-2xl"></div>
          </div>
        </div>

        {/* Animated Divider Waves SVG */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden pointer-events-none z-30">
          <svg className="waves" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" viewBox="0 24 150 28" preserveAspectRatio="none" shapeRendering="auto">
            <defs>
              <path id="gentle-wave" d="M-160 44c30 0 58-18 88-18s 58 18 88 18 58-18 88-18 58 18 88 18 v44h-352z" />
            </defs>
            <g className="parallax">
              <use xlinkHref="#gentle-wave" x="48" y="0" fill="rgba(99, 102, 241, 0.04)" />
              <use xlinkHref="#gentle-wave" x="48" y="3" fill="rgba(168, 85, 247, 0.07)" />
              <use xlinkHref="#gentle-wave" x="48" y="5" fill="rgba(79, 70, 229, 0.12)" />
              <use xlinkHref="#gentle-wave" x="48" y="7" fill="#0b0f19" />
            </g>
          </svg>
        </div>
      </header>

      {/* Brands / Integrations Section */}
      <section id="integrations" className="py-20 border-y border-white/5 bg-[#0b0f19] relative z-20">
        <div className="container mx-auto px-6">
          <p className="text-center text-sm font-bold uppercase tracking-[0.2em] text-gray-500 mb-12">Trusted by teams at</p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-40 grayscale hover:grayscale-0 transition-all">
            {INTEGRATIONS.map((item, i) => (
              <div key={i} className="flex items-center space-x-3 group cursor-pointer">
                <i className={`${item.icon} text-4xl group-hover:text-indigo-400 transition-colors`}></i>
                <span className="text-lg font-bold group-hover:text-white transition-colors">{item.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 px-6 relative z-10">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold">Powerful Features for <br /> Modern Support</h2>
            <p className="text-gray-400 text-lg">Everything you need to scale your customer communications and provide a world-class experience.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {FEATURES.map((feature) => (
              <div key={feature.id} className="glass p-8 rounded-3xl group hover:border-indigo-500/50 transition-all duration-500 hover:-translate-y-2 animate-icon-hover">
                <div className="w-14 h-14 bg-indigo-500/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-indigo-500 transition-colors feature-icon-container">
                  <i className={`fa-solid ${feature.icon} text-2xl text-indigo-400 group-hover:text-white transition-all duration-500 feature-icon`}></i>
                </div>
                <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
                <p className="text-gray-400 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section id="how-it-works" className="py-24 px-6 bg-indigo-600/5 relative z-10">
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold">Simple to Setup, <span className="gradient-text">Powerful to Run</span></h2>
          </div>
          <div className="grid md:grid-cols-3 gap-12 relative">
            <div className="hidden md:block absolute top-1/2 left-[15%] right-[15%] h-0.5 bg-gradient-to-r from-indigo-500/0 via-indigo-500/20 to-indigo-500/0 -z-10"></div>
            
            {[
              { step: '01', title: 'Add to Website', desc: 'Copy & paste one line of script.' },
              { step: '02', title: 'Configure AI', desc: 'Train your bot with your data.' },
              { step: '03', title: 'Start Engaging', desc: 'Watch your ROI grow automatically.' }
            ].map((s, i) => (
              <div key={i} className="text-center space-y-4">
                <div className="w-16 h-16 bg-indigo-600 rounded-full mx-auto flex items-center justify-center text-xl font-bold shadow-lg shadow-indigo-600/40 transform hover:scale-110 transition-transform">
                  {s.step}
                </div>
                <h4 className="text-xl font-bold">{s.title}</h4>
                <p className="text-gray-400">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 px-6 relative z-10">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-20 space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold">Choose Your Plan</h2>
            <p className="text-gray-400 text-lg">Start free and upgrade as you grow. No hidden fees.</p>
          </div>
          <div className="grid lg:grid-cols-3 gap-8">
            {PRICING.map((plan, i) => (
              <div key={i} className={`relative glass p-10 rounded-[2.5rem] flex flex-col ${plan.recommended ? 'border-2 border-indigo-500/50 ring-4 ring-indigo-500/5' : ''} hover:scale-[1.02] transition-transform duration-300`}>
                {plan.recommended && (
                  <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-indigo-500 text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-widest shadow-lg">
                    Recommended
                  </div>
                )}
                <div className="mb-8">
                  <h4 className="text-xl font-bold mb-2">{plan.name}</h4>
                  <div className="flex items-baseline mb-4">
                    <span className="text-4xl font-extrabold">{plan.price}</span>
                    <span className="text-gray-500 ml-2 font-medium">/month</span>
                  </div>
                  <p className="text-gray-400 text-sm leading-relaxed">{plan.description}</p>
                </div>
                <div className="space-y-4 mb-10 flex-1">
                  {plan.features.map((feat, idx) => (
                    <div key={idx} className="flex items-center space-x-3 text-sm">
                      <div className="w-5 h-5 bg-indigo-500/10 rounded-full flex items-center justify-center">
                        <i className="fa-solid fa-check text-xs text-indigo-400"></i>
                      </div>
                      <span className="text-gray-300">{feat}</span>
                    </div>
                  ))}
                </div>
                <button className={`w-full py-4 rounded-2xl font-bold transition-all ${
                  plan.recommended 
                    ? 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-600/20' 
                    : 'glass hover:bg-white/10'
                }`}>
                  {plan.name === 'Enterprise' ? 'Contact Sales' : 'Get Started'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-24 px-6 relative z-10">
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-4xl font-bold text-center mb-16">Frequently Asked <br /> Questions</h2>
          <div className="space-y-4">
            {FAQS.map((faq) => (
              <div key={faq.id} className="glass rounded-2xl overflow-hidden border border-white/5">
                <button 
                  onClick={() => setActiveFaq(activeFaq === faq.id ? null : faq.id)}
                  className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-white/5 transition-colors focus:outline-none"
                >
                  <span className="text-lg font-semibold">{faq.question}</span>
                  <i className={`fa-solid fa-chevron-down transition-transform duration-300 ${activeFaq === faq.id ? 'rotate-180 text-indigo-400' : ''}`}></i>
                </button>
                <div className={`transition-all duration-300 ease-in-out overflow-hidden ${activeFaq === faq.id ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                  <div className="py-6 px-8 border-t border-white/5">
                    <p className="text-gray-400 leading-relaxed">{faq.answer}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="cta" className="py-24 px-6 relative z-10">
        <div className="container mx-auto max-w-6xl">
          <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>
            <div className="relative z-10 space-y-8">
              <h2 className="text-4xl md:text-6xl font-extrabold">Ready to transform <br /> your business?</h2>
              <p className="text-xl text-indigo-100 max-w-2xl mx-auto">Join thousands of companies using NovaAI to automate support and increase sales today.</p>
              <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
                <a href="#pricing" className="w-full sm:w-auto bg-white text-indigo-600 px-10 py-5 rounded-full font-bold text-lg hover:bg-indigo-50 transition-all hover:scale-105 active:scale-95 shadow-xl flex items-center justify-center">
                  Get Started for Free
                </a>
                <button 
                  onClick={() => setIsDemoModalOpen(true)}
                  className="w-full sm:w-auto bg-transparent border-2 border-white/30 text-white px-10 py-5 rounded-full font-bold text-lg hover:bg-white/10 transition-all flex items-center justify-center space-x-2"
                >
                  <span>Request a Demo</span>
                  <i className="fa-solid fa-play text-xs"></i>
                </button>
              </div>
              <p className="text-indigo-200 text-sm font-medium">No credit card required • 14-day free trial</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-6 bg-[#07090f] border-t border-white/5 relative z-10">
        <div className="container mx-auto grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="space-y-6">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center">
                <i className="fa-solid fa-robot text-white text-xl"></i>
              </div>
              <span className="text-2xl font-bold tracking-tight">Nova<span className="text-indigo-400">AI</span></span>
            </div>
            <p className="text-gray-500 leading-relaxed">Making customer support intelligent, seamless, and human-like for businesses of all sizes.</p>
            <div className="flex space-x-4">
              {['twitter', 'linkedin', 'github', 'facebook'].map(s => (
                <a key={s} href="#" className="w-10 h-10 glass rounded-full flex items-center justify-center text-gray-400 hover:text-indigo-400 transition-all hover:border-indigo-500/50" aria-label={s}>
                  <i className={`fa-brands fa-${s}`}></i>
                </a>
              ))}
            </div>
          </div>
          
          <div>
            <h5 className="font-bold mb-8 uppercase text-xs tracking-widest text-indigo-400">Product</h5>
            <ul className="space-y-4 text-gray-400 font-medium">
              <li><a href="#features" className="hover:text-white transition-colors">Features</a></li>
              <li><a href="#pricing" className="hover:text-white transition-colors">Pricing</a></li>
              <li><a href="#integrations" className="hover:text-white transition-colors">Integrations</a></li>
              <li><a href="#how-it-works" className="hover:text-white transition-colors">How it Works</a></li>
            </ul>
          </div>

          <div>
            <h5 className="font-bold mb-8 uppercase text-xs tracking-widest text-indigo-400">Company</h5>
            <ul className="space-y-4 text-gray-400 font-medium">
              <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
            </ul>
          </div>

          <div className="space-y-8">
            <h5 className="font-bold uppercase text-xs tracking-widest text-indigo-400">Join our Newsletter</h5>
            <p className="text-gray-500 text-sm">Stay updated with the latest AI trends and features.</p>
            <form className="relative" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="you@email.com" 
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
              />
              <button className="absolute right-2 top-2 bottom-2 bg-indigo-600 text-white px-4 rounded-xl hover:bg-indigo-700 transition-colors" type="submit">
                <i className="fa-solid fa-paper-plane"></i>
              </button>
            </form>
          </div>
        </div>
        
        <div className="container mx-auto mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-gray-600 text-sm space-y-4 md:space-y-0">
          <p>© 2024 NovaAI Inc. All rights reserved.</p>
          <div className="flex space-x-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Settings</a>
          </div>
        </div>
      </footer>

      {/* Scroll to Top Button */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-8 right-8 z-[60] p-4 bg-indigo-600 text-white rounded-full shadow-2xl transition-all duration-300 transform hover:scale-110 active:scale-95 hover:bg-indigo-700 ${
          showScrollTop ? 'translate-y-0 opacity-100 pointer-events-auto' : 'translate-y-16 opacity-0 pointer-events-none'
        }`}
        aria-label="Scroll to top"
      >
        <i className="fa-solid fa-arrow-up text-lg"></i>
      </button>

      {/* Mini Demo Modal */}
      <DemoModal 
        isOpen={isDemoModalOpen} 
        onClose={() => setIsDemoModalOpen(false)} 
      />
    </div>
  );
};

export default App;
