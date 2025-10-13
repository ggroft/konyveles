import { useState } from "react";
import { useRoute, useLocation } from "wouter";
import { ArrowLeft, Edit, Trash2, Package } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { RecipeFormDialog } from "@/components/recipe-form-dialog";

interface RecipeMaterial {
  materialName: string;
  quantity: number;
  unitOfMeasure: string;
}

interface InventoryMaterial {
  id: string;
  name: string;
  type: string;
  unitOfMeasure: string;
  length?: number;
  width?: number;
  quantity: number;
  unitPrice: number;
}

//todo: remove mock functionality - materials inventory
const mockInventoryMaterials: InventoryMaterial[] = [
  {
    id: "1",
    name: "Cotton Fabric",
    type: "Fabric",
    unitOfMeasure: "meter",
    length: 5.5,
    quantity: 3,
    unitPrice: 12.50,
  },
  {
    id: "2",
    name: "Polyester Thread",
    type: "Thread",
    unitOfMeasure: "piece",
    quantity: 10,
    unitPrice: 3.99,
  },
  {
    id: "3",
    name: "Invisible Zipper",
    type: "Notions",
    unitOfMeasure: "piece",
    quantity: 5,
    unitPrice: 2.50,
  },
  {
    id: "4",
    name: "Silk Lining",
    type: "Fabric",
    unitOfMeasure: "square_meter",
    length: 2.5,
    width: 1.5,
    quantity: 2,
    unitPrice: 25.00,
  },
  {
    id: "5",
    name: "Metal Buttons",
    type: "Notions",
    unitOfMeasure: "piece",
    quantity: 24,
    unitPrice: 0.75,
  },
];

//todo: remove mock functionality
const mockRecipes: Record<string, {
  id: string;
  name: string;
  description: string;
  instructions: string;
  materials: RecipeMaterial[];
  imageUrl?: string;
}> = {
  "1": {
    id: "1",
    name: "Summer Dress",
    description: "A beautiful floral summer dress perfect for warm days. Features a flowing skirt and adjustable straps.",
    instructions: "1. Cut fabric according to pattern pieces\n2. Sew bodice pieces together at side seams\n3. Attach the flowing skirt to the bodice\n4. Add adjustable straps and finish with hem\n5. Add any decorative elements or buttons",
    materials: [
      { materialName: "Floral Cotton Fabric", quantity: 3, unitOfMeasure: "yard" },
      { materialName: "Polyester Thread", quantity: 2, unitOfMeasure: "piece" },
      { materialName: "Elastic", quantity: 1, unitOfMeasure: "yard" },
      { materialName: "Buttons", quantity: 6, unitOfMeasure: "piece" },
      { materialName: "Hook and Eye Closures", quantity: 2, unitOfMeasure: "piece" },
    ],
  },
  "2": {
    id: "2",
    name: "Tote Bag",
    description: "Sturdy canvas tote bag with inner pockets. Great for shopping or everyday use.",
    instructions: "1. Cut canvas pieces for body and handles\n2. Sew side seams with reinforced stitching\n3. Create and attach sturdy handles\n4. Reinforce stress points at handle attachment\n5. Add inner pockets if desired",
    materials: [
      { materialName: "Canvas Fabric", quantity: 1.5, unitOfMeasure: "yard" },
      { materialName: "Cotton Thread", quantity: 1, unitOfMeasure: "piece" },
      { materialName: "Interfacing", quantity: 0.5, unitOfMeasure: "yard" },
    ],
  },
  "3": {
    id: "3",
    name: "Quilted Pillowcase",
    description: "Decorative pillowcase with quilted pattern. Adds a cozy touch to any bedroom.",
    instructions: "1. Create quilt pattern layout\n2. Layer batting between fabrics\n3. Quilt layers together with decorative stitching\n4. Add zipper closure on one side\n5. Finish edges with binding",
    materials: [
      { materialName: "Cotton Print Fabric", quantity: 1, unitOfMeasure: "yard" },
      { materialName: "Solid Backing Fabric", quantity: 1, unitOfMeasure: "yard" },
      { materialName: "Batting", quantity: 1, unitOfMeasure: "yard" },
      { materialName: "Invisible Zipper", quantity: 1, unitOfMeasure: "piece" },
    ],
  },
};

export default function RecipeDetailPage() {
  const [, params] = useRoute("/recipes/:id");
  const [, setLocation] = useLocation();
  
  const initialRecipe = params?.id ? mockRecipes[params.id as keyof typeof mockRecipes] : null;
  const [recipe, setRecipe] = useState(initialRecipe);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);

  const handleEdit = () => {
    setIsEditDialogOpen(true);
  };

  const handleUpdateRecipe = (data: {
    name: string;
    description: string;
    instructions: string;
    materials: RecipeMaterial[];
    imageUrl?: string;
  }) => {
    if (recipe) {
      setRecipe({
        ...recipe,
        ...data,
      });
      setIsEditDialogOpen(false);
      console.log("Recipe updated:", data);
    }
  };

  const handleDelete = () => {
    if (recipe && confirm("Are you sure you want to delete this recipe?")) {
      // Navigate back to recipes page and trigger delete via URL param
      setLocation(`/?delete=${recipe.id}`);
    }
  };

  const getUnitLabel = (unit: string) => {
    switch (unit) {
      case "meter":
        return "m";
      case "square_meter":
        return "m²";
      case "yard":
        return "yd";
      case "inch":
        return "in";
      case "piece":
        return "pcs";
      default:
        return unit;
    }
  };

  if (!recipe) {
    return (
      <div className="container mx-auto px-6 py-8 max-w-4xl">
        <div className="text-center py-12">
          <h2 className="text-2xl font-bold mb-2">Recipe not found</h2>
          <p className="text-muted-foreground mb-6">The recipe you're looking for doesn't exist.</p>
          <Button onClick={() => setLocation("/")} data-testid="button-back-home">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Recipes
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-6 py-8 max-w-4xl">
      <div className="flex flex-col gap-6">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setLocation("/")}
            data-testid="button-back"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-3xl font-bold flex-1" data-testid="text-recipe-title">{recipe.name}</h1>
          <Button variant="outline" size="icon" onClick={handleEdit} data-testid="button-edit-recipe-detail">
            <Edit className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="icon" onClick={handleDelete} data-testid="button-delete-recipe-detail">
            <Trash2 className="h-4 w-4 text-destructive" />
          </Button>
        </div>

        {recipe.imageUrl && (
          <Card>
            <CardContent className="p-0">
              <div className="w-full h-80 overflow-hidden rounded-md bg-muted/30 flex items-center justify-center">
                <img
                  src={recipe.imageUrl}
                  alt={recipe.name}
                  className="w-full h-full object-contain"
                  data-testid="img-recipe-detail"
                />
              </div>
            </CardContent>
          </Card>
        )}

        <Card>
          <CardHeader>
            <CardTitle>Description</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground" data-testid="text-recipe-description-detail">{recipe.description}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Instructions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recipe.instructions.split("\n").map((step, index) => (
                <div key={index} className="flex gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-medium">
                    {index + 1}
                  </div>
                  <p className="flex-1 pt-0.5" data-testid={`text-instruction-${index}`}>{step.replace(/^\d+\.\s*/, "")}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Package className="h-5 w-5" />
                Required Materials
              </CardTitle>
              <Badge variant="secondary" data-testid="badge-material-count-detail">
                {recipe.materials.length} {recipe.materials.length === 1 ? "Material" : "Materials"}
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recipe.materials.map((material, index) => (
                <div key={index}>
                  {index > 0 && <Separator className="mb-3" />}
                  <div className="flex items-start justify-between gap-4" data-testid={`material-item-${index}`}>
                    <div className="flex-1">
                      <p className="font-medium">{material.materialName}</p>
                    </div>
                    <Badge variant="outline">
                      {material.quantity} {getUnitLabel(material.unitOfMeasure)}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <RecipeFormDialog
        open={isEditDialogOpen}
        onOpenChange={setIsEditDialogOpen}
        materialsInventory={mockInventoryMaterials}
        initialData={recipe || undefined}
        onSubmit={handleUpdateRecipe}
      />
    </div>
  );
}
