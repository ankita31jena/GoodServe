import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import MainLayout from "@/components/layout/MainLayout";
import { Calendar, Package, MapPin, Clock, Utensils } from "lucide-react";

const NGODonationDetails = () => {
  return (
    <MainLayout showBottomNav userType="ngo">
      <div className="container max-w-3xl mx-auto px-4 py-8">
        <Button variant="ghost" className="mb-4">← Back to Browse</Button>
        
        <Card className="mb-6">
          <CardHeader>
            <div className="flex items-start justify-between">
              <div>
                <CardTitle className="text-2xl mb-2">Fresh Vegetables & Fruits</CardTitle>
                <CardDescription>Posted 2 hours ago</CardDescription>
              </div>
              <Badge>Available</Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
              <Package className="h-16 w-16 text-muted-foreground" />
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
                  <p className="font-medium">Expiry Date</p>
                  <p className="text-sm text-muted-foreground">Today, 6:00 PM</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-primary mt-0.5" />
                <div>
                  <p className="font-medium">Available Pickup Time</p>
                  <p className="text-sm text-muted-foreground">Today, 8:00 PM - 10:00 PM</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary mt-0.5" />
                <div>
                  <p className="font-medium">Distance</p>
                  <p className="text-sm text-muted-foreground">2.5 km away</p>
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="font-semibold mb-2">Description</h3>
              <p className="text-sm text-muted-foreground">
                Fresh mixed vegetables and seasonal fruits. Items include tomatoes, lettuce, 
                carrots, apples, and oranges. All produce is fresh and suitable for immediate use.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold mb-2">Pickup Instructions</h3>
              <p className="text-sm text-muted-foreground">
                Please collect from the main kitchen at the back entrance. Ring the bell and 
                mention GoodServe donation pickup.
              </p>
            </div>
            
            <div className="flex gap-2">
              <Badge variant="secondary">Vegetables</Badge>
              <Badge variant="secondary">Fruits</Badge>
              <Badge variant="outline">Vegetarian</Badge>
            </div>
            
            <Button className="w-full" size="lg">Request This Donation</Button>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Utensils className="h-5 w-5" />
              Restaurant Information
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <p className="font-medium">Green Garden Restaurant</p>
              <p className="text-sm text-muted-foreground">123 Main Street, Downtown</p>
              <p className="text-sm text-muted-foreground">Rating: 4.8/5 (42 donations)</p>
              <Button variant="outline" size="sm" className="mt-2">View Restaurant Profile</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
};

export default NGODonationDetails;
