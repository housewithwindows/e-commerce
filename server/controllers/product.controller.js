const Laptop = require('../models/product.model');
const AppError = require('../utils/AppError'); 
const catchAsync = require('../utils/catchAsync'); 

// Get all laptops
const getLaptops = catchAsync(async (req, res, next) => {
    const laptops = await Laptop.find();
    res.status(200).json(laptops);
});


const getLaptop = catchAsync(async (req, res, next) => {
    const laptop = await Laptop.findById(req.params.id);
    if (!laptop) {
        return next(new AppError('Laptop not found', 404));
    }
    res.status(200).json(laptop);
});


const createLaptop = catchAsync(async (req, res, next) => {
    const newLaptop = await Laptop.create(req.body);
    res.status(201).json(newLaptop);
});


const deleteLaptop = catchAsync(async (req, res, next) => {
    const laptop = await Laptop.findById(req.params.id);
    if (!laptop) {
        return next(new AppError('Laptop not found', 404));
    }
    await Laptop.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: 'Laptop deleted successfully' });
});


const updateLaptop = catchAsync(async (req, res, next) => {
    const { brand, model, processor, ram, storage, price, releasedYear, isAvailable } = req.body;

    const updatedLaptop = await Laptop.findByIdAndUpdate(req.params.id,{ brand, model, processor, ram, storage, price, releasedYear, isAvailable },{ new: true });

    if (!updatedLaptop) {
        return next(new AppError('Laptop not found', 404));
    }

    res.status(200).json(updatedLaptop);
});

module.exports = {getLaptops,getLaptop,createLaptop,deleteLaptop,updateLaptop};


