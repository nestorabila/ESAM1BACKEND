const express = require('express');

const router = express.Router();

const nuevoExcelController = require('../controladores/ExcelValeControlador');
const notasController = require("../controladores/NotasControlador");
const proyectoController = require('../controladores/ProyectoValeControlador');
const analisisController =require('../controladores/AnalisisValeControlador');

router.get('/excelvale', nuevoExcelController.obtenerNuevoExcel);
router.post('/extraernota', notasController.obtenerNotas);
router.get('/listarnotas', notasController.listarNotas);
router.delete('/limpiarnotas', notasController.limpiarNotas);

// rutas de proyecto:
router.post('/extraerproyectoVale', proyectoController.obtenerProyecto);
router.get('/listarproyectoVale', proyectoController.listarProyectos);
router.delete('/limpiarproyectoVale', proyectoController.limpiarProyectos);

//aqui aumentar api para analidar datos y para listar los reportes
router.post('/analizarVale',analisisController.analizar);

router.post('/actualizarResultado',nuevoExcelController.actualizarResultado);

module.exports = router;