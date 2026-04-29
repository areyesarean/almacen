import type { UpWarehouse, Warehouse } from "../types";

const API_URL = "http://127.0.0.1:8000/api/warehouses/";

export async function getWarehouses(): Promise<Warehouse[]> {
  const response = await fetch(API_URL);
  return response.json();
}

export async function createWarehouse(data: UpWarehouse): Promise<Warehouse> {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return response.json();
}

export async function updateWarehouse(id: number, data: Warehouse): Promise<Warehouse> {
  const response = await fetch(`${API_URL}${id}/`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return response.json();
}

export async function deleteWarehouse(id: number): Promise<void> {
  await fetch(`${API_URL}${id}/`, { method: "DELETE" });
}