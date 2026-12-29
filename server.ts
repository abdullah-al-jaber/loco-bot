import https from "node:https";
import path from "node:path";
import fs from "node:fs";
import os from "node:os";

import express from "express";
import cors from "cors";

import undici from "undici";
undici.setGlobalDispatcher(new undici.Agent().compose(undici.interceptors.cache()));

const app = express();
app.use(cors());

const config = {
    hostname: "0.0.0.0",
    port: 6969,
};
const server_options: https.ServerOptions = {
    cert: fs.readFileSync(path.join(process.cwd(), "certificate/fullchain.pem")),
    key: fs.readFileSync(path.join(process.cwd(), "certificate/private.pem")),
};

app.get("/manifest.json", async (request, response) => {
    response.json({ text: "We Are Working !" });
});

const local_ip =
    Object.values(os.networkInterfaces())
        .flat()
        .find((iface) => iface?.family === "IPv4" && !iface.internal)?.address ?? "127.0.0.1";

https.createServer(server_options, app).listen(config.port, config.hostname, () => {
    console.log(`[LocoBot] https://app-${local_ip.replaceAll(".", "-")}.anyip.dev:${config.port}/manifest.json`);
});
