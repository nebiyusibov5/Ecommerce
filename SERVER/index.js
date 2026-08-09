import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import Product from "./models/Product.js";

const app = express();

app.use(express.json());
app.use(cors());

const MONGO_URI =
  "mongodb+srv://nebiyusibov2003_db_user:ebkHgUAvJXCVjXAG@cluster0.gckqdwe.mongodb.net/?appName=Cluster0";

mongoose
  .connect(MONGO_URI)
  .then(() => console.log("MongoDB-yə uğurla qoşuldu! 🚀"))
  .catch((err) => console.error("Baza bağlantı xətası:", err));

app.get("/api/products", async (req, res) => {
  try {
    const products = await Product.find();
    res.status(200).json(products);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Məhsullar gətirilərkən xəta baş verdi", error });
  }
});

app.get("/api/products/:id", async (req, res) => {
  const { id } = req.params;
  const product = await Product.findById(id);

  res.status(200).json(product);
});

app.post("/api/products", async (req, res) => {
  try {
    const { title, price, description, image } = req.body;
    const newProduct = new Product({ title, price, description, image });
    await newProduct.save();
    res.status(201).json(newProduct);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Məhsul əlavə edilərkən xəta baş verdi", error });
  }
});
app.delete("/api/products/:id", async (req, res) => {
  const { id } = req.params;

  const deletedProduct = await Product.findByIdAndDelete(id);

  if (!deletedProduct) {
    return res.status(404).json({ message: "Məhsul tapılmadı!" });
  }

  res.status(200).json({ message: "Məhsul uğurla silindi!" });
});

app.put("/api/products/:id", async (req, res) => {
  const { id } = req.params;

  const updateProduct = await Product.findByIdAndUpdate(id, req.body, {
    new: true,
  });
  if (!updateProduct) {
    return res.status(404).json({ message: "mehsul tapilmadi!" });
  }
  res.status(200).json(updateProduct);
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server ${PORT} portunda işləyir...`);
});
