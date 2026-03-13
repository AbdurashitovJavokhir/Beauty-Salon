import { useState } from "react";
import { Link, useParams } from "react-router";
import { ArrowLeft, Clock, User } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Calendar } from "../components/ui/calendar";
import { Label } from "../components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";

const services = [
  { id: 1, name: "Women's Haircut", price: 75, duration: "60 min" },
  { id: 2, name: "Hair Coloring", price: 150, duration: "120 min" },
  { id: 3, name: "Balayage", price: 200, duration: "180 min" },
  { id: 4, name: "Manicure", price: 35, duration: "45 min" },
  { id: 5, name: "Pedicure", price: 50, duration: "60 min" },
  { id: 6, name: "Gel Manicure", price: 55, duration: "60 min" },
  { id: 7, name: "Facial Treatment", price: 95, duration: "75 min" },
  { id: 8, name: "Makeup Application", price: 85, duration: "60 min" },
];

const specialists = [
  { id: 1, name: "Sarah Johnson" },
  { id: 2, name: "Emily Chen" },
  { id: 3, name: "Maria Garcia" },
  { id: 4, name: "Jessica Williams" },
];

const timeSlots = [
  "9:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "1:00 PM",
  "2:00 PM",
  "3:00 PM",
  "4:00 PM",
  "5:00 PM",
  "6:00 PM",
  "7:00 PM",
];

export function BookingPage() {
  const { id } = useParams();
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [selectedTime, setSelectedTime] = useState("");
  const [selectedService, setSelectedService] = useState("");
  const [selectedSpecialist, setSelectedSpecialist] = useState("");

  const selectedServiceData = services.find((s) => s.id.toString() === selectedService);

  const handleContinue = () => {
    if (date && selectedTime && selectedService && selectedSpecialist) {
      window.location.href = "/payment";
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link
              to={`/salon/${id}`}
              className="flex items-center text-foreground hover:text-primary"
            >
              <ArrowLeft className="h-5 w-5 mr-2" />
              Back to Salon
            </Link>
            <h1 className="text-2xl text-foreground tracking-tight">Beauté</h1>
            <div className="w-32"></div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h2 className="text-3xl text-foreground mb-8">Book Your Appointment</h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Booking Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Service Selection */}
            <Card className="p-6">
              <h3 className="text-xl text-foreground mb-4">Select Service</h3>
              <div className="space-y-2">
                <Label>Service</Label>
                <Select value={selectedService} onValueChange={setSelectedService}>
                  <SelectTrigger className="h-12 rounded-xl border-border bg-white">
                    <SelectValue placeholder="Choose a service" />
                  </SelectTrigger>
                  <SelectContent>
                    {services.map((service) => (
                      <SelectItem key={service.id} value={service.id.toString()}>
                        <div className="flex justify-between items-center w-full">
                          <span>{service.name}</span>
                          <span className="ml-4 text-muted-foreground">
                            ${service.price} • {service.duration}
                          </span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </Card>

            {/* Specialist Selection */}
            <Card className="p-6">
              <h3 className="text-xl text-foreground mb-4">Choose Specialist</h3>
              <div className="space-y-2">
                <Label>Specialist</Label>
                <Select value={selectedSpecialist} onValueChange={setSelectedSpecialist}>
                  <SelectTrigger className="h-12 rounded-xl border-border bg-white">
                    <SelectValue placeholder="Choose a specialist" />
                  </SelectTrigger>
                  <SelectContent>
                    {specialists.map((specialist) => (
                      <SelectItem key={specialist.id} value={specialist.id.toString()}>
                        {specialist.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </Card>

            {/* Date Selection */}
            <Card className="p-6">
              <h3 className="text-xl text-foreground mb-4">Select Date</h3>
              <div className="flex justify-center">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={setDate}
                  className="rounded-xl border"
                  disabled={(date) => date < new Date()}
                />
              </div>
            </Card>

            {/* Time Selection */}
            <Card className="p-6">
              <h3 className="text-xl text-foreground mb-4">Select Time</h3>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                {timeSlots.map((time) => (
                  <Button
                    key={time}
                    variant={selectedTime === time ? "default" : "outline"}
                    className={`h-12 rounded-xl ${
                      selectedTime === time
                        ? "bg-primary text-white hover:bg-primary/90"
                        : "border-border hover:bg-secondary"
                    }`}
                    onClick={() => setSelectedTime(time)}
                  >
                    {time}
                  </Button>
                ))}
              </div>
            </Card>
          </div>

          {/* Booking Summary */}
          <div className="lg:col-span-1">
            <Card className="p-6 sticky top-24 shadow-lg">
              <h3 className="text-xl text-foreground mb-6">Booking Summary</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Service</p>
                  <p className="text-foreground">
                    {selectedServiceData?.name || "Not selected"}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-muted-foreground mb-1">Specialist</p>
                  <div className="flex items-center gap-2">
                    <User className="h-4 w-4 text-muted-foreground" />
                    <p className="text-foreground">
                      {specialists.find((s) => s.id.toString() === selectedSpecialist)?.name ||
                        "Not selected"}
                    </p>
                  </div>
                </div>

                <div>
                  <p className="text-sm text-muted-foreground mb-1">Date</p>
                  <p className="text-foreground">
                    {date ? date.toLocaleDateString("en-US", {
                      weekday: "long",
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    }) : "Not selected"}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-muted-foreground mb-1">Time</p>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <p className="text-foreground">{selectedTime || "Not selected"}</p>
                  </div>
                </div>

                <div>
                  <p className="text-sm text-muted-foreground mb-1">Duration</p>
                  <p className="text-foreground">{selectedServiceData?.duration || "-"}</p>
                </div>

                <div className="pt-4 border-t border-border">
                  <div className="flex justify-between items-center">
                    <p className="text-foreground">Total</p>
                    <p className="text-2xl text-primary">
                      ${selectedServiceData?.price || 0}
                    </p>
                  </div>
                </div>

                <Button
                  onClick={handleContinue}
                  disabled={!date || !selectedTime || !selectedService || !selectedSpecialist}
                  className="w-full h-12 rounded-xl bg-primary hover:bg-primary/90 text-white disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Continue to Payment
                </Button>

                <p className="text-xs text-muted-foreground text-center">
                  Free cancellation up to 24 hours before
                </p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
