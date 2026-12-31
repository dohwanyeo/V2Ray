import { bindings, defineConfig, triggers } from "cf/config";

export default defineConfig({
	worker: {
		name: "v2ray-now",
		compatibilityDate: "2026-12-15",
		entrypoint: "worker/index.mjs",
		assets: {
			htmlHandling: "auto-trailing-slash",
			notFoundHandling: "404-page",
			runWorkerFirst: true,
		},
		triggers: [
			triggers.fetch({
				pattern: "v2ray.now/*",
				zone: "v2ray.now",
			}),
			triggers.fetch({
				pattern: "www.v2ray.now/*",
				zone: "v2ray.now",
			}),
		],
		env: {
			ASSETS: bindings.assets(),
		},
	},
});
