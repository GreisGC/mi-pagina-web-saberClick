import {
  AppBar,
  Box,
  Button,
  Container,
  Toolbar,
  Typography,
  Menu,
  MenuItem,
  IconButton, // Importa IconButton
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu"; // Importa un icono de menú
import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { SesionContext } from "../context/SesionContext";

export default function UsuarioNav() {
  const navigate = useNavigate();
  const { sesion } = useContext(SesionContext);

  // Estados para los menús de escritorio (Desktop)
  const [anchorEl, setAnchorEl] = useState(null); // Menú CREAR NUEVO
  const [anchorElUser, setAnchorElUser] = useState(null); // Menú CREAR USUARIO

  // Estado para el menú responsivo (Mobile)
  const [anchorElNav, setAnchorElNav] = useState(null);

  // Menús según rol (manteniendo tu lógica)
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

  // --- Manejo del menú principal (Desktop) ---
  const handleClick = (event) => setAnchorEl(event.currentTarget);
  const handleClose = () => setAnchorEl(null);
  const handleSelect = (url) => {
    navigate(url);
    handleClose();
  };

  // --- Manejo del menú "Crear Usuario" (Desktop) ---
  const handleClickUser = (event) => setAnchorElUser(event.currentTarget);
  const handleCloseUser = () => setAnchorElUser(null);
  const handleSelectUser = (url) => {
    navigate(url);
    handleCloseUser();
  };

  // --- Manejo del menú responsivo (Mobile) ---
  const handleOpenNavMenu = (event) => setAnchorElNav(event.currentTarget);
  const handleCloseNavMenu = () => setAnchorElNav(null);

  // Función unificada de manejo de selección para el menú móvil
  const handleMobileSelect = (type, url) => {
    navigate(url);
    handleCloseNavMenu();
    // Si necesitas hacer algo más específico basado en el tipo, lo haces aquí
  };

  // Combina todas las opciones de menú en una sola lista para el menú móvil
  const mobileOptions = [
    ...(opciones.length > 0
      ? [{ nombre: "CREAR NUEVO...", type: "new", submenu: opciones }]
      : []),
    ...(sesion?.rol === "administrador"
      ? [
          {
            nombre: "CREAR USUARIO",
            type: "user",
            submenu: crearUsuarioMenu,
          },
        ]
      : []),
  ].flatMap((group) => [
    { nombre: group.nombre, type: "header" }, // Encabezado opcional
    ...group.submenu.map((item) => ({
      nombre: ` > ${item.nombre}`,
      url: item.url,
      type: "item",
    })),
  ]);

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static" color="transparent">
        <Container>
          <Toolbar disableGutters>
            {/* Logo o Título */}
            <Typography variant="h6" noWrap sx={{ flexGrow: 1 }}>
              <Link to="/" style={{ textDecoration: "none", color: "#eee" }}>
                **Saber Click**
              </Link>
            </Typography>

            {/* --- Menú Mobile (Icono) --- */}
            <Box sx={{ display: { xs: "flex", md: "none" } }}>
              <IconButton
                size="large"
                aria-label="account of current user"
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
                sx={{
                  display: { xs: "block", md: "none" },
                }}
              >
                {/* Renderizar opciones móviles combinadas */}
                {mobileOptions.map((item, index) =>
                  item.type === "header" ? (
                    <MenuItem key={index} disabled>
                      <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>
                        {item.nombre}
                      </Typography>
                    </MenuItem>
                  ) : (
                    <MenuItem
                      key={index}
                      onClick={() => handleMobileSelect(item.type, item.url)}
                    >
                      {item.nombre}
                    </MenuItem>
                  )
                )}
              </Menu>
            </Box>

            {/* --- Menús Desktop (Botones) --- */}
            <Box sx={{ display: { xs: "none", md: "flex" } }}>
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
            </Box>
          </Toolbar>
        </Container>
      </AppBar>
    </Box>
  );
}
