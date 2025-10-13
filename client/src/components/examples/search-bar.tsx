import { useState } from "react";
import { SearchBar } from "../search-bar";

export default function SearchBarExample() {
  const [search, setSearch] = useState("");

  return (
    <div className="p-6">
      <SearchBar
        value={search}
        onChange={setSearch}
        placeholder="Search recipes..."
      />
      <p className="mt-4 text-sm text-muted-foreground">Current search: {search || "(empty)"}</p>
    </div>
  );
}
