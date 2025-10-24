import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import MainLayout from "@/components/layout/MainLayout";
import { MapPin, List, Clock, Package } from "lucide-react";
import { useState } from "react";
import { ScrollArea } from "@/components/ui/scroll-area";

const MapView = () => {
  const [selectedDonation, setSelectedDonation] = useState<number | null>(null);
  
  const mockDonations = [
    { id: 1, name: "Fresh Vegetables", restaurant: "Green Leaf Café", distance: "1.2 km", status: "active", expiry: "2 hours", lat: 40.7128, lng: -74.0060 },
    { id: 2, name: "Bakery Items", restaurant: "Sunrise Bakery", distance: "2.3 km", status: "expiring", expiry: "30 mins", lat: 40.7580, lng: -73.9855 },
    { id: 3, name: "Cooked Meals", restaurant: "Spice Garden", distance: "3.1 km", status: "active", expiry: "4 hours", lat: 40.7489, lng: -73.9680 },
    { id: 4, name: "Dairy Products", restaurant: "Fresh Mart", distance: "1.8 km", status: "pickedup", expiry: "Picked up", lat: 40.7306, lng: -73.9352 },
  ];

  return (
    <MainLayout showBottomNav userType="ngo">
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold">Donation Map</h1>
          <Button variant="outline">
            <List className="mr-2 h-4 w-4" />
            List View
          </Button>
        </div>
        
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Map Area */}
          <Card className="lg:col-span-2">
            <CardContent className="p-0">
              <div className="h-[600px] bg-gradient-to-br from-green-50 to-blue-50 dark:from-green-950 dark:to-blue-950 rounded-lg relative overflow-hidden">
                {/* Map Placeholder with Markers */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="h-16 w-16 text-primary mx-auto mb-4" />
                    <p className="text-lg font-medium">Map Integration (Google Maps / Mapbox)</p>
                    <p className="text-sm text-muted-foreground">
                      Interactive map with donation markers
                    </p>
                  </div>
                </div>
                
                {/* Mock Markers */}
                {mockDonations.map((donation, idx) => (
                  <button
                    key={donation.id}
                    onClick={() => setSelectedDonation(donation.id)}
                    className={`absolute w-10 h-10 rounded-full flex items-center justify-center shadow-lg transition-transform hover:scale-110 ${
                      donation.status === "active" ? "bg-green-500" :
                      donation.status === "expiring" ? "bg-orange-500" :
                      "bg-blue-500"
                    }`}
                    style={{
                      top: `${20 + idx * 120}px`,
                      left: `${100 + idx * 80}px`,
                    }}
                  >
                    <MapPin className="h-6 w-6 text-white" />
                  </button>
                ))}
                
                {/* Popup on marker click */}
                {selectedDonation && (
                  <div className="absolute top-20 left-1/2 transform -translate-x-1/2 bg-background border rounded-lg shadow-xl p-4 w-72 z-10">
                    {mockDonations.find(d => d.id === selectedDonation) && (
                      <>
                        <h3 className="font-semibold mb-2">
                          {mockDonations.find(d => d.id === selectedDonation)?.name}
                        </h3>
                        <p className="text-sm text-muted-foreground mb-1">
                          {mockDonations.find(d => d.id === selectedDonation)?.restaurant}
                        </p>
                        <p className="text-sm text-muted-foreground mb-3">
                          📍 {mockDonations.find(d => d.id === selectedDonation)?.distance} away
                        </p>
                        <div className="flex gap-2">
                          <Button size="sm" className="flex-1">Request</Button>
                          <Button size="sm" variant="outline" onClick={() => setSelectedDonation(null)}>Close</Button>
                        </div>
                      </>
                    )}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Sidebar - Donation List */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="h-5 w-5" />
                Available Donations
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[520px] pr-4">
                <div className="space-y-3">
                  {mockDonations.map((donation) => (
                    <Card 
                      key={donation.id} 
                      className={`cursor-pointer transition-all hover:shadow-md ${
                        selectedDonation === donation.id ? "ring-2 ring-primary" : ""
                      }`}
                      onClick={() => setSelectedDonation(donation.id)}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex-1">
                            <h4 className="font-medium mb-1">{donation.name}</h4>
                            <p className="text-sm text-muted-foreground">{donation.restaurant}</p>
                          </div>
                          <Badge 
                            variant={donation.status === "active" ? "default" : 
                                   donation.status === "expiring" ? "destructive" : "secondary"}
                          >
                            {donation.status === "active" ? "🟢 Active" :
                             donation.status === "expiring" ? "🟡 Expiring" : "🔵 Picked Up"}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <MapPin className="h-3 w-3" />
                            {donation.distance}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {donation.expiry}
                          </span>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </div>

        {/* Legend */}
        <div className="mt-6 flex items-center justify-center gap-6 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-green-500"></div>
            <span>🟢 Active Donations</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-orange-500"></div>
            <span>🟡 Expiring Soon</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-blue-500"></div>
            <span>🔵 Picked Up</span>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default MapView;
