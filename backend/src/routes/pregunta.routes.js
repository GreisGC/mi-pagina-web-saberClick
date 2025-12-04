const { Router } = require("express");
const router = Router();

const {
    getAllPregunta,
    getPregunta,
	getAllPreguntasByGerente,
	createPregunta,
    deletePregunta,
    updatePregunta,
    getPreguntasByInstitutoTutoria,
    getIncisosByPregunta,
	getPreguntasByTutor,
    
} = require("../controllers/pregunta.controller");

router.get("/pregunta", getAllPregunta);
router.get("/pregunta/:id", getPregunta);
router.get("/pregunta/gerente/:id_gerente", getAllPreguntasByGerente);
router.post("/pregunta", createPregunta);
router.delete("/pregunta/:id", deletePregunta);
router.put("/pregunta/:id", updatePregunta);
router.post("/pregunta/listarPreguntas", getPreguntasByInstitutoTutoria);
router.get("/pregunta/incisos/:id_pregunta", getIncisosByPregunta);
router.get("/pregunta/tutor/:id_usuario", getPreguntasByTutor);




module.exports = router;

