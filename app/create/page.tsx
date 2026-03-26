"use client";

import Link from "next/link";
import { ArrowLeft, Upload, Calendar, Clock, MapPin, DollarSign } from "lucide-react";
import { categories } from "@/lib/events";

export default function CreateEventPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center">
          <Link href="/" className="text-2xl font-bold"><span className="text-brand-500">Event</span>Hub</Link>
        </div>
      </nav>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center gap-3 mb-2">
          <Link href="/" className="text-gray-400 hover:text-gray-600 transition"><ArrowLeft className="w-4 h-4" /></Link>
          <h1 className="text-3xl font-bold text-gray-900">Create Your Event</h1>
        </div>
        <p className="text-gray-500 mb-10">Fill in the details to publish your event</p>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 space-y-8">
          {/* Image Upload */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">Event Image</label>
            <div className="border-2 border-dashed border-gray-200 rounded-xl p-10 text-center hover:border-brand-300 hover:bg-brand-50/30 transition cursor-pointer">
              <Upload className="w-8 h-8 text-gray-300 mx-auto mb-3" />
              <p className="text-sm text-gray-500">Drag and drop an image, or click to browse</p>
              <p className="text-xs text-gray-400 mt-1">PNG, JPG up to 5MB</p>
            </div>
          </div>

          {/* Event Name */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">Event Name</label>
            <input type="text" placeholder="Give your event a catchy name" className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition" />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">Description</label>
            <textarea rows={5} placeholder="Describe your event, what attendees can expect..." className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition resize-none" />
          </div>

          {/* Date & Time */}
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                <Calendar className="w-4 h-4 inline mr-1" /> Date
              </label>
              <input type="date" className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                <Clock className="w-4 h-4 inline mr-1" /> Time
              </label>
              <input type="time" className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition" />
            </div>
          </div>

          {/* Location */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              <MapPin className="w-4 h-4 inline mr-1" /> Location
            </label>
            <input type="text" placeholder="Venue name or address" className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition" />
          </div>

          {/* Category & Price */}
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">Category</label>
              <select className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition bg-white">
                <option value="">Select a category</option>
                {categories.map((cat) => (
                  <option key={cat.name} value={cat.name}>{cat.icon} {cat.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                <DollarSign className="w-4 h-4 inline mr-1" /> Ticket Price
              </label>
              <input type="number" placeholder="0 for free events" className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition" />
            </div>
          </div>

          {/* Submit */}
          <div className="pt-4">
            <button className="w-full py-4 bg-brand-500 text-white rounded-xl font-semibold text-lg hover:bg-brand-600 transition shadow-lg shadow-brand-500/20">
              Publish Event
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
