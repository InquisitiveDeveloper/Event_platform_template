import Link from "next/link";
import { Search, MapPin, Calendar, Clock, Users, Ticket, ArrowRight, Star } from "lucide-react";
import { events, categories } from "@/lib/events";

const featured = events.filter((e) => e.featured);
const upcoming = events.filter((e) => !e.featured).slice(0, 6);
const gradients = ["from-blue-500 to-cyan-400", "from-pink-500 to-rose-400", "from-violet-500 to-purple-400", "from-amber-500 to-orange-400"];

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-8">
              <Link href="/" className="text-2xl font-bold">
                <span className="text-brand-500">Event</span>Hub
              </Link>
              <div className="hidden md:flex items-center gap-6">
                <Link href="/events" className="text-sm font-medium text-gray-500 hover:text-gray-900 transition">Discover</Link>
                <Link href="/create" className="text-sm font-medium text-gray-500 hover:text-gray-900 transition">Create Event</Link>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 transition">Sign In</button>
              <button className="px-4 py-2 bg-brand-500 text-white text-sm font-semibold rounded-full hover:bg-brand-600 transition">Sign Up</button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-50 via-white to-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 leading-tight tracking-tight">
            Discover Events That<br />
            <span className="bg-gradient-to-r from-brand-500 to-rose-500 bg-clip-text text-transparent">Inspire You</span>
          </h1>
          <p className="mt-6 text-xl text-gray-600 max-w-2xl mx-auto">
            Find the best conferences, festivals, workshops, and meetups happening near you.
          </p>

          {/* Search Bar */}
          <div className="mt-10 max-w-3xl mx-auto bg-white rounded-2xl shadow-xl shadow-gray-200/50 p-3 flex flex-col sm:flex-row gap-3">
            <div className="flex-1 flex items-center gap-2 px-4 py-2 bg-gray-50 rounded-xl">
              <Search className="w-4 h-4 text-gray-400 shrink-0" />
              <input type="text" placeholder="Search events..." className="w-full bg-transparent text-sm focus:outline-none" />
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-gray-50 rounded-xl">
              <MapPin className="w-4 h-4 text-gray-400 shrink-0" />
              <input type="text" placeholder="Location" className="w-full bg-transparent text-sm focus:outline-none" />
            </div>
            <button className="px-6 py-3 bg-brand-500 text-white rounded-xl font-semibold hover:bg-brand-600 transition whitespace-nowrap flex items-center gap-2">
              <Search className="w-4 h-4" /> Search
            </button>
          </div>

          <div className="mt-10 flex items-center justify-center gap-8 text-sm text-gray-500">
            <div><span className="font-bold text-gray-900 text-lg">10K+</span> Events</div>
            <div className="w-px h-5 bg-gray-200" />
            <div><span className="font-bold text-gray-900 text-lg">500K+</span> Attendees</div>
            <div className="w-px h-5 bg-gray-200" />
            <div><span className="font-bold text-gray-900 text-lg">200+</span> Cities</div>
          </div>
        </div>
      </section>

      {/* Featured Events */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-gray-900">Featured Events</h2>
          <Link href="/events" className="text-sm font-semibold text-brand-500 hover:text-brand-600 flex items-center gap-1">
            View All <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {featured.map((event, i) => (
            <Link key={event.id} href={`/events/${event.id}`} className="group bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl hover:shadow-gray-200/50 transition-all duration-300">
              <div className={`relative aspect-video bg-gradient-to-br ${gradients[i % gradients.length]} flex items-center justify-center text-6xl group-hover:scale-105 transition-transform duration-300`}>
                {event.image}
                <span className="absolute top-3 right-3 px-3 py-1 bg-white/90 backdrop-blur rounded-full text-xs font-bold text-gray-900">
                  {event.category}
                </span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 group-hover:text-brand-500 transition">{event.name}</h3>
                <div className="mt-3 space-y-2 text-sm text-gray-500">
                  <div className="flex items-center gap-2"><Calendar className="w-4 h-4" /> {event.date}</div>
                  <div className="flex items-center gap-2"><MapPin className="w-4 h-4" /> {event.location}</div>
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <div className="flex items-center gap-4 text-sm">
                    <span className="font-bold text-gray-900">{event.price ? `$${event.price}` : <span className="text-green-600">Free</span>}</span>
                    <span className="flex items-center gap-1 text-gray-400"><Users className="w-3.5 h-3.5" /> {event.attendees.toLocaleString()}</span>
                  </div>
                  <span className="text-sm font-semibold text-brand-500 flex items-center gap-1">
                    Get Tickets <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">Browse by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map((cat) => (
            <Link key={cat.name} href="/events" className="group p-6 bg-white border border-gray-100 rounded-xl hover:border-brand-200 hover:shadow-lg hover:shadow-brand-100/50 transition-all text-center">
              <span className="text-4xl block mb-3">{cat.icon}</span>
              <h3 className="font-bold text-gray-900 group-hover:text-brand-500 transition">{cat.name}</h3>
              <p className="text-sm text-gray-400">{cat.count} events</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">Upcoming Events</h2>
        <div className="space-y-4">
          {upcoming.map((event, i) => (
            <Link key={event.id} href={`/events/${event.id}`}
              className={`flex items-center gap-6 p-5 rounded-2xl hover:shadow-lg transition-all group ${i % 2 === 0 ? "bg-gray-50" : "bg-white border border-gray-100"}`}>
              <div className="w-16 h-16 bg-brand-500 rounded-xl flex flex-col items-center justify-center text-white shrink-0">
                <span className="text-xs font-bold uppercase">{event.date.split(" ")[0]}</span>
                <span className="text-lg font-bold leading-tight">{event.date.split(" ")[1]?.replace(",", "")}</span>
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-gray-900 group-hover:text-brand-500 transition">{event.name}</h3>
                <div className="flex flex-wrap items-center gap-3 mt-1 text-sm text-gray-500">
                  <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {event.location}</span>
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {event.time}</span>
                  <span className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full text-xs">{event.category}</span>
                </div>
              </div>
              <div className="text-right shrink-0">
                <p className="font-bold text-gray-900">{event.price ? `$${event.price}` : <span className="text-green-600">Free</span>}</p>
                <button className="mt-1 px-4 py-1.5 text-xs font-semibold text-brand-500 border border-brand-200 rounded-full hover:bg-brand-50 transition">
                  Register
                </button>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-12">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-8 relative">
            <div className="hidden md:block absolute top-12 left-1/4 right-1/4 h-px border-t-2 border-dashed border-gray-300" />
            {[
              { icon: Search, title: "Discover", description: "Browse thousands of events near you" },
              { icon: Ticket, title: "Register", description: "Secure your spot with easy checkout" },
              { icon: Star, title: "Attend", description: "Enjoy unforgettable experiences" },
            ].map((step) => (
              <div key={step.title} className="text-center relative">
                <div className="w-14 h-14 bg-white rounded-2xl shadow-lg flex items-center justify-center mx-auto mb-4 relative z-10">
                  <step.icon className="w-6 h-6 text-brand-500" />
                </div>
                <h3 className="text-lg font-bold">{step.title}</h3>
                <p className="text-gray-500 text-sm mt-1">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Create Event CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-3xl px-8 py-14 md:px-16 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white">Ready to Host Your Own Event?</h2>
          <p className="mt-3 text-gray-400 max-w-md mx-auto">Create and manage events with our powerful platform. Reach thousands of attendees.</p>
          <Link href="/create" className="mt-8 inline-flex items-center gap-2 px-8 py-3 bg-brand-500 text-white rounded-full font-semibold hover:bg-brand-400 transition">
            Create Event <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-brand-50 py-16">
        <div className="max-w-xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-gray-900">Stay in the Loop</h2>
          <p className="mt-2 text-gray-600">Get notified about the best events in your area.</p>
          <div className="mt-6 flex gap-3">
            <input type="email" placeholder="Enter your email" className="flex-1 px-5 py-3 rounded-full border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-500" />
            <button className="px-6 py-3 bg-brand-500 text-white rounded-full font-semibold hover:bg-brand-600 transition">Subscribe</button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <h4 className="font-bold text-white mb-4">Discover</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/events" className="hover:text-white transition">All Events</Link></li>
                <li><a href="#" className="hover:text-white transition">Categories</a></li>
                <li><a href="#" className="hover:text-white transition">Featured</a></li>
                <li><a href="#" className="hover:text-white transition">Free Events</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Organizers</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/create" className="hover:text-white transition">Create Event</Link></li>
                <li><a href="#" className="hover:text-white transition">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition">Resources</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition">About</a></li>
                <li><a href="#" className="hover:text-white transition">Blog</a></li>
                <li><a href="#" className="hover:text-white transition">Careers</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Support</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition">Contact</a></li>
                <li><a href="#" className="hover:text-white transition">Terms</a></li>
                <li><a href="#" className="hover:text-white transition">Privacy</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-gray-800 text-center text-sm">
            <p>&copy; 2024 EventHub. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
