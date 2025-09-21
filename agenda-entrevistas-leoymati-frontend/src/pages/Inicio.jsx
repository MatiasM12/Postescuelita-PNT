import React, { useEffect, useState } from "react";
import * as entrevistaService from "../js/services/entrevistaService";
import ItemEntrevista from "../components/ItemEntrevista";
import { List, Button, Box, Typography, Snackbar, Alert } from "@mui/material";
import MenuNavegacion from "../components/MenuNavegacion";
import ModalEntrevista from "../components/ModalEntrevista";

export default function Inicio() {
  const [listaEntrevistas, setListaEntrevistas] = useState([]);
  const [openModal, setOpenModal] = useState(false);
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
  }, []);

  const handleOpenModal = () => setOpenModal(true);
  const handleCloseModal = () => setOpenModal(false);

  return (
    <>
      <MenuNavegacion onGuardar={cargarEntrevistas} />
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
            Próximas entrevistas
          </Typography>
          <Button
            variant="contained"
            onClick={handleOpenModal}
            sx={{
              backgroundColor: "#1976d2",
              padding: { xs: "0.4rem 0.5rem", sm: "0.6rem 1.2rem" },
              fontSize: { xs: "0.75rem", sm: "0.9rem" },
              borderRadius: "8px",
              textTransform: "none",
              boxShadow: "0 2px 6px rgba(0, 0, 0, 0.1)",
              "&:hover": {
                backgroundColor: "#1565c0",
              },
            }}
          >
            Agregar Entrevista
          </Button>
        </Box>

        <List className="ae-lista-entrevistas">
          {listaEntrevistas
            .filter((e) => !e.fueRealizada && e.fechaPactada >= new Date())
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
      <ModalEntrevista
        open={openModal}
        onClose={handleCloseModal}
        onSubmit={() => {
          handleCloseModal();
          cargarEntrevistas();
        }}
      />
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
