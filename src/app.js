import express from 'express';
import supplierRoutes from './routes/suppliers.route.js';

const app = express();
app.use(express.json());


app.use('/suppliers', supplierRoutes);

export default app;
