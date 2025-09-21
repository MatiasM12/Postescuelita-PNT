import {
  Modal,
  Box,
  Button,
  TextField,
  Typography,
  Snackbar,
  Alert,
} from "@mui/material";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { DateTimePicker } from "@mui/x-date-pickers/DateTimePicker";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";
import { useState } from "react";
import * as entrevistaService from "../js/services/entrevistaService";

export default function ModalEntrevista({ open, onClose, onSubmit }) {
  const [nombre, setNombre] = useState("");
  const [resumen, setResumen] = useState("");
  const [fechaPactada, setFechaPactada] = useState(dayjs());

  const [errors, setErrors] = useState({});
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success", // "success" | "error"
  });

  const mostrarSnackbar = (message, severity = "success") => {
    setSnackbar({ open: true, message, severity });
  };

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  const validar = () => {
    const newErrors = {};

    // Validación nombre
    if (!nombre || nombre.trim().length < 3) {
      newErrors.nombre = "El nombre debe tener al menos 3 caracteres";
    } else if (nombre.length > 100) {
      newErrors.nombre = "El nombre no puede superar los 100 caracteres";
    } else if (/\d/.test(nombre)) {
      newErrors.nombre = "El nombre no puede contener números";
    }

    // Validación fecha
    if (!fechaPactada || fechaPactada.isBefore(dayjs())) {
      newErrors.fechaPactada = "La fecha pactada no puede ser en el pasado";
    }

    // Validación resumen
    if (resumen.length > 400) {
      newErrors.resumen = "El resumen no puede superar los 400 caracteres";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validar()) return;

    try {
      // Para que no sume horas de mas
      const fechaLocal = fechaPactada.format("YYYY-MM-DDTHH:mm:ss");

      const entrevistaGuardada = await entrevistaService.guardar(
        nombre,
        fechaLocal,
        resumen
      );
      onSubmit(entrevistaGuardada);
      mostrarSnackbar("✅ Entrevista guardada correctamente", "success");
    } catch (error) {
      console.error("Error al guardar:", error);
      mostrarSnackbar("❌ Error al guardar la entrevista", "error");
    }

    // reset form
    setNombre("");
    setResumen("");
    setFechaPactada(dayjs());

    onClose();
  };

  return (
    <>
      <Modal open={open} onClose={onClose}>
        <Box
          sx={{
            position: "absolute",
            top: "40%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: { xs: "80%", md: 400 },
            maxHeight: "90vh",
            overflowY: "auto",
            bgcolor: "background.paper",
            borderRadius: 2,
            boxShadow: 24,
            p: 3,
          }}
        >
          <Typography variant="h6" mb={2}>
            Nueva Entrevista
          </Typography>

          <Box
            component="form"
            onSubmit={handleSubmit}
            sx={{ display: "flex", flexDirection: "column", gap: 2 }}
          >
            <TextField
              label="Nombre del entrevistado"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              error={!!errors.nombre}
              helperText={errors.nombre}
              required
            />

            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <DateTimePicker
                label="Fecha pactada"
                value={fechaPactada}
                onChange={(newValue) => setFechaPactada(newValue)}
                format="DD/MM/YYYY HH:mm"
                slotProps={{
                  textField: {
                    required: true,
                    fullWidth: true,
                    error: !!errors.fechaPactada,
                    helperText: errors.fechaPactada,
                  },
                }}
              />
            </LocalizationProvider>

            <TextField
              label="Descripción"
              value={resumen}
              onChange={(e) => setResumen(e.target.value)}
              multiline
              rows={3}
              error={!!errors.resumen}
              helperText={errors.resumen}
            />

            <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 1 }}>
              <Button variant="outlined" onClick={onClose}>
                Cancelar
              </Button>
              <Button variant="contained" type="submit">
                Guardar
              </Button>
            </Box>
          </Box>
        </Box>
      </Modal>

      {/* Snackbar para éxito/error */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity={snackbar.severity}
          variant="filled"
          sx={{ width: "100%" }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </>
  );
}
