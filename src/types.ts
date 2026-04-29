//Aqui defines como se ve un Warehouse eso le ayuda a typescript a darte autocompletado
export interface Warehouse {
  id: number
  code: string;
  name: string;
}

//Esto toma un Warehouse y le quita el id ya que al crear aun no lo tienes
export type UpWarehouse =  Omit<Warehouse, "id">