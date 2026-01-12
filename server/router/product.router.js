const express = require('express');
const { createLaptop, getLaptop, getLaptops, updateLaptop, deleteLaptop } = require('../controllers/product.controller');
const upload = require('../config/multer');
const allowedTo = require('../middleware/role.middleware');



const productRouter = express.Router();

productRouter.post('/',allowedTo('admin','moderator'),upload.array('postImg',4),createLaptop)
productRouter.post('/', createLaptop);
productRouter.get('/:id', getLaptop);
productRouter.get('/', getLaptops);
productRouter.delete('/:id', deleteLaptop);
productRouter.patch('/:id', updateLaptop);

module.exports = productRouter;