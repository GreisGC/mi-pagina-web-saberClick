import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import UsuarioNav from './UsuarioNav'; 
import {
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Button, Typography,
} from "@mui/material";
import GetSesion from "../tools/GetSesion";

function Pregunta() {
  const [pregunta, setPregunta] = useState([]);
  const navigate = useNavigate();

  // --- Loaders ---
  const loadPregunta = async () => {
  try {
    const sesion = GetSesion();
    console.log("Sesión:", sesion);

    let url = "http://localhost:4000/pregunta"; // <-- Admin usa esta URL

    if (sesion?.rol?.toLowerCase() === "tutor") {
      url = `http://localhost:4000/pregunta/tutor/${sesion.id}`;
    } else if (sesion?.rol?.toLowerCase() === "gerente") {
      url = `http://localhost:4000/pregunta/gerente/${sesion.id}`;
    }

    console.log("URL que se usará:", url);

    const response = await fetch(url);
    const data = await response.json();

    console.log("Preguntas recibidas:", data);

    // ⭐ AQUI ESTABA EL ERROR
    setPregunta(Array.isArray(data) ? data : []);

  } catch (error) {
    console.error("Error al cargar preguntas:", error);
  }
};


const loadGerente = async () => {
  try {
    const sesion = GetSesion();
    if (!sesion?.rol || sesion.rol.toLowerCase() !== "gerente") return;

    const url = `http://localhost:4000/pregunta/gerente/${sesion.id}`;
    console.log("URL GERENTE:", url);

    const response = await fetch(url);
    const data = await response.json();

    setPregunta(Array.isArray(data) ? data : []);
  } catch (error) {
    console.error("Error al cargar preguntas del gerente:", error);
  }
};


const loadTutor = async () => {
  try {
    const sesion = GetSesion();
    if (!sesion?.rol || sesion.rol.toLowerCase() !== "tutor") return;

    const url = `http://localhost:4000/pregunta/tutor/${sesion.id}`;
    console.log("URL TUTOR:", url);

    const response = await fetch(url);
    const data = await response.json();

    setPregunta(Array.isArray(data) ? data : []);
  } catch (error) {
    console.error("Error al cargar preguntas del tutor:", error);
  }
};


  // --- Eliminación de preguntas ---
  const handleEliminar = async (idPregunta) => {
    console.log(`Intentando eliminar pregunta ID: ${idPregunta}`);
    const confirmar = true; // simular confirmación

    if (!confirmar) return;

    try {
      const response = await fetch(`http://localhost:4000/pregunta/${idPregunta}`, { method: "DELETE" });
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || response.statusText);
      }

      setPregunta(prev => prev.map(p => p.id_pregunta === idPregunta ? { ...p, estado: "Deshabilitado" } : p));
    } catch (error) {
      console.error("Error al eliminar pregunta:", error);
    }
  };

  // --- Navegación a "Agregar Opción" ---
  const handleAddOpcion = (pre) => {
    navigate(`/usuarios/new/opcion`, {
      state: {
        preguntaData: {
          id_pregunta: pre.id_pregunta,
          enunciado: pre.enunciado,
          nombre_tutoria: pre.nombre_tutoria || "Tutoria Desconocida",
        }
      }
    });
  };

useEffect(() => {
    const sesion = GetSesion();
    if (!sesion) return;

    const rol = sesion.rol?.toLowerCase();
    console.log("ROL ACTIVO:", rol);

    if (rol === "administrador" || rol === "admin") {
        console.log("Cargando preguntas como ADMIN");
        loadAdmin(); // 💡 Llama a la nueva función de Admin
    } 
    
    else if (rol === "tutor") {
        console.log("Cargando preguntas como TUTOR");
        loadTutor();
    } 
    
    else if (rol === "gerente") {
        console.log("Cargando preguntas como GERENTE");
        loadGerente(); // 💡 Esta función debe cargar correctamente
    } 
    
    else {
        console.warn("Rol no reconocido:", rol);
    }
}, []);


  return (
    <div style={{
      margin: 0,
      padding: 0,
      width: "100vw",
      height: "100vh",
      backgroundColor: "#121212",
      display: "flex",
      flexDirection: "column",
      alignItems: "stretch",
    }}>
      <UsuarioNav context="pregunta"/>
      <Typography variant="h4" align="center" style={{ color: "white", margin: "1rem 0", flexShrink: 0 }}>
        Lista de Preguntas
      </Typography>

      <TableContainer component={Paper} style={{
        backgroundColor: "#1e272e",
        width: "100%",
        height: "100%",
        borderRadius: 0,
        margin: 0,
        boxShadow: "none",
        flexGrow: 1,
      }}>
        <Table stickyHeader>
          <TableHead>
            <TableRow>
              {["ID_Pregunta", "ID_Tutoria", "Nro. Pregunta", "Enunciado", "Res. Correcta", "Estado", "Acciones"].map(col => (
                <TableCell key={col} style={{ color: "white", fontWeight: "bold", textAlign: "center", borderBottom: "2px solid #2f3640", backgroundColor: "#1e272e" }}>
                  {col}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>

          <TableBody>
            {Array.isArray(pregunta) && pregunta.map(pre => (
              <TableRow key={pre.id_pregunta}>
                <TableCell style={{ color: "white", textAlign: "center" }}>{pre.id_pregunta}</TableCell>
                <TableCell style={{ color: "white", textAlign: "center" }}>{pre.id_tutoria}</TableCell>
                <TableCell style={{ color: "white", textAlign: "center" }}>{pre.nro_pregunta}</TableCell>
                <TableCell style={{ color: "white", textAlign: "center" }}>{pre.enunciado}</TableCell>
                <TableCell style={{ color: "white", textAlign: "center" }}>{pre.resp_correcta}</TableCell>
                <TableCell style={{ color: "white", textAlign: "center" }}>{pre.estado}</TableCell>
                <TableCell style={{ textAlign: "center" }}>
                  <Button variant="contained" color="info" size="small" onClick={() => navigate(`/pregunta/${pre.id_pregunta}/edit`)} style={{ marginRight: "8px" }}>
                    Editar
                  </Button>
                  <Button variant="contained" color="error" size="small" onClick={() => handleEliminar(pre.id_pregunta)} style={{ marginRight: "8px" }}>
                    Eliminar
                  </Button>
                  <Button variant="contained" color="warning" size="small" onClick={() => handleAddOpcion(pre)}>
                    Add Opcion
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
}

export default Pregunta;
