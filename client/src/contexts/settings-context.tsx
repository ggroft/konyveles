import { createContext, useContext, useState, ReactNode } from "react";

export interface UnitOfMeasure {
  id: string;
  name: string;
  abbreviation: string;
}

export interface MaterialType {
  id: string;
  name: string;
}

export interface Referrer {
  id: string;
  name: string;
  value: string;
}

interface SettingsContextType {
  currency: string;
  currencySymbol: string;
  unitsOfMeasure: UnitOfMeasure[];
  materialTypes: MaterialType[];
  referrers: Referrer[];
  recipeImageSize: "small" | "medium" | "large";
  updateCurrency: (currency: string, symbol: string) => void;
  updateRecipeImageSize: (size: "small" | "medium" | "large") => void;
  addUnitOfMeasure: (unit: Omit<UnitOfMeasure, "id">) => void;
  updateUnitOfMeasure: (id: string, unit: Omit<UnitOfMeasure, "id">) => void;
  deleteUnitOfMeasure: (id: string) => void;
  addMaterialType: (type: Omit<MaterialType, "id">) => void;
  updateMaterialType: (id: string, type: Omit<MaterialType, "id">) => void;
  deleteMaterialType: (id: string) => void;
  addReferrer: (referrer: Omit<Referrer, "id">) => void;
  updateReferrer: (id: string, referrer: Omit<Referrer, "id">) => void;
  deleteReferrer: (id: string) => void;
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

const initialUnitsOfMeasure: UnitOfMeasure[] = [
  { id: "1", name: "Meter", abbreviation: "m" },
  { id: "2", name: "Square Meter", abbreviation: "m²" },
  { id: "3", name: "Piece", abbreviation: "pc" },
  { id: "4", name: "Yard", abbreviation: "yd" },
  { id: "5", name: "Kilogram", abbreviation: "kg" },
];

const initialMaterialTypes: MaterialType[] = [
  { id: "1", name: "Fabric" },
  { id: "2", name: "Thread" },
  { id: "3", name: "Notions" },
  { id: "4", name: "Interfacing" },
  { id: "5", name: "Elastic" },
];

const initialReferrers: Referrer[] = [
  { id: "1", name: "Website", value: "site" },
  { id: "2", name: "Messenger", value: "messenger" },
  { id: "3", name: "Facebook", value: "facebook" },
  { id: "4", name: "Instagram", value: "instagram" },
  { id: "5", name: "Referral", value: "referral" },
  { id: "6", name: "Other", value: "other" },
];

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrency] = useState("USD");
  const [currencySymbol, setCurrencySymbol] = useState("$");
  const [unitsOfMeasure, setUnitsOfMeasure] = useState<UnitOfMeasure[]>(initialUnitsOfMeasure);
  const [materialTypes, setMaterialTypes] = useState<MaterialType[]>(initialMaterialTypes);
  const [referrers, setReferrers] = useState<Referrer[]>(initialReferrers);
  const [recipeImageSize, setRecipeImageSize] = useState<"small" | "medium" | "large">("medium");

  const updateCurrency = (newCurrency: string, symbol: string) => {
    setCurrency(newCurrency);
    setCurrencySymbol(symbol);
  };

  const updateRecipeImageSize = (size: "small" | "medium" | "large") => {
    setRecipeImageSize(size);
  };

  const addUnitOfMeasure = (unit: Omit<UnitOfMeasure, "id">) => {
    const newUnit = {
      id: Date.now().toString(),
      ...unit,
    };
    setUnitsOfMeasure([...unitsOfMeasure, newUnit]);
  };

  const updateUnitOfMeasure = (id: string, unit: Omit<UnitOfMeasure, "id">) => {
    setUnitsOfMeasure(
      unitsOfMeasure.map((u) => (u.id === id ? { id, ...unit } : u))
    );
  };

  const deleteUnitOfMeasure = (id: string) => {
    setUnitsOfMeasure(unitsOfMeasure.filter((u) => u.id !== id));
  };

  const addMaterialType = (type: Omit<MaterialType, "id">) => {
    const newType = {
      id: Date.now().toString(),
      ...type,
    };
    setMaterialTypes([...materialTypes, newType]);
  };

  const updateMaterialType = (id: string, type: Omit<MaterialType, "id">) => {
    setMaterialTypes(
      materialTypes.map((t) => (t.id === id ? { id, ...type } : t))
    );
  };

  const deleteMaterialType = (id: string) => {
    setMaterialTypes(materialTypes.filter((t) => t.id !== id));
  };

  const addReferrer = (referrer: Omit<Referrer, "id">) => {
    const newReferrer = {
      id: Date.now().toString(),
      ...referrer,
    };
    setReferrers([...referrers, newReferrer]);
  };

  const updateReferrer = (id: string, referrer: Omit<Referrer, "id">) => {
    setReferrers(
      referrers.map((r) => (r.id === id ? { id, ...referrer } : r))
    );
  };

  const deleteReferrer = (id: string) => {
    setReferrers(referrers.filter((r) => r.id !== id));
  };

  return (
    <SettingsContext.Provider
      value={{
        currency,
        currencySymbol,
        unitsOfMeasure,
        materialTypes,
        referrers,
        recipeImageSize,
        updateCurrency,
        updateRecipeImageSize,
        addUnitOfMeasure,
        updateUnitOfMeasure,
        deleteUnitOfMeasure,
        addMaterialType,
        updateMaterialType,
        deleteMaterialType,
        addReferrer,
        updateReferrer,
        deleteReferrer,
      }}
    >
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const context = useContext(SettingsContext);
  if (context === undefined) {
    throw new Error("useSettings must be used within a SettingsProvider");
  }
  return context;
}
