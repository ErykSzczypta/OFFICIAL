import React from 'react';
import { useState, useEffect } from 'react';
import { 
  Bot, 
  Package, 
  RotateCcw, 
  MessageCircle, 
  HelpCircle, 
  Brain, 
  Clock, 
  TrendingUp, 
  Shield, 
  Zap,
  Play,
  ChevronDown,
  ChevronRight,
  ArrowDown,
  Check,
  Mail,
  Lock,
  ExternalLink
} from 'lucide-react';

function App() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [activeToggles, setActiveToggles] = useState<string[]>([]);
  const [slidersAnimated, setSlidersAnimated] = useState(false);
  const [boltHover, setBoltHover] = useState(false);
  const [pricingRevealed, setPricingRevealed] = useState(false);

  const scrollToDemo = () => {
    const demoSection = document.getElementById('demo-video');
    if (demoSection) {
      demoSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToPricing = () => {
    const pricingSection = document.getElementById('pricing');
    if (pricingSection) {
      pricingSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const handleToggle = (toggle: string) => {
    setActiveToggles(prev => {
      if (prev.includes(toggle)) {
        // If toggle is active, remove it
        return prev.filter(t => t !== toggle);
      } else {
        // If toggle is not active, add it
        if (prev.length === 2) {
          // If we already have 2 active, remove the first one
          return [prev[1], toggle];
        } else {
          // If we have less than 2, just add it
          return [...prev, toggle];
        }
      }
    });
  };

  const getHeadline = () => {
    const sorted = [...activeToggles].sort();
    if (sorted.length === 2) {
      if (sorted[0] === 'price' && sorted[1] === 'quality') return 'Do It Yourself';
      if (sorted[0] === 'quality' && sorted[1] === 'scale') return 'Outsource Locally';
      if (sorted[0] === 'price' && sorted[1] === 'scale') return 'Outsource Overseas';
    }
    return 'Choose A Traditional Approach';
  };

  const getDescription = () => {
    const sorted = [...activeToggles].sort();
    if (sorted.length === 2) {
      if (sorted[0] === 'price' && sorted[1] === 'quality') 
        return 'High-quality support that fits your budget, but requires your time and expertise to manage effectively.';
      if (sorted[0] === 'quality' && sorted[1] === 'scale') 
        return 'Professional local teams that understand your market, but come with premium pricing for scalable solutions.';
      if (sorted[0] === 'price' && sorted[1] === 'scale') 
        return 'Cost-effective offshore teams that can handle volume, but may lack the personal touch and quality consistency.';
    }
    return '';
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !slidersAnimated) {
            setSlidersAnimated(true);
            
            // Add animation classes with delays
            const sliders = document.querySelectorAll('.slider-animate');
            sliders.forEach((slider, index) => {
              setTimeout(() => {
                slider.classList.add('animate-slide');
                // Add shine effect after slide completes
                setTimeout(() => {
                  slider.classList.add('shine');
                  // Remove shine class after animation
                  setTimeout(() => {
                    slider.classList.remove('shine');
                  }, 600);
                }, 1200);
              }, index * 200); // Stagger each slider by 200ms
            });
          }
        });
      },
      { threshold: 0.5 }
    );

    const slidersSection = document.querySelector('.sliders-section');
    if (slidersSection) {
      observer.observe(slidersSection);
    }

    return () => observer.disconnect();
  }, [slidersAnimated]);

  const faqs = [
    {
      question: "How does the AI agent improve customer support?",
      answer: "Our AI agent provides instant, accurate responses to customer inquiries, reducing response times from hours to seconds while maintaining high-quality, personalized interactions that match your brand voice."
    },
    {
      question: "Is the AI available 24/7?",
      answer: "Yes, our AI agent operates continuously without breaks, holidays, or downtime, ensuring your customers always receive immediate assistance regardless of time zones or business hours."
    },
    {
      question: "Can it handle returns and order tracking?",
      answer: "Absolutely. The AI agent seamlessly integrates with your Shopify store to provide real-time order status updates, process return requests, and handle complex customer service scenarios with full access to order data."
    },
    {
      question: "How easy is it to install?",
      answer: "Installation takes less than 10 minutes. Simply connect your Shopify store, customize your brand preferences, and the AI agent is ready to handle customer inquiries immediately with no technical expertise required."
    },
    {
      question: "How much does it cost?",
      answer: "€29 a month per 1000 unique users. Even if a user refreshes the page, they will always count as 1. This is the industries most price effective customer support. The build price is dynamic depending on your store complexity. Contact us for more details."
    }
  ];

  return (
    <div className="bg-black-matte text-white min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-black-matte/95 backdrop-blur-sm border-b border-gray-900 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center h-16">
            <div className="font-serif text-lg sm:text-xl font-bold text-gold">
              ERYK ENTERPRISE
            </div>
            <a 
              href="#contact" 
              className="bg-gold hover:bg-gold-dark text-black px-4 sm:px-6 py-2 rounded-lg font-medium transition-colors text-sm sm:text-base"
            >
              Get Started
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-4 py-20 pt-32 sm:pt-20 relative overflow-hidden" style={{ backgroundColor: '#0b0b0b' }}>
        {/* Subtle vignette */}
        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-black/20 pointer-events-none"></div>
        
        {/* Large watermark bolt - desktop only */}
        <div className="max-w-6xl mx-auto w-full">
          <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center">
            {/* Left side - Copy */}
            <div className="space-y-6 sm:space-y-8 text-center lg:text-left">
              <div className="space-y-4 sm:space-y-6">
                {/* Headline */}
                <h1 
                  className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[0.9] tracking-tight"
                  style={{ color: '#f5f5f5', fontFamily: 'Inter, sans-serif' }}
                >
                  Automate your store.
                </h1>
                
                {/* Subhead */}
                <p 
                  className="text-base sm:text-lg md:text-xl max-w-2xl leading-relaxed mx-auto lg:mx-0"
                  style={{ color: '#c8c8c8' }}
                >
                  Shopify-native AI that handles order tracking, returns, FAQs, and sales questions—fast, accurate, and always on.
                </p>
              </div>
              
              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start">
                <button 
                  onClick={scrollToDemo}
                  className="px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold text-black transition-all duration-200 hover:scale-105 hover:shadow-lg text-sm sm:text-base"
                  style={{ backgroundColor: '#d4af37' }}
                >
                  See it in action
                </button>
                <button 
                  onClick={scrollToPricing}
                  className="px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold border-2 transition-all duration-200 hover:bg-white/5 text-sm sm:text-base"
                  style={{ 
                    color: '#f5f5f5', 
                    borderColor: '#d4af37' 
                  }}
                >
                  Pricing
                </button>
              </div>
              
              {/* Trust row */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-6 text-xs sm:text-sm opacity-60" style={{ color: '#c8c8c8' }}>
                <span className="flex items-center gap-2">
                  <Check className="w-4 h-4" />
                  Built for Shopify
                </span>
                <span>•</span>
                <span>&lt;1 min response times</span>
                <span>•</span>
                <span>No code required</span>
              </div>
            </div>
            
            {/* Right side - Visual */}
            <div className="hidden lg:flex justify-center lg:justify-end">
              <div className="max-w-xs sm:max-w-sm w-full">
                {/* Chat widget mock */}
                <div className="bg-gray-900/80 backdrop-blur-sm rounded-2xl p-4 sm:p-6 shadow-2xl border border-gray-800/50">
                  <div className="space-y-3 sm:space-y-4">
                    {/* Customer message */}
                    <div className="flex justify-end">
                      <div className="text-black px-3 sm:px-4 py-2 rounded-2xl rounded-br-md max-w-[200px] sm:max-w-xs" style={{ backgroundColor: '#d4af37' }}>
                        <p className="text-sm">Where's my order?</p>
                      </div>
                    </div>
                    
                    {/* Bot response */}
                    <div className="flex justify-start">
                      <div className="bg-gray-700 text-white px-3 sm:px-4 py-2 sm:py-3 rounded-2xl rounded-bl-md max-w-[200px] sm:max-w-xs space-y-2 sm:space-y-3">
                        <p className="text-xs sm:text-sm">Your order #12345 shipped yesterday and will arrive tomorrow by 8 PM.</p>
                        <div className="bg-gray-600 px-3 py-2 rounded-lg">
                          <p className="text-xs text-gray-300 mb-1 break-all">Tracking: 1Z999AA1234567890</p>
                          <div className="flex items-center justify-between">
                            <span className="text-xs">In Transit</span>
                            <ExternalLink className="w-3 h-3" />
                          </div>
                        </div>
                        <button 
                          className="w-full py-1.5 sm:py-2 px-2 sm:px-3 rounded-lg text-xs font-medium transition-colors"
                          style={{ backgroundColor: '#d4af37', color: 'black' }}
                        >
                          Start a return
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Micro-metrics */}
                <div className="mt-4 sm:mt-6 space-y-2 text-center">
                  <div className="flex justify-center gap-3 sm:gap-6 text-xs" style={{ color: '#c8c8c8' }}>
                    <span>Avg resolution: 99%</span>
                    <span>CSAT ↑</span>
                    <span>Response time: seconds</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile Arrow */}
      <div className="lg:hidden flex justify-center py-2 bg-black-matte -mt-12">
        <ArrowDown className="h-12 w-12 text-yellow-400 animate-bounce" />
      </div>

      {/* Interactive Toggle Section */}
      <section className="py-16 sm:py-20 px-4 bg-gray-950">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold mb-8 text-white transition-all duration-500">
              {getHeadline()}
            </h2>
            
            {/* Labels above buttons */}
            <div className="flex justify-center items-center gap-8 sm:gap-16 md:gap-24 mb-8">
              <div className="text-center">
                <div className="text-white font-semibold text-sm sm:text-base md:text-lg">🧠 Quality</div>
              </div>
              <div className="text-center">
                <div className="text-white font-semibold text-sm sm:text-base md:text-lg">📈 Scale</div>
              </div>
              <div className="text-center">
                <div className="text-white font-semibold text-sm sm:text-base md:text-lg">💸 Price</div>
              </div>
            </div>
            
            {/* Toggle Buttons */}
            <div className="flex justify-center items-center gap-8 sm:gap-16 md:gap-24 mb-12">
              <div className="text-center">
                <button
                  onClick={() => handleToggle('quality')}
                  className={`relative w-16 sm:w-20 md:w-24 h-8 sm:h-10 md:h-12 rounded-full transition-all duration-300 transform hover:scale-105 focus:outline-none ${
                    activeToggles.includes('quality')
                      ? 'shadow-lg shadow-red-600/30'
                      : 'bg-gray-700 hover:bg-gray-600'
                  }`}
                  style={{
                    backgroundColor: activeToggles.includes('quality') ? '#870101' : undefined
                  }}
                >
                  <div className={`absolute top-[3.5px] left-0.5 w-6 sm:w-8 md:w-10 h-6 sm:h-8 md:h-10 bg-white rounded-full transition-all duration-300 transform ${
                    activeToggles.includes('quality') ? 'translate-x-[34px] sm:translate-x-[42px] md:translate-x-[52px]' : 'translate-x-0'
                  }`}></div>
                </button>
              </div>
              
              <div className="text-center">
                <button
                  onClick={() => handleToggle('scale')}
                  className={`relative w-16 sm:w-20 md:w-24 h-8 sm:h-10 md:h-12 rounded-full transition-all duration-300 transform hover:scale-105 focus:outline-none ${
                    activeToggles.includes('scale')
                      ? 'shadow-lg shadow-yellow-600/30'
                      : 'bg-gray-700 hover:bg-gray-600'
                  }`}
                  style={{
                    backgroundColor: activeToggles.includes('scale') ? '#857a01' : undefined
                  }}
                >
                  <div className={`absolute top-[3.5px] left-0.5 w-6 sm:w-8 md:w-10 h-6 sm:h-8 md:h-10 bg-white rounded-full transition-all duration-300 transform ${
                    activeToggles.includes('scale') ? 'translate-x-[34px] sm:translate-x-[42px] md:translate-x-[52px]' : 'translate-x-0'
                  }`}></div>
                </button>
              </div>
              
              <div className="text-center">
                <button
                  onClick={() => handleToggle('price')}
                  className={`relative w-16 sm:w-20 md:w-24 h-8 sm:h-10 md:h-12 rounded-full transition-all duration-300 transform hover:scale-105 focus:outline-none ${
                    activeToggles.includes('price')
                      ? 'shadow-lg shadow-green-600/30'
                      : 'bg-gray-700 hover:bg-gray-600'
                  }`}
                  style={{
                    backgroundColor: activeToggles.includes('price') ? '#048025' : undefined
                  }}
                >
                  <div className={`absolute top-[3.5px] left-0.5 w-6 sm:w-8 md:w-10 h-6 sm:h-8 md:h-10 bg-white rounded-full transition-all duration-300 transform ${
                    activeToggles.includes('price') ? 'translate-x-[34px] sm:translate-x-[42px] md:translate-x-[52px]' : 'translate-x-0'
                  }`}></div>
                </button>
              </div>
            </div>
            
            {/* Description */}
            <div className="mb-10 relative h-32">
              <div 
                className={`absolute inset-0 transition-all duration-700 ease-out transform ${
                  getDescription() 
                    ? 'translate-y-0 opacity-100 max-h-32' 
                    : '-translate-y-4 opacity-0 max-h-0'
                } overflow-hidden`}
              >
                <p className="text-base sm:text-lg md:text-xl text-gray-300 leading-relaxed max-w-2xl mx-auto mb-8 px-4">
                  {getDescription()}
                </p>
              </div>
            </div>
            
            <h3 className="font-serif text-6xl sm:text-7xl font-bold text-white mb-16 mt-80 neon-orange">
              The Solution
            </h3>
            
          <div className="relative h-[48rem] sm:h-[56rem] md:h-[64rem] lg:h-[72rem] -mb-36">
              <div className="flex justify-center items-start h-full">
                <img
                  src="/Arrow2.png"
                  alt="Arrow pointing down"
                  className="h-full w-auto object-contain -mt-[120px]"
                />
              </div>
            </div>
            
            {/* New AI-Powered Support Section */}
            <div className="w-full bg-gray-950 py-8 px-6 space-y-6 lg:py-16 lg:px-12 lg:space-y-12 sliders-section">
              {/* Hero Card */}
              <div className="text-center bg-gradient-to-b from-[#3A300F] to-[#1C1A12] rounded-2xl p-6 shadow-lg max-w-sm mx-auto lg:max-w-2xl lg:p-12">
             <Bot className="h-10 w-10 lg:h-16 lg:w-16 text-[#F5C851] mx-auto mb-1 lg:mb-2 stroke-2 -mt-2 lg:-mt-6" />
                <h4 className="text-[22px] font-semibold text-white mb-3 lg:text-4xl lg:mb-6">
                  AI-Powered Support
                </h4>
                <p className="text-[14px] text-[#BBBBBB] max-w-[260px] mx-auto leading-relaxed lg:text-xl lg:max-w-3xl">
                  Custom. Scalable. Affordable. 24/7 support that sounds like YOU
                </p>
              </div>
              
              {/* Feature Rows */}
              <div className="max-w-sm mx-auto space-y-6 lg:max-w-4xl lg:space-y-12">
                {/* Row 1 - Quality */}
                <div className="grid grid-cols-[32px_1fr_40%] gap-3 items-center lg:grid-cols-[64px_1fr_50%] lg:gap-8">
                  <span className="text-[32px] lg:text-[64px]">🧠</span>
                  <div className="slider-animate relative w-16 sm:w-20 md:w-24 h-8 sm:h-10 md:h-12 bg-[#C62828] rounded-full shadow-lg shadow-red-500/30">
                    <div className="slider-knob absolute top-[3.5px] left-0.5 w-6 sm:w-8 md:w-10 h-6 sm:h-8 md:h-10 bg-white rounded-full flex items-center justify-center">
                      <Lock className="h-3 sm:h-4 md:h-5 w-3 sm:w-4 md:w-5 text-gray-800" />
                    </div>
                  </div>
                  <p className="text-white text-[13px] leading-tight lg:text-lg">
                    Scores 98%+ CSAT and answers in &lt; 3s—better than any manual team.
                  </p>
                </div>
                
                {/* Divider */}
                <div className="h-px bg-[#2A2A2A] mt-6 mb-4 lg:mt-12 lg:mb-8"></div>
                
                {/* Row 2 - Scale */}
                <div className="grid grid-cols-[32px_1fr_40%] gap-3 items-center lg:grid-cols-[64px_1fr_50%] lg:gap-8">
                  <span className="text-[32px] lg:text-[64px]">📈</span>
                  <div className="slider-animate relative w-16 sm:w-20 md:w-24 h-8 sm:h-10 md:h-12 bg-[#B25C00] rounded-full shadow-lg shadow-orange-500/30">
                    <div className="slider-knob absolute top-[3.5px] left-0.5 w-6 sm:w-8 md:w-10 h-6 sm:h-8 md:h-10 bg-white rounded-full flex items-center justify-center">
                      <Lock className="h-3 sm:h-4 md:h-5 w-3 sm:w-4 md:w-5 text-gray-800" />
                    </div>
                  </div>
                  <p className="text-white text-[13px] leading-tight lg:text-lg">
                    Auto-handles 1M+ chats/hr without overtime or staffing headaches.
                  </p>
                </div>
                
                {/* Divider */}
                <div className="h-px bg-[#2A2A2A] mt-6 mb-4 lg:mt-12 lg:mb-8"></div>
                
                {/* Row 3 - Price */}
                <div className="grid grid-cols-[32px_1fr_40%] gap-3 items-center max-[350px]:grid-cols-[32px_1fr] max-[350px]:grid-areas-[emoji_slider,blurb_blurb] lg:grid-cols-[64px_1fr_50%] lg:gap-8">
                  <span className="text-[32px] lg:text-[64px]">💸</span>
                  <div className="slider-animate relative w-16 sm:w-20 md:w-24 h-8 sm:h-10 md:h-12 bg-[#1E7E34] rounded-full shadow-lg shadow-green-500/30">
                    <div className="slider-knob absolute top-[3.5px] left-0.5 w-6 sm:w-8 md:w-10 h-6 sm:h-8 md:h-10 bg-white rounded-full flex items-center justify-center">
                      <Lock className="h-3 sm:h-4 md:h-5 w-3 sm:w-4 md:w-5 text-gray-800" />
                    </div>
                  </div>
                  <p className="text-white text-[13px] leading-tight max-[350px]:col-span-2 max-[350px]:mt-2 lg:text-lg">
                    Save 65% vs local and 45% vs offshore BPO costs.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features & Benefits */}
      <section className="py-16 sm:py-20 px-4 bg-gray-950">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
              Complete Customer Support
            </h2>
            <p className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto px-4">
              Handle every customer interaction with precision and speed
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-gray-900 p-6 sm:p-8 rounded-xl border border-gray-800 hover:border-gold/30 transition-colors">
              <Package className="h-12 w-12 text-gold mb-6" />
              <h3 className="text-lg sm:text-xl font-semibold mb-4">Order Tracking</h3>
              <p className="text-gray-300">
                Instant order status updates and tracking information for every customer inquiry.
              </p>
            </div>
            
            <div className="bg-gray-900 p-6 sm:p-8 rounded-xl border border-gray-800 hover:border-gold/30 transition-colors">
              <RotateCcw className="h-12 w-12 text-gold mb-6" />
              <h3 className="text-lg sm:text-xl font-semibold mb-4">Returns & Issues</h3>
              <p className="text-gray-300">
                Streamlined return processes and customer issue resolution with smart routing.
              </p>
            </div>
            
            <div className="bg-gray-900 p-6 sm:p-8 rounded-xl border border-gray-800 hover:border-gold/30 transition-colors">
              <Bot className="h-12 w-12 text-gold mb-6" />
              <h3 className="text-lg sm:text-xl font-semibold mb-4">Product Recommendations</h3>
              <p className="text-gray-300">
                AI-powered mini-sales agent that suggests products and closes deals.
              </p>
            </div>
            
            <div className="bg-gray-900 p-6 sm:p-8 rounded-xl border border-gray-800 hover:border-gold/30 transition-colors">
              <HelpCircle className="h-12 w-12 text-gold mb-6" />
              <h3 className="text-lg sm:text-xl font-semibold mb-4">FAQs & Store Info</h3>
              <p className="text-gray-300">
                Comprehensive knowledge base with instant answers to common questions.
              </p>
            </div>
            
            <div className="bg-gray-900 p-6 sm:p-8 rounded-xl border border-gray-800 hover:border-gold/30 transition-colors">
              <Brain className="h-12 w-12 text-gold mb-6" />
              <h3 className="text-lg sm:text-xl font-semibold mb-4">Custom Logic</h3>
              <p className="text-gray-300">
                Advanced policy handling and custom business logic implementation.
              </p>
            </div>
            
            <div className="bg-gray-900 p-6 sm:p-8 rounded-xl border border-gray-800 hover:border-gold/30 transition-colors">
              <Clock className="h-12 w-12 text-gold mb-6" />
              <h3 className="text-lg sm:text-xl font-semibold mb-4">24/7 Automation</h3>
              <p className="text-gray-300">
                Round-the-clock customer support that never sleeps or takes breaks.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="demo-video" className="py-16 sm:py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold mb-8">
            How It Works
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-300 mb-12 leading-relaxed px-4">
            Our AI agent integrates seamlessly with your Shopify store in minutes. 
            Simply connect your store, customize your brand voice, and watch as 
            intelligent automation handles customer inquiries with precision and care.
          </p>
          
          <div className="bg-gray-900 rounded-2xl p-6 sm:p-8 border border-gray-800">
            <div className="aspect-video rounded-xl overflow-hidden border border-gray-700">
              <div style={{position:"relative", width:"100%", height:"0px", paddingBottom:"56.250%"}}>
                <iframe 
                  allow="fullscreen" 
                  allowFullScreen 
                  height="100%" 
                  src="https://streamable.com/e/ux2tjh?loop=0" 
                  width="100%" 
                  style={{border:"none", width:"100%", height:"100%", position:"absolute", left:"0px", top:"0px", overflow:"hidden"}}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-16 sm:py-20 px-4 bg-gray-950">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold mb-8">
            Cost Per Month
          </h2>
          
          <div className="mb-8">
            <button
              onClick={() => setPricingRevealed(!pricingRevealed)}
              className="px-8 py-4 rounded-lg font-semibold text-black transition-all duration-200 hover:scale-105 hover:shadow-lg bg-green-500 hover:bg-green-400 shadow-lg shadow-green-500/30"
              style={{
                textShadow: '0 0 10px rgba(34, 197, 94, 0.8)',
                boxShadow: '0 0 20px rgba(34, 197, 94, 0.3), 0 4px 14px 0 rgba(0, 0, 0, 0.1)'
              }}
            >
              Reveal Pricing
            </button>
          </div>
          
          <div 
            className={`transition-all duration-500 ease-in-out overflow-hidden ${
              pricingRevealed 
                ? 'max-h-32 opacity-100 transform translate-y-0' 
                : 'max-h-0 opacity-0 transform -translate-y-4'
            }`}
          >
            <div className="bg-gray-900 rounded-xl p-6 sm:p-8 border border-gray-800">
              <p className="text-xl sm:text-2xl font-semibold text-white">
                €29 a month per 1000 unique users. That's it.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 sm:py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
              Frequently Asked Questions
            </h2>
          </div>
          
          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-gray-900 rounded-xl border border-gray-800 overflow-hidden">
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full p-4 sm:p-6 text-left focus:outline-none"
                >
                  <h3 className="text-lg sm:text-xl font-semibold flex items-center justify-between">
                    <span className="flex items-center">
                      <HelpCircle className="h-5 sm:h-6 w-5 sm:w-6 text-gold mr-3 flex-shrink-0" />
                      {faq.question}
                    </span>
                    <div className="ml-4">
                      {openFaq === index ? (
                        <ChevronDown className="h-6 w-6 text-gold transition-transform" />
                      ) : (
                        <ChevronRight className="h-6 w-6 text-gold transition-transform" />
                      )}
                    </div>
                  </h3>
                </button>
                <div 
                  className={`transition-all duration-300 ease-in-out ${
                    openFaq === index 
                      ? 'max-h-96 opacity-100' 
                      : 'max-h-0 opacity-0'
                  } overflow-hidden`}
                >
                  <div className="px-4 sm:px-6 pb-4 sm:pb-6">
                    <p className="text-gray-300 leading-relaxed pl-8 sm:pl-9">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-16 sm:py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold mb-8">
            Ready to Deploy?
          </h2>
          <p className="text-lg sm:text-xl md:text-2xl text-gray-300 mb-12 leading-relaxed px-4">
            Email us to deploy your AI agent today.
          </p>
          
          <div className="bg-gray-900 rounded-2xl p-8 sm:p-12 border border-gray-800">
            <Mail className="h-12 sm:h-16 w-12 sm:w-16 text-gold mx-auto mb-6" />
            <a 
              href="mailto:eryk@erykenterprise.com" 
              className="text-base sm:text-lg md:text-2xl lg:text-3xl font-semibold text-gold hover:text-gold-dark transition-colors break-all"
            >
              eryk@erykenterprise.com
            </a>
            <p className="text-gray-400 mt-4">
              Response within 24 hours
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 sm:py-12 px-4 bg-black-matte border-t border-gray-900">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="font-serif text-lg sm:text-xl font-bold text-gold mb-4 md:mb-0">
              ERYK ENTERPRISE
            </div>
            <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-8">
              <p className="text-gray-400 text-sm">
                © 2025 ERYK ENTERPRISE. All rights reserved.
              </p>
              <a 
                href="mailto:eryk@erykenterprise.com" 
                className="text-gold hover:text-gold-dark transition-colors text-sm break-all text-center"
              >
                eryk@erykenterprise.com
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;