# Agenda de Entrevistas 📆

Una aplicación para gestionar entrevistas de manera sencilla, organizada y visualmente clara. Permite **agendar, visualizar y eliminar entrevistas**, con validaciones, feedback al usuario y un diseño adaptativo para móviles.

---

## 💻 Tech Stack

### Backend
- **Spring Boot** con arquitectura **en tres capas**.
- Base de datos **MySQL**.
- API REST para comunicación con el frontend.

### Frontend
- **React** con **Vite**.
- **Material-UI (MUI)** para componentes y diseño responsivo.
- Manejo de fechas con **Dayjs**.

---


## 📱 Mockups

### Pantalla principal
![Pantalla principal](./mockups/pantalla-principal.png)

### Modal para agregar entrevista
![Confirmación eliminar](./mockups/confirmacion-eliminar.png)

### Confirmación de eliminación
![Pantalla principal](./mockups/pantalla-historial.png)

---

## ⚙️ Funcionalidades principales

### 1. Ver entrevistas
- Listado de **próximas entrevistas** y **historial**.
- Cada ítem muestra:
  - Ícono de estado (✅ realizada / ⏰ pendiente)
  - Fecha y hora
  - Nombre del entrevistado
  - Resumen (con botón *Ver más* si es largo)
  - Botón de eliminar

### 2. Agregar entrevistas
- Modal con validaciones:
  - Nombre: solo letras, 2-100 caracteres.
  - Fecha: no puede ser anterior a la actual.
  - Resumen: opcional, hasta 400 caracteres.
- Feedback al usuario mediante **snackbar**.

### 3. Eliminar entrevistas
- Modal de confirmación.
- Feedback de éxito/error mediante **snackbar**.

### 4. Diseño adaptativo
- La app se ve correctamente en dispositivos móviles.
- Botones y tipografía adaptados a distintos tamaños de pantalla.

---

