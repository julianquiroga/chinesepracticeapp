# Activar las cuentas (Firebase, plan Spark, gratis)

No agregues tarjeta ni cambies al plan Blaze: en Spark no se puede cobrar nada.

1. En https://console.firebase.google.com crea un proyecto (Google Analytics no hace falta).
2. **Authentication** → Comenzar → habilita **Correo electrónico/contraseña** (sin "vínculo de correo").
3. **Firestore Database** → Crear base de datos → modo de producción. En **Reglas**, pega `firestore.rules` y publica.
4. **Configuración del proyecto** → Tus apps → Web (`</>`), sin Hosting. Copia `apiKey` y `projectId` en `firebase-config.js`.

La app guarda en Firebase el correo, el progreso, las preferencias y la racha de cada usuario.
Para borrar a alguien: elimina el usuario en Authentication y su documento en `users/`.
