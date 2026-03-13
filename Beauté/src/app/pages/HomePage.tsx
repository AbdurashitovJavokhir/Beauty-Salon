import { Link } from "react-router";
import { Search, User, Calendar, Star, MapPin } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Card } from "../components/ui/card";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { MobileMenu } from "../components/MobileMenu";
import { Footer } from "../components/Footer";

const categories = [
  { name: "Hair", icon: "✂️" },
  { name: "Nails", icon: "💅" },
  { name: "Makeup", icon: "💄" },
  { name: "Skincare", icon: "✨" },
  { name: "Spa", icon: "🧖" },
];

const salons = [
  {
    id: 1,
    name: "Luxe Beauty Studio",
    image: "https://images.unsplash.com/photo-1611211235015-e2e3a7d09e97?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBiZWF1dHklMjBzYWxvbiUyMGNoYWlyfGVufDF8fHx8MTc3MjY2MjYzM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 4.9,
    reviews: 256,
    location: "Downtown, Manhattan",
    priceRange: "$$$",
  },
  {
    id: 2,
    name: "Glamour Spa & Salon",
    image: "https://images.unsplash.com/photo-1613457492120-4fcfbb7c3a5b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW5pY3VyZSUyMG5haWwlMjBzYWxvbnxlbnwxfHx8fDE3NzI2NjI2MzN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 4.8,
    reviews: 189,
    location: "Upper East Side",
    priceRange: "$$$$",
  },
  {
    id: 3,
    name: "Elegance Hair & Makeup",
    image: "https://images.unsplash.com/photo-1723150512429-bfa92988d845?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWtldXAlMjBiZWF1dHklMjBwcm9kdWN0c3xlbnwxfHx8fDE3NzI2MTAwMTB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 4.7,
    reviews: 142,
    location: "Brooklyn Heights",
    priceRange: "$$",
  },
  {
    id: 4,
    name: "Serenity Wellness Spa",
    image: "https://images.unsplash.com/photo-1731514771613-991a02407132?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWF1dHklMjBzYWxvbiUyMGZhY2lhbCUyMHRyZWF0bWVudHxlbnwxfHx8fDE3NzI2NjI2Mzd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 4.9,
    reviews: 312,
    location: "Midtown West",
    priceRange: "$$$",
  },
  {
    id: 5,
    name: "Chic Nail Bar",
    image: "https://images.unsplash.com/photo-1771955216611-0a826d819978?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3NtZXRpYyUyMHNraW5jYXJlJTIwcHJvZHVjdHMlMjBsdXh1cnl8ZW58MXx8fHwxNzcyNjYyNjM3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 4.6,
    reviews: 98,
    location: "Chelsea",
    priceRange: "$$",
  },
  {
    id: 6,
    name: "The Beauty Lounge",
    image: "https://images.unsplash.com/photo-1763873993447-1d0be71a96d9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwYmVhdXR5JTIwc2Fsb24lMjByZWNlcHRpb258ZW58MXx8fHwxNzcyNjYyNjM4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 4.8,
    reviews: 227,
    location: "Tribeca",
    priceRange: "$$$",
  },
];

export function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl text-foreground tracking-tight">Beauté</h1>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <Link to="/home" className="text-foreground hover:text-primary transition-colors">
                Services
              </Link>
              <Link to="/home" className="text-foreground hover:text-primary transition-colors">
                Bookings
              </Link>
              <Link to="/profile" className="text-foreground hover:text-primary transition-colors">
                Profile
              </Link>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="icon" className="rounded-full">
                <Calendar className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="rounded-full">
                <User className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-[500px] overflow-hidden">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1763048208932-cbe149724374?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYWlyJTIwc3R5bGluZyUyMHNhbG9uJTIwcHJvZmVzc2lvbmFsfGVufDF8fHx8MTc3MjY2MjYzNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Beauty Salon Hero"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent"></div>
        <div className="absolute inset-0 flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="max-w-xl">
              <h2 className="text-5xl md:text-6xl text-white mb-2 leading-tight">Your Beauty,</h2>
              <h2 className="text-5xl md:text-6xl text-white mb-6 leading-tight">Your Way</h2>
              <p className="text-xl text-white/90 mb-8 font-light">
                Discover and book the best beauty salons in your area
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Search Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-10">
        <Card className="p-6 shadow-lg">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                placeholder="Search for services..."
                className="pl-10 h-12 rounded-xl border-border bg-white"
              />
            </div>
            <div className="flex-1 relative">
              <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                placeholder="Location"
                className="pl-10 h-12 rounded-xl border-border bg-white"
              />
            </div>
            <Button className="h-12 px-8 rounded-xl bg-primary hover:bg-primary/90 text-white">
              Search
            </Button>
          </div>
        </Card>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h3 className="text-2xl text-foreground mb-6">Categories</h3>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {categories.map((category) => (
            <Card
              key={category.name}
              className="p-6 hover:shadow-lg transition-shadow cursor-pointer text-center"
            >
              <div className="text-4xl mb-3">{category.icon}</div>
              <p className="text-foreground">{category.name}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Featured Salons */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h3 className="text-2xl text-foreground mb-6">Featured Salons</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {salons.map((salon) => (
            <Link key={salon.id} to={`/salon/${salon.id}`}>
              <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer group">
                <div className="relative h-48 overflow-hidden">
                  <ImageWithFallback
                    src={salon.image}
                    alt={salon.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="p-5">
                  <h4 className="text-lg text-foreground mb-2">{salon.name}</h4>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="flex items-center">
                      <Star className="h-4 w-4 fill-accent text-accent" />
                      <span className="ml-1 text-sm text-foreground">{salon.rating}</span>
                    </div>
                    <span className="text-sm text-muted-foreground">
                      ({salon.reviews} reviews)
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                    <MapPin className="h-4 w-4" />
                    <span>{salon.location}</span>
                  </div>
                  <div className="text-sm text-primary">{salon.priceRange}</div>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}