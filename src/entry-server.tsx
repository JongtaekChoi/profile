import { PassThrough } from "node:stream";
import { renderToPipeableStream } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import App from "./App";
import { getAllPosts } from "./blog/posts";

export const posts = getAllPosts().map(({ slug, meta }) => ({ slug, meta }));

export function render(path: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    const output = new PassThrough();
    output.on("data", chunk => chunks.push(Buffer.from(chunk)));
    output.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
    output.on("error", reject);
    const stream = renderToPipeableStream(
      <StaticRouter basename={import.meta.env.BASE_URL} location={import.meta.env.BASE_URL + path.replace(/^\//, "")}><App /></StaticRouter>,
      {
        onAllReady() { stream.pipe(output); },
        onShellError(error) { reject(error); },
        onError(error) { reject(error); },
      }
    );
  });
}
