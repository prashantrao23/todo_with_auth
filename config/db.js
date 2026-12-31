const mongoose = require('mongoose');
require('dotenv').config()

async function connect_DB() {
    await mongoose.connect(process.env.MONGOOSE_URI).then(() => {
        console.log("DB Connect");
    }).catch((err) => {
        console.log(err)
    });
}

module.exports = connect_DB