import { Button } from "../ui/button"
import { Card } from "../ui/card"
import { Input } from "../ui/input"
import { Label } from "../ui/label"
import { Separator } from "../ui/separator"
import { useState, useEffect } from "react"
import { Star, Wifi, Coffee, Dumbbell, MapPin, Phone, Mail, Menu, X } from "lucide-react"

export default function LuxeStayLanding() {
  const [menu, setMenu] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div className="bg-slate-50 text-slate-900 font-sans overflow-x-hidden">
      {/* Premium Navbar */}
      <nav className={`w-full fixed top-0 z-50 transition-all duration-500 ${scrolled ? "bg-white/95 backdrop-blur-lg shadow-lg py-3" : "bg-transparent py-5"}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className="w-12 h-12 bg-gradient-to-br from-amber-600 to-amber-800 rounded-lg flex items-center justify-center shadow-lg transform group-hover:scale-105 transition-transform duration-300">
              <span className="text-2xl font-bold text-white">L</span>
            </div>
            <span className="font-bold text-2xl bg-gradient-to-r from-amber-700 to-amber-900 bg-clip-text text-transparent tracking-tight">LuxeStay</span>
          </div>
          <div className="hidden md:flex gap-8 items-center">
            {["Home", "Rooms", "Amenities", "Contact"].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className={`${scrolled ? "text-slate-700" : "text-white"} hover:text-amber-600 transition-colors duration-300 font-medium relative group`}>
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-amber-600 group-hover:w-full transition-all duration-300"></span>
              </a>
            ))}
            <a href="/login">
              <Button className="bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 px-6">
              Book Now
            </Button>
            </a>
          </div>
          <div className="md:hidden">
            <Button variant="ghost" size="icon" onClick={() => setMenu(!menu)} className={scrolled ? "text-slate-900" : "text-white"}>
              {menu ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {menu && (
        <div className="fixed inset-0 z-40 bg-white md:hidden animate-in slide-in-from-right">
          <div className="flex flex-col p-8 gap-6 mt-20">
            {["Home", "Rooms", "Amenities", "Contact"].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenu(false)} className="text-xl font-medium text-slate-700 hover:text-amber-600 transition-colors">
                {item}
              </a>
            ))}
            <Button className="bg-gradient-to-r from-amber-600 to-amber-700 text-white w-full mt-4">
              Book Now
            </Button>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-amber-900">
          <div className="absolute inset-0 opacity-40" style={{backgroundImage: "url('https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1920&q=80')", backgroundSize: "cover", backgroundPosition: "center"}}></div>
        </div>
        <div className="relative z-10 text-center max-w-5xl mx-auto px-6 animate-in fade-in slide-in-from-bottom duration-1000">
          <div className="inline-block mb-4 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
            <p className="text-amber-300 text-sm font-medium tracking-wide">LUXURY REDEFINED</p>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Welcome to
            <span className="block bg-gradient-to-r from-amber-300 to-amber-500 bg-clip-text text-transparent mt-2">Exceptional Luxury</span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-200 mb-10 max-w-3xl mx-auto leading-relaxed">
            Immerse yourself in unparalleled comfort and sophistication where every detail is crafted for your ultimate experience
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white shadow-2xl hover:shadow-amber-500/50 transform hover:scale-105 transition-all duration-300 px-8 py-6 text-lg">
              Explore Rooms
            </Button>
            <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-slate-900 backdrop-blur-sm bg-white/10 px-8 py-6 text-lg transform hover:scale-105 transition-all duration-300">
              Virtual Tour
            </Button>
          </div>
        </div>
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/70 rounded-full mt-2"></div>
          </div>
        </div>
      </section>

      {/* Premium Amenities Bar */}
      <section className="py-8 bg-white shadow-lg" id="amenities">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { icon: Wifi, text: "High-Speed WiFi" },
            { icon: Coffee, text: "Gourmet Dining" },
            { icon: Dumbbell, text: "Fitness Center" },
            { icon: Star, text: "5-Star Service" }
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-3 justify-center group cursor-pointer">
              <item.icon className="w-6 h-6 text-amber-600 group-hover:scale-110 transition-transform duration-300" />
              <span className="text-slate-700 font-medium">{item.text}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Rooms Section */}
      <section id="rooms" className="py-24 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-amber-600 font-semibold mb-2 tracking-wide uppercase">Our Collection</p>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">Luxurious Accommodations</h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto">Experience the perfect blend of elegance and comfort in our meticulously designed rooms</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Presidential Suite",
                desc: "King Bed • Ocean View • 850 sq ft",
                price: "$450",
                img: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80",
                features: ["Private Balcony", "Mini Bar", "Butler Service"]
              },
              {
                name: "Deluxe Room",
                desc: "King Bed • City View • 450 sq ft",
                price: "$200",
                img: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80",
                features: ["Premium Bedding", "Work Desk", "Rain Shower"]
              },
              {
                name: "Classic Room",
                desc: "Queen Bed • Garden View • 350 sq ft",
                price: "$150",
                img: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=800&q=80",
                features: ["Cozy Ambiance", "Smart TV", "Free Breakfast"]
              }
            ].map((room, i) => (
              <Card key={i} className="group overflow-hidden border-0 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 bg-white">
                <div className="relative overflow-hidden h-64">
                  <img src={room.img} alt={room.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
                    <div className="flex items-center gap-1">
                      {[1,2,3,4,5].map(star => <Star key={star} className="w-3 h-3 fill-amber-500 text-amber-500" />)}
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-2 text-slate-900">{room.name}</h3>
                  <p className="text-slate-600 mb-4">{room.desc}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {room.features.map((feature, idx) => (
                      <span key={idx} className="text-xs bg-amber-50 text-amber-700 px-3 py-1 rounded-full">{feature}</span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <span className="text-3xl font-bold text-amber-600">{room.price}</span>
                      <span className="text-slate-500 text-sm">/night</span>
                    </div>
                  </div>
                  <Button className="w-full bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white shadow-lg group-hover:shadow-xl transition-all duration-300">
                    Reserve Now
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="amenities" className="py-24 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{backgroundImage: "url('https://images.unsplash.com/photo-1578683014728-c73504a258f7?auto=format&fit=crop&w=1920&q=80')", backgroundSize: "cover", backgroundPosition: "center"}}></div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-amber-400 font-semibold mb-2 tracking-wide uppercase">About Us</p>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Where Elegance Meets Excellence</h2>
              <p className="text-slate-300 text-lg mb-6 leading-relaxed">
                LuxeStay Hotel represents the pinnacle of hospitality, offering an unmatched fusion of contemporary luxury and timeless sophistication in the heart of the city.
              </p>
              <p className="text-slate-300 text-lg mb-8 leading-relaxed">
                Our commitment to exceptional service, attention to detail, and creating memorable experiences sets us apart as the premier destination for discerning travelers worldwide.
              </p>
              <div className="grid grid-cols-3 gap-6 mb-8">
                {[
                  { num: "500+", label: "Happy Guests" },
                  { num: "50+", label: "Luxury Rooms" },
                  { num: "15+", label: "Years Excellence" }
                ].map((stat, i) => (
                  <div key={i} className="text-center">
                    <div className="text-3xl font-bold text-amber-400 mb-1">{stat.num}</div>
                    <div className="text-slate-400 text-sm">{stat.label}</div>
                  </div>
                ))}
              </div>
              <Button size="lg" variant="outline" className="border-2 border-amber-500 text-amber-400 hover:bg-amber-500 hover:text-white px-8">
                Learn More
              </Button>
            </div>
            <div className="relative">
              <div className="absolute -top-6 -left-6 w-full h-full bg-amber-600/20 rounded-2xl"></div>
              <img src="https://images.unsplash.com/photo-1578683014728-c73504a258f7?auto=format&fit=crop&w=800&q=80" alt="Hotel Interior" className="relative rounded-2xl shadow-2xl w-full h-auto" />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-gradient-to-b from-white to-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-amber-600 font-semibold mb-2 tracking-wide uppercase">Get In Touch</p>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">Plan Your Perfect Stay</h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto">Our team is ready to assist you in creating an unforgettable experience</p>
          </div>
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div>
              <form className="bg-white p-8 rounded-2xl shadow-xl space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-slate-700 font-medium">Full Name</Label>
                  <Input id="name" placeholder="John Doe" className="border-slate-300 focus:border-amber-500 focus:ring-amber-500" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-slate-700 font-medium">Email Address</Label>
                  <Input id="email" type="email" placeholder="john@example.com" className="border-slate-300 focus:border-amber-500 focus:ring-amber-500" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message" className="text-slate-700 font-medium">Message</Label>
                  <textarea id="message" placeholder="Tell us about your requirements..." rows={5} className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent resize-none" />
                </div>
                <Button type="submit" className="w-full bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white shadow-lg py-6 text-lg">
                  Send Message
                </Button>
              </form>
            </div>
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-lg flex items-start gap-4 hover:shadow-xl transition-shadow duration-300">
                <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-amber-600" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-1">Visit Us</h3>
                  <p className="text-slate-600">123 Elegance Avenue, City Center<br />Downtown District, 10001</p>
                </div>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-lg flex items-start gap-4 hover:shadow-xl transition-shadow duration-300">
                <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-amber-600" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-1">Call Us</h3>
                  <p className="text-slate-600">+1 (555) 123-4567<br />24/7 Concierge Service</p>
                </div>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-lg flex items-start gap-4 hover:shadow-xl transition-shadow duration-300">
                <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-amber-600" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-1">Email Us</h3>
                  <p className="text-slate-600">reservations@luxestayhotel.com<br />concierge@luxestayhotel.com</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Premium Footer */}
      <footer className="bg-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-amber-600 to-amber-800 rounded-lg flex items-center justify-center">
                  <span className="text-2xl font-bold text-white">L</span>
                </div>
                <span className="font-bold text-2xl">LuxeStay</span>
              </div>
              <p className="text-slate-400 leading-relaxed">Experience luxury redefined at LuxeStay Hotel, where every moment becomes a cherished memory.</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4 text-amber-400">Quick Links</h3>
              <ul className="space-y-2">
                {["Home", "Rooms", "Amenities", "About", "Contact"].map(item => (
                  <li key={item}><a href={`#${item.toLowerCase()}`} className="text-slate-400 hover:text-amber-400 transition-colors">{item}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4 text-amber-400">Services</h3>
              <ul className="space-y-2">
                {["Room Service", "Spa & Wellness", "Fine Dining", "Event Hosting", "Airport Transfer"].map(item => (
                  <li key={item} className="text-slate-400">{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4 text-amber-400">Newsletter</h3>
              <p className="text-slate-400 mb-4">Subscribe for exclusive offers and updates</p>
              <div className="flex gap-2">
                <Input placeholder="Your email" className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500" />
                <Button className="bg-amber-600 hover:bg-amber-700">Join</Button>
              </div>
            </div>
          </div>
          <Separator className="bg-slate-800 my-8" />
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-400 text-sm">&copy; 2025 LuxeStay Hotel. All rights reserved.</p>
            <div className="flex gap-6">
              {["Privacy Policy", "Terms of Service", "Sitemap"].map(item => (
                <a key={item} href="#" className="text-slate-400 hover:text-amber-400 text-sm transition-colors">{item}</a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}