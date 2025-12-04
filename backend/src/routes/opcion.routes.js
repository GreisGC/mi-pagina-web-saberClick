const { Router } = require('express');
const router = Router();

const {
    getAllOpcion,
    getOpcion,
    createOpcion,
    deleteOpcion,
    updateOpcion,
    getOpcionesByGerente,
    getOpcionesByUsuario
} = require('../controllers/opcion.controller');


router.get('/opcion', getAllOpcion);
router.get('/opcion/:id', getOpcion);
router.post('/opcion', createOpcion);
router.delete('/opcion/:id', deleteOpcion);
router.put('/opcion/:id', updateOpcion);
router.get("/opciones/gerente/:id_gerente", getOpcionesByGerente);
router.get("/opcion/usuario/:id_usuario", getOpcionesByUsuario);


module.exports = router;