import http from "http";
import { Server } from "socket.io";
import { verifyToken } from "../utils/jwt";

let io: Server;

const socketSetup = (server: http.Server) => {
  io = new Server(server, {
    cors: {
      origin: "*",
      methods: ["GET", "POST"],
    },
  });

  io.on("connection", async (socket) => {
    try {
      const { token } = socket.handshake.auth;

      if (token) {
        try {
          const decoded = verifyToken(token.replace("Bearer ", ""));
          socket.data.userId = decoded.sub;
          socket.data.role = decoded.role;
          socket.data.idBrandMaster = decoded.idBrandMaster;

          socket.join(`user:${decoded.sub}`);
          if (decoded.idBrandMaster) {
            socket.join(`brand:${decoded.idBrandMaster}`);
          }

          socket.emit("authenticated", {
            userId: decoded.sub,
            role: decoded.role,
          });
        } catch (error) {
          console.error("Token inválido:", error);
          socket.emit("error", { message: "Invalid token" });
          socket.disconnect();
          return;
        }
      } else {
        console.warn("Conexão sem token - modo anônimo");
      }

      socket.on("vm:request-status", async (data) => {
        // buscar do banco e enviar de volta
        socket.emit("vm:status-response", {
          idVM: data.idVM,
          status: "RUNNING",
        });
      });

      socket.on("vm:metrics:subscribe", ({ idVM }) => {
        socket.join(`vm:${idVM}`);
      });
      socket.on("vm:metrics:unsubscribe", ({ idVM }) => {
        socket.leave(`vm:${idVM}`);
      });

      socket.on("disconnect", async (reason) => {
        console.log("Socket desconectado:", reason);
      });

      socket.on("error", (error) => {
        console.error("Erro no socket:", error);
      });
    } catch (error) {
      console.error("Erro no setup do socket:", error);
      socket.emit("error", { message: "Connection setup failed" });
      socket.disconnect();
    }
  });

  console.log("🔌 Socket.IO server inicializado");
};

const getIO = () => {
  if (!io) {
    throw new Error("Socket.io is not initialized!");
  }
  return io;
};

export { socketSetup, getIO };
