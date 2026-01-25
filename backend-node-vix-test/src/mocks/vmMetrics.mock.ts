import { IVMMetrics } from "../types/Interfaces/IVMMetrics";

/**
 * Gera UMA métrica pontual (ideal para Socket / tempo real)
 */
export const generateVMMetricsPoint = (): IVMMetrics => {
  return {
    timestamp: new Date(),
    cpu: Math.floor(Math.random() * 70 + 10),
    memory: Math.floor(Math.random() * 60 + 20),
  };
};

/**
 * Gera histórico de métricas (ideal para REST / load inicial)
 */
export const generateVMMetricsHistory = (
  points: number = 20,
  intervalMs: number = 60_000,
): IVMMetrics[] => {
  const history: IVMMetrics[] = [];
  const now = Date.now();

  for (let i = points - 1; i >= 0; i--) {
    history.push({
      timestamp: new Date(now - i * intervalMs),
      cpu: Math.floor(Math.random() * 70 + 10),
      memory: Math.floor(Math.random() * 60 + 20),
    });
  }

  return history;
};
