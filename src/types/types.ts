export type RowData = {
  id: string;
  number: number;
  type: React.ReactNode;
  installation_date: string;
  is_automatic: string;
  initial_values: React.ReactNode;
  address: string;
  description: string;
};

export interface Column {
  key: keyof RowData;
  label: string;
  width?: string;
  render?: (value: React.ReactNode, row: RowData) => React.ReactNode;
}

export interface TableProps {
  className?: string;
  maxHeight?: string;
}
