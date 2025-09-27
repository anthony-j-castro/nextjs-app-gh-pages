import { expose } from "comlink";

const server = {
  handleRequest: async () => {
    console.log("server: hi!");

    return "hello";
  },
  handleSync: () => {
    return "hi!";
  },
};

export type ServerWorker = typeof server;

expose(server);
