import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import mongoose from "mongoose";
import fs from "node:fs";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// MongoDB Models
const ProductSchema = new mongoose.Schema({
  name: String,
  price: Number,
  farmerId: String,
  farmerName: String,
  rating: { type: Number, default: 0 },
  reviews: [{
    userId: String,
    userName: String,
    rating: Number,
    comment: String,
    date: { type: Date, default: Date.now }
  }],
  category: String,
  description: String,
  stock: { type: String, default: "In Stock" }
});

const FarmerSchema = new mongoose.Schema({
  name: String,
  location: String,
  rating: { type: Number, default: 0 },
  reviews: { type: Number, default: 0 },
  description: String
});

const OrderSchema = new mongoose.Schema({
  userId: String,
  productId: String,
  productName: String,
  quantity: Number,
  totalPrice: Number,
  status: { type: String, default: "Placed" },
  placedAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

const NotificationSchema = new mongoose.Schema({
  userId: String,
  message: String,
  read: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});
const UserSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  role: String
});
const MessageSchema = new mongoose.Schema({
  sender: String,
  text: String,
  createdAt: { type: Date, default: Date.now }
});

const Product = mongoose.model("Product", ProductSchema);
const Farmer = mongoose.model("Farmer", FarmerSchema);
const Order = mongoose.model("Order", OrderSchema);
const Notification = mongoose.model("Notification", NotificationSchema);
const User = mongoose.model("User", UserSchema);
const Message = mongoose.model("Message", MessageSchema);

// Mock Database for fallback
let products = [
  { name: "Fresh Red Apples", price: 120, farmerId: "f1", farmerName: "Ramesh Farm", rating: 4.5, reviews: [{userId: "u1", userName: "Joe", rating: 5, comment: "Crispy and sweet!", date: new Date()}], category: "Fruits", description: "Fresh and juicy apples directly from our farm. 100% organic and chemical free.", stock: "In Stock" },
  { name: "Organic Bananas", price: 50, farmerId: "f2", farmerName: "Suresh Farm", rating: 4.3, reviews: [], category: "Fruits", description: "Naturally ripened delicious bananas.", stock: "In Stock" },
  { name: "Fresh Oranges", price: 80, farmerId: "f3", farmerName: "Mahesh Farm", rating: 4.6, reviews: [], category: "Fruits", description: "Citrusy and full of Vitamin C.", stock: "In Stock" },
  { name: "Organic Spinach", price: 40, farmerId: "f4", farmerName: "Sohan Farm", rating: 4.2, reviews: [], category: "Vegetables", description: "Fresh green spinach leaves.", stock: "In Stock" },
  { name: "Farm Carrots", price: 30, farmerId: "f1", farmerName: "Ramesh Farm", rating: 4.4, reviews: [], category: "Vegetables", description: "Crunchy orange carrots.", stock: "In Stock" },
];

let farmers = [
  {  name: "Ramesh Farm", location: "Maharashtra, India", rating: 4.8, reviews: 230, description: "We provide 100% organic fruits and vegetables straight from our fields." },
  {  name: "Suresh Farm", location: "Punjab, India", rating: 4.5, reviews: 150, description: "Specialists in organic grains and seasonal fruits." },
];

let orders = [
  {  userId: "user_1", productId: "p1", productName: "Fresh Red Apples", quantity: 1, totalPrice: 120, status: "Shipped", placedAt: new Date(Date.now() - 86400000), updatedAt: new Date() },
];

let notifications = [
  {  userId: "user_current", message: "Your order #ORD123 has been placed successfully.", read: false, createdAt: new Date(Date.now() - 120000) },
];
let users = [
  {
    name: "Farmer",
    email: "farmer@gmail.com",
    password: "123456",
    role: "farmer"
  },
  {
    name: "Customer",
    email: "customer@gmail.com",
    password: "123456",
    role: "customer"
  }
];

let messages = [
  {  sender: "Ramesh Farm", text: "Hello! How can I help you today?", createdAt: new Date(Date.now() - 300000) }
];

async function startServer() {
  const app = express();
  const PORT = 5000;

  app.use(express.json());
  
  // MongoDB Connection
  const MONGODB_URI = process.env.MONGODB_URI;
  let isConnected = false;

  console.log("[SERVER] Initializing database connection...");

  if (MONGODB_URI) {
    mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 5000 })
      .then(async () => {
        console.log("[SERVER] Connected to MongoDB Successfully");
        isConnected = true;
        
        try {
          const productCount = await Product.countDocuments();
          if (productCount === 0) {
            console.log("[SERVER] Database is empty. Seeding initial data...");
            await Product.insertMany(products);
            await Farmer.insertMany(farmers);
            console.log("[SERVER] Seeding completed.");
          }
        } catch (seedErr) {
          console.error("[SERVER] Seeding Error:", seedErr);
        }
      })
      .catch((err) => {
        console.error("[SERVER] MongoDB connection error:", err.message);
        console.warn("[SERVER] Running in Mock Data mode.");
      });
  } else {
    console.warn("[SERVER] MONGODB_URI not found. Running in Mock Data mode.");
  }

  // Comprehensive Request Logger
  app.use((req, res, next) => {
    const start = Date.now();
    res.on('finish', () => {
      const duration = Date.now() - start;
      if (req.url.startsWith('/api')) {
        console.log(`[SERVER-API] ${req.method} ${req.url} - ${res.statusCode} (${duration}ms)`);
      } else {
        console.log(`[SERVER] ${req.method} ${req.url} - ${res.statusCode} (${duration}ms)`);
      }
    });
    next();
  });

  // API Routes
  app.get("/api/health", (req, res) => {
    res.json({ 
      status: "ok", 
      message: "Farmer Market API is running", 
      database: isConnected ? "MongoDB" : "Mock",
      env: process.env.NODE_ENV || 'development'
    });
  });

  app.get("/api/farmers", async (req, res) => {
    try {
      if (isConnected) {
        const result = await Farmer.find();
        res.json(result);
      } else {
        res.json(farmers);
      }
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/farmers/:id", async (req, res) => {
    try {
      if (isConnected) {
        const farmer = await Farmer.findById(req.params.id);
        if (farmer) res.json(farmer);
        else res.status(404).json({ message: "Farmer not found" });
      } else {
        const farmer = farmers.find(f => f._id === req.params.id);
        if (farmer) res.json(farmer);
        else res.status(404).json({ message: "Farmer not found" });
      }
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  });

  // Dashboard Stats
  app.get("/api/stats", async (req, res) => {
    try {
      let totalOrders, totalEarnings, totalProducts;
      if (isConnected) {
        totalOrders = await Order.countDocuments();
        const mongoOrders = await Order.find();
        totalEarnings = mongoOrders.reduce((sum, order) => sum + (order.totalPrice || 0), 0);
        totalProducts = await Product.countDocuments();
      } else {
        totalOrders = orders.length;
        totalEarnings = orders.reduce((sum, order) => sum + (order.totalPrice || 0), 0);
        totalProducts = products.length;
      }

      res.json({
        totalProducts,
        totalOrders,
        totalEarnings,
      });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/products", async (req, res) => {
    try {
      if (isConnected) {
        const result = await Product.find();
        res.json(result);
      } else {
        res.json(products);
      }
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/orders", async (req, res) => {
    try {
      if (isConnected) {
        const result = await Order.find().sort({ placedAt: -1 });
        res.json(result);
      } else {
        res.json([...orders].sort((a, b) => b.placedAt - a.placedAt));
      }
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  });

  app.patch("/api/orders/:id/status", async (req, res) => {
    try {
      const { status } = req.body;
      if (isConnected) {
        const order = await Order.findByIdAndUpdate(
          req.params.id, 
          { status, updatedAt: new Date() },
          { new: true }
        );
        if (order) res.json(order);
        else res.status(404).json({ message: "Order not found" });
      } else {
        const orderIndex = orders.findIndex(o => o._id === req.params.id);
        if (orderIndex !== -1) {
          orders[orderIndex] = { ...orders[orderIndex], status, updatedAt: new Date() };
          res.json(orders[orderIndex]);
        } else {
          res.status(404).json({ message: "Order not found" });
        }
      }
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  });

  app.post("/api/orders", async (req, res) => {
    try {
      if (isConnected) {
        const newOrder = new Order({
          ...req.body,
          status: "Placed",
          placedAt: new Date(),
          updatedAt: new Date(),
        });
        await newOrder.save();

        const notification = new Notification({
          userId: req.body.userId || "user_current",
          message: `Your order #${newOrder._id} for ${req.body.productName} has been placed successfully!`,
          read: false,
          createdAt: new Date()
        });
        await notification.save();
        res.status(201).json(newOrder);
      } else {
        const newOrder = {
          _id: `ORD${Math.floor(1000 + Math.random() * 9000)}`,
          ...req.body,
          status: "Placed",
          placedAt: new Date(),
          updatedAt: new Date(),
        };
        orders.push(newOrder);
        notifications.push({
          _id: `n_${Date.now()}`,
          userId: req.body.userId || "user_current",
          message: `Your order #${newOrder._id} for ${req.body.productName} has been placed successfully!`,
          read: false,
          createdAt: new Date()
        });
        res.status(201).json(newOrder);
      }
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  });

  app.post("/api/products/:id/reviews", async (req, res) => {
    try {
      const { userId, userName, rating, comment } = req.body;
      if (isConnected) {
        const product = await Product.findById(req.params.id);
        if (product) {
          const newReview = { userId, userName, rating, comment, date: new Date() };
          product.reviews.push(newReview);
          const totalRating = product.reviews.reduce((sum, r) => sum + r.rating, 0);
          product.rating = totalRating / product.reviews.length;
          await product.save();
          res.status(201).json(newReview);
        } else {
          res.status(404).json({ message: "Product not found" });
        }
      } else {
        const product = products.find(p => p._id === req.params.id);
        if (product) {
          const newReview = { userId, userName, rating, comment, date: new Date() };
          product.reviews.push(newReview);
          const totalRating = product.reviews.reduce((sum, r) => sum + r.rating, 0);
          product.rating = totalRating / product.reviews.length;
          res.status(201).json(newReview);
        } else {
          res.status(404).json({ message: "Product not found" });
        }
      }
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/notifications", async (req, res) => {
    try {
      if (isConnected) {
        const notes = await Notification.find().sort({ createdAt: -1 });
        res.json(notes);
      } else {
        res.json([...notifications].sort((a, b) => b.createdAt - a.createdAt));
      }
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  });

  app.patch("/api/notifications/:id/read", async (req, res) => {
    try {
      if (isConnected) {
        const note = await Notification.findByIdAndUpdate(req.params.id, { read: true }, { new: true });
        if (note) res.json(note);
        else res.status(404).json({ message: "Notification not found" });
      } else {
        const note = notifications.find(n => n._id === req.params.id);
        if (note) {
          note.read = true;
          res.json(note);
        } else {
          res.status(404).json({ message: "Notification not found" });
        }
      }
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  });

  app.post("/api/notifications/read-all", async (req, res) => {
    try {
      if (isConnected) {
        await Notification.updateMany({ read: false }, { read: true });
      } else {
        notifications.forEach(n => n.read = true);
      }
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/messages", async (req, res) => {
    try {
      if (isConnected) {
        const result = await Message.find().sort({ createdAt: 1 });
        res.json(result);
      } else {
        res.json([...messages].sort((a, b) => a.createdAt - b.createdAt));
      }
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  });

  app.post("/api/messages", async (req, res) => {
    try {
      if (isConnected) {
        const newMessage = new Message({
          sender: req.body.sender || "Customer",
          text: req.body.text,
          createdAt: new Date()
        });
        await newMessage.save();
        res.status(201).json(newMessage);
      } else {
        const newMessage = {
          _id: `m_${Date.now()}`,
          sender: req.body.sender || "Customer",
          text: req.body.text,
          createdAt: new Date()
        };
        messages.push(newMessage);
        res.status(201).json(newMessage);
      }
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  });
  app.post("/api/auth/login", async (req, res) => {
  try {
    const { email, password, role } = req.body;

    let user;

    if (isConnected) {
      user = await User.findOne({ email, password, role });
    } else {
      user = users.find(
        u =>
          u.email === email &&
          u.password === password &&
          u.role === role
      );
    }

    if (!user) {
      return res.status(401).json({
        message: "Invalid credentials"
      });
    }

    res.json({
      token: "demo-token",
      user: {
        name: user.name,
        email: user.email,
        role: user.role
      }
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

  // 404 handler for API
  app.use("/api", (req, res) => {
    console.warn(`Unhandled API request: ${req.method} ${req.url}`);
    res.status(404).json({ message: `API route not found: ${req.url}` });
  });


  // Production fallback
  if (process.env.NODE_ENV === "production") {
    const distPath = path.join(__dirname, "..", "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[SERVER] Farmer Market Backend listening on port ${PORT}`);
    console.log(`[SERVER] API health check available at http://localhost:${PORT}/api/health`);
  }).on('error', (err) => {
    console.error('[SERVER] Critical error starting server:', err);
  });
}

process.on('uncaughtException', (err) => {
  console.error('[SERVER] Uncaught Exception:', err);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('[SERVER] Unhandled Rejection at:', promise, 'reason:', reason);
});

startServer().catch(err => {
  console.error("[SERVER] Failed to start server main loop:", err);
});
