import http from "node:http";
import { greet } from "./greet.js";
const port = Number(process.env.PORT ?? 3000);
http.createServer((req, res) => {
  res.setHeader("content-type", "text/html; charset=utf-8");
  res.end(`<!doctype html><html><head><title>F6 QA</title></head><body><h1>${greet("QA")}</h1></body></html>`);
}).listen(port, () => console.log(`listening on ${port}`));
