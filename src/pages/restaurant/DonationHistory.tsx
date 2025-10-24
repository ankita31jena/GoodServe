import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import MainLayout from "@/components/layout/MainLayout";
import { Search, Package, Loader2, Repeat, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useRestaurantProfile } from "@/hooks/useRestaurantProfile";
import { useDonations } from "@/hooks/useDonations";
import { useState } from "react";
import { format } from "date-fns";
import { ExportButtons } from "@/components/export/ExportButtons";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const DonationHistory = () => {
  const { user } = useAuth();
  const { profile } = useRestaurantProfile(user?.id);
  const { donations, isLoading } = useDonations(profile?.id);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
      case "requested":
        return "bg-yellow-500/20 text-yellow-700 border-yellow-500/30";
      case "picked_up":
        return "bg-green-500/20 text-green-700 border-green-500/30";
      case "completed":
        return "bg-blue-500/20 text-blue-700 border-blue-500/30";
      default:
        return "bg-gray-500/20 text-gray-700 border-gray-500/30";
    }
  };

  const getStatusEmoji = (status: string) => {
    switch (status) {
      case "pending":
      case "requested":
        return "🟡";
      case "picked_up":
        return "🟢";
      case "completed":
        return "🔵";
      default:
        return "⚪";
    }
  };

  const filteredDonations = donations
    ?.filter((donation) => {
      const matchesSearch =
        donation.food_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        donation.category.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus =
        filterStatus === "all" ||
        (filterStatus === "active" && (donation.status === "available" || donation.status === "requested")) ||
        (filterStatus === "completed" && donation.status === "completed");
      return matchesSearch && matchesStatus;
    });

  if (isLoading) {
    return (
      <MainLayout showBottomNav userType="restaurant">
        <div className="flex items-center justify-center h-screen">
          <Loader2 className="h-8 w-8 animate-spin" />
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout showBottomNav userType="restaurant">
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Donation History</h1>
          <ExportButtons data={donations || []} filename="donation-history" />
        </div>

        <Card className="mb-6">
          <CardContent className="pt-6">
            <div className="relative mb-4">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search donations by food name or category..."
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            
            <Tabs value={filterStatus} onValueChange={setFilterStatus} className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="active">Active</TabsTrigger>
                <TabsTrigger value="completed">Completed</TabsTrigger>
              </TabsList>
            </Tabs>
          </CardContent>
        </Card>

        <div className="space-y-4">
          {filteredDonations && filteredDonations.length > 0 ? (
            filteredDonations.map((donation) => (
              <Card key={donation.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <Package className="h-10 w-10 text-primary" />
                      <div>
                        <h3 className="font-semibold text-lg">{donation.food_name}</h3>
                        <p className="text-sm text-muted-foreground">
                          {format(new Date(donation.created_at), "MMM dd, yyyy")}
                        </p>
                      </div>
                    </div>
                    <Badge className={getStatusColor(donation.status)}>
                      {getStatusEmoji(donation.status)} {donation.status}
                    </Badge>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Quantity</p>
                      <p className="font-medium">{donation.quantity} {donation.unit}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Category</p>
                      <p className="font-medium capitalize">{donation.category}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Status</p>
                      <p className="font-medium capitalize">{donation.status}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Rating</p>
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-yellow-500 text-yellow-500" />
                        <span className="font-medium">4.5</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button asChild className="flex-1">
                      <Link to={`/restaurant/donations/${donation.id}`}>View Details</Link>
                    </Button>
                    <Button variant="outline" className="gap-2">
                      <Repeat className="h-4 w-4" />
                      Repeat Donation
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <Card>
              <CardContent className="p-12 text-center">
                <Package className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <p className="text-muted-foreground">
                  {searchQuery ? "No donations found" : "No donations yet"}
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </MainLayout>
  );
};

export default DonationHistory;
