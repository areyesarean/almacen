import { useEffect, useState } from "react";
import { getWarehouses, deleteWarehouse } from "../services/api";
import type { Warehouse } from "../types";

/**
 * 
 * Esta lista ahora mismo no se entera cuando se crea un nuevo item, necesitamos elevar el estado al padre para poder actualizarla
 */

export default function WarehouseList() {
  const [warehouses, setWarehouses] = useState<Warehouse[]>([]);

  useEffect(() => {
    getWarehouses().then(setWarehouses);
  }, []);

  const handleDelete = async (id?: number) => {
    if (!id) return;
    await deleteWarehouse(id);
    setWarehouses(warehouses.filter((wh) => wh.id !== id));
  };

  return (
    <div>
      <h2>Lista de Warehouses</h2>
      <ul>
        {warehouses.map((wh) => (
          <li key={wh.id}>
            {wh.code} - {wh.name}
            <button onClick={() => handleDelete(wh.id)}>Eliminar</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
