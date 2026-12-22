export interface Division {
  id: number;
  name: string;
  en_name: string;
}

export interface District {
  id: number;
  division_id: number;
  name: string;
  en_name: string;
}

export interface Area {
  id: number;
  district_id: number;
  name: string;
  en_name: string;
}
