import { useState } from 'react';
import { 
  Search, 
  MapPin, 
  Calendar, 
  Users, 
  Star, 
  Wifi, 
  Clock, 
  Headphones, 
  Shield,
  ArrowRight,
  Facebook,
  Twitter,
  Instagram,
  Mail,
  Phone,
  ChevronDown
} from 'lucide-react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-md shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 lg:h-20">
          <div className="flex items-center">
            <h1 className="text-2xl lg:text-3xl font-bold text-emerald-600">Luxora</h1>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-gray-700 hover:text-emerald-600 font-medium transition-colors">Home</a>
            <a href="#hotels" className="text-gray-700 hover:text-emerald-600 font-medium transition-colors">Hotels</a>
            <a href="#destinations" className="text-gray-700 hover:text-emerald-600 font-medium transition-colors">Destinations</a>
            <a href="#why-choose-us" className="text-gray-700 hover:text-emerald-600 font-medium transition-colors">About</a>
            <a href="#contact" className="text-gray-700 hover:text-emerald-600 font-medium transition-colors">Contact</a>
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <a href="/auth" className="text-emerald-600 font-medium hover:text-emerald-700 transition-colors">Sign In</a>
            <a href="/auth" className="bg-emerald-600 text-white px-5 py-2.5 rounded-full font-medium hover:bg-emerald-700 transition-colors">Register</a>
          </div>

          <button 
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <div className="space-y-1.5">
              <span className={`block w-6 h-0.5 bg-gray-700 transition-transform ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
              <span className={`block w-6 h-0.5 bg-gray-700 transition-opacity ${isMenuOpen ? 'opacity-0' : ''}`}></span>
              <span className={`block w-6 h-0.5 bg-gray-700 transition-transform ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
            </div>
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <div className="flex flex-col space-y-4">
              <a href="#" className="text-gray-700 font-medium">Home</a>
              <a href="#hotels" className="text-gray-700 font-medium">Hotels</a>
              <a href="#destinations" className="text-gray-700 font-medium">Destinations</a>
              <a href="#why-choose-us" className="text-gray-700 font-medium">About</a>
              <a href="#contact" className="text-gray-700 font-medium">Contact</a>
              <div className="flex flex-col space-y-3 pt-4 border-t">
                <a href="/auth" className="text-emerald-600 font-medium">Sign In</a>
                <a href="/auth" className="bg-emerald-600 text-white px-5 py-2.5 rounded-full font-medium text-center">Register</a>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

const SearchSection = () => {
  const [location, setLocation] = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState('2 Guests');

  return (
    <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url(/src/images/Pasted image (3).png)' }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-black/60"></div>
      </div>
      
      <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="text-center mb-10">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight">
            Find Your Perfect
            <span className="block text-emerald-400">Hotel Stay</span>
          </h2>
          <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto">
            Discover amazing hotels at the best prices. Book your dream vacation today.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-2xl p-4 md:p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="relative">
              <label className="block text-sm font-medium text-gray-600 mb-2">Location</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-emerald-600" />
                <input
                  type="text"
                  placeholder="Where are you going?"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all"
                />
              </div>
            </div>

            <div className="relative">
              <label className="block text-sm font-medium text-gray-600 mb-2">Check In</label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-emerald-600" />
                <input
                  type="date"
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all"
                />
              </div>
            </div>

            <div className="relative">
              <label className="block text-sm font-medium text-gray-600 mb-2">Check Out</label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-emerald-600" />
                <input
                  type="date"
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all"
                />
              </div>
            </div>

            <div className="relative">
              <label className="block text-sm font-medium text-gray-600 mb-2">Guests</label>
              <div className="relative">
                <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-emerald-600" />
                <select
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="w-full pl-10 pr-10 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all appearance-none bg-white"
                >
                  <option>1 Guest</option>
                  <option>2 Guests</option>
                  <option>3 Guests</option>
                  <option>4 Guests</option>
                  <option>5+ Guests</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
              </div>
            </div>

            <div className="flex items-end">
              <button className="w-full bg-emerald-600 text-white py-3 px-6 rounded-xl font-semibold hover:bg-emerald-700 transition-colors flex items-center justify-center gap-2">
                <Search className="w-5 h-5" />
                Search
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const hotels = [
  {
    id: 1,
    name: "Grand Plaza Hotel",
    location: "Paris, France",
    price: 299,
    rating: 4.8,
    reviews: 324,
    image: "/src/images/Pasted image.png",
    features: ["Free WiFi", "Pool", "Spa"]
  },
  {
    id: 2,
    name: "Seaside Resort",
    location: "Maldives",
    price: 599,
    rating: 4.9,
    reviews: 256,
    image: "/src/images/Pasted image (2).png",
    features: ["Beach Access", "Pool", "Restaurant"]
  },
  {
    id: 3,
    name: "Mountain Lodge",
    location: "Swiss Alps",
    price: 449,
    rating: 4.7,
    reviews: 189,
    image: "/src/images/image.png",
    features: ["Ski Access", "Fireplace", "View"]
  },
  {
    id: 4,
    name: "Urban Boutique Hotel",
    location: "New York, USA",
    price: 379,
    rating: 4.6,
    reviews: 412,
    image: "/src/images/Pasted image (3).png",
    features: ["Gym", "Restaurant", "Bar"]
  }
];

const FeaturedHotels = () => {
  return (
    <section id="hotels" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-emerald-600 font-semibold text-sm uppercase tracking-wider">Featured Hotels</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">Popular Hotels</h2>
          <p className="text-gray-600 mt-3 max-w-2xl mx-auto">
            Explore our handpicked selection of the most sought-after hotels around the world
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {hotels.map((hotel) => (
            <div key={hotel.id} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 group">
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={hotel.image} 
                  alt={hotel.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg flex items-center gap-1">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <span className="text-sm font-semibold">{hotel.rating}</span>
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-bold text-lg text-gray-900 mb-1">{hotel.name}</h3>
                <p className="text-gray-500 text-sm mb-3 flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  {hotel.location}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {hotel.features.map((feature, idx) => (
                    <span key={idx} className="text-xs bg-emerald-50 text-emerald-600 px-2 py-1 rounded-full">
                      {feature}
                    </span>
                  ))}
                </div>
                <div className="flex items-center justify-between pt-4 border-t">
                  <div>
                    <span className="text-2xl font-bold text-emerald-600">${hotel.price}</span>
                    <span className="text-gray-500 text-sm">/night</span>
                  </div>
                  <button className="bg-emerald-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-emerald-700 transition-colors text-sm">
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <a href="#" className="inline-flex items-center gap-2 text-emerald-600 font-semibold hover:text-emerald-700 transition-colors">
            View All Hotels
            <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  );
};

const features = [
  {
    icon: Shield,
    title: "Best Price Guarantee",
    description: "Find a lower price? We'll match it and give you an additional 10% off."
  },
  {
    icon: Clock,
    title: "Fast Booking",
    description: "Book your perfect stay in just a few clicks. Quick, easy, and secure."
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "Our support team is available around the clock to assist you."
  },
  {
    icon: Wifi,
    title: "Free WiFi",
    description: "Stay connected with complimentary high-speed internet access."
  }
];

const WhyChooseUs = () => {
  return (
    <section id="why-choose-us" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-emerald-600 font-semibold text-sm uppercase tracking-wider">Why Choose Us</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">Your Best Travel Companion</h2>
          <p className="text-gray-600 mt-3 max-w-2xl mx-auto">
            We make hotel booking simple, secure, and stress-free
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, idx) => (
            <div key={idx} className="text-center p-6 rounded-2xl hover:bg-emerald-50 transition-colors group">
              <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-emerald-600 transition-colors">
                <feature.icon className="w-8 h-8 text-emerald-600 group-hover:text-white transition-colors" />
              </div>
              <h3 className="font-bold text-lg text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-600 text-sm">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const destinations = [
  { name: "Paris", hotels: 1250, image: "/src/images/Pasted image.png" },
  { name: "Tokyo", hotels: 980, image: "/src/images/Pasted image (2).png" },
  { name: "New York", hotels: 2100, image: "/src/images/Pasted image (3).png" },
  { name: "Dubai", hotels: 890, image: "/src/images/image.png" },
  { name: "London", hotels: 1650, image: "/src/images/Pasted image.png" },
  { name: "Singapore", hotels: 720, image: "/src/images/Pasted image (2).png" }
];

const PopularDestinations = () => {
  return (
    <section id="destinations" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-emerald-600 font-semibold text-sm uppercase tracking-wider">Destinations</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">Popular Destinations</h2>
          <p className="text-gray-600 mt-3 max-w-2xl mx-auto">
            Explore the world's most amazing cities
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {destinations.map((dest, idx) => (
            <div key={idx} className="group relative rounded-2xl overflow-hidden h-64 md:h-72 cursor-pointer">
              <img 
                src={dest.image} 
                alt={dest.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <h3 className="text-white font-bold text-lg">{dest.name}</h3>
                <p className="text-white/80 text-sm">{dest.hotels} Hotels</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer id="contact" className="bg-gray-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <h2 className="text-3xl font-bold text-emerald-400 mb-4">Luxora</h2>
            <p className="text-gray-400 mb-6">
              Your trusted partner for finding the perfect hotel stay. We make booking easy and affordable.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-emerald-600 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-emerald-600 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-emerald-600 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-emerald-400 transition-colors">Home</a></li>
              <li><a href="#hotels" className="text-gray-400 hover:text-emerald-400 transition-colors">Hotels</a></li>
              <li><a href="#destinations" className="text-gray-400 hover:text-emerald-400 transition-colors">Destinations</a></li>
              <li><a href="#" className="text-gray-400 hover:text-emerald-400 transition-colors">About Us</a></li>
              <li><a href="#" className="text-gray-400 hover:text-emerald-400 transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Support</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-emerald-400 transition-colors">Help Center</a></li>
              <li><a href="#" className="text-gray-400 hover:text-emerald-400 transition-colors">Terms of Service</a></li>
              <li><a href="#" className="text-gray-400 hover:text-emerald-400 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-gray-400 hover:text-emerald-400 transition-colors">Cancellation Policy</a></li>
              <li><a href="#" className="text-gray-400 hover:text-emerald-400 transition-colors">FAQ</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-gray-400">
                <MapPin className="w-5 h-5 text-emerald-400" />
                123 Hotel Street, New York, NY 10001
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <Phone className="w-5 h-5 text-emerald-400" />
                +1 (555) 123-4567
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <Mail className="w-5 h-5 text-emerald-400" />
                support@luxora.com
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-500">
          <p>&copy; 2024 Luxora. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export const HomePage = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <SearchSection />
      <FeaturedHotels />
      <WhyChooseUs />
      <PopularDestinations />
      <Footer />
    </div>
  );
};

export default HomePage;