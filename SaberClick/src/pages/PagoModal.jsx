import { useLocation, useNavigate } from "react-router-dom";
import { Box, Card, CardContent, Typography, Button } from "@mui/material";

export default function PagoModal() {
    
  const navigate = useNavigate();
  const location = useLocation();

  const { 
    nombre, paterno, materno, 
    nombre_tutoria, nombre_institucion, 
    costo, idEstudiante, id_tutoria, idInstitucion, descripcion 
  } = location.state || {};

  return (
    console.log("Props recibidas en PAGO", { 
    id_tutoria, 
    nombre_tutoria, 
    costo, 
    idInstitucion,
    nombre_institucion,
    descripcion
  }),
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        backgroundColor: "#f5f5f5",
      }}
    >
      <Card sx={{ maxWidth: 420, width: "90%", p: 2, borderRadius: 3, boxShadow: 8 }}>
        <CardContent>
          <Typography variant="h5" fontWeight="bold" textAlign="center" gutterBottom>
            💳 Pago del Curso
          </Typography>

          <Typography variant="body1" sx={{ mt: 2 }}>
            Nombre: {nombre} {paterno} {materno}
          </Typography>
          <Typography variant="body1" sx={{ mt: 1 }}>
            Tutoría: {nombre_tutoria}
          </Typography>
          <Typography variant="body1" sx={{ mt: 1 }}>
            Institución: {nombre_institucion}
          </Typography>
          <Typography variant="h6" color="primary" sx={{ mt: 2, fontWeight: "bold" }}>
            Costo: {costo} BS
          </Typography>

          <Box sx={{ display: "flex", justifyContent: "center", mt: 3 }}>
            <img
              src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=Pago%20${nombre_tutoria}`}
              alt="QR de Pago"
              style={{ width: "200px", height: "200px", borderRadius: "10px", border: "1px solid #ccc" }}
            />
          </Box>

          <Box sx={{ textAlign: "center", mt: 4 }}>
            <Button 
              variant="contained" 
              color="primary" 
              fullWidth 
              onClick={() => navigate("/paraleloHome", {
                state: {
                  idEstudiante,     // para filtrar paralelos del estudiante
                  id: id_tutoria,    // id de la tutoria
                  nombre: nombre_tutoria,
                  descripcion,
                  nombre_institucion,
                  costo,
                  idInstitucion
                }
              })}
            >
              Confirmar y Volver a Inicio
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}
