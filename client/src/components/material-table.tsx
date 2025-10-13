import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Edit, Trash2 } from "lucide-react";

interface Material {
  id: string;
  name: string;
  type: string;
  color: string;
  quantity: number;
  unit: string;
}

interface MaterialTableProps {
  materials: Material[];
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

export function MaterialTable({ materials, onEdit, onDelete }: MaterialTableProps) {
  if (materials.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground" data-testid="text-no-materials">
        No materials found. Add your first material to get started.
      </div>
    );
  }

  return (
    <div className="border rounded-md">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Type</TableHead>
            <TableHead>Color</TableHead>
            <TableHead>Quantity</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {materials.map((material) => (
            <TableRow key={material.id} className="hover-elevate" data-testid={`row-material-${material.id}`}>
              <TableCell className="font-medium" data-testid={`text-material-name-${material.id}`}>
                {material.name}
              </TableCell>
              <TableCell data-testid={`text-material-type-${material.id}`}>
                <Badge variant="secondary">{material.type}</Badge>
              </TableCell>
              <TableCell data-testid={`text-material-color-${material.id}`}>{material.color}</TableCell>
              <TableCell data-testid={`text-material-quantity-${material.id}`}>
                {material.quantity} {material.unit}
              </TableCell>
              <TableCell className="text-right">
                <div className="flex items-center justify-end gap-1">
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => onEdit(material.id)}
                    data-testid={`button-edit-material-${material.id}`}
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => onDelete(material.id)}
                    data-testid={`button-delete-material-${material.id}`}
                  >
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
