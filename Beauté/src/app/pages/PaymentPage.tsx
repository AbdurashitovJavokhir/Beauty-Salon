import { useState } from "react";
import { Link } from "react-router";
import { ArrowLeft, Check, Upload, Copy, CheckCircle2, AlertCircle, CreditCard } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Label } from "../components/ui/label";

export function PaymentPage() {
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const [copied, setCopied] = useState(false);

  const cardNumber = "4023 0605 0380 4204";

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setUploadedFile(e.target.files[0]);
    }
  };

  const handleCopyCard = () => {
    navigator.clipboard.writeText(cardNumber.replace(/\s/g, ""));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!uploadedFile) {
      alert("Please upload your payment receipt");
      return;
    }
    setShowSuccess(true);
    setTimeout(() => {
      window.location.href = "/home";
    }, 2000);
  };

  if (showSuccess) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="p-8 max-w-md w-full text-center">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <Check className="h-8 w-8 text-primary" />
          </div>
          <h2 className="text-2xl text-foreground mb-2">Payment Submitted!</h2>
          <p className="text-muted-foreground mb-6">
            Your payment receipt has been uploaded. Your appointment will be confirmed once we verify the payment.
          </p>
          <Button
            onClick={() => (window.location.href = "/home")}
            className="w-full h-12 rounded-xl bg-primary hover:bg-primary/90 text-white"
          >
            Back to Home
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/booking/1" className="flex items-center text-foreground hover:text-primary">
              <ArrowLeft className="h-5 w-5 mr-2" />
              Back to Booking
            </Link>
            <h1 className="text-2xl text-foreground tracking-tight">Beauté</h1>
            <div className="w-32"></div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h2 className="text-3xl text-foreground mb-8">Payment</h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Payment Instructions */}
          <div className="lg:col-span-2 space-y-6">
            {/* Card Details Card */}
            <Card className="p-6 bg-gradient-to-br from-primary/5 to-accent/5">
              <div className="flex items-center gap-2 mb-4">
                <CreditCard className="h-5 w-5 text-primary" />
                <h3 className="text-xl text-foreground">Card Details</h3>
              </div>
              <p className="text-muted-foreground mb-6">
                Please transfer the payment to the card number below, then upload your payment receipt to confirm your booking.
              </p>
              
              {/* Card Number Display */}
              <div className="bg-white rounded-xl p-6 shadow-sm border border-border mb-4">
                <Label className="text-sm text-muted-foreground mb-2 block">Card Number</Label>
                <div className="flex items-center justify-between gap-4">
                  <p className="text-2xl text-foreground tracking-wider font-mono">{cardNumber}</p>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={handleCopyCard}
                    className="rounded-lg flex items-center gap-2"
                  >
                    {copied ? (
                      <>
                        <CheckCircle2 className="h-4 w-4 text-green-600" />
                        <span className="text-green-600">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" />
                        <span>Copy</span>
                      </>
                    )}
                  </Button>
                </div>
                <p className="text-sm text-muted-foreground mt-2">Cardholder: Beauté Salon Services</p>
              </div>

              {/* Important Notice */}
              <div className="bg-accent/10 rounded-xl p-4 flex items-start gap-3">
                <AlertCircle className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm text-foreground mb-1">Important:</p>
                  <p className="text-sm text-muted-foreground">
                    After making the transfer, please upload a clear screenshot or photo of your payment receipt below.
                  </p>
                </div>
              </div>
            </Card>

            {/* Upload Receipt Section */}
            <Card className="p-6">
              <h3 className="text-xl text-foreground mb-4">Upload Payment Receipt</h3>
              <form onSubmit={handlePayment} className="space-y-6">
                {/* Upload Area */}
                <div className="space-y-2">
                  <Label htmlFor="receipt">Payment Receipt</Label>
                  <div className="relative">
                    <input
                      type="file"
                      id="receipt"
                      accept="image/*,.pdf"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                    <label
                      htmlFor="receipt"
                      className={`flex flex-col items-center justify-center w-full h-48 border-2 border-dashed rounded-xl cursor-pointer transition-all ${
                        uploadedFile
                          ? "border-primary bg-primary/5"
                          : "border-border bg-secondary/50 hover:bg-secondary"
                      }`}
                    >
                      {uploadedFile ? (
                        <div className="text-center">
                          <CheckCircle2 className="h-12 w-12 text-primary mx-auto mb-3" />
                          <p className="text-foreground mb-1">{uploadedFile.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {(uploadedFile.size / 1024).toFixed(2)} KB
                          </p>
                          <p className="text-sm text-primary mt-2">Click to change file</p>
                        </div>
                      ) : (
                        <div className="text-center">
                          <Upload className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
                          <p className="text-foreground mb-1">Click to upload receipt</p>
                          <p className="text-sm text-muted-foreground">
                            PNG, JPG, PDF up to 10MB
                          </p>
                        </div>
                      )}
                    </label>
                  </div>
                </div>

                {/* Instructions */}
                <div className="bg-secondary/50 rounded-xl p-4">
                  <h4 className="text-foreground mb-2">Receipt Requirements:</h4>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li>• Clear and readable screenshot or photo</li>
                    <li>• Must show transaction amount ($80.00)</li>
                    <li>• Must show transaction date and time</li>
                    <li>• Must show card number (last 4 digits: 4204)</li>
                  </ul>
                </div>

                <Button
                  type="submit"
                  disabled={!uploadedFile}
                  className="w-full h-12 rounded-xl bg-primary hover:bg-primary/90 text-white disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {uploadedFile ? "Submit Payment Receipt" : "Please Upload Receipt First"}
                </Button>
              </form>
            </Card>
          </div>

          {/* Booking Summary */}
          <div className="lg:col-span-1">
            <Card className="p-6 sticky top-24 shadow-lg">
              <h3 className="text-xl text-foreground mb-6">Booking Summary</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Salon</p>
                  <p className="text-foreground">Luxe Beauty Studio</p>
                </div>

                <div>
                  <p className="text-sm text-muted-foreground mb-1">Service</p>
                  <p className="text-foreground">Women's Haircut</p>
                </div>

                <div>
                  <p className="text-sm text-muted-foreground mb-1">Specialist</p>
                  <p className="text-foreground">Sarah Johnson</p>
                </div>

                <div>
                  <p className="text-sm text-muted-foreground mb-1">Date & Time</p>
                  <p className="text-foreground">Wednesday, March 12, 2026</p>
                  <p className="text-foreground">2:00 PM</p>
                </div>

                <div>
                  <p className="text-sm text-muted-foreground mb-1">Duration</p>
                  <p className="text-foreground">60 minutes</p>
                </div>

                <div className="pt-4 border-t border-border space-y-2">
                  <div className="flex justify-between items-center">
                    <p className="text-muted-foreground">Subtotal</p>
                    <p className="text-foreground">$75.00</p>
                  </div>
                  <div className="flex justify-between items-center">
                    <p className="text-muted-foreground">Service Fee</p>
                    <p className="text-foreground">$5.00</p>
                  </div>
                  <div className="flex justify-between items-center pt-2 border-t border-border">
                    <p className="text-foreground">Total</p>
                    <p className="text-2xl text-primary">$80.00</p>
                  </div>
                </div>

                <div className="pt-4">
                  <p className="text-xs text-muted-foreground text-center">
                    Your appointment will be confirmed once we verify your payment receipt. Free cancellation
                    up to 24 hours before your appointment.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
