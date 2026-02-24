import { app } from "./app";
import { env } from "./config/env";

app.listen(env.APP_PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`Server started on port ${env.APP_PORT}`);
});
