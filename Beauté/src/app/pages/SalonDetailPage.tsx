import { Link, useParams } from "react-router";
import { ArrowLeft, Star, MapPin, Clock, Phone, Mail } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

const salonData = {
  1: {
    name: "Luxe Beauty Studio",
    rating: 4.9,
    reviews: 256,
    location: "123 Madison Avenue, Manhattan, NY 10016",
    phone: "+1 (555) 123-4567",
    email: "info@luxebeauty.com",
    description:
      "Experience luxury and elegance at Luxe Beauty Studio. Our team of expert stylists and beauty professionals are dedicated to bringing out your natural beauty with premium services and products.",
    hours: "Mon-Sat: 9:00 AM - 8:00 PM, Sun: 10:00 AM - 6:00 PM",
    images: [
      "https://images.unsplash.com/photo-1611211235015-e2e3a7d09e97?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBiZWF1dHklMjBzYWxvbiUyMGNoYWlyfGVufDF8fHx8MTc3MjY2MjYzM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      "https://images.unsplash.com/photo-1613457492120-4fcfbb7c3a5b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW5pY3VyZSUyMG5haWwlMjBzYWxvbnxlbnwxfHx8fDE3NzI2NjI2MzN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      "https://images.unsplash.com/photo-1723150512429-bfa92988d845?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWtldXAlMjBiZWF1dHklMjBwcm9kdWN0c3xlbnwxfHx8fDE3NzI2MTAwMTB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    ],
    services: [
      { name: "Women's Haircut", price: "$75", duration: "60 min" },
      { name: "Hair Coloring", price: "$150+", duration: "120 min" },
      { name: "Balayage", price: "$200+", duration: "180 min" },
      { name: "Manicure", price: "$35", duration: "45 min" },
      { name: "Pedicure", price: "$50", duration: "60 min" },
      { name: "Gel Manicure", price: "$55", duration: "60 min" },
      { name: "Facial Treatment", price: "$95", duration: "75 min" },
      { name: "Makeup Application", price: "$85", duration: "60 min" },
      { name: "Eyebrow Shaping", price: "$25", duration: "20 min" },
    ],
  },
};

export function SalonDetailPage() {
  const { id } = useParams();
  const salon = salonData[id as keyof typeof salonData] || salonData[1];

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/home" className="flex items-center text-foreground hover:text-primary">
              <ArrowLeft className="h-5 w-5 mr-2" />
              Back to Salons
            </Link>
            <h1 className="text-2xl text-foreground tracking-tight">Beauté</h1>
            <div className="w-24"></div>
          </div>
        </div>
      </nav>

      {/* Image Gallery */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 h-[500px]">
          <div className="md:col-span-2 h-full">
            <ImageWithFallback
              src={salon.images[0]}
              alt={salon.name}
              className="w-full h-full object-cover rounded-2xl"
            />
          </div>
          <div className="hidden md:grid grid-rows-2 gap-4 h-full">
            <ImageWithFallback
              src={salon.images[1]}
              alt={salon.name}
              className="w-full h-full object-cover rounded-2xl"
            />
            <ImageWithFallback
              src={salon.images[2]}
              alt={salon.name}
              className="w-full h-full object-cover rounded-2xl"
            />
          </div>
        </div>
      </section>

      {/* Salon Info */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <h2 className="text-3xl text-foreground mb-3">{salon.name}</h2>
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center">
                  <Star className="h-5 w-5 fill-accent text-accent" />
                  <span className="ml-1 text-foreground">{salon.rating}</span>
                  <span className="ml-1 text-muted-foreground">
                    ({salon.reviews} reviews)
                  </span>
                </div>
              </div>
              <div className="space-y-2 text-muted-foreground">
                <div className="flex items-center gap-2">
                  <MapPin className="h-5 w-5" />
                  <span>{salon.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  <span>{salon.hours}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-5 w-5" />
                  <span>{salon.phone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="h-5 w-5" />
                  <span>{salon.email}</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-xl text-foreground mb-3">About</h3>
              <p className="text-muted-foreground leading-relaxed">{salon.description}</p>
            </div>

            {/* Services */}
            <div>
              <h3 className="text-xl text-foreground mb-4">Services & Pricing</h3>
              <div className="space-y-3">
                {salon.services.map((service, index) => (
                  <Card key={index} className="p-5 hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-center">
                      <div>
                        <h4 className="text-foreground mb-1">{service.name}</h4>
                        <p className="text-sm text-muted-foreground">{service.duration}</p>
                      </div>
                      <div className="text-lg text-primary">{service.price}</div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </div>

          {/* Booking Card */}
          <div className="lg:col-span-1">
            <Card className="p-6 sticky top-24 shadow-lg">
              <div className="space-y-4">
                <div>
                  <h3 className="text-xl text-foreground mb-2">Book Appointment</h3>
                  <p className="text-sm text-muted-foreground">
                    Choose your preferred date and time
                  </p>
                </div>
                <Link to={`/booking/${id}`}>
                  <Button className="w-full h-12 rounded-xl bg-primary hover:bg-primary/90 text-white">
                    Book Now
                  </Button>
                </Link>
                <div className="pt-4 border-t border-border">
                  <p className="text-xs text-muted-foreground text-center">
                    Free cancellation up to 24 hours before your appointment
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
