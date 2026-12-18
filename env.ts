import { defineEnv, string } from "void/env";

// Environment variables. Read them on the server with `import { env } from "void/env"`.
// Local values go in `.env`; production secrets are set with `void secret put <NAME>`.
export default defineEnv({
  GREETING: string().default("Hello from Cloudflare Workers!"),
});
