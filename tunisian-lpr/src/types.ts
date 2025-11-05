export interface Vehicle {
  id?: string;
  license_plate: string;
  owner_name: string;
  owner_phone: string;
  vehicle_make: string;
  vehicle_model: string;
  vehicle_year: number;
  vehicle_color: string;
  registration_date: string;
  status: string;
  plate_type: string;
  region: string;
  created_at?: string;
}
