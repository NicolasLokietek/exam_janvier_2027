import { Router } from 'express';

export const foosController = Router();

foosController.get('/', (req, res) => {
  res.status(200).send('foo');
});
