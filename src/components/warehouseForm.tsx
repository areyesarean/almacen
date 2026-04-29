import { useState } from "react";
import { createWarehouse } from "../services/api";
import type { UpWarehouse, Warehouse } from "../types";

interface Props {
  onCreated: (warehouse: Warehouse) => void;
}

export default function WarehouseForm({ onCreated }: Props) {
  const [formData, setFormData] = useState<UpWarehouse>({
    code: "",
    name: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.SubmitEvent) => {
    e.preventDefault();
    
    const newWarehouse = await createWarehouse(formData);
    onCreated(newWarehouse);
    setFormData({ code: "", name: "" });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="code" placeholder="Código" value={formData.code} onChange={handleChange} />
      <input name="name" placeholder="Nombre" value={formData.name} onChange={handleChange} />
      <button type="submit">Guardar</button>
    </form>
  );
}

