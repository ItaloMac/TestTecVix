import { useEffect, useState } from "react";
import { api } from "../services/api";
import { useAuth } from "./useAuth";
import { useZGlobalVar } from "../stores/useZGlobalVar";
import { IFormatData } from "../types/socketType";

interface IVmMetric {
  timestamp: string;
  cpu: number;
  memory: number;
}

interface IVmMetricsResponse {
  idVM: number;
  vmName: string;
  metrics: IVmMetric[];
}

export const useVmMetrics = () => {
  const [cpuData, setCpuData] = useState<IFormatData[]>([]);
  const [memoryData, setMemoryData] = useState<IFormatData[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const { currentIdVM } = useZGlobalVar();
  const { getAuth } = useAuth();

  const fetchMetrics = async () => {
    if (!currentIdVM) return;

    setIsLoading(true);
    const auth = await getAuth();

    const response = await api.get<IVmMetricsResponse>({
      url: `/vm/${currentIdVM}/metrics`,
      auth,
    });

    setIsLoading(false);

    if (response.error || !response.data) {
      setCpuData([]);
      setMemoryData([]);
      return;
    }

    const { metrics } = response.data;

    setCpuData(
      metrics.map((item) => ({
        time: new Date(item.timestamp).toLocaleTimeString(),
        value: item.cpu,
      })),
    );

    setMemoryData(
      metrics.map((item) => ({
        time: new Date(item.timestamp).toLocaleTimeString(),
        value: item.memory,
      })),
    );
  };

  useEffect(() => {
    fetchMetrics();
  }, [currentIdVM]);

  return { cpuData, memoryData, isLoading };
};
