import { useEffect, useRef } from "react";
import { io, Socket } from "socket.io-client";
import { useAuth } from "./useAuth";

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL;

export const useSocket = (): Socket | null => {
    const socketRef = useRef<Socket | null>(null);
    const { getAuth } = useAuth();

  useEffect(() => {
    const connectSocket = async () => {
      const auth = await getAuth();
      if (!auth?.Authorization) return;


      // evita reconectar se já existir
      if (socketRef.current?.connected) return;

      socketRef.current = io(SOCKET_URL, {
        auth: {
          token: auth.Authorization,
        },
        transports: ["websocket"],
      });
    };

    connectSocket();

    return () => {
        socketRef.current?.disconnect();
        socketRef.current = null;
      };
    }, []);
  
    return socketRef.current;
  };