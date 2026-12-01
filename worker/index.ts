// Entry point: the Next.js app built by OpenNext, plus the AiBudget Durable Object.
// @ts-ignore `.open-next/worker.js` is generated at build time
import { default as handler } from "../.open-next/worker.js";

export { AiBudget } from "./ai-budget";

export default {
  fetch: handler.fetch,
};
