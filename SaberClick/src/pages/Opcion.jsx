import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import UsuarioNav from "./UsuarioNav";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  Typography,
} from "@mui/material";
import GetSesion from "../tools/GetSesion";

function Opcion() {
  const [opcion, setOpcion] = useState([]);
  const navigate = useNavigate();

  // 🔥 Función única para cargar OPCIONES según el rol
  const loadOpciones = async () => {
    try {
      const sesion = GetSesion();
      console.log("Sesión:", sesion);

      if (!sesion) return;

      let url = "http://localhost:4000/opcion"; // ← ADMIN por defecto

      const rol = sesion.rol?.toLowerCase();

      if (rol === "gerente") {
        url = `http://localhost:4000/opciones/gerente/${sesion.id}`;
      } else if (rol === "tutor") {
        url = `http://localhost:4000/opcion/usuario/${sesion.id_usuario}`;
      }

      console.log("URL usada:", url);

      const response = await fetch(url);
      const data = await response.json();

      console.log("Opciones recibidas:", data);
      setOpcion(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error al cargar opciones:", error);
    }
  };

  // 🔥 Eliminar opción
  const handleEliminar = async (idOpcion) => {
    if (!window.confirm("¿Seguro que deseas DESHABILITAR esta opción?")) return;

    try {
      const response = await fetch(
        `http://localhost:4000/opcion/${idOpcion}`,
        { method: "DELETE" }
      );

      if (!response.ok) throw new Error("Error al deshabilitar");

      setOpcion((prev) =>
        prev.map((opc) =>
          opc.id_opcion === idOpcion
            ? { ...opc, estado: "Deshabilitado" }
            : opc
        )
      );
    } catch (error) {
      console.error("Error al deshabilitar Opción:", error);
    }
  };

  // 🔥 useEffect limpio y universal
  useEffect(() => {
    loadOpciones();
  }, []);

  return (
    <div
      style={{
        margin: 0,
        padding: 0,
        width: "100vw",
        height: "100vh",
        backgroundColor: "#121212",
        display: "flex",
        flexDirection: "column",
        alignItems: "stretch",
      }}
    >
      <UsuarioNav context="opcion" />
      <Typography
        variant="h4"
        align="center"
        style={{ color: "white", margin: "1rem 0" }}
      >
        Lista de Opciones
      </Typography>

      <TableContainer
        component={Paper}
        style={{
          backgroundColor: "#1e272e",
          width: "100%",
          height: "100%",
        }}
      >
        <Table stickyHeader>
          <TableHead>
            <TableRow>
              {[
                "ID_Opcion",
                "Enunciado Pregunta",
                "ID_Inciso",
                "Contenido",
                "Estado",
                "Acciones",
              ].map((columna) => (
                <TableCell
                  key={columna}
                  style={{
                    color: "white",
                    fontWeight: "bold",
                    textAlign: "center",
                    backgroundColor: "#1e272e",
                  }}
                >
                  {columna}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>

          <TableBody>
            {opcion.map((opc) => (
              <TableRow key={opc.id_opcion}>
                <TableCell style={{ color: "white", textAlign: "center" }}>
                  {opc.id_opcion}
                </TableCell>
                <TableCell style={{ color: "white", textAlign: "center" }}>
                  {opc.enunciado_pregunta}
                </TableCell>
                <TableCell style={{ color: "white", textAlign: "center" }}>
                  {opc.id_insiso}
                </TableCell>
                <TableCell style={{ color: "white", textAlign: "center" }}>
                  {opc.contenido}
                </TableCell>
                <TableCell style={{ color: "white", textAlign: "center" }}>
                  {opc.estado}
                </TableCell>

                <TableCell style={{ textAlign: "center" }}>
                  <Button
                    variant="contained"
                    color="info"
                    size="small"
                    onClick={() =>
                      navigate(`/opcion/${opc.id_opcion}/edit`)
                    }
                    style={{ marginRight: "8px" }}
                  >
                    Editar
                  </Button>
                  <Button
                    variant="contained"
                    color="error"
                    size="small"
                    onClick={() => handleEliminar(opc.id_opcion)}
                  >
                    Eliminar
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

export default Opcion;
