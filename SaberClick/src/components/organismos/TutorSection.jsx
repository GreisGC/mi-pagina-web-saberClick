import { Typography, Box } from '@mui/material';
import TutorCard from './TutorCard';
import { useEffect, useState } from 'react';

function TutoresSection({ idInstitucion, nombreInstitucion }) {
  const [tutorias, setTutorias] = useState([]);
  const [loading, setLoading] = useState(true); // Nuevo estado para manejo de carga

  useEffect(() => {
    if (!idInstitucion) return;

    const fetchTutorias = async () => {
      setLoading(true);
      try {
        const res = await fetch(`http://localhost:4000/tutoriaPorInstitucion/${idInstitucion}`);
        if (!res.ok) {
            throw new Error('Error al cargar tutorías');
        }
        const data = await res.json();
        setTutorias(data);
      } catch (error) {
        console.error("Error cargando tutorias", error);
        setTutorias([]); // Asegurar que quede vacío en caso de error
      } finally {
        setLoading(false);
      }
    };

    fetchTutorias();
  }, [idInstitucion]);

  // Si aún está cargando, o no hay ID de institución, se puede mostrar un mensaje
  if (loading) {
      return (
          <Box sx={{ mt: 6, mb: 8, textAlign: 'center' }}>
              <Typography variant="h6" color="text.secondary">
                  Cargando tutorías...
              </Typography>
          </Box>
      );
  }

  return (
    <Box 
      sx={{ 
        mt: { xs: 4, md: 6 }, // Espaciado superior menor en móvil (xs)
        mb: { xs: 6, md: 8 }, // Espaciado inferior menor en móvil (xs)
        px: { xs: 2, sm: 4, md: 6 } // Padding horizontal para que el contenido no toque los bordes en móviles
      }}
    >
      <Typography 
        variant="h4" 
        component="h2" 
        gutterBottom 
        sx={{ 
          fontWeight: 'bold', 
          mb: { xs: 3, md: 4 }, // Espacio inferior más pequeño en móvil
          textAlign: { xs: 'center', sm: 'left' } // Centrar el título en móvil
        }}
      >
        Nuestras Tutorías
      </Typography>

      {/* Condición para mostrar tutorías o mensaje de no encontrado */}
      {tutorias && tutorias.length > 0 ? (
        <Box>
          {tutorias.map((tutoria) => (
            <TutorCard 
              key={tutoria.id_tutoria} 
              tutoria={tutoria}
              nombreInstitucion={nombreInstitucion}
            />
          ))}
        </Box>
      ) : (
        <Box sx={{ p: 4, border: '1px dashed #ccc', borderRadius: 2, textAlign: 'center' }}>
            <Typography variant="h6" color="text.secondary">
                Actualmente no hay tutorías disponibles para esta institución.
            </Typography>
        </Box>
      )}
    </Box>
  );
}

export default TutoresSection;