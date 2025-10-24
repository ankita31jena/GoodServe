import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import MainLayout from "@/components/layout/MainLayout";
import { Package, CheckCircle, Clock, MessageCircle, Bell } from "lucide-react";

const Notifications = () => {
  const notifications = [
    { 
      type: "donation",
      icon: Package, 
      title: "New donation from GreenLeaf Café", 
      message: "🍽️ Fresh vegetables are available 2.5km from your location",
      time: "5 min ago", 
      unread: true 
    },
    { 
      type: "request",
      icon: CheckCircle, 
      title: "Hope Foundation confirmed pickup", 
      message: "🏢 Your donation request has been approved. Pickup scheduled for today at 3 PM",
      time: "1 hour ago", 
      unread: true 
    },
    { 
      type: "pickup",
      icon: Clock, 
      title: "Pickup Reminder", 
      message: "⏰ Don't forget your scheduled pickup from Sunrise Bakery at 10 AM tomorrow",
      time: "2 hours ago", 
      unread: false 
    },
    { 
      type: "message",
      icon: MessageCircle, 
      title: "New message from restaurant", 
      message: "💬 Spice Garden sent you a message regarding your request",
      time: "3 hours ago", 
      unread: false 
    },
    { 
      type: "completed",
      icon: Package, 
      title: "Donation Completed", 
      message: "✅ Your donation of 50 servings was successfully picked up. Thank you!",
      time: "Yesterday", 
      unread: false 
    },
  ];

  return (
    <MainLayout>
      <div className="container max-w-3xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <Bell className="h-8 w-8 text-primary" />
            <h1 className="text-3xl font-bold">Notifications</h1>
          </div>
          <Button variant="ghost" size="sm">Mark all as read</Button>
        </div>

        {/* Timeline-style list */}
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-[29px] top-0 bottom-0 w-0.5 bg-border" />
          
          <div className="space-y-6">
            {notifications.map((notification, i) => (
              <div key={i} className="relative pl-16">
                {/* Timeline icon */}
                <div className={`absolute left-0 top-0 w-[60px] h-[60px] rounded-full flex items-center justify-center ${
                  notification.unread 
                    ? "bg-primary/10 border-2 border-primary" 
                    : "bg-muted border-2 border-border"
                }`}>
                  <notification.icon className={`h-6 w-6 ${
                    notification.unread ? "text-primary" : "text-muted-foreground"
                  }`} />
                </div>
                
                {/* Notification card */}
                <Card className={`${
                  notification.unread 
                    ? "border-primary/50 bg-primary/5" 
                    : "border-border"
                } transition-all hover:shadow-md`}>
                  <CardContent className="p-5">
                    <div className="flex items-start justify-between mb-2">
                      <p className="font-semibold text-base">{notification.title}</p>
                      {notification.unread && (
                        <Badge variant="default" className="ml-2 bg-primary">
                          New
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-foreground mb-3">
                      {notification.message}
                    </p>
                    <p className="text-xs text-muted-foreground flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {notification.time}
                    </p>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>

        {/* Empty state when no notifications */}
        {notifications.length === 0 && (
          <div className="text-center py-12">
            <Bell className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <p className="text-lg font-medium mb-2">No notifications yet</p>
            <p className="text-sm text-muted-foreground">
              We'll notify you when there's something new
            </p>
          </div>
        )}
      </div>
    </MainLayout>
  );
};

export default Notifications;
