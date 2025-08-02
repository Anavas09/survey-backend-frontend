import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { http, HttpResponse } from "msw";
import { setupWorker } from "msw/browser";

const worker = setupWorker(
  http.get("/resource", () => HttpResponse.json({ id: "abc-123" }))
);
//import { worker } from "./mocks/browser";

async function enableMocking() {
  /*if (process.env.NODE_ENV !== "development") {
    return;
  }*/

  //const { worker } = await import("./mocks/browser");

  // `worker.start()` returns a Promise that resolves
  // once the Service Worker is up and ready to intercept requests.
  return worker.start();
}

enableMocking()
  .then(() => {
    console.log("Mocking enabled");

    createRoot(document.getElementById("root")!).render(
      <StrictMode>
        <App />
      </StrictMode>
    );
  })
  .catch((error) => {
    console.error("Error enabling mocking:", error);
  });
