import express, { Router } from 'express';
const router = express.Router();

//get all
requestHandler.get('/', (req, res) => {
    res.send('router get send')
})

export default router;