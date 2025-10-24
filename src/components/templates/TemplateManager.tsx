import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Plus, Trash2 } from "lucide-react";
import { useDonationTemplates } from "@/hooks/useDonationTemplates";

const foodCategories = [
  "vegetables", "fruits", "grains", "dairy", "meat",
  "prepared_meals", "baked_goods", "beverages", "other"
];

export const TemplateManager = () => {
  const { templates, createTemplate, deleteTemplate, isLoading } = useDonationTemplates();
  const [isOpen, setIsOpen] = useState(false);
  const [newTemplate, setNewTemplate] = useState({
    template_name: "",
    food_name: "",
    category: "vegetables" as any,
    quantity: 0,
    unit: "",
    description: "",
    dietary_info: [] as string[],
    pickup_instructions: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await createTemplate.mutateAsync(newTemplate);
    setIsOpen(false);
    setNewTemplate({
      template_name: "",
      food_name: "",
      category: "vegetables",
      quantity: 0,
      unit: "",
      description: "",
      dietary_info: [],
      pickup_instructions: "",
    });
  };

  const handleUseTemplate = (template: any) => {
    localStorage.setItem("selectedTemplate", JSON.stringify(template));
    window.location.href = "/restaurant/donate";
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Donation Templates</CardTitle>
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Create Template
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Create Donation Template</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label>Template Name</Label>
                <Input
                  value={newTemplate.template_name}
                  onChange={(e) => setNewTemplate({ ...newTemplate, template_name: e.target.value })}
                  required
                />
              </div>
              <div>
                <Label>Food Name</Label>
                <Input
                  value={newTemplate.food_name}
                  onChange={(e) => setNewTemplate({ ...newTemplate, food_name: e.target.value })}
                  required
                />
              </div>
              <div>
                <Label>Category</Label>
                <Select
                  value={newTemplate.category}
                  onValueChange={(value) => setNewTemplate({ ...newTemplate, category: value as any })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {foodCategories.map((cat) => (
                      <SelectItem key={cat} value={cat}>
                        {cat.replace("_", " ")}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Quantity</Label>
                  <Input
                    type="number"
                    value={newTemplate.quantity}
                    onChange={(e) => setNewTemplate({ ...newTemplate, quantity: parseFloat(e.target.value) })}
                    required
                  />
                </div>
                <div>
                  <Label>Unit</Label>
                  <Input
                    value={newTemplate.unit}
                    onChange={(e) => setNewTemplate({ ...newTemplate, unit: e.target.value })}
                    required
                  />
                </div>
              </div>
              <div>
                <Label>Description</Label>
                <Textarea
                  value={newTemplate.description}
                  onChange={(e) => setNewTemplate({ ...newTemplate, description: e.target.value })}
                />
              </div>
              <div>
                <Label>Pickup Instructions</Label>
                <Textarea
                  value={newTemplate.pickup_instructions}
                  onChange={(e) => setNewTemplate({ ...newTemplate, pickup_instructions: e.target.value })}
                />
              </div>
              <Button type="submit" className="w-full">Create Template</Button>
            </form>
          </DialogContent>
        </Dialog>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <p>Loading templates...</p>
        ) : templates && templates.length > 0 ? (
          <div className="grid gap-4">
            {templates.map((template: any) => (
              <Card key={template.id}>
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between">
                    <div className="space-y-2 flex-1">
                      <h3 className="font-semibold text-lg">{template.template_name}</h3>
                      <p className="text-sm text-muted-foreground">
                        {template.food_name} - {template.quantity} {template.unit}
                      </p>
                      <p className="text-sm">{template.description}</p>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        onClick={() => handleUseTemplate(template)}
                      >
                        Use Template
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => deleteTemplate.mutate(template.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground text-center py-8">
            No templates yet. Create one to save time on future donations!
          </p>
        )}
      </CardContent>
    </Card>
  );
};
