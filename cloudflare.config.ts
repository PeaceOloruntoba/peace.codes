import { bindings, defineConfig, defineWorker } from "cf/config";

export default defineConfig({
  worker: defineWorker({
    name: "peacecodes",
    entrypoint: "vinext/server/fetch-handler",
    compatibilityDate: "2026-12-04",
    assets: {
      notFoundHandling: "none",
    },
    env: {
      ASSETS: bindings.assets(),
    },
  }),
});
