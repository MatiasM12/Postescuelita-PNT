import React, { useEffect, useState } from "react";
import { Box, List, Typography, Snackbar, Alert } from "@mui/material";
import * as entrevistaService from "../js/services/entrevistaService";
import ItemEntrevista from "../components/ItemEntrevista";
import MenuNavegacion from "../components/MenuNavegacion";

export default function Historial() {
  const [listaEntrevistas, setListaEntrevistas] = useState([]);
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

  const cargarEntrevistas = async () => {
    try {
      const data = await entrevistaService.buscarTodas();
      const entrevistasConFecha = data.map((e) => ({
        ...e,
        fechaPactada: new Date(e.fechaPactada),
      }));
      setListaEntrevistas(entrevistasConFecha);
    } catch (error) {
      console.error("Error cargando entrevistas", error);
    }
  };

  const eliminarEntrevista = async (idEntrevista) => {
    try {
      await entrevistaService.eliminar(idEntrevista);
      await cargarEntrevistas();
      mostrarSnackbar("✅ Entrevista eliminada correctamente", "success");
    } catch (error) {
      console.error("Error eliminando entrevista", error);
      mostrarSnackbar("❌ Error al eliminar la entrevista", "error");
    }
  };

  useEffect(() => {
    cargarEntrevistas();
  }, []); // [] = se ejecuta solo al montar el componente

  return (
    <>
      <MenuNavegacion
        onGuardar={() => {
          cargarEntrevistas();
        }}
      />
      <main className="ae-pagina">
        <Box className="ae-encabezado">
          <Typography
            variant="h5"
            sx={{
              fontSize: { xs: "1.1rem", sm: "1.7rem" },
              fontWeight: "700",
              margin: 0,
            }}
          >
            Historial
          </Typography>
        </Box>
        <List className="ae-lista-entrevistas">
          {listaEntrevistas
            .filter((e) => e.fechaPactada <= new Date())
            .sort((a, b) => a.fechaPactada - b.fechaPactada)
            .map((entrevista, index) => (
              <ItemEntrevista
                key={index}
                fechaPactada={entrevista.fechaPactada.toLocaleString("es-AR", {
                  day: "2-digit",
                  month: "2-digit",
                  year: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                })}
                nombreEntrevistado={entrevista.nombreEntrevistado.toString()}
                resumen={entrevista.resumen}
                fueRealizada={entrevista.fueRealizada}
                onDelete={() => eliminarEntrevista(entrevista.id)}
              />
            ))}
        </List>
      </main>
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
