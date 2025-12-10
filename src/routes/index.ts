import express from 'express';
import todoRoute from './todoRoute';
// import fileRoute from './fileRoutes';

const indexRoute = express.Router();

indexRoute.use('/todo', todoRoute);
// indexRoute.use('/file', fileRoute);

export default indexRoute;