import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import MainLayout from "@/components/layout/MainLayout";
import { Plus, Package, Loader2 } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useRestaurantProfile } from "@/hooks/useRestaurantProfile";
import { useDonations } from "@/hooks/useDonations";
import { useDonationRequests } from "@/hooks/useDonationRequests";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { GamificationDisplay } from "@/components/gamification/GamificationDisplay";
import { Leaderboard } from "@/components/gamification/Leaderboard";
import { TemplateManager } from "@/components/templates/TemplateManager";

const RestaurantDashboard = () => {
  const { user } = useAuth();
  const { profile } = useRestaurantProfile(user?.id);
  const { donations, isLoading } = useDonations(profile?.id);

  const activeDonations = donations?.filter((d) => d.status === "available").length || 0;
  const totalDonations = donations?.length || 0;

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
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">
            Welcome, {profile?.restaurant_name || "Restaurant"} 👋
          </h1>
          <p className="text-muted-foreground">Manage your food donations and track your impact</p>
        </div>

        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <Card className="border-l-4 border-l-green-500 bg-gradient-to-br from-green-50 to-white">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-green-700">Meals Donated</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-600">{totalDonations}</div>
              <p className="text-xs text-muted-foreground mt-1">Total donations shared</p>
            </CardContent>
          </Card>
          
          <Card className="border-l-4 border-l-blue-500 bg-gradient-to-br from-blue-50 to-white">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-blue-700">Total NGOs Served</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-600">
                {donations?.filter((d) => d.status === "completed").length || 0}
              </div>
              <p className="text-xs text-muted-foreground mt-1">Partner organizations</p>
            </CardContent>
          </Card>
          
          <Card className="border-l-4 border-l-orange-500 bg-gradient-to-br from-orange-50 to-white">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-orange-700">Pending Pickups</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-orange-600">{activeDonations}</div>
              <p className="text-xs text-muted-foreground mt-1">Awaiting collection</p>
            </CardContent>
          </Card>
          
          <Card className="border-l-4 border-l-purple-500 bg-gradient-to-br from-purple-50 to-white">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-purple-700">Completed</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-purple-600">
                {donations?.filter((d) => d.status === "completed").length || 0}
              </div>
              <p className="text-xs text-muted-foreground mt-1">Successfully delivered</p>
            </CardContent>
          </Card>
        </div>

        <div className="mb-6">
          <Button asChild>
            <Link to="/restaurant/donate">
              <Plus className="mr-2 h-4 w-4" />
              Create New Donation
            </Link>
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Recent Donations</CardTitle>
            <CardDescription>Your latest food donation listings</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {donations && donations.length > 0 ? (
                donations.slice(0, 5).map((donation) => (
                  <Link 
                    key={donation.id} 
                    to={`/restaurant/donations/${donation.id}`}
                    className="flex items-center justify-between p-4 border rounded-lg hover:bg-accent transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <Package className="h-10 w-10 text-primary" />
                      <div>
                        <p className="font-medium">{donation.food_name}</p>
                        <p className="text-sm text-muted-foreground">
                          {format(new Date(donation.created_at), "MMM dd, yyyy")} • {donation.quantity} {donation.unit}
                        </p>
                      </div>
                    </div>
                    <Badge variant={donation.status === "available" ? "default" : "secondary"}>
                      {donation.status}
                    </Badge>
                  </Link>
                ))
              ) : (
                <p className="text-center text-muted-foreground py-8">
                  No donations yet. Create your first donation!
                </p>
              )}
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-6 md:grid-cols-2 mt-8">
          <GamificationDisplay />
          <Leaderboard />
        </div>

        <div className="mt-8">
          <TemplateManager />
        </div>
      </div>
    </MainLayout>
  );
};

export default RestaurantDashboard;
