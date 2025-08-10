export interface YearValue {
  year: number;
  value: number;
}

export interface Indicator {
  unit: string;
  description: string;
  data: YearValue[];
}

export type Indicators = Record<string, Indicator>;
