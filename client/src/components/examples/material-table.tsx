import { MaterialTable } from "../material-table";

const mockMaterials = [
  {
    id: "1",
    name: "Cotton Fabric",
    type: "Fabric",
    color: "Navy Blue",
    quantity: 5,
    unit: "yards",
  },
  {
    id: "2",
    name: "Polyester Thread",
    type: "Thread",
    color: "White",
    quantity: 10,
    unit: "spools",
  },
  {
    id: "3",
    name: "Invisible Zipper",
    type: "Notions",
    color: "Black",
    quantity: 3,
    unit: "pieces",
  },
];

export default function MaterialTableExample() {
  return (
    <div className="p-6">
      <MaterialTable
        materials={mockMaterials}
        onEdit={(id) => console.log("Edit material:", id)}
        onDelete={(id) => console.log("Delete material:", id)}
      />
    </div>
  );
}
