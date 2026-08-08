import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import productosRouter from './routes/productos.routes.js'; // ⚠️ Extensión .js requerida

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());

// Rutas
app.use('/api/productos', productosRouter);

// Ruta base de prueba
app.get('/', (_req, res) => {
  res.send('API de inventario funcionando correctamente 🚀');
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`⚡ Servidor ejecutándose en http://localhost:${PORT}`);
});