import { useEffect } from "react";
import { IGenericSocket } from "../types/socketType";
import { useZGlobalVar } from "../stores/useZGlobalVar";

interface IVmMetricSocketPayload {
  idVM: number;
  metric: {
    timestamp: string;
    cpu: number;
    memory: number;
  };
}

interface UseVmMetricsSocketProps {
  socket: IGenericSocket | null;
  onMetric: (data: IVmMetricSocketPayload) => void;
}

export const useVmMetricsSocket = ({
  socket,
  onMetric,
}: UseVmMetricsSocketProps) => {
  const { currentIdVM } = useZGlobalVar();

  useEffect(() => {
    if (!socket || !socket.connected || !currentIdVM) return;

    // 🔔 subscribe na VM atual
    socket.emit("vm:metrics:subscribe", {
      idVM: currentIdVM,
    });

    socket.on("vm:metrics:update", onMetric);

    return () => {
      socket.emit("vm:metrics:unsubscribe", {
        idVM: currentIdVM,
      });

      socket.off("vm:metrics:update", onMetric);
    };
  }, [socket, currentIdVM]);
};
