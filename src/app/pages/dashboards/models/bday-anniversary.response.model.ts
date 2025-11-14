class StoreData {
  birthday: string; 
  anniversary: string; 
  engagement: string; 
  createdON: string | null; 
  customerName: string; 
  customerEmail: string; 
  storeName: string; 
  address: string; 
  storeCode: string; 
  customerPhone: number; 
}
export class BdayAnniveryResponseDetails {
  storeCodeName: string;
  records: StoreData[];
}
