// servidor.js
import express from 'express';
const servidor = express();
const PUERTO = 3000;

// Middleware para interpretar JSON
servidor.use(express.json());

// Simulación de base de datos
let listaUsuarios = [
  { id: 1, nombre: "Ana" },
  { id: 2, nombre: "Luis" },
];

// Ruta principal
servidor.get('/', (req, res) => {
  res.send("Servidor activo y listo para recibir peticiones");
});

// Obtener todos los usuarios
servidor.get('/api/usuarios', (req, res) => {
  res.json(listaUsuarios);
});

// Crear un usuario nuevo
servidor.post('/api/usuarios', (req, res) => {
  const { nombre } = req.body;

  if (!nombre || nombre.trim() === "") {
    return res.status(400).json({ error: "El nombre no puede estar vacío" });
  }

  const usuarioNuevo = {
    id: listaUsuarios.length > 0 ? listaUsuarios[listaUsuarios.length - 1].id + 1 : 1,
    nombre,
  };

  listaUsuarios.push(usuarioNuevo);
  return res.status(201).json({
    mensaje: "Nuevo usuario agregado correctamente",
    usuario: usuarioNuevo,
  });
});

// Arrancar el servidor
servidor.listen(PUERTO, () => {
  console.log(`Servidor escuchando en http://localhost:${PUERTO}`);
});
