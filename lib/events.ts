export interface Event {
  id: number;
  name: string;
  description: string;
  date: string;
  time: string;
  location: string;
  price: number | null;
  category: string;
  attendees: number;
  image: string;
  featured: boolean;
  organizer: string;
}

export const events: Event[] = [
  { id: 1, name: "Tech Conference 2024", description: "The biggest tech conference of the year featuring talks from industry leaders on AI, cloud computing, and the future of software.", date: "Mar 15-17, 2024", time: "9:00 AM", location: "San Francisco, CA", price: 299, category: "Technology", attendees: 2400, image: "\u{1F4BB}", featured: true, organizer: "TechEvents Inc." },
  { id: 2, name: "Summer Music Festival", description: "Three days of live music across 5 stages with over 50 artists performing everything from indie rock to electronic.", date: "Apr 5-7, 2024", time: "2:00 PM", location: "Austin, TX", price: 149, category: "Music", attendees: 8500, image: "\u{1F3B5}", featured: true, organizer: "Live Nation" },
  { id: 3, name: "Design Summit", description: "A one-day intensive summit exploring the intersection of design, technology, and human experience.", date: "May 20, 2024", time: "10:00 AM", location: "New York, NY", price: 199, category: "Design", attendees: 1200, image: "\u{1F3A8}", featured: true, organizer: "Design Week" },
  { id: 4, name: "Food & Wine Expo", description: "Discover culinary delights from top chefs and award-winning wineries from around the world.", date: "Jun 8-9, 2024", time: "11:00 AM", location: "Chicago, IL", price: null, category: "Food & Drink", attendees: 3400, image: "\u{1F377}", featured: true, organizer: "Gourmet Events" },
  { id: 5, name: "Startup Pitch Night", description: "Watch 20 startups pitch their ideas to a panel of investors and industry experts.", date: "Mar 22, 2024", time: "6:00 PM", location: "San Francisco, CA", price: 25, category: "Business", attendees: 350, image: "\u{1F680}", featured: false, organizer: "Founder Hub" },
  { id: 6, name: "Yoga & Wellness Retreat", description: "A weekend of mindfulness, yoga sessions, and wellness workshops in a beautiful retreat setting.", date: "Apr 12-14, 2024", time: "7:00 AM", location: "Sedona, AZ", price: 199, category: "Health", attendees: 120, image: "\u{1F9D8}", featured: false, organizer: "Zen Space" },
  { id: 7, name: "Photography Workshop", description: "Hands-on photography workshop covering portrait, landscape, and street photography techniques.", date: "Mar 30, 2024", time: "9:00 AM", location: "Portland, OR", price: 89, category: "Arts", attendees: 45, image: "\u{1F4F8}", featured: false, organizer: "Aperture Academy" },
  { id: 8, name: "Marathon 2024", description: "Annual city marathon with 5K, 10K, half-marathon, and full marathon routes through scenic downtown.", date: "May 5, 2024", time: "6:30 AM", location: "Boston, MA", price: 75, category: "Sports", attendees: 5200, image: "\u{1F3C3}", featured: false, organizer: "RunBoston" },
  { id: 9, name: "AI & Machine Learning Conf", description: "Deep dive into the latest advances in artificial intelligence, deep learning, and practical applications.", date: "Jun 1-2, 2024", time: "9:00 AM", location: "Seattle, WA", price: 349, category: "Technology", attendees: 1800, image: "\u{1F916}", featured: false, organizer: "AI Society" },
  { id: 10, name: "Indie Film Festival", description: "Showcasing independent films from emerging filmmakers around the globe with Q&A sessions.", date: "Apr 20-22, 2024", time: "12:00 PM", location: "Los Angeles, CA", price: 35, category: "Arts", attendees: 900, image: "\u{1F3AC}", featured: false, organizer: "IndieScreen" },
  { id: 11, name: "Coding Bootcamp Open Day", description: "Free open day to experience what a coding bootcamp is like with mini-workshops and demos.", date: "Mar 18, 2024", time: "10:00 AM", location: "Denver, CO", price: null, category: "Education", attendees: 200, image: "\u{1F468}\u200D\u{1F4BB}", featured: false, organizer: "CodeCamp" },
  { id: 12, name: "Jazz Night", description: "An evening of smooth jazz featuring local and touring artists in an intimate venue.", date: "Apr 15, 2024", time: "7:30 PM", location: "New Orleans, LA", price: 45, category: "Music", attendees: 280, image: "\u{1F3B7}", featured: false, organizer: "JazzHub" },
];

export const categories = [
  { name: "Music", icon: "\u{1F3B5}", count: 45 },
  { name: "Technology", icon: "\u{1F4BB}", count: 38 },
  { name: "Food & Drink", icon: "\u{1F377}", count: 52 },
  { name: "Arts", icon: "\u{1F3A8}", count: 29 },
  { name: "Sports", icon: "\u26BD", count: 34 },
  { name: "Business", icon: "\u{1F4BC}", count: 41 },
  { name: "Health", icon: "\u{1F9D8}", count: 23 },
  { name: "Education", icon: "\u{1F4DA}", count: 31 },
];
