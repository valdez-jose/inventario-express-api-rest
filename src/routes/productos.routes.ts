
import { Router, Request, Response } from 'express';
import { pool } from '../config/db.js';

const router = Router();

// 1. GET: Obtener todos los productos
router.get('/', async (_req: Request, res: Response) => {
  try {
    const { rows } = await pool.query('SELECT * FROM productos ORDER BY id ASC');
    res.json(rows);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// 2. GET: Obtener un solo producto por ID
router.get('/:id', async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;
  try {
    const { rows } = await pool.query('SELECT * FROM productos WHERE id = $1', [id]);

    if (rows.length === 0) {
      res.status(404).json({ mensaje: 'Producto no encontrado' });
      return;
    }

    res.json(rows[0]);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// 3. POST: Crear producto
router.post('/', async (req: Request, res: Response) => {
  const { nombre, precio, stock } = req.body;
  try {
    const query = 'INSERT INTO productos (nombre, precio, stock) VALUES ($1, $2, $3) RETURNING *';
    const { rows } = await pool.query(query, [nombre, precio, stock || 0]);
    res.status(201).json(rows[0]);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// 4. PUT: Actualizar producto por ID
router.put('/:id', async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;
  const { nombre, precio, stock } = req.body;
  try {
    const query = `
      UPDATE productos 
      SET nombre = $1, precio = $2, stock = $3 
      WHERE id = $4 
      RETURNING *
    `;
    const { rows } = await pool.query(query, [nombre, precio, stock, id]);

    if (rows.length === 0) {
      res.status(404).json({ mensaje: 'Producto no encontrado' });
      return;
    }

    res.json({ mensaje: 'Producto actualizado correctamente', producto: rows[0] });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// 5. DELETE: Eliminar producto por ID
router.delete('/:id', async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;
  try {
    const query = 'DELETE FROM productos WHERE id = $1 RETURNING *';
    const { rows } = await pool.query(query, [id]);

    if (rows.length === 0) {
      res.status(404).json({ mensaje: 'Producto no encontrado' });
      return;
    }

    res.json({ mensaje: 'Producto eliminado correctamente', productoEliminado: rows[0] });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

export default router;