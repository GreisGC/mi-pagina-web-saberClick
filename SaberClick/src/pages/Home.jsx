import { useState, useEffect, useContext } from "react";
import {
    Box,
    Container,
    Typography,
    Button,
    Grid,
    Card,
    CardContent,
    CardActions,
} from "@mui/material";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";
import ModalLogin from "../components/modals/modal-login/ModalLogin";
import { SesionContext } from "../context/SesionContext";

// IMPORTA TUS IMÁGENES
import bgImage from "../assets/pensador.jpeg"; 
import bgImage2 from "../assets/pensador_2.jpeg"; 
import bgImage3 from "../assets/pensador_3.jpeg"; 
import logo1 from "../assets/logo1.png"; 

import defaultCardImage from "../assets/pensador_2.jpeg"; 

const API_URL = "http://localhost:4000"; 
const PRIMARY_BLUE = "#1976d2"; // Color principal para títulos y botones

const Home = () => {
    // --- FUNCIONALIDAD (NO TOCADA) ---
    const [institutions, setInstitutions] = useState([]);
    const { sesion, setInstitucionI } = useContext(SesionContext);
    const navigate = useNavigate();
    
    const [scrollY, setScrollY] = useState(0);
    
    useEffect(() => {
        const handleScroll = () => {
            setScrollY(window.scrollY);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // === Obtener instituciones del backend ===
    useEffect(() => {
        const fetchInstitutions = async () => {
            try {
                
                const response = await fetch(`${API_URL}/institucion`); 
                if (!response.ok) {
                    throw new Error('Error al cargar las instituciones');
                }
                const data = await response.json();
                setInstitutions(data);
            } catch (error) {
                console.error("Fallo la carga de instituciones:", error);
            }
        };

        fetchInstitutions();
    }, []);
   
    // --- CÁLCULOS DE ESTILO DE SCROLL (NO TOCADOS) ---
    const centerScale = Math.max(0.40, 1 - scrollY * 0.0020);
    const sideOpacity = Math.min(1, (1 - centerScale) * 1.8);
    const sideTranslateX = Math.max(0, (1 - centerScale) * 100); 
    const borderRadiusValue = scrollY > 50 ? "24px" : "0px";

    return (
        <Box
            sx={{
                bgcolor: PRIMARY_BLUE, 
                color: "#333",
                minHeight: "100vh",
                width: "100%",
                overflowX: "hidden",
                position: "relative"
            }}
        >
            
            {/* Navbar (Asumimos que es responsiva) */}
            <Box sx={{ position: "absolute", top: 0, left: 0, width: "100%", zIndex: 100 }}>
                <Navbar />
            </Box>

            {/* SECCIÓN HERO (IMÁGENES CON EFECTO DE SCROLL) */}
            <Box
                sx={{
                    position: "relative",
                    width: "100%",
                    // Ajustamos la altura para móvil
                    height: { xs: "80vh", md: "100vh" }, 
                    overflow: "hidden",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center", 
                }}
            >
                
                {/* LOGO DECORATIVO */}
                <Box
                    component="img"
                    src={logo1}
                    alt="Logo Decorativo"
                    sx={{
                        position: "absolute",
                        top: { xs: 80, md: 100 }, 
                        right: { xs: 20, md: 60 }, 
                        width: { xs: 80, md: 120 }, 
                        height: 'auto',
                        zIndex: 10, 
                        opacity: Math.max(0.3, 1 - scrollY * 0.005), 
                        transition: 'opacity 0.2s ease-out',
                        // Ocultar en pantallas muy pequeñas si distrae
                        display: { xs: 'none', sm: 'block' } 
                    }}
                />
                
                {/* IMÁGENES LATERALES (OCULTAS EN MÓVIL) */}
                {[bgImage2, bgImage3].map((imgSrc, index) => (
                    <Box
                        key={index}
                        sx={{
                            position: "absolute",
                            // Ocultar las imágenes laterales en pantallas pequeñas
                            display: { xs: 'none', md: 'block' },
                            [index === 0 ? "left" : "right"]: "2%",
                            width: "28%",
                            height: "60vh",
                            backgroundImage: `url(${imgSrc})`,
                            backgroundSize: "cover",
                            backgroundPosition: "center",
                            borderRadius: "16px",
                            zIndex: 1,
                            opacity: sideOpacity,
                            transform: `translateX(${index === 0 ? '-' : ''}${50 - sideTranslateX}px)`,
                            transition: "all 0.1s linear",
                        }}
                    />
                ))}

                {/* IMAGEN CENTRAL (Hero) */}
                <Box
                    sx={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        width: "100%",
                        height: "100%",
                        zIndex: 5,
                        backgroundImage: `url(${bgImage})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                        transform: `scale(${centerScale})`, 
                        borderRadius: borderRadiusValue,
                        transition: "transform 0.1s linear, border-radius 0.3s ease",
                        boxShadow: scrollY > 50 ? "0 20px 50px rgba(0,0,0,0.8)" : "none",
                    }}
                >
                   
                    <Box sx={{ position: "absolute", width: "100%", height: "100%", bgcolor: "rgba(0,0,0,0.4)" }} />
                </Box>

                {/* TEXTO Y BOTONES SOBRE LA IMAGEN */}
                <Container 
                    maxWidth="xl" 
                    sx={{ 
                        position: "absolute", 
                        top: 0,
                        left: 0,
                        width: "100%",
                        height: "100%",
                        zIndex: 10,
                        display: "flex",
                        // Ajuste para centrar en móvil y mantener a la derecha en escritorio
                        alignItems: { xs: "flex-end", md: "center" }, 
                        justifyContent: { xs: "center", md: "flex-end" }, 
                        pointerEvents: "none",
                        pr: { xs: 2, md: 10 },
                        pb: { xs: 5, md: 0 } // Padding inferior para móvil
                    }}
                >
                    <Grid container justifyContent="flex-end">
                        
                        {/* Contenedor del texto/botones */}
                        <Grid item xs={12} md={5} lg={4} sx={{ pointerEvents: "auto" }}> 
                            
                            <Box 
                                sx={{ 
                                    p: { xs: 3, md: 5 }, 
                                    textAlign: { xs: "center", md: "left" }, // Centrar texto en móvil
                                    color: "#fff",
                                    // Mejor contraste en móvil
                                    backgroundColor: { xs: "rgba(0,0,0,0.4)", md: "rgba(0,0,0,0.0)" }, 
                                    borderRadius: { xs: '12px', md: '0' },
                                    backdropFilter: "blur(2px)", 
                                    opacity: Math.max(0, 1 - scrollY * 0.008), 
                                    transition: 'opacity 0.1s'
                                }}
                            >
                                <Typography
                                    variant="h3"
                                    fontWeight="bold"
                                    sx={{ 
                                        color: "#fff", 
                                        mb: 2,
                                        fontSize: { xs: "2rem", sm: "2.5rem", md: "3rem" } // Tamaño responsivo
                                    }}
                                >
                                    Empieza tu tutoría
                                </Typography>

                                <Typography
                                    variant="body1"
                                    sx={{ 
                                        color: "#f0f0f0", 
                                        mb: 4, 
                                        fontSize: { xs: "1rem", sm: "1.2rem", md: "1.8rem" }, // Tamaño responsivo
                                        lineHeight: 1.2
                                    }}
                                >
                                   Despeja tus dudas al instante. <br />
                                   Con Saber Click, el conocimiento de los <br />grandes pensadores está a un click de tu éxito.
                                </Typography>

                                {!sesion && (
                                    <Box 
                                        sx={{ 
                                            display: "flex", 
                                            // Stack vertical en móvil, fila en escritorio
                                            flexDirection: { xs: "column", sm: "row" }, 
                                            gap: 2,
                                            justifyContent: 'space-between',
                                            alignItems: 'center' // Centrar botones si están en columna
                                        }}
                                    >
                                        
                                        <Button
                                            variant="contained"
                                            size="large"
                                            fullWidth={true} // Full width en móvil
                                            sx={{
                                                flexGrow: 1, 
                                                bgcolor: "#5e3b97", 
                                                color: "#fff",
                                                borderRadius: "8px",
                                                textTransform: "none",
                                                fontSize: "1rem",
                                                fontWeight: "bold",
                                                py: 1.5,
                                                "&:hover": {
                                                    bgcolor: "#4a2c7a"
                                                }
                                            }}
                                        >
                                            Registrarse
                                        </Button>

                                       
                                        <Box 
                                            sx={{ 
                                                width: { xs: "100%", sm: "50%" }, // Ajustar ancho de ModalLogin
                                                flexGrow: 1 
                                            }}
                                        >
                                            <div style={{ width: "100%" }}>
                                                <ModalLogin />
                                            </div>
                                        </Box>
                                    </Box>
                                )}
                            </Box>
                        </Grid>
                    </Grid>
                </Container>
            </Box>

           

            {/* SECCIÓN INSTITUCIONES */}
            <Box
                sx={{
                    bgcolor: "#ffffff", 
                    pt: { xs: 6, md: 8 }, // Padding superior responsivo
                    pb: { xs: 8, md: 10 }, // Padding inferior responsivo
                    // Ajustar el radio de borde superior
                    borderTopLeftRadius: { xs: "30px", md: "60px" },
                    borderTopRightRadius: { xs: "30px", md: "60px" },
                    position: "relative",
                    zIndex: 20, 
                    // Reducir margen negativo en móvil
                    mt: { xs: -2, sm: -5, md: -10 }, 
                }}
            >
                <Container maxWidth="lg" sx={{ 
                    position: "relative", 
                    zIndex: 20, 
                    mt: { xs: 2, md: 4 }
                }}>
                    
                    {/* TÍTULOS */}
                    <Typography
                        variant="h6" // Ligeramente más pequeño en móvil
                        component="h2"
                        align="center"
                        fontWeight="bold"
                        color={PRIMARY_BLUE} 
                        sx={{ mb: 1, letterSpacing: '2px', textTransform: 'uppercase' }}
                    >
                        Saber Click
                    </Typography>

                    <Typography
                        variant="h4" // Ligeramente más pequeño en móvil
                        component="h2"
                        align="center"
                        fontWeight="extrabold"
                        color="#333"
                        sx={{ mb: { xs: 4, md: 6 }, fontSize: { xs: "2rem", md: "3rem" } }} 
                    >
                        Nuestras Instituciones Afiliadas
                    </Typography>
                </Container>

                <Container maxWidth="lg">
                    
                    <Grid 
                        container 
                        spacing={{ xs: 2, md: 4 }} // Espaciado entre tarjetas responsivo
                        justifyContent="center" 
                        alignItems="stretch"
                    >
                        {/* ITERACIÓN CON DATOS REALES */}
                        {institutions.map((inst) => (
                            
                            <Grid 
                                item 
                                key={inst.id_institucion} 
                                xs={12} // Ocupa todo el ancho en móvil
                                sm={6}  // Dos por fila en tablet
                                md={4} // Tres por fila en escritorio
                            > 
                                <Card
                                    sx={{
                                        height: "100%", 
                                        display: "flex",
                                        flexDirection: "column",
                                        justifyContent: "space-between", 
                                        borderRadius: "16px",
                                        boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
                                        p: { xs: 2, md: 3 }, // Padding responsivo en la tarjeta
                                        transition: "transform 0.3s, box-shadow 0.3s",
                                        "&:hover": { 
                                            transform: "translateY(-8px)",
                                            boxShadow: "0 15px 40px rgba(0,0,0,0.25)",
                                        }
                                    }}
                                >
                                    <Typography 
                                        variant="h6" 
                                        align="center" 
                                        fontWeight="bold"
                                        color="#333"
                                        sx={{ mb: 2, fontSize: { xs: '1.1rem', md: '1.25rem' } }}
                                    >
                                        {inst.nombre_institucion} 
                                    </Typography>
                                    
                                    {/* IMAGEN */}
                                    <Box 
                                        component="img"
                                        src={defaultCardImage} 
                                        alt={`Logo de ${inst.nombre_institucion}`}
                                        sx={{ 
                                            height: { xs: 120, md: 160 }, // Altura responsiva de la imagen
                                            width: '100%',
                                            objectFit: 'cover', 
                                            borderRadius: "10px", 
                                            mb: 2,
                                            mt: 1 
                                        }}
                                    />
                                    
                                    <CardContent sx={{ flexGrow: 1, p: 0, pb: '0 !important' }}>
                                        <Typography 
                                            variant="body2" 
                                            color="text.secondary" 
                                            align="center"
                                            sx={{
                                                height: '6em', 
                                                lineHeight: '1.5em',
                                                overflow: 'hidden',
                                                textOverflow: 'ellipsis',
                                                display: '-webkit-box',
                                                WebkitLineClamp: 4, 
                                                WebkitBoxOrient: 'vertical',
                                                mb: 2, 
                                            }}
                                        >
                                            {inst.descripcion}
                                        </Typography>
                                    </CardContent>
                                    
                                    {/* Botón */}
                                    <CardActions sx={{ justifyContent: "center", pt: 1 }}>
                                        <Button
                                            variant="contained"
                                            fullWidth={true} // Botón de ancho completo en tarjetas
                                            onClick={() => {
                                                setInstitucionI({
                                                id_institucion: inst.id_institucion,
                                                nombre_institucion: inst.nombre_institucion,
                                                descripcion: inst.descripcion
                                                });

                                                navigate("/TutoriasHome", {
                                                state: {
                                                    id: inst.id_institucion,
                                                    nombre: inst.nombre_institucion,
                                                    descripcion: inst.descripcion
                                                }
                                                });
                                            }}
                                            sx={{
                                                bgcolor: PRIMARY_BLUE,
                                                color: "#fff",
                                                borderRadius: "8px",
                                                px: 4,
                                                py: 1,
                                                textTransform: "uppercase",
                                                fontWeight: "bold",
                                                "&:hover": {
                                                bgcolor: "#1565c0"
                                                }
                                            }}
                                            >
                                            Ver Tutorías
                                        </Button>

                                    </CardActions>
                                </Card>
                            </Grid>
                        ))}
                    </Grid>
                </Container>
            </Box>
        </Box>
    );
};

export default Home;