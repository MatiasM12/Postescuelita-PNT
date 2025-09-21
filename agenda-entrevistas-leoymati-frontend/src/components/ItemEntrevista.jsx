import * as React from "react";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";
import ListItemAvatar from "@mui/material/ListItemAvatar";
import Avatar from "@mui/material/Avatar";
import AccessTimeFilledIcon from "@mui/icons-material/AccessTimeFilled";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import {
  Button,
  IconButton,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";

export default function ItemEntrevista({
  fechaPactada,
  nombreEntrevistado,
  resumen,
  fueRealizada,
  onDelete,
}) {
  const [expandido, setExpandido] = React.useState(false);
  const [openConfirm, setOpenConfirm] = React.useState(false);

  const limite = 50;
  const textoRecortado =
    resumen.length > limite ? resumen.slice(0, limite) + "..." : resumen;

  const handleOpenConfirm = () => {
    setOpenConfirm(true);
  };

  const handleCloseConfirm = () => {
    setOpenConfirm(false);
  };

  const handleConfirmDelete = () => {
    onDelete(); // llama la función que te pasó el padre
    setOpenConfirm(false);
  };

  return (
    <>
      <ListItem
        className="ae-item-entrevistas"
        secondaryAction={
          <IconButton aria-label="eliminar" onClick={handleOpenConfirm}>
            <DeleteIcon sx={{ color: "error.main" }} />
          </IconButton>
        }
      >
        <ListItemAvatar>
          <Avatar
            className={`${
              fueRealizada ? "ae-item-avatar-realizado" : "ae-item-avatar"
            }`}
          >
            {!fueRealizada ? <AccessTimeFilledIcon /> : <CheckCircleIcon />}
          </Avatar>
        </ListItemAvatar>
        <div className="ae-text-contenedor">
          <div className="ae-item-primary">
            <p>{fechaPactada}</p>
            <p>{nombreEntrevistado}</p>
          </div>
          <div className="ae-item-secondary">
            <p>{expandido ? resumen : textoRecortado}</p>
            {resumen.length > limite && (
              <Button onClick={() => setExpandido(!expandido)}>
                {expandido ? "Ver menos" : "Ver más"}
              </Button>
            )}
          </div>
        </div>

        <ListItemText />
      </ListItem>

      <Dialog open={openConfirm} onClose={handleCloseConfirm}>
        <DialogTitle>Confirmar eliminación</DialogTitle>
        <DialogContent>
          <DialogContentText>
            ¿Estás seguro que querés eliminar la entrevista de{" "}
            <b>{nombreEntrevistado}</b>?
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseConfirm} color="inherit">
            Cancelar
          </Button>
          <Button
            onClick={handleConfirmDelete}
            color="error"
            variant="contained"
          >
            Eliminar
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
