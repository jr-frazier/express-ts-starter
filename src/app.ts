import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import domainRoutes from './routes/domains';

import routes from './routes';
import { notFound } from './middlewares/notFound.middleware';
import { errorHandler } from './middlewares/error.middleware';

export const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan('combined'));

app.use('/api', routes);

app.use('/api/domains', domainRoutes);

app.use(notFound);
app.use(errorHandler);
