export type ProgressDocument = {
  totalSaved: number;
  goal: number;
  lastUpdated: string;
  message: string;
};

export type CruiseProgress = ProgressDocument & {
  percentage: number;
};
