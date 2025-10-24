import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import MainLayout from "@/components/layout/MainLayout";
import { useAuth } from "@/contexts/AuthContext";
import { useRestaurantProfile } from "@/hooks/useRestaurantProfile";
import { useDonations } from "@/hooks/useDonations";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Loader2, CheckCircle2 } from "lucide-react";

const CreateDonation = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { profile } = useRestaurantProfile(user?.id);
  const { createDonation } = useDonations();
  const [formData, setFormData] = useState({
    food_name: "",
    category: "",
    quantity: "",
    unit: "",
    expiry_datetime: "",
    description: "",
    pickup_instructions: "",
    dietary_info: [] as string[],
  });
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile) {
      return;
    }

    createDonation.mutate(
      {
        restaurant_id: profile.id,
        food_name: formData.food_name,
        category: formData.category,
        quantity: parseFloat(formData.quantity),
        unit: formData.unit,
        expiry_datetime: formData.expiry_datetime,
        description: formData.description,
        pickup_instructions: formData.pickup_instructions,
        dietary_info: formData.dietary_info,
        status: "available",
      },
      {
        onSuccess: () => {
          setShowSuccess(true);
          setTimeout(() => {
            navigate("/restaurant/donations");
          }, 2000);
        },
      }
    );
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  if (showSuccess) {
    return (
      <MainLayout showBottomNav userType="restaurant">
        <div className="container max-w-2xl mx-auto px-4 py-8">
          <Card className="border-2 border-green-500">
            <CardContent className="pt-8 text-center">
              <div className="mb-4 animate-scale-in">
                <CheckCircle2 className="h-20 w-20 text-green-500 mx-auto" />
              </div>
              <h2 className="text-2xl font-bold text-green-600 mb-2">Donation Posted Successfully! ✅</h2>
              <p className="text-muted-foreground mb-4">
                Your donation is now live! Nearby NGOs will be notified.
              </p>
              <div className="bg-green-50 p-4 rounded-lg">
                <p className="text-sm text-green-700">
                  <strong>{formData.food_name}</strong> - {formData.quantity} {formData.unit}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout showBottomNav userType="restaurant">
      <div className="container max-w-2xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-2">Post Donation</h1>
        <p className="text-muted-foreground mb-8">List your surplus food for donation</p>
        
        <Card>
          <CardHeader>
            <CardTitle>Donation Details</CardTitle>
            <CardDescription>Provide information about the food you're donating</CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="space-y-2">
                <Label htmlFor="food_name">Food Name</Label>
                <Input 
                  id="food_name" 
                  value={formData.food_name}
                  onChange={handleChange}
                  placeholder="e.g., Fresh Vegetables" 
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                <Select onValueChange={(value) => setFormData({ ...formData, category: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="vegetables">Vegetables</SelectItem>
                    <SelectItem value="fruits">Fruits</SelectItem>
                    <SelectItem value="grains">Grains</SelectItem>
                    <SelectItem value="dairy">Dairy</SelectItem>
                    <SelectItem value="meat">Meat</SelectItem>
                    <SelectItem value="prepared_meals">Prepared Meals</SelectItem>
                    <SelectItem value="baked_goods">Baked Goods</SelectItem>
                    <SelectItem value="beverages">Beverages</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="quantity">Quantity</Label>
                  <Input 
                    id="quantity" 
                    type="number" 
                    step="0.01"
                    value={formData.quantity}
                    onChange={handleChange}
                    placeholder="Amount" 
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="unit">Unit</Label>
                  <Select onValueChange={(value) => setFormData({ ...formData, unit: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select unit" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="kg">Kilograms</SelectItem>
                      <SelectItem value="portions">Portions</SelectItem>
                      <SelectItem value="items">Items</SelectItem>
                      <SelectItem value="liters">Liters</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="expiry_datetime">Expiry Date & Time</Label>
                <Input 
                  id="expiry_datetime" 
                  type="datetime-local" 
                  value={formData.expiry_datetime}
                  onChange={handleChange}
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea 
                  id="description" 
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Additional details about the food" 
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="pickup_instructions">Pickup Location & Instructions</Label>
                <Textarea 
                  id="pickup_instructions" 
                  value={formData.pickup_instructions}
                  onChange={handleChange}
                  placeholder="E.g., Main entrance, rear kitchen door, etc." 
                />
                <p className="text-xs text-muted-foreground">Auto-fill via GPS coming soon</p>
              </div>

              <div className="space-y-2">
                <Label>Dietary Information</Label>
                <div className="flex flex-wrap gap-4">
                  {["Vegetarian", "Non-Vegetarian", "Vegan", "Gluten-Free", "Halal", "Kosher"].map((diet) => (
                    <div key={diet} className="flex items-center space-x-2">
                      <Checkbox
                        id={diet}
                        checked={formData.dietary_info.includes(diet)}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            setFormData({ ...formData, dietary_info: [...formData.dietary_info, diet] });
                          } else {
                            setFormData({ ...formData, dietary_info: formData.dietary_info.filter(d => d !== diet) });
                          }
                        }}
                      />
                      <label htmlFor={diet} className="text-sm cursor-pointer">{diet}</label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="image">Food Image (Optional)</Label>
                <Input 
                  id="image" 
                  type="file"
                  accept="image/*"
                  className="cursor-pointer"
                />
                <p className="text-xs text-muted-foreground">Image upload functionality coming soon</p>
              </div>
              
              <Button 
                type="submit" 
                className="w-full bg-green-600 hover:bg-green-700"
                disabled={createDonation.isPending || !profile}
              >
                {createDonation.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Post Donation
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
};

export default CreateDonation;
