import {
  AppBar,
  Box,
  Button,
  Container,
  Toolbar,
  Typography,
  Menu,
  MenuItem,
} from "@mui/material";
import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { SesionContext } from "../context/SesionContext";

export default function UsuarioNav() {
  const navigate = useNavigate();
  const { sesion } = useContext(SesionContext);

  const [anchorEl, setAnchorEl] = useState(null);
  const [anchorElUser, setAnchorElUser] = useState(null); // para menú de crear usuario

  // Menús según rol
  const menuAdmin = [
    { nombre: "Administracion", url: "/administrador" },
    { nombre: "Usuarios", url: "/usuarios" },
    { nombre: "Estudiante", url: "/estudiante" },
    { nombre: "Tutor", url: "/tutor" },
    { nombre: "Gerente", url: "/gerente" },
    { nombre: "Institucion", url: "/institucion" },
    { nombre: "Tutoria", url: "/tutoria" },
    { nombre: "Tema", url: "/tema" },
    { nombre: "Paralelo", url: "/paralelo" },
    { nombre: "Pregunta", url: "/pregunta" },
    { nombre: "Opcion", url: "/opcion" },
    { nombre: "Inscripcion", url: "/inscripcion" },
  ];

  const menuGerente = [
    { nombre: "Institucion", url: "/institucion" },
    { nombre: "Tutoria", url: "/tutoria" },
    { nombre: "Paralelo", url: "/paralelo" },
    { nombre: "Pregunta", url: "/pregunta" },
    { nombre: "Opcion", url: "/opcion" },
  ];

  const menuTutor = [
    { nombre: "Tutor", url: "/tutor" },
    { nombre: "Paralelo", url: "/paralelo" },
    { nombre: "Pregunta", url: "/pregunta" },
    { nombre: "Opcion", url: "/opcion" },
  ];

  // Opciones de crear usuario (solo administrador)
  const crearUsuarioMenu = [
    { nombre: "Administrador", url: "/usuarios/new/Administrador" },
    { nombre: "Gerente", url: "/usuarios/new/Gerente" },
    { nombre: "Tutor", url: "/usuarios/new/Tutor" },
    { nombre: "Estudiante", url: "/usuarios/new/Estudiante" },
  ];

  const getMenuByRol = () => {
    if (!sesion) return [];
    switch (sesion.rol) {
      case "administrador":
        return menuAdmin;
      case "gerente":
        return menuGerente;
      case "tutor":
        return menuTutor;
      default:
        return [];
    }
  };

  const opciones = getMenuByRol();

  // Manejo del menú principal
  const handleClick = (event) => setAnchorEl(event.currentTarget);
  const handleClose = () => setAnchorEl(null);
  const handleSelect = (url) => {
    navigate(url);
    handleClose();
  };

  // Manejo del menú "Crear Usuario"
  const handleClickUser = (event) => setAnchorElUser(event.currentTarget);
  const handleCloseUser = () => setAnchorElUser(null);
  const handleSelectUser = (url) => {
    navigate(url);
    handleCloseUser();
  };

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static" color="transparent">
        <Container>
          <Toolbar>
            <Typography variant="h6" sx={{ flexGrow: 1 }}>
              <Link to="/" style={{ textDecoration: "none", color: "#eee" }}>
                Saber Click
              </Link>
            </Typography>

            {/* Botón CREAR NUEVO */}
            {opciones.length > 0 && (
              <>
                <Button
                  variant="contained"
                  color="primary"
                  onClick={handleClick}
                  sx={{ mr: 2 }}
                >
                  CREAR NUEVO...
                </Button>

                <Menu
                  anchorEl={anchorEl}
                  open={Boolean(anchorEl)}
                  onClose={handleClose}
                  anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
                  transformOrigin={{ vertical: "top", horizontal: "left" }}
                >
                  {opciones.map((item) => (
                    <MenuItem
                      key={item.nombre}
                      onClick={() => handleSelect(item.url)}
                    >
                      {item.nombre}
                    </MenuItem>
                  ))}
                </Menu>
              </>
            )}

            {/* Botón Crear Usuario (solo para administrador) */}
            {sesion?.rol === "administrador" && (
              <>
                <Button
                  variant="contained"
                  color="secondary"
                  onClick={handleClickUser}
                >
                  CREAR USUARIO
                </Button>

                <Menu
                  anchorEl={anchorElUser}
                  open={Boolean(anchorElUser)}
                  onClose={handleCloseUser}
                  anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
                  transformOrigin={{ vertical: "top", horizontal: "left" }}
                >
                  {crearUsuarioMenu.map((item) => (
                    <MenuItem
                      key={item.nombre}
                      onClick={() => handleSelectUser(item.url)}
                    >
                      {item.nombre}
                    </MenuItem>
                  ))}
                </Menu>
              </>
            )}
          </Toolbar>
        </Container>
      </AppBar>
    </Box>
  );
}
