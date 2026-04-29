//Aqui defines como se ve un Warehouse eso le ayuda a typescript a darte autocompletado
export interface Warehouse {
  id: number
  code: string;
  name: string;
}

export type UpWarehouse =  Omit<Warehouse, "id">