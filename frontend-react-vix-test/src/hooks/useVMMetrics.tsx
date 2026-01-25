import { useEffect, useState } from "react";
import { IFormatData } from "../types/socketType";
import { useVmMetricsHttp } from "./useVMMetricsHttp";
import { useVmMetricsSocket } from "./useVMMetricsSocket";
import { useSocket } from "./useSocket";

const MAX_POINTS = 20;

export const useVmMetrics = () => {
  const socket = useSocket();

  const {
    cpuData: initialCpuData,
    memoryData: initialMemoryData,
    isLoading,
  } = useVmMetricsHttp();

  const [cpuData, setCpuData] = useState<IFormatData[]>([]);
  const [memoryData, setMemoryData] = useState<IFormatData[]>([]);

  // Snapshot inicial via HTTP
  useEffect(() => {
    if (!isLoading) {
      setCpuData(initialCpuData);
      setMemoryData(initialMemoryData);
    }
  }, [initialCpuData, initialMemoryData, isLoading]);

  // Realtime via socket
  useVmMetricsSocket({
    socket,
    onMetric: (data) => {
      const time = new Date(
        data.metric.timestamp
      ).toLocaleTimeString();

      setCpuData((prev) => [
        ...prev.slice(-MAX_POINTS + 1),
        { time, value: data.metric.cpu },
      ]);

      setMemoryData((prev) => [
        ...prev.slice(-MAX_POINTS + 1),
        { time, value: data.metric.memory },
      ]);
    },
  });

  return {
    cpuData,
    memoryData,
    isLoading,
  };
};
