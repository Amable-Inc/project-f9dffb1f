'use client';

import { useState } from 'react';
import { Banknote, Shield, TrendingUp, Globe, Sparkles, CheckCircle, ArrowRight } from 'lucide-react';

export default function Home() {
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Thanks for subscribing with: ${email}`);
    setEmail('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Banknote className="h-8 w-8 text-emerald-600" />
              <span className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                MoneyMart
              </span>
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#features" className="text-gray-700 hover:text-emerald-600 transition">Features</a>
              <a href="#products" className="text-gray-700 hover:text-emerald-600 transition">Products</a>
              <a href="#pricing" className="text-gray-700 hover:text-emerald-600 transition">Pricing</a>
              <a href="#about" className="text-gray-700 hover:text-emerald-600 transition">About</a>
            </div>
            <button className="bg-emerald-600 text-white px-6 py-2 rounded-full hover:bg-emerald-700 transition transform hover:scale-105">
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-block">
                <span className="bg-emerald-100 text-emerald-800 px-4 py-2 rounded-full text-sm font-semibold">
                  🎉 Now offering 50+ currencies worldwide
                </span>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
                Buy Money,
                <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                  {' '}Make Money
                </span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                The world's premier marketplace for currency exchange, rare bills, and collectible money. 
                Turn your cash into profits or build your dream collection.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-emerald-600 text-white px-8 py-4 rounded-full hover:bg-emerald-700 transition transform hover:scale-105 flex items-center justify-center space-x-2 shadow-lg">
                  <span className="font-semibold">Start Shopping</span>
                  <ArrowRight className="h-5 w-5" />
                </button>
                <button className="border-2 border-emerald-600 text-emerald-600 px-8 py-4 rounded-full hover:bg-emerald-50 transition">
                  Watch Demo
                </button>
              </div>
              <div className="flex items-center space-x-8 pt-4">
                <div>
                  <div className="text-3xl font-bold text-gray-900">$2.5B+</div>
                  <div className="text-sm text-gray-600">Traded Value</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-gray-900">150K+</div>
                  <div className="text-sm text-gray-600">Happy Customers</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-gray-900">50+</div>
                  <div className="text-sm text-gray-600">Currencies</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-3xl transform rotate-6 opacity-20"></div>
              <div className="relative bg-white rounded-3xl shadow-2xl p-8 transform hover:rotate-1 transition duration-300">
                <div className="grid grid-cols-2 gap-4">
                  {['💵', '💶', '💷', '💴'].map((emoji, idx) => (
                    <div 
                      key={idx} 
                      className="bg-gradient-to-br from-emerald-100 to-teal-100 rounded-2xl p-8 flex items-center justify-center text-6xl hover:scale-110 transition transform cursor-pointer"
                    >
                      {emoji}
                    </div>
                  ))}
                </div>
                <div className="mt-6 space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Exchange Rate</span>
                    <span className="font-semibold text-emerald-600">1.18 EUR/USD</span>
                  </div>
                  <div className="bg-emerald-50 rounded-lg p-3 flex items-center space-x-2">
                    <TrendingUp className="h-5 w-5 text-emerald-600" />
                    <span className="text-sm text-gray-700">+2.4% this week</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose MoneyMart?</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We make buying and selling money simple, secure, and profitable
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Shield className="h-12 w-12 text-emerald-600" />,
                title: "Bank-Grade Security",
                description: "Your transactions are protected with military-grade encryption and secure vault storage."
              },
              {
                icon: <Globe className="h-12 w-12 text-emerald-600" />,
                title: "Global Currencies",
                description: "Access to 50+ currencies from around the world, including rare and collectible notes."
              },
              {
                icon: <TrendingUp className="h-12 w-12 text-emerald-600" />,
                title: "Best Exchange Rates",
                description: "Real-time rates with competitive spreads. Get more value for your money, always."
              },
              {
                icon: <Sparkles className="h-12 w-12 text-emerald-600" />,
                title: "Collectible Bills",
                description: "Discover rare serial numbers, vintage currencies, and investment-grade specimens."
              },
              {
                icon: <CheckCircle className="h-12 w-12 text-emerald-600" />,
                title: "Authenticity Guaranteed",
                description: "Every bill is verified by our expert team. 100% genuine or your money back."
              },
              {
                icon: <Banknote className="h-12 w-12 text-emerald-600" />,
                title: "Fast Delivery",
                description: "Secure shipping worldwide. Track your order from our vault to your door."
              }
            ].map((feature, idx) => (
              <div 
                key={idx} 
                className="bg-gradient-to-br from-gray-50 to-emerald-50 rounded-2xl p-8 hover:shadow-xl transition transform hover:-translate-y-2 cursor-pointer"
              >
                <div className="mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Featured Collections</h2>
            <p className="text-xl text-gray-600">Curated selections for collectors and investors</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Premium USD Collection",
                price: "$1,250",
                image: "💵",
                description: "Crisp, uncirculated $100 bills with sequential serial numbers",
                badge: "Most Popular"
              },
              {
                title: "Rare Euro Bundle",
                price: "€899",
                image: "💶",
                description: "Limited edition euros from the first printing run of 2002",
                badge: "Limited Edition"
              },
              {
                title: "Vintage Sterling Set",
                price: "£2,100",
                image: "💷",
                description: "Historical British pounds featuring Queen Elizabeth II",
                badge: "Collector's Item"
              }
            ].map((product, idx) => (
              <div key={idx} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition transform hover:-translate-y-2">
                <div className="relative bg-gradient-to-br from-emerald-400 to-teal-400 h-48 flex items-center justify-center text-8xl">
                  {product.image}
                  <div className="absolute top-4 right-4 bg-white text-emerald-600 px-3 py-1 rounded-full text-sm font-semibold">
                    {product.badge}
                  </div>
                </div>
                <div className="p-6 space-y-4">
                  <h3 className="text-2xl font-bold text-gray-900">{product.title}</h3>
                  <p className="text-gray-600">{product.description}</p>
                  <div className="flex justify-between items-center pt-4">
                    <span className="text-3xl font-bold text-emerald-600">{product.price}</span>
                    <button className="bg-emerald-600 text-white px-6 py-3 rounded-full hover:bg-emerald-700 transition">
                      Buy Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-emerald-600 to-teal-600 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">What Our Customers Say</h2>
            <p className="text-xl text-emerald-100">Join thousands of satisfied money enthusiasts</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Sarah Johnson",
                role: "Currency Collector",
                comment: "Found rare bills I've been searching for years! The authentication process is top-notch.",
                rating: 5
              },
              {
                name: "Michael Chen",
                role: "Investor",
                comment: "Best exchange rates in the market. Saved me thousands on my international transactions.",
                rating: 5
              },
              {
                name: "Emma Davis",
                role: "Business Owner",
                comment: "Fast, secure, and reliable. MoneyMart is my go-to for all currency needs.",
                rating: 5
              }
            ].map((testimonial, idx) => (
              <div key={idx} className="bg-white/10 backdrop-blur-lg rounded-2xl p-8">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-yellow-300 text-xl">★</span>
                  ))}
                </div>
                <p className="text-lg mb-6 italic">"{testimonial.comment}"</p>
                <div>
                  <div className="font-bold">{testimonial.name}</div>
                  <div className="text-emerald-100 text-sm">{testimonial.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Ready to Start Your Money Journey?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Join MoneyMart today and get exclusive access to rare currencies and unbeatable exchange rates
          </p>
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto mb-8">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="flex-1 px-6 py-4 rounded-full border-2 border-gray-300 focus:border-emerald-600 focus:outline-none text-lg"
              required
            />
            <button 
              type="submit"
              className="bg-emerald-600 text-white px-8 py-4 rounded-full hover:bg-emerald-700 transition transform hover:scale-105 font-semibold shadow-lg"
            >
              Get Started Free
            </button>
          </form>
          <p className="text-sm text-gray-500">
            ✓ No credit card required  ✓ Free for 30 days  ✓ Cancel anytime
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Banknote className="h-6 w-6" />
                <span className="text-xl font-bold">MoneyMart</span>
              </div>
              <p className="text-gray-400">
                Your trusted partner in currency exchange and collectible money.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Products</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition">Currency Exchange</a></li>
                <li><a href="#" className="hover:text-white transition">Rare Bills</a></li>
                <li><a href="#" className="hover:text-white transition">Collections</a></li>
                <li><a href="#" className="hover:text-white transition">Investment Packages</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition">About Us</a></li>
                <li><a href="#" className="hover:text-white transition">Careers</a></li>
                <li><a href="#" className="hover:text-white transition">Press</a></li>
                <li><a href="#" className="hover:text-white transition">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Legal</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white transition">Security</a></li>
                <li><a href="#" className="hover:text-white transition">Compliance</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2024 MoneyMart. All rights reserved. Licensed and regulated worldwide.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
