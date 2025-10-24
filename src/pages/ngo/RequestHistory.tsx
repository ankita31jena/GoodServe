import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import MainLayout from "@/components/layout/MainLayout";
import { Search, Package, Star, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { ExportButtons } from "@/components/export/ExportButtons";
import { format } from "date-fns";
import { useState } from "react";

const RequestHistory = () => {
  const [selectedTab, setSelectedTab] = useState("active");
  
  const activeRequests = [
    { id: 1, name: "Fresh Vegetables & Fruits", restaurant: "Green Leaf Café", date: "Dec 15, 2024", quantity: "15kg", status: "Approved", pickupTime: "Today, 3:00 PM" },
    { id: 2, name: "Bakery Items", restaurant: "Sunrise Bakery", date: "Dec 16, 2024", quantity: "20 units", status: "Pending", pickupTime: "Tomorrow, 10:00 AM" },
  ];
  
  const completedRequests = [
    { id: 3, name: "Cooked Meals", restaurant: "Spice Garden", date: "Dec 10, 2024", quantity: "50 servings", status: "Completed", rating: 5 },
    { id: 4, name: "Dairy Products", restaurant: "Fresh Mart", date: "Dec 8, 2024", quantity: "30kg", status: "Completed", rating: 4 },
  ];
  
  const declinedRequests = [
    { id: 5, name: "Canned Goods", restaurant: "City Deli", date: "Dec 5, 2024", quantity: "25 units", status: "Declined", reason: "Expired items" },
  ];

  return (
    <MainLayout showBottomNav userType="ngo">
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold">Request Management</h1>
          <ExportButtons 
            data={[...activeRequests, ...completedRequests, ...declinedRequests]} 
            filename={`requests-${format(new Date(), "yyyy-MM-dd")}`}
          />
        </div>
        
        <Card className="mb-6">
          <CardContent className="pt-6">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search requests..." className="pl-10" />
            </div>
          </CardContent>
        </Card>

        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-6">
            <TabsTrigger value="active">Active</TabsTrigger>
            <TabsTrigger value="completed">Completed</TabsTrigger>
            <TabsTrigger value="declined">Declined</TabsTrigger>
          </TabsList>
          
          <TabsContent value="active" className="space-y-4">
            {activeRequests.map((request) => (
              <Card key={request.id}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex gap-4 flex-1">
                      <Package className="h-12 w-12 text-primary flex-shrink-0" />
                      <div className="flex-1">
                        <h3 className="font-semibold mb-1">{request.name}</h3>
                        <p className="text-sm text-muted-foreground mb-2">
                          {request.restaurant} • {request.date} • {request.quantity}
                        </p>
                        <p className="text-sm font-medium mb-3">📅 Pickup: {request.pickupTime}</p>
                        <div className="flex gap-2">
                          <Badge variant={request.status === "Approved" ? "default" : "secondary"}>
                            {request.status === "Approved" ? "🟢" : "🟡"} {request.status}
                          </Badge>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      {request.status === "Approved" && (
                        <Button size="sm" className="bg-green-600 hover:bg-green-700">
                          <CheckCircle className="mr-2 h-4 w-4" />
                          Mark as Picked Up
                        </Button>
                      )}
                      <Button variant="outline" size="sm" asChild>
                        <Link to={`/ngo/requests/${request.id}`}>View Details</Link>
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>
          
          <TabsContent value="completed" className="space-y-4">
            {completedRequests.map((request) => (
              <Card key={request.id}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex gap-4 flex-1">
                      <Package className="h-12 w-12 text-green-600 flex-shrink-0" />
                      <div className="flex-1">
                        <h3 className="font-semibold mb-1">{request.name}</h3>
                        <p className="text-sm text-muted-foreground mb-2">
                          {request.restaurant} • {request.date} • {request.quantity}
                        </p>
                        <Badge variant="outline">🔵 {request.status}</Badge>
                        
                        {/* Rating & Feedback Section */}
                        <div className="mt-4 pt-4 border-t">
                          <p className="text-sm font-medium mb-2">Your Rating:</p>
                          <div className="flex items-center gap-2">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`h-5 w-5 ${
                                  i < request.rating
                                    ? "fill-orange-400 text-orange-400"
                                    : "text-muted-foreground"
                                }`}
                              />
                            ))}
                            <span className="text-sm text-muted-foreground ml-2">
                              {request.rating}/5
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <Button variant="outline" size="sm" asChild>
                      <Link to={`/ngo/requests/${request.id}`}>View Details</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>
          
          <TabsContent value="declined" className="space-y-4">
            {declinedRequests.map((request) => (
              <Card key={request.id}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex gap-4 flex-1">
                      <Package className="h-12 w-12 text-red-600 flex-shrink-0" />
                      <div className="flex-1">
                        <h3 className="font-semibold mb-1">{request.name}</h3>
                        <p className="text-sm text-muted-foreground mb-2">
                          {request.restaurant} • {request.date} • {request.quantity}
                        </p>
                        <Badge variant="destructive">{request.status}</Badge>
                        <p className="text-sm text-muted-foreground mt-2">
                          Reason: {request.reason}
                        </p>
                      </div>
                    </div>
                    <Button variant="outline" size="sm" asChild>
                      <Link to={`/ngo/requests/${request.id}`}>View Details</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>
        </Tabs>
      </div>
    </MainLayout>
  );
};

export default RequestHistory;
