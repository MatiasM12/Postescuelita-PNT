import * as React from "react";
import AppBar from "@mui/material/AppBar";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Menu from "@mui/material/Menu";
import MenuIcon from "@mui/icons-material/Menu";
import Container from "@mui/material/Container";
import Button from "@mui/material/Button";
import MenuItem from "@mui/material/MenuItem";
import { useNavigate } from "react-router-dom";

const paginas = [
  { texto: "Próximas Entrevistas", link: "/" },
  { texto: "Historial", link: "/historial" },
];

export default function MenuNavegacion() {
  const navigate = useNavigate();
  const [anchorElNav, setAnchorElNav] = React.useState(null);

  const handleOpenNavMenu = (event) => {
    setAnchorElNav(event.currentTarget);
  };
  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };

  return (
    <AppBar
      position="static"
      sx={{
        backgroundColor: "#ffffff",
        color: "#333",
        boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
      }}
    >
      <Container maxWidth="lg">
        <Toolbar disableGutters>
          <CalendarMonthIcon
            sx={{
              display: { xs: "none", md: "flex" },
              mr: 1,
              color: "#1976d2",
            }}
          />
          <Typography
            variant="h6"
            noWrap
            component="a"
            sx={{
              mr: 3,
              display: { xs: "none", md: "flex" },
              fontFamily: "Open Sans, sans-serif",
              fontWeight: 700,
              color: "inherit",
              textDecoration: "none",
              letterSpacing: ".05rem",
            }}
          >
            Agenda
          </Typography>

          <Box sx={{ flexGrow: 1, display: { xs: "flex", md: "none" } }}>
            <IconButton
              size="large"
              aria-label="menu"
              aria-controls="menu-appbar"
              aria-haspopup="true"
              onClick={handleOpenNavMenu}
              color="inherit"
            >
              <MenuIcon />
            </IconButton>
            <Menu
              id="menu-appbar"
              anchorEl={anchorElNav}
              anchorOrigin={{
                vertical: "bottom",
                horizontal: "left",
              }}
              keepMounted
              transformOrigin={{
                vertical: "top",
                horizontal: "left",
              }}
              open={Boolean(anchorElNav)}
              onClose={handleCloseNavMenu}
              sx={{ display: { xs: "block", md: "none" } }}
            >
              {paginas.map((pagina) => (
                <MenuItem
                  key={pagina.texto}
                  onClick={() => {
                    navigate(pagina.link);
                    handleCloseNavMenu();
                  }}
                  sx={{ color: "inherit" }}
                >
                  <Typography sx={{ textAlign: "center", fontWeight: 600 }}>
                    {pagina.texto}
                  </Typography>
                </MenuItem>
              ))}
            </Menu>
          </Box>

          <CalendarMonthIcon
            sx={{
              display: { xs: "flex", md: "none" },
              mr: 1,
              color: "#1976d2",
            }}
          />
          <Typography
            variant="h5"
            noWrap
            component="a"
            sx={{
              mr: 2,
              display: { xs: "flex", md: "none" },
              flexGrow: 1,
              fontFamily: "Open Sans, sans-serif",
              fontWeight: 700,
              color: "inherit",
              textDecoration: "none",
              letterSpacing: ".05rem",
            }}
          >
            Agenda
          </Typography>

          <Box
            sx={{
              flexGrow: 1,
              display: { xs: "none", md: "flex" },
              gap: "1.5rem",
            }}
          >
            {paginas.map((pagina) => (
              <Button
                key={pagina.texto}
                onClick={() => {
                  navigate(pagina.link);
                  handleCloseNavMenu();
                }}
                sx={{
                  my: 2,
                  color: "inherit",
                  display: "block",
                  fontWeight: 600,
                  textTransform: "none",
                  "&:hover": { color: "#1976d2" },
                }}
              >
                {pagina.texto}
              </Button>
            ))}
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}
