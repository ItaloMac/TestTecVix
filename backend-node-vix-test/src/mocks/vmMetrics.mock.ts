import { IVMMetrics } from "../types/Interfaces/IVMMetrics";

export const generateVMMetricsHistory = (points: number = 20): IVMMetrics[] => {
  const history: IVMMetrics[] = [];
  const now = new Date();

  for (let i = points - 1; i >= 0; i--) {
    history.push({
      timestamp: new Date(now.getTime() - i * 60_000),
      cpu: Math.floor(Math.random() * 70 + 10),
      memory: Math.floor(Math.random() * 60 + 20),
    });
  }
  return history;
};
