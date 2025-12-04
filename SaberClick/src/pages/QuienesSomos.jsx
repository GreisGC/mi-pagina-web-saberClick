
import { 
    Box, 
    Typography, 
    Container, 
    Grid, 
    Divider, 
    Card, 
    CardContent, 
  
} from '@mui/material';
import SchoolIcon from '@mui/icons-material/School';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import GroupsIcon from '@mui/icons-material/Groups';
import LaptopMacIcon from '@mui/icons-material/LaptopMac';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import img from '../assets/logo1.png'

// Puedes usar este componente para la navegación superior (si lo tienes)
// import UsuarioNav from './UsuarioNav'; 

const QuienesSomos = () => {
    return (
        <Box sx={{ backgroundColor: '#f5f5f5', minHeight: '100vh', pt: 8 }}>
            
            {/* Si usas navegación: <UsuarioNav context="quienes-somos" /> */}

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
                        Acerca de SaberClick 
                    </Typography>
                    <Typography variant="h6" color="textSecondary">
                        La excelencia educativa al alcance de un clic.
                    </Typography>
                    <Box sx={{ 
                        display: 'flex', 
                        justifyContent: 'center', 
                        mb: 4
                    }}>
                        <Box
                            component="img"
                            src={img} 
                            alt="Logo SaberClick"
                            sx={{
                                
                                maxHeight: { xs: 100, sm: 150 }, 
                                width: 'auto',
                                maxWidth: '100%',
                            }}
                        />
                    </Box>

                </Box>
                
                
                <Divider sx={{ mb: 4 }} />
                
                {/* === SECCIÓN 1: MISIÓN Y VISIÓN === */}
                <Grid container spacing={4} sx={{ mb: 6 }} alignItems="center">
                    <Grid item xs={12} md={6}>
                        <Card elevation={6} sx={{ height: '100%' }}>
                            <CardContent>
                                <Typography variant="h5" component="h2" gutterBottom sx={{ color:'#4d77f2', display: 'flex', alignItems: 'center' }}>
                                    <SchoolIcon sx={{ mr: 1 }} /> Nuestra Misión
                                </Typography>
                                <Typography variant="body1">
                                    Empoderar a estudiantes de diversas instituciones con acceso flexible a tutorías virtuales de alta calidad, garantizando el éxito académico a través de la instrucción personalizada y experta.
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>
                    <Grid item xs={12} md={6}>
                        <Card elevation={6} sx={{ height: '100%' }}>
                            <CardContent>
                                <Typography variant="h5" component="h2" gutterBottom sx={{ color: '#4d77f2', display: 'flex', alignItems: 'center' }}>
                                    <EmojiEventsIcon sx={{ mr: 1 }} /> Nuestra Visión
                                </Typography>
                                <Typography variant="body1">
                                    Ser la plataforma líder en Latinoamérica reconocida por su excelencia académica, innovación tecnológica y la **certificación de sus tutores, transformando la forma en que las instituciones brindan apoyo educativo complementario.
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>
                </Grid>

                <Divider sx={{ mb: 6 }} />

                {/* === SECCIÓN 2: VALOR Y TUTORES === */}
                <Box sx={{ mb: 6 }}>
                    <Typography variant="h4" gutterBottom align="center" fontWeight="bold" color="secondary">
                        El Valor de la Certificación y la Experiencia
                    </Typography>
                    <Typography variant="body1" align="center" color="black" sx={{ mb: 4 }}>
                        Somos una plataforma digital dedicada a cerrar las brechas educativas, ofreciendo un servicio de tutorías virtuales diseñado para complementar la oferta académica de diferentes instituciones. Nuestra fuerza reside en la calidad, flexibilidad y rigor** con el que seleccionamos a nuestros profesionales.
                    </Typography>

                    <Grid container spacing={3}>
                        <Grid item xs={12} md={4}>
                            <Card elevation={3} sx={{ p: 2, textAlign: 'center' }}>
                                <VerifiedUserIcon color="primary" sx={{ fontSize: 40, mb: 1 }} />
                                <Typography variant="h6">Tutores Certificados</Typography>
                                <Typography variant="body2" color="textSecondary">
                                    Seleccionados por su conocimiento y habilidades pedagógicas probadas.
                                </Typography>
                            </Card>
                        </Grid>
                        <Grid item xs={12} md={4}>
                            <Card elevation={3} sx={{ p: 2, textAlign: 'center' }}>
                                <AccessTimeIcon color="primary" sx={{ fontSize: 40, mb: 1 }} />
                                <Typography variant="h6">Horarios Flexibles</Typography>
                                <Typography variant="body2" color="textSecondary">
                                    Adaptamos nuestras sesiones a la agenda del estudiante y la institución.
                                </Typography>
                            </Card>
                        </Grid>
                        <Grid item xs={12} md={4}>
                            <Card elevation={3} sx={{ p: 2, textAlign: 'center' }}>
                                <GroupsIcon color="primary" sx={{ fontSize: 40, mb: 1 }} />
                                <Typography variant="h6">Colaboración Institucional</Typography>
                                <Typography variant="body2" color="textSecondary">
                                    Somos un socio estratégico, no solo un servicio complementario.
                                </Typography>
                            </Card>
                        </Grid>
                    </Grid>
                </Box>
                
                <Divider sx={{ mb: 6 }} />

                {/* === SECCIÓN 3: IMAGEN Y MODELO === */}
                <Grid container spacing={4} alignItems="center" sx={{ mb: 6 }}>
                    <Grid item xs={12} md={6}>
                        <Typography variant="h4" gutterBottom fontWeight="bold" color="primary">
                            Nuestro Modelo Operativo Virtual
                        </Typography>
                        <Typography 
                            variant="body1" 
                            color="black" 
                            sx={{ mb: 2 }}
                        >
                            En SaberClick, la tecnología potencia la educación. Garantizamos que la distancia no sea una barrera para el aprendizaje. Estamos comprometidos con la innovación constante para ofrecer la mejor experiencia educativa virtual.
                        </Typography>
                        
                        <Box sx={{ mt: 3, p: 2, borderLeft: '5px solid #ff9800', backgroundColor: '#6a89f0' }}>
                            <Typography variant="subtitle1" fontWeight="bold" sx={{ display: 'flex', alignItems: 'center' }}>
                                <LaptopMacIcon sx={{ mr: 1 }} /> Proceso Clave:
                            </Typography>
                            <ul>
                                <li>Integración con el programa académico.</li>
                                <li>Selección personalizada de tutoría, horario y tutor.</li>
                                <li>Sesiones en entornos virtuales seguros y equipados.</li>
                                <li>Seguimiento continuo del progreso.</li>
                            </ul>
                        </Box>
                    </Grid>
                    <Grid item xs={12} md={6}>
                        
                    </Grid>
                </Grid>

            </Container>
        </Box>
    );
};

export default QuienesSomos;