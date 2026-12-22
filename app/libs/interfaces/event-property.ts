export interface EventPropertyInput {
  id: string;
  label: string;
  input_type: string;
  meta?: object;
  is_required: boolean;
}

export interface EventProperty {
  label: string;
  input_type: string;
  meta?: object;
  is_required: boolean;
}
