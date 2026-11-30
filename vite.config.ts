import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    // In dev, send /graphql to the local gateway. In AWS, CloudFront does this job.
    proxy: { "/graphql": "http://localhost:4000" },
  },
});
