const mongoose = require("mongoose")

const connectDB = async () => {

try{



    await mongoose.connect(process.env.MONGODB_URL);
    console.log("Mangodb Connected")
}

catch(err){


console.log("Mongo db ",err)

}


};

module.exports =connectDB;