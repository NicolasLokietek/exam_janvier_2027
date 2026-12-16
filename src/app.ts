// import dependencies
import express from 'express';

import { tasksController } from './controllers/tasks.controller';
import { foosController } from './controllers/foos.controller';

// creates an express app
export const app = express();
app.use(express.json());

app.use(express.json());
app.use('/tasks', tasksController);
app.use('/foos', foosController);

app.get('/', (_req, res) => {
  res.send('Hello TypeScript + Express GEEENIAAAAALLLLL!');
});
