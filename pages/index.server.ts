import { defineHandler } from "void";
import { env } from "void/env";

import type { InferProps } from "void";

export type Props = InferProps<typeof loader>;

// Runs on the server for every request to `/` and passes the result to the page as props.
export const loader = defineHandler(() => {
  return { greeting: env.GREETING };
});
