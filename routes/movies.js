import express, { Router } from 'express';
const router = express.Router();

//middleware boilerplate
router.use(function(req, res, next){
    next();
});

router
    .get('/', (req, res) => {
        res.send('router get send')
    })
    .post('/', (req, res) => {})
    .put('/', (req, res) => {})
    .delete('/', (req, res) => {});

export default router;