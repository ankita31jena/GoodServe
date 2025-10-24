import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import MainLayout from "@/components/layout/MainLayout";
import { Calendar, Package, MapPin, Clock, Phone } from "lucide-react";

const RequestDetails = () => {
  return (
    <MainLayout showBottomNav userType="ngo">
      <div className="container max-w-3xl mx-auto px-4 py-8">
        <Button variant="ghost" className="mb-4">← Back to Requests</Button>
        
        <Card className="mb-6">
          <CardHeader>
            <div className="flex items-start justify-between">
              <div>
                <CardTitle className="text-2xl mb-2">Fresh Vegetables & Fruits</CardTitle>
                <CardDescription>Requested on December 15, 2024</CardDescription>
              </div>
              <Badge>Confirmed</Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="p-4 bg-primary/10 border border-primary/20 rounded-lg">
              <p className="font-medium text-primary mb-1">Pickup Confirmed</p>
              <p className="text-sm">Your request has been approved. Please collect by the scheduled time.</p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="flex items-start gap-3">
                <Package className="h-5 w-5 text-primary mt-0.5" />
                <div>
                  <p className="font-medium">Quantity</p>
                  <p className="text-sm text-muted-foreground">15 kg</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <Calendar className="h-5 w-5 text-primary mt-0.5" />
                <div>
                  <p className="font-medium">Pickup Date</p>
                  <p className="text-sm text-muted-foreground">Dec 15, 2024</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-primary mt-0.5" />
                <div>
                  <p className="font-medium">Pickup Time</p>
                  <p className="text-sm text-muted-foreground">8:00 PM - 10:00 PM</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary mt-0.5" />
                <div>
                  <p className="font-medium">Location</p>
                  <p className="text-sm text-muted-foreground">2.5 km away</p>
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="font-semibold mb-2">Pickup Instructions</h3>
              <p className="text-sm text-muted-foreground">
                Main Kitchen, Back Entrance. Ring the bell and mention GoodServe donation pickup.
              </p>
            </div>
            
            <div className="flex gap-2">
              <Button className="flex-1">Mark as Picked Up</Button>
              <Button variant="outline">Cancel Request</Button>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Restaurant Contact</CardTitle>
            <CardDescription>Get in touch for coordination</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <p className="font-medium">Green Garden Restaurant</p>
                <p className="text-sm text-muted-foreground">123 Main Street, Downtown</p>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Phone className="h-4 w-4" />
                <span>(555) 123-4567</span>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">Call Restaurant</Button>
                <Button variant="outline" size="sm">Get Directions</Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
};

export default RequestDetails;
