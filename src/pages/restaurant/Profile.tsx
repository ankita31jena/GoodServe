import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import MainLayout from "@/components/layout/MainLayout";
import { useAuth } from "@/contexts/AuthContext";
import { useRestaurantProfile } from "@/hooks/useRestaurantProfile";
import { useState, useEffect } from "react";
import { Loader2 } from "lucide-react";

const RestaurantProfile = () => {
  const { user } = useAuth();
  const { profile, isLoading, createProfile, updateProfile } = useRestaurantProfile(user?.id);
  const [formData, setFormData] = useState({
    restaurant_name: "",
    phone: "",
    address: "",
    city: "",
    cuisine_type: "",
    business_hours: "",
    description: "",
  });

  useEffect(() => {
    if (profile) {
      setFormData({
        restaurant_name: profile.restaurant_name || "",
        phone: profile.phone || "",
        address: profile.address || "",
        city: profile.city || "",
        cuisine_type: profile.cuisine_type || "",
        business_hours: profile.business_hours || "",
        description: profile.description || "",
      });
    }
  }, [profile]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (profile) {
      updateProfile.mutate(formData);
    } else {
      createProfile.mutate(formData);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.id.replace("-", "_")]: e.target.value });
  };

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
      <div className="container max-w-2xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Restaurant Profile</h1>
        
        <Card>
          <CardHeader>
            <CardTitle>Business Information</CardTitle>
            <CardDescription>Update your restaurant details and contact information</CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="space-y-2">
                <Label htmlFor="restaurant-name">Restaurant Name</Label>
                <Input 
                  id="restaurant-name" 
                  value={formData.restaurant_name}
                  onChange={handleChange}
                  placeholder="Enter restaurant name" 
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="address">Address</Label>
                <Input 
                  id="address" 
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Street address" 
                />
              </div>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="city">City</Label>
                  <Input 
                    id="city" 
                    value={formData.city}
                    onChange={handleChange}
                    placeholder="City" 
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone</Label>
                  <Input 
                    id="phone" 
                    type="tel" 
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Phone number" 
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="cuisine">Cuisine Type</Label>
                <Input 
                  id="cuisine" 
                  value={formData.cuisine_type}
                  onChange={handleChange}
                  placeholder="e.g., Italian, Chinese" 
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="hours">Business Hours</Label>
                <Textarea 
                  id="hours" 
                  value={formData.business_hours}
                  onChange={handleChange}
                  placeholder="Operating hours" 
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea 
                  id="description" 
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Tell us about your restaurant" 
                />
              </div>
              
              <Button 
                type="submit" 
                className="w-full"
                disabled={createProfile.isPending || updateProfile.isPending}
              >
                {(createProfile.isPending || updateProfile.isPending) && (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                )}
                Save Changes
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
};

export default RestaurantProfile;
