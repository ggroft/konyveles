import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Edit, Trash2, Package } from "lucide-react";

interface RecipeCardProps {
  id: string;
  name: string;
  description: string;
  materialCount: number;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  onView: (id: string) => void;
}

export function RecipeCard({
  id,
  name,
  description,
  materialCount,
  onEdit,
  onDelete,
  onView,
}: RecipeCardProps) {
  return (
    <Card className="hover-elevate cursor-pointer transition-shadow" onClick={() => onView(id)} data-testid={`card-recipe-${id}`}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-xl font-semibold line-clamp-2" data-testid={`text-recipe-name-${id}`}>{name}</h3>
        </div>
      </CardHeader>
      <CardContent className="pb-3">
        <p className="text-sm text-muted-foreground line-clamp-3" data-testid={`text-recipe-description-${id}`}>
          {description}
        </p>
      </CardContent>
      <CardFooter className="flex items-center justify-between gap-2 flex-wrap pt-3 border-t">
        <Badge variant="secondary" className="gap-1" data-testid={`badge-material-count-${id}`}>
          <Package className="h-3 w-3" />
          {materialCount} {materialCount === 1 ? "Material" : "Materials"}
        </Badge>
        <div className="flex items-center gap-1">
          <Button
            size="sm"
            variant="ghost"
            onClick={(e) => {
              e.stopPropagation();
              onEdit(id);
            }}
            data-testid={`button-edit-recipe-${id}`}
          >
            <Edit className="h-4 w-4" />
          </Button>
          <Button
            size="sm"
            variant="ghost"
            onClick={(e) => {
              e.stopPropagation();
              onDelete(id);
            }}
            data-testid={`button-delete-recipe-${id}`}
          >
            <Trash2 className="h-4 w-4 text-destructive" />
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}
