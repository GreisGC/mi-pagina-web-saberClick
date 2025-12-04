// src/components/Navbar.jsx

import { AppBar, Toolbar, Button, Box, Container } from "@mui/material";
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo1.png";
import ModalLogin from "./modals/modal-login/ModalLogin";
import { useContext, useEffect } from "react";
import { SesionContext } from "../context/SesionContext";
import MenuSesion from "./MenuSesion";

const Navbar = () => {
    const { sesion } = useContext(SesionContext);
    const navigate = useNavigate();

    useEffect(() => {
        console.log(sesion);
    }, [sesion]);

    const handleRegisterClick = () => {
        navigate('/usuarios/new/Usuario'); 
    };

    // 💡 FUNCIÓN HELPER PARA OBTENER LA RUTA CORRECTA (MODIFICADA)
    const getPath = (pageName) => {
        const normalizedName = pageName.toLowerCase().replace(" ", "-");
        
        switch (normalizedName) {
            case "inicio":
                return "/";
            case "quiénes-somos":
                // Ruta específica para Quiénes Somos
                return "/quienesomos";
            case "qué-hacemos": // 💡 NUEVO CASO AGREGADO
                // Ruta específica para Qué Hacemos
                return "/queHacemos"; 
            default:
                // Mantiene el comportamiento por defecto para otras páginas (e.g., /instituciones)
                return `/${normalizedName}`;
        }
    };

    return (
        <AppBar
            position="static"
            elevation={0}
            sx={{ bgcolor: "white", color: "text.primary", py: 1 }}
        >
            <Container maxWidth="xl">
                <Toolbar disableGutters>
                    {/* LOGO (SIN CAMBIOS) */}
                    <Box
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            flexGrow: 1,
                        }}
                    >
                        <Box
                            component="a"
                            href="/"
                            sx={{
                                display: { xs: "none", md: "flex" },
                                alignItems: "center",
                                mr: 2,
                                textDecoration: "none",
                            }}
                        >
                            <Box
                                component="img"
                                src={logo}
                                alt="Logo Saber Click"
                                sx={{
                                    height: 50, 
                                    width: "auto",
                                }}
                            />
                        </Box>
                    </Box>

                    {/* LINKS CENTRALES (CORREGIDOS) */}
                    <Box
                        sx={{
                            flexGrow: 1,
                            display: { xs: "none", md: "flex" },
                            gap: 3,
                        }}
                    >
                        {[
                            "Inicio",
                            "Quiénes somos", 
                            "Qué hacemos", // El texto del botón
                            "Instituciones",
                        ].map((page) => (
                            <Button
                                key={page}
                                // Llama a la función getPath que ahora incluye /queHacemos
                                onClick={() => navigate(getPath(page))}
                                sx={{
                                    my: 2,
                                    color: "#555",
                                    display: "block",
                                    textTransform: "none",
                                    fontWeight: 500,
                                }}
                            >
                                {page}
                            </Button>
                        ))}
                    </Box>

                    {/* BOTONES DERECHA (SIN CAMBIOS) */}
                    <Box sx={{ flexGrow: 0, display: "flex", gap: 2 }}>
                        
                        {!sesion && <ModalLogin />}
                        {sesion && <MenuSesion/>}
                        
                        {!sesion && (
                            <Button
                                variant="contained"
                                onClick={handleRegisterClick} 
                                sx={{
                                    bgcolor: "#5e3b97",
                                    textTransform: "none",
                                    borderRadius: "8px",
                                    "&:hover": { bgcolor: "#4a2e7c" },
                                }}
                            >
                                Registrarse
                            </Button>
                        )}
                    </Box>
                </Toolbar>
            </Container>
        </AppBar>
    );
};

export default Navbar;