import Link from "next/link";
import { Calendar, Clock, MapPin, Users, ArrowLeft, ArrowRight, Ticket } from "lucide-react";
import { events } from "@/lib/events";
import { notFound } from "next/navigation";

const gradients = ["from-blue-500 to-cyan-400", "from-pink-500 to-rose-400", "from-violet-500 to-purple-400", "from-amber-500 to-orange-400"];

export default async function EventPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const event = events.find((e) => e.id === parseInt(id));
  if (!event) return notFound();

  const related = events.filter((e) => e.category === event.category && e.id !== event.id).slice(0, 3);
  const agenda = [
    { time: "9:00 AM", title: "Registration & Check-in", description: "Pick up your badge and welcome kit" },
    { time: "10:00 AM", title: "Main Event", description: event.name },
    { time: "5:00 PM", title: "Networking Session", description: "Connect with other attendees and speakers" },
  ];

  return (
    <div className="min-h-screen bg-white">
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center">
          <Link href="/" className="text-2xl font-bold"><span className="text-brand-500">Event</span>Hub</Link>
        </div>
      </nav>

      {/* Hero */}
      <div className={`bg-gradient-to-br ${gradients[event.id % gradients.length]} py-20`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/events" className="inline-flex items-center gap-1 text-white/70 hover:text-white text-sm mb-6 transition">
            <ArrowLeft className="w-4 h-4" /> Back to Events
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <span className="text-6xl">{event.image}</span>
            <div>
              <span className="px-3 py-1 bg-white/20 backdrop-blur text-white text-xs font-bold rounded-full">{event.category}</span>
              <h1 className="text-4xl md:text-5xl font-bold text-white mt-2">{event.name}</h1>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            {/* Info Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 -mt-16 relative z-10 mb-10">
              {[
                { icon: Calendar, label: "Date", value: event.date },
                { icon: Clock, label: "Time", value: event.time },
                { icon: MapPin, label: "Location", value: event.location },
                { icon: Users, label: "Attendees", value: event.attendees.toLocaleString() },
              ].map((item) => (
                <div key={item.label} className="bg-white rounded-xl shadow-lg p-4 border border-gray-100">
                  <item.icon className="w-5 h-5 text-brand-500 mb-2" />
                  <p className="text-xs text-gray-500">{item.label}</p>
                  <p className="font-semibold text-sm text-gray-900 mt-0.5">{item.value}</p>
                </div>
              ))}
            </div>

            {/* Description */}
            <div className="mb-10">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">About This Event</h2>
              <p className="text-gray-600 leading-relaxed">{event.description}</p>
            </div>

            {/* Agenda */}
            <div className="mb-10">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Schedule</h2>
              <div className="space-y-4">
                {agenda.map((item) => (
                  <div key={item.time} className="flex gap-4 p-4 bg-gray-50 rounded-xl">
                    <span className="text-sm font-bold text-brand-500 whitespace-nowrap pt-0.5">{item.time}</span>
                    <div>
                      <h3 className="font-semibold text-gray-900">{item.title}</h3>
                      <p className="text-sm text-gray-500 mt-0.5">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Organizer */}
            <div className="p-6 bg-gray-50 rounded-2xl">
              <h3 className="font-bold text-gray-900 mb-2">Organized by</h3>
              <p className="text-gray-600">{event.organizer}</p>
            </div>
          </div>

          {/* Sidebar */}
          <div>
            <div className="bg-white border border-gray-200 rounded-2xl p-6 sticky top-24 shadow-sm">
              <div className="text-center mb-6">
                <p className="text-3xl font-bold text-gray-900">{event.price ? `$${event.price}` : <span className="text-green-600">Free</span>}</p>
                {event.price && <p className="text-sm text-gray-500">per person</p>}
              </div>
              <button className="w-full flex items-center justify-center gap-2 py-4 bg-brand-500 text-white rounded-xl font-semibold hover:bg-brand-600 transition text-lg shadow-lg shadow-brand-500/20">
                <Ticket className="w-5 h-5" /> Register Now
              </button>
              <p className="text-center text-sm text-gray-400 mt-3">{event.attendees.toLocaleString()} people attending</p>
            </div>
          </div>
        </div>

        {/* Related Events */}
        {related.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">Similar Events</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {related.map((e, i) => (
                <Link key={e.id} href={`/events/${e.id}`} className="group bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-lg transition-all">
                  <div className={`aspect-video bg-gradient-to-br ${gradients[i % gradients.length]} flex items-center justify-center text-4xl group-hover:scale-105 transition-transform`}>
                    {e.image}
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold group-hover:text-brand-500 transition">{e.name}</h3>
                    <p className="text-sm text-gray-500 mt-1">{e.date} &middot; {e.location}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
