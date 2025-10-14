import { useState } from "react";
import { Settings, DollarSign, Ruler, Tag, Plus, Edit, Trash2, Image, Users } from "lucide-react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useSettings } from "@/contexts/settings-context";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { queryClient, apiRequest } from "@/lib/queryClient";

interface UnitOfMeasure {
  id: string;
  name: string;
  abbreviation: string;
}

interface MaterialType {
  id: string;
  name: string;
}

interface Referrer {
  id: string;
  name: string;
  value: string;
}

export default function AdminPage() {
  const { toast } = useToast();
  const {
    currency,
    currencySymbol,
    recipeImageSize,
    updateCurrency,
    updateRecipeImageSize,
  } = useSettings();

  const [isCurrencyDialogOpen, setIsCurrencyDialogOpen] = useState(false);
  const [tempCurrency, setTempCurrency] = useState(currency);
  const [tempCurrencySymbol, setTempCurrencySymbol] = useState(currencySymbol);

  const [isUnitDialogOpen, setIsUnitDialogOpen] = useState(false);
  const [editingUnit, setEditingUnit] = useState<UnitOfMeasure | null>(null);
  const [unitForm, setUnitForm] = useState({ name: "", abbreviation: "" });

  const [isTypeDialogOpen, setIsTypeDialogOpen] = useState(false);
  const [editingType, setEditingType] = useState<MaterialType | null>(null);
  const [typeForm, setTypeForm] = useState({ name: "" });

  const [isReferrerDialogOpen, setIsReferrerDialogOpen] = useState(false);
  const [editingReferrer, setEditingReferrer] = useState<Referrer | null>(null);
  const [referrerForm, setReferrerForm] = useState({ name: "", value: "" });

  // Fetch units of measure from MySQL
  const { data: unitsOfMeasure = [], isLoading: isLoadingUnits } = useQuery<UnitOfMeasure[]>({
    queryKey: ["/api/settings/units-of-measure"],
  });

  // Fetch material types from MySQL
  const { data: materialTypes = [], isLoading: isLoadingTypes } = useQuery<MaterialType[]>({
    queryKey: ["/api/settings/material-types"],
  });

  // Fetch referrers from MySQL
  const { data: referrers = [], isLoading: isLoadingReferrers } = useQuery<Referrer[]>({
    queryKey: ["/api/settings/referrers"],
  });

  // Units mutations
  const addUnitMutation = useMutation({
    mutationFn: (data: { name: string; abbreviation: string }) =>
      apiRequest("POST", "/api/settings/units-of-measure", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/settings/units-of-measure"] });
      toast({ title: "Unit of measure added successfully" });
      setIsUnitDialogOpen(false);
      setUnitForm({ name: "", abbreviation: "" });
    },
    onError: (error: Error) => {
      toast({ title: "Error adding unit", description: error.message, variant: "destructive" });
    },
  });

  const updateUnitMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<UnitOfMeasure> }) =>
      apiRequest("PATCH", `/api/settings/units-of-measure/${id}`, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/settings/units-of-measure"] });
      toast({ title: "Unit of measure updated successfully" });
      setIsUnitDialogOpen(false);
      setEditingUnit(null);
      setUnitForm({ name: "", abbreviation: "" });
    },
    onError: (error: Error) => {
      toast({ title: "Error updating unit", description: error.message, variant: "destructive" });
    },
  });

  const deleteUnitMutation = useMutation({
    mutationFn: (id: string) =>
      apiRequest("DELETE", `/api/settings/units-of-measure/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/settings/units-of-measure"] });
      toast({ title: "Unit of measure deleted successfully" });
    },
    onError: (error: Error) => {
      toast({ title: "Error deleting unit", description: error.message, variant: "destructive" });
    },
  });

  // Material types mutations
  const addTypeMutation = useMutation({
    mutationFn: (data: { name: string }) =>
      apiRequest("POST", "/api/settings/material-types", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/settings/material-types"] });
      toast({ title: "Material type added successfully" });
      setIsTypeDialogOpen(false);
      setTypeForm({ name: "" });
    },
    onError: (error: Error) => {
      toast({ title: "Error adding type", description: error.message, variant: "destructive" });
    },
  });

  const updateTypeMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<MaterialType> }) =>
      apiRequest("PATCH", `/api/settings/material-types/${id}`, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/settings/material-types"] });
      toast({ title: "Material type updated successfully" });
      setIsTypeDialogOpen(false);
      setEditingType(null);
      setTypeForm({ name: "" });
    },
    onError: (error: Error) => {
      toast({ title: "Error updating type", description: error.message, variant: "destructive" });
    },
  });

  const deleteTypeMutation = useMutation({
    mutationFn: (id: string) =>
      apiRequest("DELETE", `/api/settings/material-types/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/settings/material-types"] });
      toast({ title: "Material type deleted successfully" });
    },
    onError: (error: Error) => {
      toast({ title: "Error deleting type", description: error.message, variant: "destructive" });
    },
  });

  // Referrers mutations
  const addReferrerMutation = useMutation({
    mutationFn: (data: { name: string; value: string }) =>
      apiRequest("POST", "/api/settings/referrers", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/settings/referrers"] });
      toast({ title: "Referrer added successfully" });
      setIsReferrerDialogOpen(false);
      setReferrerForm({ name: "", value: "" });
    },
    onError: (error: Error) => {
      toast({ title: "Error adding referrer", description: error.message, variant: "destructive" });
    },
  });

  const updateReferrerMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<Referrer> }) =>
      apiRequest("PATCH", `/api/settings/referrers/${id}`, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/settings/referrers"] });
      toast({ title: "Referrer updated successfully" });
      setIsReferrerDialogOpen(false);
      setEditingReferrer(null);
      setReferrerForm({ name: "", value: "" });
    },
    onError: (error: Error) => {
      toast({ title: "Error updating referrer", description: error.message, variant: "destructive" });
    },
  });

  const deleteReferrerMutation = useMutation({
    mutationFn: (id: string) =>
      apiRequest("DELETE", `/api/settings/referrers/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/settings/referrers"] });
      toast({ title: "Referrer deleted successfully" });
    },
    onError: (error: Error) => {
      toast({ title: "Error deleting referrer", description: error.message, variant: "destructive" });
    },
  });

  const handleCurrencyUpdate = () => {
    updateCurrency(tempCurrency, tempCurrencySymbol);
    setIsCurrencyDialogOpen(false);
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
      updateUnitMutation.mutate({ id: editingUnit.id, data: unitForm });
    } else {
      addUnitMutation.mutate(unitForm);
    }
  };

  const handleDeleteUnit = (id: string) => {
    if (confirm("Are you sure you want to delete this unit of measure?")) {
      deleteUnitMutation.mutate(id);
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
      updateTypeMutation.mutate({ id: editingType.id, data: typeForm });
    } else {
      addTypeMutation.mutate(typeForm);
    }
  };

  const handleDeleteType = (id: string) => {
    if (confirm("Are you sure you want to delete this material type?")) {
      deleteTypeMutation.mutate(id);
    }
  };

  const handleAddReferrer = () => {
    setEditingReferrer(null);
    setReferrerForm({ name: "", value: "" });
    setIsReferrerDialogOpen(true);
  };

  const handleEditReferrer = (referrer: Referrer) => {
    setEditingReferrer(referrer);
    setReferrerForm({ name: referrer.name, value: referrer.value });
    setIsReferrerDialogOpen(true);
  };

  const handleSaveReferrer = () => {
    if (editingReferrer) {
      updateReferrerMutation.mutate({ id: editingReferrer.id, data: referrerForm });
    } else {
      addReferrerMutation.mutate(referrerForm);
    }
  };

  const handleDeleteReferrer = (id: string) => {
    if (confirm("Are you sure you want to delete this referrer?")) {
      deleteReferrerMutation.mutate(id);
    }
  };

  if (isLoadingUnits || isLoadingTypes || isLoadingReferrers) {
    return (
      <div className="container mx-auto px-6 py-8">
        <div className="text-center py-12 text-muted-foreground">
          Loading settings...
        </div>
      </div>
    );
  }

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
          <div className="flex items-center gap-2">
            <Image className="h-5 w-5 text-muted-foreground" />
            <CardTitle>Recipe Image Settings</CardTitle>
          </div>
          <CardDescription>Configure how recipe images appear on cards</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <Label htmlFor="image-size">Image Size on Recipe Cards</Label>
            <Select value={recipeImageSize} onValueChange={updateRecipeImageSize}>
              <SelectTrigger id="image-size" className="w-[200px]" data-testid="select-recipe-image-size">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="small">Small</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="large">Large</SelectItem>
              </SelectContent>
            </Select>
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

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5 text-muted-foreground" />
              <div>
                <CardTitle>Referrer Sources</CardTitle>
                <CardDescription>Manage customer referrer sources for orders</CardDescription>
              </div>
            </div>
            <Button onClick={handleAddReferrer} data-testid="button-add-referrer">
              <Plus className="h-4 w-4 mr-2" />
              Add Referrer
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Display Name</TableHead>
                <TableHead>Value</TableHead>
                <TableHead className="w-24">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {referrers.map((referrer) => (
                <TableRow key={referrer.id} data-testid={`referrer-row-${referrer.id}`}>
                  <TableCell className="font-medium">{referrer.name}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{referrer.value}</Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleEditReferrer(referrer)}
                        data-testid={`button-edit-referrer-${referrer.id}`}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDeleteReferrer(referrer.id)}
                        data-testid={`button-delete-referrer-${referrer.id}`}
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

      <Dialog open={isReferrerDialogOpen} onOpenChange={setIsReferrerDialogOpen}>
        <DialogContent data-testid="dialog-referrer">
          <DialogHeader>
            <DialogTitle>{editingReferrer ? "Edit Referrer Source" : "Add Referrer Source"}</DialogTitle>
            <DialogDescription>
              {editingReferrer ? "Update the referrer source details" : "Create a new referrer source"}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="referrer-name">Display Name</Label>
              <Input
                id="referrer-name"
                value={referrerForm.name}
                onChange={(e) => setReferrerForm({ ...referrerForm, name: e.target.value })}
                placeholder="e.g., Website, Facebook, Instagram"
                data-testid="input-referrer-name"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="referrer-value">Value</Label>
              <Input
                id="referrer-value"
                value={referrerForm.value}
                onChange={(e) => setReferrerForm({ ...referrerForm, value: e.target.value })}
                placeholder="e.g., site, facebook, instagram"
                data-testid="input-referrer-value"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsReferrerDialogOpen(false)} data-testid="button-cancel-referrer">
              Cancel
            </Button>
            <Button onClick={handleSaveReferrer} disabled={!referrerForm.name || !referrerForm.value} data-testid="button-save-referrer">
              {editingReferrer ? "Update Referrer" : "Add Referrer"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
