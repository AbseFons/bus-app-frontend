export interface Bus {
  id: number;
  busNumber: string;
  plate: string;
  createdAt: string;
  features: string;
  active: boolean;
  brandName: string;
}

export interface BusPageResponse {
  content: Bus[];
  totalPages: number;
  totalElements: number;
  size: number;
  number: number;
}