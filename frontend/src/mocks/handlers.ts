import { http, HttpResponse } from "msw";

export const handlers = [
  http.get("/api/questions", ({ params }) => {
    console.log("Fetching questions for survey:", params);
    return HttpResponse.json([
      {
        id: "q1",
        type: "radiobutton",
        question: "¿Cuál es tu lenguaje favorito?",
        options: ["JavaScript", "Python", "TypeScript"],
      },
      {
        id: "q2",
        type: "text",
        question: "¿Por qué elegiste esa opción?",
      },
    ]);
  }),

  http.post("/api/submit", async ({ request }) => {
    const data = await request.json();
    console.log("Respuestas enviadas:", data);
    return HttpResponse.json({ message: "Enviado con éxito" });
  }),
];
