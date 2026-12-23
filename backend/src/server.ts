import { createApp } from "./app";
import { env } from "./config/env";

const app = createApp();

app.listen(env.PORT, () => {
  console.info(`International Gaudiya Sangha API listening on port ${env.PORT}`);
});
