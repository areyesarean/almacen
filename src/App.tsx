import WarehouseForm from "./components/warehouseForm";
import WarehouseList from "./components/WarehouseList";
import type { Warehouse } from "./types";

function App() {
  const handleCreated = (wh: Warehouse) => {
    console.log("Creado:", wh);
  };

  return (
    <div>
      <h1>Gestión de Warehouses</h1>
      <WarehouseForm onCreated={handleCreated} />
      <WarehouseList />
    </div>
  );
}

export default App;