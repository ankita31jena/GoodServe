import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import MainLayout from "@/components/layout/MainLayout";
import { Calendar, Package, MapPin, Clock } from "lucide-react";

const DonationDetails = () => {
  return (
    <MainLayout showBottomNav userType="restaurant">
      <div className="container max-w-3xl mx-auto px-4 py-8">
        <Button variant="ghost" className="mb-4">← Back to History</Button>
        
        <Card className="mb-6">
          <CardHeader>
            <div className="flex items-start justify-between">
              <div>
                <CardTitle className="text-2xl mb-2">Fresh Vegetables & Fruits</CardTitle>
                <CardDescription>Posted on December 15, 2024</CardDescription>
              </div>
              <Badge>Completed</Badge>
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
                  <p className="text-sm text-muted-foreground">Dec 16, 2024 6:00 PM</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-primary mt-0.5" />
                <div>
                  <p className="font-medium">Pickup Time</p>
                  <p className="text-sm text-muted-foreground">Dec 15, 2024 8:00 PM</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary mt-0.5" />
                <div>
                  <p className="font-medium">Pickup Location</p>
                  <p className="text-sm text-muted-foreground">Main Kitchen, Back Entrance</p>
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
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Collected By</CardTitle>
            <CardDescription>NGO Details</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <p className="font-medium">Community Food Bank</p>
              <p className="text-sm text-muted-foreground">Collected on Dec 15, 2024 at 8:30 PM</p>
              <div className="flex gap-2 mt-4">
                <Button variant="outline" size="sm">View NGO Profile</Button>
                <Button variant="outline" size="sm">Rate Experience</Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
};

export default DonationDetails;
