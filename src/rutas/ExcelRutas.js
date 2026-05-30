const express = require('express');

const router = express.Router();

const excelController = require('../controladores/ExcelControlador');
const mallaController =require('../controladores/MallasControlador');
const proyectoController = require('../controladores/ProyectoControlador');
const analisisController =require('../controladores/AnalisisControlador');

router.get('/excel', excelController.obtenerExcel);
router.post('/mallas', mallaController.obtenerModulos);
router.get('/listarmallas',mallaController.listarMallas);
router.delete('/mallas',mallaController.limpiarMallas);


// rutas de proyecto:
router.post('/proyecto', proyectoController.obtenerProyecto);
router.get('/listarproyecto', proyectoController.listarProyectos);
router.delete('/limpiarproyecto', proyectoController.limpiarProyectos);

//aqui aumentar api para analidar datos y para listar los reportes
router.post('/analizar',analisisController.analizar);


module.exports = router;