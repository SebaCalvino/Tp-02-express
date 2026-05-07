import Alumno from "./models/alumno.js";
import { sumar, restar, multiplicar, dividir } from "./modules/matematica.js";
import { OMDBSearchByPage, OMDBSearchComplete, OMDBGetByImdbID } from "./modules/omdb-wrapper.js";
import express from "express";  // npm i express
import cors    from "cors";     // npm i cors

const app  = express();
const port = 3000;               // http://localhost:3000

// === Middlewares ===
app.use(cors());                 // Habilita CORS (permite llamadas cross-origin)
app.use(express.json());         // Parsea bodies en formato JSON

// === Endpoints ===
app.get('/', (req, res) => {
  res.status(200).send('¡Ya estoy respondiendo!');
});

app.get('/saludar', (req, res) => {
  res.send('Hello World!');
});

// === Arranca el servidor ===
app.listen(port, () => {
  console.log(`Listening on http://localhost:${port}`);
});

app.get('/saludar/:nombre', (req, res) => {
  const nombre = req.params.nombre;
  res.status(200).send(`Hola ${nombre}`);
});

app.get('/validarfecha/:ano/:mes/:dia', (req, res) => {
  const { ano, mes, dia } = req.params;
  const fechaStr = `${ano}-${mes}-${dia}`;
  const timestamp = Date.parse(fechaStr);
  if (isNaN(timestamp)) {
    return res.status(400).send('Fecha inválida');
  } 
  return res.status(200).send('Fecha válida');
});

// === Endpoints Matemáticos ===
app.get('/matematica/sumar', (req, res) => {
  const n1 = parseInt(req.query.n1);
  const n2 = parseInt(req.query.n2);
  res.status(200).send(String(sumar(n1, n2)));
});
app.get('/matematica/restar', (req, res) => {
  const n1 = parseInt(req.query.n1);
  const n2 = parseInt(req.query.n2);
  res.status(200).send(String(restar(n1, n2)));
});
app.get('/matematica/multiplicar', (req, res) => {
  const n1 = parseInt(req.query.n1);
  const n2 = parseInt(req.query.n2);
  res.status(200).send(String(multiplicar(n1, n2)));
});
app.get('/matematica/dividir', (req, res) => {
  const n1 = parseInt(req.query.n1);
  const n2 = parseInt(req.query.n2);
  res.status(200).send(String(dividir(n1, n2)));
})

// === Endpoints OMDB ===
app.get('/omdb/searchbypage', async (req, res) => {
  const search = req.query.search;
  const p      = req.query.p;

  try {
    const resultado = await OMDBSearchByPage(search, p);
    res.status(200).send(resultado);
  } catch (ex) {
    console.log(ex.message);
    res.status(500).send({ respuesta: false, cantidadTotal: 0, datos: [] });
  }
});

app.get('/omdb/searchcomplete', async (req, res) => {
  const search = req.query.search;

  try {
    const resultado = await OMDBSearchComplete(search);
    res.status(200).send(resultado);
  } catch (ex) {
    console.log(ex.message);
    res.status(500).send({ respuesta: false, cantidadTotal: 0, datos: [] });
  }
});

app.get('/omdb/getbyomdbid', async (req, res) => {
  const imdbID = req.query.imdbID;

  try {
    const resultado = await OMDBGetByImdbID(imdbID);
    res.status(200).send(resultado);
  } catch (ex) {
    console.log(ex.message);
    res.status(500).send({ respuesta: false, cantidadTotal: 0, datos: {} });
  }
});

//  === Endpoints Alumnos ===
const alumnosArray = [];
alumnosArray.push(new Alumno("Esteban Dido",   "22888444", 20));
alumnosArray.push(new Alumno("Matias Queroso", "28946255", 51));
alumnosArray.push(new Alumno("Elba Calao",     "32623391", 18));

app.get('/alumnos', (req, res) => {
  res.status(200).send(alumnosArray);
});

app.get('/alumnos/:dni', (req, res) => {
  const alumno = alumnosArray.find(item => item.DNI === req.params.dni);
  if (!alumno) return res.status(404).send('Alumno Not Found');
  res.status(200).send(alumno);
});

app.post('/alumnos', (req, res) => {
  const { username, dni, edad } = req.body;
  alumnosArray.push(new Alumno(username, dni, edad));
  res.status(201).send('Alumno creado');
});

app.delete('/alumnos', (req, res) => {
  const { dni } = req.body;
  const indice = alumnosArray.findIndex(item => item.DNI === dni);
  if (indice < 0) return res.status(404).send('Alumno Not Found');
  alumnosArray.splice(indice, 1);
  res.status(200).send('Alumno eliminado');
});