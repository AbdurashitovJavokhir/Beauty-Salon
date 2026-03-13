import { Link } from "react-router";
import { User, Calendar, Heart, Settings, Edit, Star, MapPin, Clock, Gift, Crown, Award } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "../components/ui/avatar";
import { Badge } from "../components/ui/badge";
import { Separator } from "../components/ui/separator";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { Footer } from "../components/Footer";

const upcomingAppointments = [
  {
    id: 1,
    salonName: "Luxe Beauty Studio",
    service: "Hair Styling & Color",
    date: "March 15, 2026",
    time: "2:00 PM",
    image: "https://images.unsplash.com/photo-1611211235015-e2e3a7d09e97?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBiZWF1dHklMjBzYWxvbiUyMGNoYWlyfGVufDF8fHx8MTc3MjY2MjYzM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    price: "$180",
    status: "confirmed",
  },
  {
    id: 2,
    salonName: "Serenity Wellness Spa",
    service: "Facial Treatment",
    date: "March 20, 2026",
    time: "11:00 AM",
    image: "https://images.unsplash.com/photo-1731514771613-991a02407132?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWF1dHklMjBzYWxvbiUyMGZhY2lhbCUyMHRyZWF0bWVudHxlbnwxfHx8fDE3NzI2NjI2Mzd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    price: "$120",
    status: "confirmed",
  },
];

const pastAppointments = [
  {
    id: 3,
    salonName: "Glamour Spa & Salon",
    service: "Manicure & Pedicure",
    date: "March 5, 2026",
    time: "3:30 PM",
    rating: 5,
    price: "$85",
  },
  {
    id: 4,
    salonName: "Elegance Hair & Makeup",
    service: "Makeup Session",
    date: "February 28, 2026",
    time: "10:00 AM",
    rating: 5,
    price: "$95",
  },
  {
    id: 5,
    salonName: "The Beauty Lounge",
    service: "Deep Conditioning Treatment",
    date: "February 15, 2026",
    time: "1:00 PM",
    rating: 4,
    price: "$65",
  },
];

const favoriteSalons = [
  {
    id: 1,
    name: "Luxe Beauty Studio",
    image: "https://images.unsplash.com/photo-1611211235015-e2e3a7d09e97?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBiZWF1dHklMjBzYWxvbiUyMGNoYWlyfGVufDF8fHx8MTc3MjY2MjYzM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 4.9,
    location: "Downtown, Manhattan",
  },
  {
    id: 2,
    name: "Serenity Wellness Spa",
    image: "https://images.unsplash.com/photo-1731514771613-991a02407132?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWF1dHklMjBzYWxvbiUyMGZhY2lhbCUyMHRyZWF0bWVudHxlbnwxfHx8fDE3NzI2NjI2Mzd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 4.9,
    location: "Midtown West",
  },
  {
    id: 3,
    name: "Glamour Spa & Salon",
    image: "https://images.unsplash.com/photo-1613457492120-4fcfbb7c3a5b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW5pY3VyZSUyMG5haWwlMjBzYWxvbnxlbnwxfHx8fDE3NzI2NjI2MzN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 4.8,
    location: "Upper East Side",
  },
];

export function ProfilePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Link to="/home">
                <h1 className="text-2xl text-foreground tracking-tight cursor-pointer hover:text-primary transition-colors">
                  Beauté
                </h1>
              </Link>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <Link to="/home" className="text-foreground hover:text-primary transition-colors">
                Services
              </Link>
              <Link to="/home" className="text-foreground hover:text-primary transition-colors">
                Bookings
              </Link>
              <Link to="/profile" className="text-primary transition-colors">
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

      {/* Profile Header */}
      <section className="relative h-48 overflow-hidden bg-gradient-to-r from-primary/20 via-secondary/30 to-accent/20">
        <div className="absolute inset-0 flex items-end">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pb-6">
            <div className="flex flex-col md:flex-row items-center md:items-end gap-6">
              <Avatar className="h-32 w-32 border-4 border-white shadow-lg">
                <AvatarImage src="https://images.unsplash.com/photo-1758539197931-ef90ca4a3c5e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHBvcnRyYWl0JTIwZWxlZ2FudCUyMGJlYXV0eSUyMG5hdHVyYWx8ZW58MXx8fHwxNzczMjkxODc2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" />
                <AvatarFallback>SJ</AvatarFallback>
              </Avatar>
              <div className="text-center md:text-left">
                <h2 className="text-3xl text-foreground mb-1">Sarah Johnson</h2>
                <p className="text-muted-foreground">Member since January 2025</p>
                <div className="flex items-center gap-2 mt-2 justify-center md:justify-start">
                  <Badge className="bg-accent text-white">
                    <Crown className="h-3 w-3 mr-1" />
                    Gold Member
                  </Badge>
                  <Badge variant="outline" className="border-primary text-primary">
                    <Award className="h-3 w-3 mr-1" />
                    1,250 Points
                  </Badge>
                </div>
              </div>
              <div className="md:ml-auto">
                <Button className="rounded-xl bg-primary hover:bg-primary/90 text-white">
                  <Edit className="h-4 w-4 mr-2" />
                  Edit Profile
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Personal Info & Stats */}
          <div className="space-y-6">
            {/* Personal Information */}
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg text-foreground">Personal Information</h3>
                <Button variant="ghost" size="icon" className="rounded-full h-8 w-8">
                  <Edit className="h-4 w-4" />
                </Button>
              </div>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Email</p>
                  <p className="text-foreground">sarah.johnson@email.com</p>
                </div>
                <Separator />
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Phone</p>
                  <p className="text-foreground">+1 (555) 987-6543</p>
                </div>
                <Separator />
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Location</p>
                  <p className="text-foreground">Manhattan, New York</p>
                </div>
              </div>
            </Card>

            {/* Stats */}
            <Card className="p-6">
              <h3 className="text-lg text-foreground mb-4">Your Stats</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 rounded-lg bg-secondary/50">
                  <p className="text-2xl text-foreground mb-1">28</p>
                  <p className="text-sm text-muted-foreground">Total Bookings</p>
                </div>
                <div className="text-center p-4 rounded-lg bg-secondary/50">
                  <p className="text-2xl text-foreground mb-1">12</p>
                  <p className="text-sm text-muted-foreground">This Year</p>
                </div>
                <div className="text-center p-4 rounded-lg bg-secondary/50">
                  <p className="text-2xl text-foreground mb-1">8</p>
                  <p className="text-sm text-muted-foreground">Favorite Salons</p>
                </div>
                <div className="text-center p-4 rounded-lg bg-secondary/50">
                  <p className="text-2xl text-foreground mb-1">4.9</p>
                  <p className="text-sm text-muted-foreground">Avg Rating</p>
                </div>
              </div>
            </Card>

            {/* Loyalty Program */}
            <Card className="p-6 bg-gradient-to-br from-accent/10 to-primary/10">
              <div className="flex items-center gap-2 mb-4">
                <Gift className="h-5 w-5 text-accent" />
                <h3 className="text-lg text-foreground">Loyalty Rewards</h3>
              </div>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-muted-foreground">Points Balance</span>
                    <span className="text-foreground">1,250 pts</span>
                  </div>
                  <div className="h-2 bg-white rounded-full overflow-hidden">
                    <div className="h-full bg-accent" style={{ width: "62%" }}></div>
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">750 points until Platinum status</p>
                </div>
                <Button variant="outline" className="w-full rounded-xl">
                  View Rewards
                </Button>
              </div>
            </Card>
          </div>

          {/* Right Column - Appointments */}
          <div className="lg:col-span-2 space-y-8">
            {/* Upcoming Appointments */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-2xl text-foreground">Upcoming Appointments</h3>
                <Link to="/home">
                  <Button variant="outline" className="rounded-xl">
                    Book New
                  </Button>
                </Link>
              </div>
              <div className="space-y-4">
                {upcomingAppointments.map((appointment) => (
                  <Card key={appointment.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="flex flex-col md:flex-row">
                      <div className="relative h-48 md:h-auto md:w-48 overflow-hidden">
                        <ImageWithFallback
                          src={appointment.image}
                          alt={appointment.salonName}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 p-6">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h4 className="text-lg text-foreground mb-1">{appointment.salonName}</h4>
                            <p className="text-muted-foreground mb-3">{appointment.service}</p>
                          </div>
                          <Badge className="bg-accent text-white">{appointment.status}</Badge>
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Calendar className="h-4 w-4" />
                            <span>{appointment.date}</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Clock className="h-4 w-4" />
                            <span>{appointment.time}</span>
                          </div>
                        </div>
                        <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
                          <span className="text-lg text-foreground">{appointment.price}</span>
                          <div className="flex gap-2">
                            <Button variant="outline" size="sm" className="rounded-lg">
                              Reschedule
                            </Button>
                            <Button variant="ghost" size="sm" className="rounded-lg text-destructive">
                              Cancel
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            {/* Past Appointments */}
            <div>
              <h3 className="text-2xl text-foreground mb-4">Appointment History</h3>
              <div className="space-y-4">
                {pastAppointments.map((appointment) => (
                  <Card key={appointment.id} className="p-6 hover:shadow-lg transition-shadow">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex-1">
                        <h4 className="text-foreground mb-1">{appointment.salonName}</h4>
                        <p className="text-sm text-muted-foreground mb-2">{appointment.service}</p>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            <span>{appointment.date}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            <span>{appointment.time}</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-foreground mb-2">{appointment.price}</p>
                        <div className="flex items-center gap-1">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`h-4 w-4 ${
                                i < appointment.rating
                                  ? "fill-accent text-accent"
                                  : "text-gray-300"
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            {/* Favorite Salons */}
            <div>
              <h3 className="text-2xl text-foreground mb-4">Favorite Salons</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {favoriteSalons.map((salon) => (
                  <Link key={salon.id} to={`/salon/${salon.id}`}>
                    <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer group">
                      <div className="relative h-40 overflow-hidden">
                        <ImageWithFallback
                          src={salon.image}
                          alt={salon.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                        <Button
                          variant="ghost"
                          size="icon"
                          className="absolute top-2 right-2 rounded-full bg-white/90 hover:bg-white"
                        >
                          <Heart className="h-4 w-4 fill-primary text-primary" />
                        </Button>
                      </div>
                      <div className="p-4">
                        <h4 className="text-foreground mb-2">{salon.name}</h4>
                        <div className="flex items-center justify-between text-sm">
                          <div className="flex items-center gap-1">
                            <Star className="h-4 w-4 fill-accent text-accent" />
                            <span className="text-foreground">{salon.rating}</span>
                          </div>
                          <div className="flex items-center gap-1 text-muted-foreground">
                            <MapPin className="h-3 w-3" />
                            <span className="text-xs">{salon.location}</span>
                          </div>
                        </div>
                      </div>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>

            {/* Settings */}
            <Card className="p-6">
              <h3 className="text-lg text-foreground mb-4">Settings</h3>
              <div className="space-y-3">
                <Button variant="ghost" className="w-full justify-start text-left h-auto py-3 px-4 rounded-lg hover:bg-secondary">
                  <Settings className="h-4 w-4 mr-3" />
                  <div>
                    <p className="text-foreground">Account Settings</p>
                    <p className="text-sm text-muted-foreground">Manage your account preferences</p>
                  </div>
                </Button>
                <Button variant="ghost" className="w-full justify-start text-left h-auto py-3 px-4 rounded-lg hover:bg-secondary">
                  <Calendar className="h-4 w-4 mr-3" />
                  <div>
                    <p className="text-foreground">Booking Preferences</p>
                    <p className="text-sm text-muted-foreground">Set your default booking options</p>
                  </div>
                </Button>
                <Button variant="ghost" className="w-full justify-start text-left h-auto py-3 px-4 rounded-lg hover:bg-secondary">
                  <Heart className="h-4 w-4 mr-3" />
                  <div>
                    <p className="text-foreground">Notifications</p>
                    <p className="text-sm text-muted-foreground">Manage email and push notifications</p>
                  </div>
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}
