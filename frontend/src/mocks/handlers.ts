import { http, HttpResponse } from "msw";
import surveys from "./data";

export const handlers = [
  http.get("/api/surveys", () => {
    console.log("Actuals surveys: ");
    return HttpResponse.json(surveys, { status: 200 });
  }),

  http.post("/api/submit", async ({ request }) => {
    const data = await request.json();
    console.log("Respuestas enviadas:", data);
    return HttpResponse.json({ message: "Enviado con éxito" }, { status: 200 });
  }),
];
