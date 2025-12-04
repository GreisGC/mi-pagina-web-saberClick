import { useEffect, useState } from "react";
import { 
  Box, 
  Typography, 
  Paper, 
  Divider, 
  Table, 
  TableBody, 
  TableCell, 
  TableContainer, 
  TableHead, 
  TableRow,
  Card, 
  CardHeader,
  Chip, 
  CircularProgress 
} from "@mui/material";
import SchoolIcon from '@mui/icons-material/School';
import PersonIcon from '@mui/icons-material/Person';
import GradeIcon from '@mui/icons-material/Grade';
import GetSesion from "../tools/GetSesion"; 


const getChipColor = (nota) => {
  const numNota = parseFloat(nota);
  if (isNaN(numNota)) return 'default';
  if (numNota >= 7) return 'success';
  if (numNota >= 4) return 'warning';
  return 'error';
};

export default function Calificaciones() {
  
  
  // 1. Obtener los datos de la sesión
  const sesion = GetSesion();
  const id_estudiante = sesion?.id;

  // 2. Estado para guardar los datos del estudiante y las inscripciones
  const [estudianteData, setEstudianteData] = useState({});
  const [inscripciones, setInscripciones] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // 3. Lógica para cargar los datos del estudiante (nombre y apellidos)
  useEffect(() => {
    if (!id_estudiante) return;

    const loadEstudianteData = async () => {
      try {
        // Asumiendo que existe una ruta en el backend para obtener datos del estudiante por ID
        const urlEstudiante = `http://localhost:4000/estudiante/${id_estudiante}`; 
        
        const response = await fetch(urlEstudiante);
        
        if (!response.ok) {
          throw new Error(`Error al cargar datos del estudiante: ${response.statusText}`);
        }
        
        const data = await response.json();
        const student = Array.isArray(data) ? data[0] : data;
        setEstudianteData(student || {}); 
      } catch (err) {
        console.error("Error en fetch de datos del estudiante:", err);
      }
    };

    loadEstudianteData();
  }, [id_estudiante]);


  // 4. Lógica para cargar las inscripciones y calificaciones
  useEffect(() => {
    if (!id_estudiante) {
      setLoading(false);
      setError("ID de estudiante no encontrado en la sesión. La sesión puede estar incompleta.");
      return;
    }

    const loadInscripciones = async () => {
      setLoading(true);
      setError(null);
      try {
        const url = `http://localhost:4000/notasEstudiante/${id_estudiante}`; 
        
        const response = await fetch(url);
        
        if (!response.ok) {
          throw new Error(`Error al cargar las calificaciones: ${response.statusText}`);
        }
        
        const data = await response.json();
        setInscripciones(data); 
      } catch (err) {
        console.error("Error en fetch de inscripciones:", err);
        setError(err.message || "Error al conectar con el servidor de calificaciones.");
      } finally {
        setLoading(false);
      }
    };

    loadInscripciones();
  }, [id_estudiante]); 

  // 5. Formatear el nombre completo
  const nombre = estudianteData?.nombre;
  const paterno = estudianteData?.paterno;
  const materno = estudianteData?.materno;
  const nombreCompleto = `${nombre || ''} ${paterno || ''} ${materno || ''}`.trim();
  
  // --- Renderizado del Componente ---
  return (
    // CAMBIO: Se agregó 'backgroundColor: 'white'' para asegurar el fondo blanco.
    <Box sx={{ p: { xs: 2, sm: 4 }, maxWidth: 1200, margin: '0 auto', backgroundColor: 'white' }}> 
        
        {/* Encabezado Principal */}
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 4, pb: 1, borderBottom: '3px solid #1976d2' }}>
            <SchoolIcon color="primary" sx={{ fontSize: 40, mr: 2 }} />
            <Typography variant="h3" color="primary" fontWeight={700}>
              Panel de Calificaciones
            </Typography>
        </Box>

        {/* Tarjeta de Información del Estudiante */}
        <Card elevation={5} sx={{ mb: 4, borderRadius: 2 }}>
            <CardHeader
                avatar={<PersonIcon color="action" />}
                title={
                    <Typography variant="h5" fontWeight="bold">
                        Estudiante: {nombreCompleto || 'Cargando datos del estudiante...'}
                    </Typography>
                }
                
                sx={{ backgroundColor: '#f5f5f5', borderBottom: '1px solid #ddd' }}
            />
        </Card>


        <Divider sx={{ mb: 4 }} />

        {/* 6. Mostrar estados de carga/error */}
        {loading && (
          <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: 200 }}>
             <CircularProgress size={50} color="primary" />
             <Typography variant="h6" color="info.main" sx={{ ml: 2 }}>
                Cargando calificaciones...
            </Typography>
          </Box>
        )}
        
        {error && (
          <Box sx={{ p: 3, textAlign: 'center' }}>
            <Typography variant="h6" color="error.main">
              ❌ Error de Conexión:
            </Typography>
             <Typography variant="body1" color="error.dark">
              {error}
            </Typography>
          </Box>
        )}
        
        {/* 7. Mostrar la tabla de inscripciones */}
        {!loading && !error && inscripciones.length > 0 && (
            <Card elevation={5} sx={{ borderRadius: 2 }}>
              <CardHeader
                avatar={<GradeIcon color="info" />}
                title={
                    <Typography variant="h5" fontWeight="bold" color="text.secondary">
                        Historial de Tutorías y Calificaciones
                    </Typography>
                }
                sx={{ backgroundColor: '#e3f2fd' }}
              />
              <TableContainer component={Paper}>
                <Table size="medium">
                  <TableHead sx={{ backgroundColor: '#bbdefb' }}>
                    <TableRow>
                      <TableCell sx={{ fontWeight: 'bold', fontSize: '1.1rem' }}>Tutoría</TableCell>
                      <TableCell sx={{ fontWeight: 'bold', fontSize: '1.1rem', textAlign: 'center' }}>Nota 1</TableCell>
                      <TableCell sx={{ fontWeight: 'bold', fontSize: '1.1rem', textAlign: 'center' }}>Intento 1</TableCell>
                      <TableCell sx={{ fontWeight: 'bold', fontSize: '1.1rem', textAlign: 'center' }}>Nota 2</TableCell>
                      <TableCell sx={{ fontWeight: 'bold', fontSize: '1.1rem', textAlign: 'center' }}>Intento 2</TableCell>
                      <TableCell sx={{ fontWeight: 'bold', fontSize: '1.1rem', textAlign: 'center' }}>Nota 3</TableCell>
                      <TableCell sx={{ fontWeight: 'bold', fontSize: '1.1rem', textAlign: 'center' }}>Intento 3</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {inscripciones.map((inscripcion, index) => (
                      <TableRow key={`${inscripcion.nombre_tutoria}-${index}`}
                         hover sx={{ '&:nth-of-type(odd)': { backgroundColor: '#f9f9f9' } }}> 
                        <TableCell component="th" scope="row">
                          <Typography variant="subtitle1" fontWeight="medium">
                            {inscripcion.nombre_tutoria || 'N/A'}
                          </Typography>
                        </TableCell>
                        
                        {/* Celda Nota 1 */}
                        <TableCell align="center">
                          <Chip 
                            label={inscripcion.nota1 ?? '-'} 
                            color={getChipColor(inscripcion.nota1)} 
                            size="small"
                            sx={{ fontWeight: 'bold', minWidth: 50 }}
                          />
                        </TableCell>
                        {/* Celda Intento 1 */}
                        <TableCell align="center">
                           <Typography variant="caption" color="text.secondary">
                             {inscripcion.intento1 ?? '-'}
                           </Typography>
                        </TableCell>

                        {/* Celda Nota 2 */}
                        <TableCell align="center">
                          <Chip 
                            label={inscripcion.nota2 ?? '-'} 
                            color={getChipColor(inscripcion.nota2)} 
                            size="small"
                            sx={{ fontWeight: 'bold', minWidth: 50 }}
                          />
                        </TableCell>
                        {/* Celda Intento 2 */}
                         <TableCell align="center">
                           <Typography variant="caption" color="text.secondary">
                            {inscripcion.intento2 ?? '-'}
                           </Typography>
                        </TableCell>

                        {/* Celda Nota 3 */}
                        <TableCell align="center">
                          <Chip 
                            label={inscripcion.nota3 ?? '-'} 
                            color={getChipColor(inscripcion.nota3)} 
                            size="small"
                            sx={{ fontWeight: 'bold', minWidth: 50 }}
                          />
                        </TableCell>
                         {/* Celda Intento 3 */}
                         <TableCell align="center">
                           <Typography variant="caption" color="text.secondary">
                            {inscripcion.intento3 ?? '-'}
                           </Typography>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </Card>
        )}

        {/* 8. Mensaje si no hay inscripciones */}
        {!loading && !error && inscripciones.length === 0 && (
          <Card elevation={1} sx={{ p: 4, textAlign: 'center', mt: 4, border: '1px dashed #ccc' }}>
            <Typography variant="h6" color="text.secondary">
              ¡Parece que no hay calificaciones!
            </Typography>
            <Typography variant="body1" color="text.disabled" sx={{ mt: 1 }}>
              Aún no tienes inscripciones o no se han registrado notas para tus tutorías activas.
            </Typography>
          </Card>
        )}
        
    </Box>
  );
}