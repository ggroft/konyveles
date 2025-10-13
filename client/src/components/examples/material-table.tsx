import { MaterialTable } from "../material-table";

const mockMaterials = [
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
