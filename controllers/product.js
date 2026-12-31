
const Product = require('../models/Product');

// Public: Get all products
async function getProducts(req, res) {
    try {
        const products = await Product.find();

        res.render('index', {
            ProductData: products,
            isLoggedIn: !!req.user
        });

    } catch (error) {
        console.error(error);
        res.status(500).send('Something went wrong');
    }
}

// Public: Get product details
async function getProductById(req, res) {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).send('Product not found');
        }

        res.render('productDetails', { product });

    } catch (error) {
        console.error(error);
        res.status(500).send('Something went wrong');
    }
}

// Protected: Add product
async function addProduct(req, res) {
    try {
        const { name, description, price, image } = req.body;

        await Product.create({
            name,
            description,
            price,
            image,
            createdBy: req.user._id
        });

        res.redirect('/product');

    } catch (error) {
        console.error(error);
        res.status(500).send('Unable to add product');
    }
}

// Protected: Edit product
async function editProduct(req, res) {
    try {
        const { name, description, price, image } = req.body;

        const product = await Product.findByIdAndUpdate(
            req.params.id,
            {
                name,
                description,
                price,
                image
            },
            { new: true, runValidators: true }
        );

        if (!product) {
            return res.status(404).send('Product not found');
        }

        res.redirect('/product');

    } catch (error) {
        console.error(error);
        res.status(500).send('Unable to update product');
    }
}

// Protected: Delete product
async function deleteProduct(req, res) {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);

        if (!product) {
            return res.status(404).send('Product not found');
        }

        res.redirect('/product');

    } catch (error) {
        console.error(error);
        res.status(500).send('Unable to delete product');
    }
}

module.exports = {
    getProducts,
    getProductById,
    addProduct,
    editProduct,
    deleteProduct
};
