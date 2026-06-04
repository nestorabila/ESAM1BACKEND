const express = require('express');

const router = express.Router();

const nuevoExcelController = require('../controladores/ExcelProgramaControlador');
const notasController = require("../controladores/NotasControlador");
const proyectoController = require('../controladores/ProgramaControlador');
const analisisController =require('../controladores/AnalisisProgramaControlador');

router.get('/excelPrograma', nuevoExcelController.obtenerNuevoExcel);
// router.post('/extraernota', notasController.obtenerNotas);
// router.get('/listarnotas', notasController.listarNotas);
// router.delete('/limpiarnotas', notasController.limpiarNotas);

// rutas de proyecto:
router.post('/extraerproyectoPrograma', proyectoController.obtenerProyecto);
router.get('/listarproyectoPrograma', proyectoController.listarProyectos);
router.delete('/limpiarproyectoPrograma', proyectoController.limpiarProyectos);

//aqui aumentar api para analidar datos y para listar los reportes
router.post('/analizarPrograma',analisisController.analizar);

router.post('/actualizarResultadoPrograma',nuevoExcelController.actualizarResultado);

module.exports = router;