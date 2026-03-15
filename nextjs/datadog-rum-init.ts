import { datadogRum } from "@datadog/browser-rum";
import { reactPlugin } from "@datadog/browser-rum-react";

datadogRum.init({
  applicationId: "f57365be-f593-4dea-a6ac-f3ab9382b07d",
  clientToken: "pube82557c2be8247617fe6a2b10304ab2f",
  site: "us5.datadoghq.com",
  service: "<SERVICE-NAME>",
  env: "<ENV-NAME>",
  version: "<VERSION-NUMBER>",
  sessionSampleRate: 100,
  sessionReplaySampleRate: 20,
  trackResources: true,
  trackUserInteractions: true,
  trackLongTasks: true,
  plugins: [reactPlugin({ router: false })],
  allowedTracingUrls: [
    {
      match: "http://localhost:8080",
      propagatorTypes: ["datadog", "tracecontext"],
    },
  ],
});
