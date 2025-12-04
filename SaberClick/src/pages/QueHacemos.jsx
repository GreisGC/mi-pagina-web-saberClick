
import { 
    Box, 
    Typography, 
    Container, 
    Grid, 
    Divider, 
    Card, 
    CardContent, 
    List, 
    ListItem, 
    ListItemIcon, 
    ListItemText 
} from '@mui/material';
// Iconos representativos de servicios
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ComputerIcon from '@mui/icons-material/Computer';
import PeopleAltIcon from '@mui/icons-material/PeopleAlt';
import ScheduleIcon from '@mui/icons-material/Schedule';
import CorporateFareIcon from '@mui/icons-material/CorporateFare';
import StarIcon from '@mui/icons-material/Star';
import HandshakeIcon from '@mui/icons-material/Handshake';

// Importa una imagen si tienes una ruta específica para "Qué Hacemos"
// import servicesImage from '../assets/services_illustration.png'; 

const QueHacemos = () => {
    return (
        <Box sx={{ backgroundColor: '#ffffff', minHeight: '100vh', pt: 8 }}>
            
            <Container maxWidth="lg">
                
                {/* === TÍTULO PRINCIPAL === */}
                <Box sx={{ textAlign: 'center', mb: 6, mt: 4 }}>
                    <Typography 
                        variant="h3" 
                        component="h1" 
                        fontWeight="bold" 
                        color="primary" 
                        gutterBottom
                    >
                        Qué Hacemos en SaberClick
                    </Typography>
                    <Typography variant="h6" color="textSecondary">
                        Facilitamos el éxito académico a través de la conexión, la certificación y la tecnología.
                    </Typography>
                </Box>
                
                <Divider sx={{ mb: 4 }} />
                
                {/* === SECCIÓN 1: NUESTROS SERVICIOS PRINCIPALES === */}
                <Box sx={{ mb: 6 }}>
                    <Typography 
                        variant="h4" 
                        gutterBottom 
                        align="center" 
                        fontWeight="bold" 
                        sx={{ color: '#004d40' }}
                    >
                        Tutorías Virtuales, Soluciones Reales
                    </Typography>
                    <Typography variant="body1" align="center" sx={{ mb: 4, color: 'text.primary' }}>
                        En SaberClick, nos especializamos en ofrecer una infraestructura robusta para que instituciones y tutores certificados brinden apoyo educativo flexible y de alto impacto a sus estudiantes.
                    </Typography>

                    <Grid container spacing={4}>
                        
                        {/* Tarjeta 1: Conexión Institucional */}
                        <Grid item xs={12} md={4}>
                            <Card elevation={4} sx={{ height: '100%', p: 2, borderBottom: '4px solid #4d77f2' }}>
                                <CardContent sx={{ textAlign: 'center' }}>
                                    <CorporateFareIcon color="primary" sx={{ fontSize: 50, mb: 1 }} />
                                    <Typography variant="h6" gutterBottom>Conexión Institucional</Typography>
                                    <Typography variant="body2" color="textSecondary">
                                        Servimos de puente tecnológico entre diversas instituciones educativas y tutores de élite, facilitando la gestión de horarios y la administración de grupos.
                                    </Typography>
                                </CardContent>
                            </Card>
                        </Grid>
                        
                        {/* Tarjeta 2: Certificación de Tutores */}
                        <Grid item xs={12} md={4}>
                            <Card elevation={4} sx={{ height: '100%', p: 2, borderBottom: '4px solid #4d77f2' }}>
                                <CardContent sx={{ textAlign: 'center' }}>
                                    <StarIcon color="primary" sx={{ fontSize: 50, mb: 1 }} />
                                    <Typography variant="h6" gutterBottom>Garantía de Calidad</Typography>
                                    <Typography variant="body2" color="textSecondary">
                                        Solo trabajamos con tutores que han pasado un riguroso proceso de certificación y verificación de experiencia, asegurando la máxima calidad en cada sesión.
                                    </Typography>
                                </CardContent>
                            </Card>
                        </Grid>

                        {/* Tarjeta 3: Flexibilidad Operativa */}
                        <Grid item xs={12} md={4}>
                            <Card elevation={4} sx={{ height: '100%', p: 2, borderBottom: '4px solid #4d77f2' }}>
                                <CardContent sx={{ textAlign: 'center' }}>
                                    <ScheduleIcon color="primary" sx={{ fontSize: 50, mb: 1 }} />
                                    <Typography variant="h6" gutterBottom>Horarios a la Medida</Typography>
                                    <Typography variant="body2" color="textSecondary">
                                        Ofrecemos una amplia gama de horarios y días, incluyendo turnos no tradicionales, para que el apoyo académico se ajuste perfectamente a las agendas estudiantiles.
                                    </Typography>
                                </CardContent>
                            </Card>
                        </Grid>
                    </Grid>
                </Box>

                <Divider sx={{ mb: 6 }} />

                {/* === SECCIÓN 2: METODOLOGÍA Y BENEFICIOS === */}
                <Grid container spacing={5} alignItems="center" sx={{ mb: 6 }}>
                    
                    {/* Columna de Beneficios y Metodología */}
                    <Grid item xs={12} md={6}>
                        <Typography 
                            variant="h4" 
                            gutterBottom 
                            fontWeight="bold" 
                            sx={{ color: 'text.primary', borderLeft: '5px solid #ff9800', pl: 2 }}
                        >
                            Nuestra Metodología de Alto Impacto
                        </Typography>
                        
                        <List>
                            <ListItem>
                                <ListItemIcon>
                                    <CheckCircleIcon color="success" />
                                </ListItemIcon>
                                <ListItemText 
                                    primary="Diagnóstico de Necesidades" 
                                    secondary="Identificamos las áreas de mejora del estudiante o los requerimientos específicos de la institución." 
                                />
                            </ListItem>
                            <ListItem>
                                <ListItemIcon>
                                    <CheckCircleIcon color="success" />
                                </ListItemIcon>
                                <ListItemText 
                                    primary="Sesiones Personalizadas (Paralelos)" 
                                    secondary="Las tutorías se agrupan en 'Paralelos' con enfoque claro y con un tutor experto asignado permanentemente." 
                                />
                            </ListItem>
                            <ListItem>
                                <ListItemIcon>
                                    <CheckCircleIcon color="success" />
                                </ListItemIcon>
                                <ListItemText 
                                    primary="Seguimiento Transparente" 
                                    secondary="Proporcionamos reportes de asistencia y avance a las instituciones para medir el impacto del servicio." 
                                />
                            </ListItem>
                            <ListItem>
                                <ListItemIcon>
                                    <CheckCircleIcon color="success" />
                                </ListItemIcon>
                                <ListItemText 
                                    primary="Uso de Tecnología Segura" 
                                    secondary="Todas las sesiones se realizan a través de enlaces seguros (Google Meet, Zoom) y en plataformas estables." 
                                />
                            </ListItem>
                        </List>
                    </Grid>

                    {/* Columna de Imagen/Ilustración */}
                    <Grid item xs={12} md={6}>
                        <Box sx={{ p: 3, backgroundColor: '#f0f4ff', borderRadius: 2, boxShadow: 3 }}>
                           {/* Puedes reemplazar el placeholder por una imagen real */}
                           
                           <Typography variant="caption" display="block" align="center" mt={2}>
                               *Interfaz de gestión de tutorías y horarios*
                           </Typography>
                        </Box>
                    </Grid>
                </Grid>

                <Divider sx={{ mb: 6 }} />

                {/* === SECCIÓN 3: BENEFICIOS CLAROS === */}
                 <Box sx={{ textAlign: 'center', mb: 6, p: 4, backgroundColor: '#4d77f2', color: 'white', borderRadius: 2 }}>
                    <Typography variant="h4" fontWeight="bold" gutterBottom>
                        ¿Por qué elegir SaberClick?
                    </Typography>
                    <Grid container spacing={3} justifyContent="center" mt={2}>
                        <Grid item xs={12} sm={4}>
                            <HandshakeIcon sx={{ fontSize: 40, mb: 1 }} />
                            <Typography variant="h6">Confianza</Typography>
                            <Typography variant="body2">
                                Trabajamos con tutores validados y en asociación con tu institución.
                            </Typography>
                        </Grid>
                        <Grid item xs={12} sm={4}>
                            <ComputerIcon sx={{ fontSize: 40, mb: 1 }} />
                            <Typography variant="h6">Comodidad</Typography>
                            <Typography variant="body2">
                                Tutorías desde cualquier lugar, eliminando barreras geográficas.
                            </Typography>
                        </Grid>
                        <Grid item xs={12} sm={4}>
                            <PeopleAltIcon sx={{ fontSize: 40, mb: 1 }} />
                            <Typography variant="h6">Resultados</Typography>
                            <Typography variant="body2">
                                Apoyo enfocado en mejorar el rendimiento académico de manera tangible.
                            </Typography>
                        </Grid>
                    </Grid>
                </Box>
                
            </Container>
        </Box>
    );
};

export default QueHacemos;