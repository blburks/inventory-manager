export interface ObjectData {
  [key: string]: any;
}

export interface InventoryObject {
  id?: string;
  name: string;
  data: ObjectData | null;
}
