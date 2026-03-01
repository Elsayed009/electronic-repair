require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const productRoutes = require("./routes/productRoutes");
const PORT = process.env.PORT;
const app = express();
app.use(express.json());
const Url = process.env.DB_URL;


async function  deconnection(){
  try {
    await mongoose.connect(Url);
    console.log("server connected well")
  } catch(err){
    console.log(err.message);
    // process.exit(1); // يوقف السيرفر لو الاتصال فشل
  }

}
deconnection();

// mongoose
//   .connect()
//   .then(() => console.log("DB Connected"))
//   .catch((err) => console.log(err));
// another code 
// app.get("/connect", async (req, res) => {
//   try {
//     await mongoose.connect(Url);
//     res.status(200).json({ msg: "Server connected well" });
//   } catch (err) {
//     res.status(500).json({ msg: "Server failed", error: err.message });
//   }
// });


app.use("/api", productRoutes);

app.listen(PORT, () => console.log("Server Running on port: ", PORT));
