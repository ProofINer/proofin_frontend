export interface Contract {
  id: number;
  title: string;
  desc: string;
  address: string;
  date: string;
  tenantWallet: string;
  landlordWallet: string;
  details: string;
  status: 'In Progress' | 'Confirmed';
  images: any[];
}
