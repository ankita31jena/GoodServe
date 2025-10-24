import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import MainLayout from "@/components/layout/MainLayout";
import { Search, Package, Loader2, MapPin, Clock, Utensils } from "lucide-react";
import { Link } from "react-router-dom";
import { useDonations } from "@/hooks/useDonations";
import { useState } from "react";
import { format, differenceInHours } from "date-fns";

const BrowseDonations = () => {
  const { donations, isLoading } = useDonations();
  const [searchQuery, setSearchQuery] = useState("");
  const [distanceFilter, setDistanceFilter] = useState("all");
  const [dietaryFilter, setDietaryFilter] = useState("all");
  const [sortBy, setSortBy] = useState("recent");

  const availableDonations = donations?.filter((d) => d.status === "available");
  
  let filteredDonations = availableDonations?.filter((donation) => {
    const matchesSearch =
      donation.food_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      donation.category.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesDietary = dietaryFilter === "all" || 
      donation.dietary_info?.some((info: string) => 
        info.toLowerCase().includes(dietaryFilter.toLowerCase())
      );
    
    return matchesSearch && matchesDietary;
  });

  // Sort donations
  if (sortBy === "urgency") {
    filteredDonations = filteredDonations?.sort((a, b) => 
      new Date(a.expiry_datetime).getTime() - new Date(b.expiry_datetime).getTime()
    );
  } else {
    filteredDonations = filteredDonations?.sort((a, b) => 
      new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    );
  }

  const isUrgent = (expiryDate: string) => {
    const hoursUntilExpiry = differenceInHours(new Date(expiryDate), new Date());
    return hoursUntilExpiry <= 6;
  };

  if (isLoading) {
    return (
      <MainLayout showBottomNav userType="ngo">
        <div className="flex items-center justify-center h-screen">
          <Loader2 className="h-8 w-8 animate-spin" />
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout showBottomNav userType="ngo">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Browse Donations</h1>

        <Card className="mb-6">
          <CardContent className="pt-6 space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by food name or category..."
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            
            <div className="grid md:grid-cols-3 gap-4">
              <Select value={distanceFilter} onValueChange={setDistanceFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by Distance" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Distances</SelectItem>
                  <SelectItem value="1km">Within 1km</SelectItem>
                  <SelectItem value="5km">Within 5km</SelectItem>
                  <SelectItem value="10km">Within 10km</SelectItem>
                </SelectContent>
              </Select>

              <Select value={dietaryFilter} onValueChange={setDietaryFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by Dietary Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="vegetarian">Vegetarian</SelectItem>
                  <SelectItem value="vegan">Vegan</SelectItem>
                  <SelectItem value="non-vegetarian">Non-Vegetarian</SelectItem>
                </SelectContent>
              </Select>

              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger>
                  <SelectValue placeholder="Sort By" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="recent">Most Recent</SelectItem>
                  <SelectItem value="urgency">Sort by Urgency</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredDonations && filteredDonations.length > 0 ? (
            filteredDonations.map((donation) => (
              <Card 
                key={donation.id} 
                className={`hover:shadow-lg transition-all ${
                  isUrgent(donation.expiry_datetime) 
                    ? "border-orange-500/50 bg-orange-500/5" 
                    : ""
                }`}
              >
                <CardContent className="p-6">
                  <div className="flex flex-col h-full">
                    <div className="flex items-start justify-between mb-4">
                      <div className="relative">
                        <Package className="h-12 w-12 text-primary" />
                        {isUrgent(donation.expiry_datetime) && (
                          <Clock className="h-5 w-5 text-orange-600 absolute -top-1 -right-1" />
                        )}
                      </div>
                      {isUrgent(donation.expiry_datetime) && (
                        <Badge className="bg-orange-500 hover:bg-orange-600">
                          Urgent ⏰
                        </Badge>
                      )}
                    </div>

                    <h3 className="font-semibold text-lg mb-2">{donation.food_name}</h3>
                    
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center text-sm">
                        <Utensils className="h-4 w-4 mr-2 text-muted-foreground" />
                        <span>{donation.quantity} {donation.unit} • {donation.category}</span>
                      </div>
                      
                      <div className="flex items-center text-sm">
                        <MapPin className="h-4 w-4 mr-2 text-muted-foreground" />
                        <span>{donation.restaurant_profiles?.restaurant_name || "Restaurant"}</span>
                        <Badge variant="outline" className="ml-2 text-xs">2.3 km</Badge>
                      </div>
                      
                      <div className="flex items-center text-sm">
                        <Clock className="h-4 w-4 mr-2 text-muted-foreground" />
                        <span className={isUrgent(donation.expiry_datetime) ? "text-orange-600 font-medium" : ""}>
                          Expires: {format(new Date(donation.expiry_datetime), "MMM dd, h:mm a")}
                        </span>
                      </div>

                      {donation.dietary_info && donation.dietary_info.length > 0 && (
                        <div className="flex flex-wrap gap-1 mt-2">
                          {donation.dietary_info.map((info: string, idx: number) => (
                            <Badge key={idx} variant="secondary" className="text-xs">
                              {info}
                            </Badge>
                          ))}
                        </div>
                      )}
                    </div>

                    <Button 
                      asChild 
                      className={`mt-auto w-full ${
                        isUrgent(donation.expiry_datetime) 
                          ? "bg-orange-600 hover:bg-orange-700" 
                          : ""
                      }`}
                    >
                      <Link to={`/ngo/browse/${donation.id}`}>
                        {isUrgent(donation.expiry_datetime) ? "Request Now" : "Request Donation"}
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <Card className="col-span-full">
              <CardContent className="p-12 text-center">
                <Package className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <p className="text-muted-foreground">
                  {searchQuery || dietaryFilter !== "all" ? "No donations found matching your filters" : "No available donations"}
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </MainLayout>
  );
};

export default BrowseDonations;
