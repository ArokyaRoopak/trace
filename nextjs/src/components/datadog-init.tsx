"use client";

import { datadogRum } from "@datadog/browser-rum";
import { reactPlugin } from "@datadog/browser-rum-react";

datadogRum.init({
  applicationId: "ApplicationID",
  clientToken: "clientToken",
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

export default function DatadogInit() {
  return null;
}
