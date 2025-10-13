import { useState } from "react";
import { Settings, DollarSign, Ruler, Tag, Plus, Edit, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface UnitOfMeasure {
  id: string;
  name: string;
  abbreviation: string;
}

interface MaterialType {
  id: string;
  name: string;
}

//todo: remove mock functionality
const initialUnitsOfMeasure: UnitOfMeasure[] = [
  { id: "1", name: "Meter", abbreviation: "m" },
  { id: "2", name: "Square Meter", abbreviation: "m²" },
  { id: "3", name: "Piece", abbreviation: "pc" },
  { id: "4", name: "Yard", abbreviation: "yd" },
  { id: "5", name: "Kilogram", abbreviation: "kg" },
];

//todo: remove mock functionality
const initialMaterialTypes: MaterialType[] = [
  { id: "1", name: "Fabric" },
  { id: "2", name: "Thread" },
  { id: "3", name: "Notions" },
  { id: "4", name: "Interfacing" },
  { id: "5", name: "Elastic" },
];

export default function AdminPage() {
  const [currency, setCurrency] = useState("USD");
  const [currencySymbol, setCurrencySymbol] = useState("$");
  const [isCurrencyDialogOpen, setIsCurrencyDialogOpen] = useState(false);
  const [tempCurrency, setTempCurrency] = useState(currency);
  const [tempCurrencySymbol, setTempCurrencySymbol] = useState(currencySymbol);

  const [unitsOfMeasure, setUnitsOfMeasure] = useState<UnitOfMeasure[]>(initialUnitsOfMeasure);
  const [isUnitDialogOpen, setIsUnitDialogOpen] = useState(false);
  const [editingUnit, setEditingUnit] = useState<UnitOfMeasure | null>(null);
  const [unitForm, setUnitForm] = useState({ name: "", abbreviation: "" });

  const [materialTypes, setMaterialTypes] = useState<MaterialType[]>(initialMaterialTypes);
  const [isTypeDialogOpen, setIsTypeDialogOpen] = useState(false);
  const [editingType, setEditingType] = useState<MaterialType | null>(null);
  const [typeForm, setTypeForm] = useState({ name: "" });

  const handleCurrencyUpdate = () => {
    setCurrency(tempCurrency);
    setCurrencySymbol(tempCurrencySymbol);
    setIsCurrencyDialogOpen(false);
    console.log("Currency updated:", { currency: tempCurrency, symbol: tempCurrencySymbol });
  };

  const handleAddUnit = () => {
    setEditingUnit(null);
    setUnitForm({ name: "", abbreviation: "" });
    setIsUnitDialogOpen(true);
  };

  const handleEditUnit = (unit: UnitOfMeasure) => {
    setEditingUnit(unit);
    setUnitForm({ name: unit.name, abbreviation: unit.abbreviation });
    setIsUnitDialogOpen(true);
  };

  const handleSaveUnit = () => {
    if (editingUnit) {
      setUnitsOfMeasure(
        unitsOfMeasure.map((u) =>
          u.id === editingUnit.id ? { ...u, ...unitForm } : u
        )
      );
      console.log("Unit updated:", { id: editingUnit.id, ...unitForm });
    } else {
      const newUnit = {
        id: Date.now().toString(),
        ...unitForm,
      };
      setUnitsOfMeasure([...unitsOfMeasure, newUnit]);
      console.log("Unit added:", newUnit);
    }
    setIsUnitDialogOpen(false);
    setEditingUnit(null);
    setUnitForm({ name: "", abbreviation: "" });
  };

  const handleDeleteUnit = (id: string) => {
    if (confirm("Are you sure you want to delete this unit of measure?")) {
      setUnitsOfMeasure(unitsOfMeasure.filter((u) => u.id !== id));
      console.log("Unit deleted:", id);
    }
  };

  const handleAddType = () => {
    setEditingType(null);
    setTypeForm({ name: "" });
    setIsTypeDialogOpen(true);
  };

  const handleEditType = (type: MaterialType) => {
    setEditingType(type);
    setTypeForm({ name: type.name });
    setIsTypeDialogOpen(true);
  };

  const handleSaveType = () => {
    if (editingType) {
      setMaterialTypes(
        materialTypes.map((t) =>
          t.id === editingType.id ? { ...t, ...typeForm } : t
        )
      );
      console.log("Type updated:", { id: editingType.id, ...typeForm });
    } else {
      const newType = {
        id: Date.now().toString(),
        ...typeForm,
      };
      setMaterialTypes([...materialTypes, newType]);
      console.log("Type added:", newType);
    }
    setIsTypeDialogOpen(false);
    setEditingType(null);
    setTypeForm({ name: "" });
  };

  const handleDeleteType = (id: string) => {
    if (confirm("Are you sure you want to delete this material type?")) {
      setMaterialTypes(materialTypes.filter((t) => t.id !== id));
      console.log("Type deleted:", id);
    }
  };

  return (
    <div className="container mx-auto py-8 px-6 space-y-8">
      <div className="flex items-center gap-3">
        <Settings className="h-8 w-8 text-primary" />
        <h1 className="text-3xl font-bold" data-testid="text-admin-title">Admin Settings</h1>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <DollarSign className="h-5 w-5 text-muted-foreground" />
              <CardTitle>Currency Settings</CardTitle>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setTempCurrency(currency);
                setTempCurrencySymbol(currencySymbol);
                setIsCurrencyDialogOpen(true);
              }}
              data-testid="button-edit-currency"
            >
              <Edit className="h-4 w-4 mr-2" />
              Edit
            </Button>
          </div>
          <CardDescription>Configure the application's default currency</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Current Currency</p>
              <div className="flex items-center gap-2 mt-1">
                <Badge variant="secondary" className="text-base" data-testid="badge-currency-code">
                  {currency}
                </Badge>
                <span className="text-xl font-semibold" data-testid="text-currency-symbol">{currencySymbol}</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Ruler className="h-5 w-5 text-muted-foreground" />
              <div>
                <CardTitle>Units of Measure</CardTitle>
                <CardDescription>Manage available units for materials</CardDescription>
              </div>
            </div>
            <Button onClick={handleAddUnit} data-testid="button-add-unit">
              <Plus className="h-4 w-4 mr-2" />
              Add Unit
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Abbreviation</TableHead>
                <TableHead className="w-24">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {unitsOfMeasure.map((unit) => (
                <TableRow key={unit.id} data-testid={`unit-row-${unit.id}`}>
                  <TableCell className="font-medium">{unit.name}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{unit.abbreviation}</Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleEditUnit(unit)}
                        data-testid={`button-edit-unit-${unit.id}`}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDeleteUnit(unit.id)}
                        data-testid={`button-delete-unit-${unit.id}`}
                      >
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Tag className="h-5 w-5 text-muted-foreground" />
              <div>
                <CardTitle>Material Types</CardTitle>
                <CardDescription>Manage categories for materials</CardDescription>
              </div>
            </div>
            <Button onClick={handleAddType} data-testid="button-add-type">
              <Plus className="h-4 w-4 mr-2" />
              Add Type
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead className="w-24">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {materialTypes.map((type) => (
                <TableRow key={type.id} data-testid={`type-row-${type.id}`}>
                  <TableCell className="font-medium">{type.name}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleEditType(type)}
                        data-testid={`button-edit-type-${type.id}`}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDeleteType(type.id)}
                        data-testid={`button-delete-type-${type.id}`}
                      >
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Dialog open={isCurrencyDialogOpen} onOpenChange={setIsCurrencyDialogOpen}>
        <DialogContent data-testid="dialog-currency">
          <DialogHeader>
            <DialogTitle>Edit Currency Settings</DialogTitle>
            <DialogDescription>Update the application's currency and symbol</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="currency-code">Currency Code</Label>
              <Input
                id="currency-code"
                value={tempCurrency}
                onChange={(e) => setTempCurrency(e.target.value.toUpperCase())}
                placeholder="USD"
                maxLength={3}
                data-testid="input-currency-code"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="currency-symbol">Currency Symbol</Label>
              <Input
                id="currency-symbol"
                value={tempCurrencySymbol}
                onChange={(e) => setTempCurrencySymbol(e.target.value)}
                placeholder="$"
                maxLength={3}
                data-testid="input-currency-symbol"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsCurrencyDialogOpen(false)} data-testid="button-cancel-currency">
              Cancel
            </Button>
            <Button onClick={handleCurrencyUpdate} data-testid="button-save-currency">
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={isUnitDialogOpen} onOpenChange={setIsUnitDialogOpen}>
        <DialogContent data-testid="dialog-unit">
          <DialogHeader>
            <DialogTitle>{editingUnit ? "Edit Unit of Measure" : "Add Unit of Measure"}</DialogTitle>
            <DialogDescription>
              {editingUnit ? "Update the unit of measure details" : "Create a new unit of measure"}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="unit-name">Name</Label>
              <Input
                id="unit-name"
                value={unitForm.name}
                onChange={(e) => setUnitForm({ ...unitForm, name: e.target.value })}
                placeholder="e.g., Meter, Yard, Piece"
                data-testid="input-unit-name"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="unit-abbreviation">Abbreviation</Label>
              <Input
                id="unit-abbreviation"
                value={unitForm.abbreviation}
                onChange={(e) => setUnitForm({ ...unitForm, abbreviation: e.target.value })}
                placeholder="e.g., m, yd, pc"
                data-testid="input-unit-abbreviation"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsUnitDialogOpen(false)} data-testid="button-cancel-unit">
              Cancel
            </Button>
            <Button onClick={handleSaveUnit} disabled={!unitForm.name || !unitForm.abbreviation} data-testid="button-save-unit">
              {editingUnit ? "Update Unit" : "Add Unit"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={isTypeDialogOpen} onOpenChange={setIsTypeDialogOpen}>
        <DialogContent data-testid="dialog-type">
          <DialogHeader>
            <DialogTitle>{editingType ? "Edit Material Type" : "Add Material Type"}</DialogTitle>
            <DialogDescription>
              {editingType ? "Update the material type details" : "Create a new material type"}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="type-name">Name</Label>
              <Input
                id="type-name"
                value={typeForm.name}
                onChange={(e) => setTypeForm({ ...typeForm, name: e.target.value })}
                placeholder="e.g., Fabric, Thread, Notions"
                data-testid="input-type-name"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsTypeDialogOpen(false)} data-testid="button-cancel-type">
              Cancel
            </Button>
            <Button onClick={handleSaveType} disabled={!typeForm.name} data-testid="button-save-type">
              {editingType ? "Update Type" : "Add Type"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
