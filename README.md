# Encuestas Modernas 2025

Esta aplicación es una plataforma moderna para la gestión y realización de encuestas, diseñada con una arquitectura frontend-backend desacoplada. Permite crear, responder y administrar encuestas con distintos tipos de preguntas, validaciones y persistencia de respuestas.

## Características principales
- Frontend en React + TypeScript, con Vite para desarrollo rápido.
- Backend en Node.js + Express, funcionando como proxy y capa de integración.
- Soporte para preguntas abiertas, de opción múltiple, única, booleanas y de rating.
- Validación de preguntas obligatorias antes de enviar respuestas.
- Persistencia de respuestas en localStorage usando Zustand.
- Mocking de API con MSW para desarrollo y pruebas sin backend real.
- UI moderna con Material UI.
- Modularización de componentes para fácil mantenimiento y escalabilidad.

## Estructura del proyecto
- `/frontend`: Todo el código de la interfaz de usuario y lógica de cliente.
- `/backend`: Proxy y lógica de integración con APIs reales o simuladas.
- `/public`: Archivos estáticos y service worker para MSW.

## Etapa actual
La app está en etapa de **inicio de pruebas**: ya se puede responder encuestas, validar preguntas obligatorias y simular el envío de respuestas. Se están preparando pruebas automáticas y mocks avanzados.

## Instalación y ejecución
1. Instala dependencias con `yarn install` en cada carpeta (`frontend` y `backend`).
2. Ejecuta el frontend con `yarn dev` y el backend con `node index.js`.
3. Accede a la app en tu navegador y comienza a probar las encuestas.

## Contribución
Puedes crear nuevas ramas para cada etapa de desarrollo, agregar nuevas preguntas, tipos de input o mejorar la integración con APIs reales.

---

Desarrollado por Anavas09 y colaboradores. Proyecto para pruebas y exploración de arquitecturas modernas de encuestas.
