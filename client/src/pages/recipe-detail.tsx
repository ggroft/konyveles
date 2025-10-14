import { useState } from "react";
import { useRoute, useLocation } from "wouter";
import { ArrowLeft, Edit, Trash2, Package } from "lucide-react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { RecipeFormDialog } from "@/components/recipe-form-dialog";
import { useToast } from "@/hooks/use-toast";
import { queryClient, apiRequest } from "@/lib/queryClient";

interface RecipeMaterial {
  materialName: string;
  quantity: number;
  unitOfMeasure: string;
}

interface Recipe {
  id: string;
  name: string;
  description: string;
  instructions: string;
  materials: RecipeMaterial[];
  imageUrl?: string;
}

interface Material {
  id: string;
  name: string;
  type: string;
  unitOfMeasure: string;
  length?: number;
  width?: number;
  quantity: number;
  unitPrice: number;
}

export default function RecipeDetailPage() {
  const [, params] = useRoute("/recipes/:id");
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const recipeId = params?.id;

  const { data: recipe, isLoading: isLoadingRecipe } = useQuery<Recipe>({
    queryKey: ["/api/recipes", recipeId],
    enabled: !!recipeId,
  });

  const { data: inventoryMaterials = [], isLoading: isLoadingMaterials } = useQuery<Material[]>({
    queryKey: ["/api/materials"],
  });

  const updateMutation = useMutation({
    mutationFn: (data: { recipe: Partial<Recipe>; materials: Omit<RecipeMaterial, "recipeId">[] | null }) =>
      apiRequest("PATCH", `/api/recipes/${recipeId}`, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/recipes", recipeId] });
      queryClient.invalidateQueries({ queryKey: ["/api/recipes"] });
      toast({ title: "Recipe updated successfully" });
      setIsEditDialogOpen(false);
    },
    onError: (error: Error) => {
      toast({ 
        title: "Error updating recipe", 
        description: error.message,
        variant: "destructive" 
      });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: () =>
      apiRequest("DELETE", `/api/recipes/${recipeId}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/recipes"] });
      toast({ title: "Recipe deleted successfully" });
      setLocation("/");
    },
    onError: (error: Error) => {
      toast({ 
        title: "Error deleting recipe", 
        description: error.message,
        variant: "destructive" 
      });
    },
  });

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
    const { materials, ...recipeData } = data;
    updateMutation.mutate({ recipe: recipeData, materials });
  };

  const handleDelete = () => {
    if (confirm("Are you sure you want to delete this recipe?")) {
      deleteMutation.mutate();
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

  if (isLoadingRecipe || isLoadingMaterials) {
    return (
      <div className="container mx-auto px-6 py-8 max-w-7xl">
        <div className="text-center py-12 text-muted-foreground">
          Loading recipe details...
        </div>
      </div>
    );
  }

  if (!recipe) {
    return (
      <div className="container mx-auto px-6 py-8 max-w-7xl">
        <div className="text-center py-12">
          <h2 className="text-2xl font-bold mb-2">Recipe Not Found</h2>
          <p className="text-muted-foreground mb-4">
            The recipe you're looking for doesn't exist.
          </p>
          <Button onClick={() => setLocation("/")}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Recipes
          </Button>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="container mx-auto px-6 py-8 max-w-7xl">
        <Button
          variant="ghost"
          onClick={() => setLocation("/")}
          className="mb-6"
          data-testid="button-back-to-recipes"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Recipes
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader className="flex flex-row items-start justify-between gap-4">
                <div className="flex-1">
                  <CardTitle className="text-3xl mb-2" data-testid="text-recipe-name">{recipe.name}</CardTitle>
                  <p className="text-muted-foreground" data-testid="text-recipe-description">
                    {recipe.description}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="icon" onClick={handleEdit} data-testid="button-edit-recipe">
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="icon" onClick={handleDelete} data-testid="button-delete-recipe">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>
              {recipe.imageUrl && (
                <CardContent className="pt-0">
                  <img
                    src={recipe.imageUrl}
                    alt={recipe.name}
                    className="w-full h-64 object-contain rounded-md border"
                    data-testid="img-recipe"
                  />
                </CardContent>
              )}
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Instructions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="whitespace-pre-wrap text-sm" data-testid="text-recipe-instructions">
                  {recipe.instructions}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Package className="h-5 w-5" />
                  Materials Required
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {recipe.materials.map((material, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex-1">
                        <p className="font-medium text-sm" data-testid={`text-material-name-${index}`}>
                          {material.materialName}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {getUnitLabel(material.unitOfMeasure)}
                        </p>
                      </div>
                      <Badge variant="secondary" data-testid={`badge-material-quantity-${index}`}>
                        {material.quantity} {getUnitLabel(material.unitOfMeasure)}
                      </Badge>
                    </div>
                  ))}
                  {recipe.materials.length === 0 && (
                    <p className="text-sm text-muted-foreground text-center py-4">
                      No materials specified
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <RecipeFormDialog
        open={isEditDialogOpen}
        onOpenChange={setIsEditDialogOpen}
        onSubmit={handleUpdateRecipe}
        materialsInventory={inventoryMaterials}
        initialData={recipe}
      />
    </>
  );
}
