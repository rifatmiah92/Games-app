import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { db } from "./server/db.js";
import { getGameRecommendations } from "./server/gemini.js";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Body parsers
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // ----------------------------------------
  // API Routes (Declared BEFORE Vite middleware)
  // ----------------------------------------

  // Get games catalog
  app.get("/api/games", (req, res) => {
    try {
      let games = db.getGames();
      
      // Basic server filters
      const { search, platform, category, maxPrice, minPrice, sort } = req.query;

      if (search) {
        const q = search.toLowerCase();
        games = games.filter(g => 
          g.title.toLowerCase().includes(q) || 
          g.category.toLowerCase().includes(q)
        );
      }

      if (platform && platform !== "all") {
        games = games.filter(g => g.platform.toLowerCase() === platform.toLowerCase());
      }

      if (category && category !== "all") {
        games = games.filter(g => g.category.toLowerCase() === category.toLowerCase());
      }

      const minP = parseFloat(minPrice);
      if (!isNaN(minP)) {
        games = games.filter(g => g.price >= minP);
      }

      const maxP = parseFloat(maxPrice);
      if (!isNaN(maxP)) {
        games = games.filter(g => g.price <= maxP);
      }

      // Sorting
      if (sort === "price-low") {
        games = [...games].sort((a, b) => a.price - b.price);
      } else if (sort === "price-high") {
        games = [...games].sort((a, b) => b.price - a.price);
      } else if (sort === "rating") {
        games = [...games].sort((a, b) => b.rating - a.rating);
      } else if (sort === "newest") {
        games = [...games].sort((a, b) => new Date(b.releaseDate) - new Date(a.releaseDate));
      }

      res.json({ success: true, games });
    } catch (e) {
      res.status(500).json({ success: false, error: e.message });
    }
  });

  // Get single game details
  app.get("/api/games/:id", (req, res) => {
    const game = db.getGame(req.params.id);
    if (game) {
      res.json({ success: true, game });
    } else {
      res.status(404).json({ success: false, error: "Game not found" });
    }
  });

  // Edit / Add / Delete Games (Admin)
  app.post("/api/games", (req, res) => {
    try {
      const added = db.addGame(req.body);
      res.json({ success: true, game: added });
    } catch (e) {
      res.status(500).json({ success: false, error: e.message });
    }
  });

  app.put("/api/games/:id", (req, res) => {
    try {
      const updated = db.updateGame(req.params.id, req.body);
      if (updated) {
        res.json({ success: true, game: updated });
      } else {
        res.status(404).json({ success: false, error: "Game not found" });
      }
    } catch (e) {
      res.status(500).json({ success: false, error: e.message });
    }
  });

  app.delete("/api/games/:id", (req, res) => {
    try {
      const success = db.deleteGame(req.params.id);
      res.json({ success });
    } catch (e) {
      res.status(500).json({ success: false, error: e.message });
    }
  });

  // Reviews
  app.post("/api/games/:id/reviews", (req, res) => {
    const { user, rating, comment } = req.body;
    const updated = db.addReview(req.params.id, { user, rating, comment });
    if (updated) {
      res.json({ success: true, game: updated });
    } else {
      res.status(404).json({ success: false, error: "Game not found or error adding review" });
    }
  });

  // Blogs
  app.get("/api/blogs", (req, res) => {
    res.json({ success: true, blogs: db.getBlogs() });
  });

  app.post("/api/blogs", (req, res) => {
    try {
      const added = db.addBlog(req.body);
      res.json({ success: true, blog: added });
    } catch (e) {
      res.status(500).json({ success: false, error: e.message });
    }
  });

  app.put("/api/blogs/:id", (req, res) => {
    try {
      const updated = db.updateBlog(req.params.id, req.body);
      if (updated) {
        res.json({ success: true, blog: updated });
      } else {
        res.status(404).json({ success: false, error: "Blog not found" });
      }
    } catch (e) {
      res.status(500).json({ success: false, error: e.message });
    }
  });

  app.delete("/api/blogs/:id", (req, res) => {
    try {
      const success = db.deleteBlog(req.params.id);
      res.json({ success });
    } catch (e) {
      res.status(500).json({ success: false, error: e.message });
    }
  });

  // Contact messaging
  app.post("/api/contact", (req, res) => {
    const message = db.addContactMessage(req.body);
    res.json({ success: true, message });
  });

  app.delete("/api/contact/:id", (req, res) => {
    try {
      const success = db.deleteContactMessage(req.params.id);
      res.json({ success });
    } catch (e) {
      res.status(500).json({ success: false, error: e.message });
    }
  });

  // AI Game Recommendations
  app.post("/api/ai/chat", async (req, res) => {
    const { prompt, history } = req.body;
    if (!prompt) {
      return res.status(400).json({ success: false, error: "Prompt is required" });
    }
    const responseText = await getGameRecommendations(prompt, history);
    res.json({ success: true, response: responseText });
  });

  // Cart operations (Persisted under user email)
  app.get("/api/cart/:email", (req, res) => {
    res.json({ success: true, cart: db.getCart(req.params.email) });
  });

  app.post("/api/cart/:email", (req, res) => {
    const updated = db.updateCart(req.params.email, req.body.cartItems);
    res.json({ success: true, cart: updated });
  });

  // Wishlist operations
  app.get("/api/wishlist/:email", (req, res) => {
    res.json({ success: true, wishlist: db.getWishlist(req.params.email) });
  });

  app.post("/api/wishlist/:email/toggle", (req, res) => {
    const list = db.toggleWishlist(req.params.email, req.body.gameId);
    res.json({ success: true, wishlist: list });
  });

  // Orders creation
  app.post("/api/orders", (req, res) => {
    try {
      const order = db.createOrder(req.body);
      res.json({ success: true, order });
    } catch (e) {
      res.status(500).json({ success: false, error: e.message });
    }
  });

  // Admin and User dashboards
  app.get("/api/admin/dashboard", (req, res) => {
    try {
      const games = db.getGames();
      const orders = db.getOrders();
      const users = db.getUsers();
      const contactMessages = db.getContactMessages();

      // Simple metric aggregations
      const totalRevenue = orders.reduce((sum, o) => sum + (o.total || 0), 0);
      const totalSalesCount = orders.reduce((sum, o) => sum + o.items.reduce((acc, i) => acc + (i.quantity || 1), 0), 0);

      const recentOrders = [...orders].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 5);

      res.json({
        success: true,
        stats: {
          totalRevenue: parseFloat(totalRevenue.toFixed(2)),
          totalSalesCount,
          gamesCount: games.length,
          usersCount: users.length,
          messagesCount: contactMessages.length
        },
        games,
        orders,
        users,
        recentOrders,
        contactMessages
      });
    } catch (e) {
      res.status(500).json({ success: false, error: e.message });
    }
  });

  // User simulated authentication
  app.post("/api/auth/login", (req, res) => {
    const { email, password } = req.body;
    let user = db.findUserByEmail(email);
    if (!user) {
      // Simulate auto-registration to make testing delightfully frictionless!
      user = db.addUser({ email, name: email.split("@")[0], role: email.toLowerCase() === "hrrifat92@gmail.com" ? "admin" : "user" });
    }
    res.json({ success: true, user });
  });

  // Update user profile credentials
  app.put("/api/users/:id", (req, res) => {
    try {
      const { id } = req.params;
      const { name, email, role } = req.body;
      const users = db.getUsers();
      const user = users.find(u => u.id === id);
      
      if (user) {
        if (name) user.name = name;
        if (email) {
          const oldEmail = user.email;
          user.email = email;
          
          if (oldEmail !== email) {
            // Transfer cart and wishlist
            if (db.data.carts && db.data.carts[oldEmail]) {
              db.data.carts[email] = db.data.carts[oldEmail];
              delete db.data.carts[oldEmail];
            }
            if (db.data.wishlists && db.data.wishlists[oldEmail]) {
              db.data.wishlists[email] = db.data.wishlists[oldEmail];
              delete db.data.wishlists[oldEmail];
            }
            // Update email in orders
            db.getOrders().forEach(o => {
              if (o.email === oldEmail) {
                o.email = email;
              }
            });
          }
        }
        if (role) user.role = role;
        db.save();
        res.json({ success: true, user });
      } else {
        res.status(404).json({ success: false, error: "User profile not found in virtual database." });
      }
    } catch (e) {
      res.status(500).json({ success: false, error: e.message });
    }
  });

  // Dynamic virtual image router representing 1.jpeg to 50.jpeg using cyclic copies
  app.get("/images/:filename", (req, res, next) => {
    try {
      const { filename } = req.params;
      const match = filename.match(/^(\d+)\.jpeg$/i);
      if (match) {
        const num = parseInt(match[1], 10);
        
        // Check if requested file already physically exists
        const publicImagePath = path.join(process.cwd(), "public", "images", filename);
        if (fs.existsSync(publicImagePath)) {
          return res.sendFile(publicImagePath);
        }
        
        // Fallback cyclically to 1.jpeg, 2.jpeg, or 3.jpeg which physically exist
        const selectedNum = ((num - 1) % 3) + 1;
        const fallbackPath = path.join(process.cwd(), "public", "images", `${selectedNum}.jpeg`);
        if (fs.existsSync(fallbackPath)) {
          return res.sendFile(fallbackPath);
        }
      }
    } catch (e) {
      console.error("Virtual image server error:", e);
    }
    next();
  });

  // ----------------------------------------
  // Vite Middleware Setup & Static Assets
  // ----------------------------------------

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Jamkey Server] Running securely on port ${PORT}`);
  });
}

startServer();
