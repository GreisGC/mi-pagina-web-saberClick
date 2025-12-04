import {
  Grid,
  Card,
  Typography,
  TextField,
  Button,
  CircularProgress,

   // Importamos Box para contenedores simples
} from "@mui/material";
import { useState } from "react";
import { useNavigate } from "react-router-dom";


const PRIMARY_BLUE = "#1976d2"; // Color principal para botones y acentos
const CARD_BACKGROUND = "#212121"; // Fondo de la tarjeta (más oscuro)
const PAGE_BACKGROUND = "#121212"; // Fondo general de la página
const FIELD_BG = "#303030"; // Fondo de los campos de texto
const LIGHT_TEXT = "#e0e0e0"; // Texto principal
const ACCENT_TEXT = "#ff9800"; // Naranja/ámbar para acentos sutiles

function UsuarioForm() {
  const [usuario, setusuario] = useState({
    nombre: "",
    paterno: "",
    materno: "",
    correo: "",
    celular: "",
    fecha_naci: "",
    rol: "",
    password:""
  });

  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const res = await fetch("http://localhost:4000/usuario", {
      method: "POST",
      body: JSON.stringify(usuario),
      headers: { "Content-Type": "application/json" },
    });

    const data = await res.json();
    console.log(data);
    setLoading(false);
    navigate("/usuarios");
  };

  const handleChange = (e) => {
    setusuario({ ...usuario, [e.target.name]: e.target.value });
  };

 
  const inputBaseProps = {
    // 1. Estilos del contenedor del TextField
    sx: {
      backgroundColor: FIELD_BG,
      borderRadius: "8px",
      mb: 2, 
      
      "& .MuiFilledInput-root": {
        "&.Mui-focused": {
          backgroundColor: FIELD_BG, 
        },
      },
    },
   
    InputProps: {
      sx: {
        borderRadius: "8px",
        padding: "0", 
        "& .MuiInputBase-input": {
          padding: "14px 16px",
          fontSize: "1rem",
        },
      },
    },
    
    inputProps: { style: { color: LIGHT_TEXT } },
    variant: "filled",
    fullWidth: true,
  };

  
  const allFieldsFilled = Object.values(usuario).every((v) => v !== "");

  return (
    <Grid
      container
      alignItems="center"
      justifyContent="center"
      sx={{
        minHeight: "100vh",
        backgroundColor: PAGE_BACKGROUND,
        padding: "2rem",
      }}
    >
      <Card
        sx={{
          width: "94vw",
          maxWidth: "1000px", 
          backgroundColor: CARD_BACKGROUND,
          color: LIGHT_TEXT,
          borderRadius: "16px", 
          boxShadow: "0 10px 40px rgba(0,0,0,0.5)",
          padding: { xs: "2rem", md: "3rem 4rem" }, 
        }}
      >
        <Typography
          variant="h3" 
          component="h1"
          fontWeight="bold"
          sx={{ 
            textAlign: "center", 
            mb: 1, 
            color: PRIMARY_BLUE 
          }}
        >
          Registro de Usuarios
        </Typography>
        <Typography
          variant="body1"
          sx={{ 
            textAlign: "center", 
            mb: 4, 
            color: ACCENT_TEXT 
          }}
        >
          Ingrese los datos para la creación de la cuenta de usuario.
        </Typography>

        <form onSubmit={handleSubmit}>
          {/* ---- Fila 1: Datos personales ---- */}
          <Grid container spacing={3} sx={{ mb: 4 }}>
            <Grid item xs={12} sm={4}>
              <Typography variant="body2" sx={{ mb: 0.5, color: LIGHT_TEXT }}>Nombres:</Typography>
              <TextField
                name="nombre"
                onChange={handleChange}
                placeholder="Nombre(s)"
                {...inputBaseProps}
              />
            </Grid>

            <Grid item xs={12} sm={4}>
              <Typography variant="body2" sx={{ mb: 0.5, color: LIGHT_TEXT }}>Apellido Paterno:</Typography>
              <TextField
                name="paterno"
                onChange={handleChange}
                placeholder="Paterno"
                {...inputBaseProps}
              />
            </Grid>

            <Grid item xs={12} sm={4}>
              <Typography variant="body2" sx={{ mb: 0.5, color: LIGHT_TEXT }}>Apellido Materno:</Typography>
              <TextField
                name="materno"
                onChange={handleChange}
                placeholder="Materno"
                {...inputBaseProps}
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <Typography variant="body2" sx={{ mb: 0.5, color: LIGHT_TEXT }}>Rol:</Typography>
              <TextField
                name="rol"
                onChange={handleChange}
                placeholder="Estudiante"
                {...inputBaseProps}
              />
            </Grid>
          </Grid>
          
          {/* ---- Fila 2: Contacto y Nacimiento ---- */}
          <Grid container spacing={3} sx={{ mb: 4 }}>
            <Grid item xs={12} sm={6} md={6}>
              <Typography variant="body2" sx={{ mb: 0.5, color: LIGHT_TEXT }}>Correo Electrónico:</Typography>
              <TextField
                name="correo"
                type="email"
                onChange={handleChange}
                placeholder="ejemplo@dominio.com"
                {...inputBaseProps}
              />
            </Grid>

            <Grid item xs={12} sm={6} md={6}>
              <Typography variant="body2" sx={{ mb: 0.5, color: LIGHT_TEXT }}>Password:</Typography>
              <TextField
                name="password"
                type="password"
                onChange={handleChange}
                {...inputBaseProps}
              />
            </Grid>

            <Grid item xs={12} sm={6} md={3}>
              <Typography variant="body2" sx={{ mb: 0.5, color: LIGHT_TEXT }}>Celular:</Typography>
              <TextField
                name="celular"
                type="tel"
                onChange={handleChange}
                placeholder="Ej: 70012345"
                {...inputBaseProps}
              />
            </Grid>

            <Grid item xs={12} sm={6} md={3}>
              <Typography variant="body2" sx={{ mb: 0.5, color: LIGHT_TEXT }}>Fecha de Nacimiento:</Typography>
              <TextField
                type="date"
                name="fecha_naci"
                onChange={handleChange}
                {...inputBaseProps}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
          </Grid>
          
          {/* ---- Fila 3: Cargo (Separador) ---- */}
          <Grid container spacing={3} sx={{ mb: 5 }}>
            
          </Grid>

          {/* ---- Botón centrado debajo ---- */}
          <Grid container justifyContent="center">
            <Grid item xs={12} sm={6} md={4}>
              <Button
                variant="contained"
                // ⭐️ Color de botón principal (Azul) ⭐️
                sx={{
                  width: "100%",
                  bgcolor: PRIMARY_BLUE,
                  fontSize: "1.1rem",
                  paddingY: 1.5,
                  borderRadius: "10px",
                  mt: 3,
                  fontWeight: 'bold',
                  "&:hover": {
                    bgcolor: "#1565c0",
                  },
                  "&.Mui-disabled": {
                    bgcolor: FIELD_BG,
                    color: '#9e9e9e',
                  }
                }}
                color="primary"
                type="submit"
                disabled={!allFieldsFilled || loading}
              >
                {loading ? (
                  <CircularProgress color="inherit" size={24} />
                ) : (
                  "Registrar Usuario"
                )}
              </Button>
            </Grid>
          </Grid>
        </form>
      </Card>
    </Grid>
  );
}

export default UsuarioForm;


