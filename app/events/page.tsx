"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, MapPin, Calendar, Users, ArrowRight, ArrowLeft } from "lucide-react";
import { events, categories } from "@/lib/events";

const allCategories = ["All", ...categories.map((c) => c.name)];

export default function EventsPage() {
  const [active, setActive] = useState("All");
  const [search, setSearch] = useState("");

  const filtered = events
    .filter((e) => active === "All" || e.category === active)
    .filter((e) => e.name.toLowerCase().includes(search.toLowerCase()));

  const gradients = ["from-blue-500 to-cyan-400", "from-pink-500 to-rose-400", "from-violet-500 to-purple-400", "from-amber-500 to-orange-400", "from-emerald-500 to-teal-400", "from-red-500 to-orange-400"];

  return (
    <div className="min-h-screen bg-white">
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center">
          <Link href="/" className="text-2xl font-bold"><span className="text-brand-500">Event</span>Hub</Link>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center gap-3 mb-2">
          <Link href="/" className="text-gray-400 hover:text-gray-600 transition"><ArrowLeft className="w-4 h-4" /></Link>
          <h1 className="text-3xl font-bold text-gray-900">Discover Events</h1>
        </div>

        <div className="mt-6 flex items-center gap-3 max-w-md">
          <div className="flex-1 flex items-center gap-2 px-4 py-2.5 bg-gray-50 rounded-xl border border-gray-100">
            <Search className="w-4 h-4 text-gray-400" />
            <input type="text" placeholder="Search events..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full bg-transparent text-sm focus:outline-none" />
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mt-6 mb-10">
          {allCategories.map((cat) => (
            <button key={cat} onClick={() => setActive(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                active === cat ? "bg-brand-500 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}>
              {cat}
            </button>
          ))}
        </div>

        <p className="text-gray-500 text-sm mb-6">{filtered.length} events found</p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((event, i) => (
            <Link key={event.id} href={`/events/${event.id}`} className="group bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300">
              <div className={`relative aspect-video bg-gradient-to-br ${gradients[i % gradients.length]} flex items-center justify-center text-5xl group-hover:scale-105 transition-transform`}>
                {event.image}
                <span className="absolute top-3 right-3 px-2.5 py-1 bg-white/90 backdrop-blur rounded-full text-xs font-bold">{event.category}</span>
              </div>
              <div className="p-5">
                <h3 className="font-bold text-gray-900 group-hover:text-brand-500 transition">{event.name}</h3>
                <div className="mt-2 space-y-1.5 text-sm text-gray-500">
                  <div className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" /> {event.date}</div>
                  <div className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" /> {event.location}</div>
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <span className="font-bold text-gray-900">{event.price ? `$${event.price}` : <span className="text-green-600">Free</span>}</span>
                  <span className="flex items-center gap-1 text-xs text-gray-400"><Users className="w-3 h-3" /> {event.attendees.toLocaleString()}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
