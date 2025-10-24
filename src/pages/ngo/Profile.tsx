import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import MainLayout from "@/components/layout/MainLayout";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/contexts/AuthContext";
import { useNGOProfile } from "@/hooks/useNGOProfile";
import { useState, useEffect } from "react";
import { Loader2 } from "lucide-react";

const NGOProfile = () => {
  const { user } = useAuth();
  const { profile, isLoading, createProfile, updateProfile } = useNGOProfile(user?.id);
  const [formData, setFormData] = useState({
    organization_name: "",
    registration_number: "",
    phone: "",
    address: "",
    city: "",
    service_areas: "",
    beneficiary_info: "",
  });

  useEffect(() => {
    if (profile) {
      setFormData({
        organization_name: profile.organization_name || "",
        registration_number: profile.registration_number || "",
        phone: profile.phone || "",
        address: profile.address || "",
        city: profile.city || "",
        service_areas: profile.service_areas || "",
        beneficiary_info: profile.beneficiary_info || "",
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
      <MainLayout showBottomNav userType="ngo">
        <div className="flex items-center justify-center h-screen">
          <Loader2 className="h-8 w-8 animate-spin" />
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout showBottomNav userType="ngo">
      <div className="container max-w-2xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold">NGO Profile</h1>
          {profile?.verified && <Badge variant="default">Verified</Badge>}
        </div>
        
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Organization Information</CardTitle>
            <CardDescription>Update your NGO details and verification status</CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="space-y-2">
                <Label htmlFor="org-name">Organization Name</Label>
                <Input 
                  id="org-name" 
                  value={formData.organization_name}
                  onChange={handleChange}
                  placeholder="Enter organization name" 
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="registration">Registration Number</Label>
                <Input 
                  id="registration" 
                  value={formData.registration_number}
                  onChange={handleChange}
                  placeholder="Official registration number" 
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
                <Label htmlFor="service-areas">Service Areas</Label>
                <Input 
                  id="service-areas" 
                  value={formData.service_areas}
                  onChange={handleChange}
                  placeholder="Areas you serve" 
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="beneficiaries">Beneficiary Information</Label>
                <Textarea 
                  id="beneficiaries" 
                  value={formData.beneficiary_info}
                  onChange={handleChange}
                  placeholder="Who do you serve?" 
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

export default NGOProfile;
