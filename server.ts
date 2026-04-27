import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { Server } from "socket.io";
import { createServer } from "http";

// Initial jobs data
let GOVT_JOBS = [
  { title: 'SSC Multi Tasking Staff (MTS)', eligibility: '10th Pass', dept: 'Central Govt', salary: '₹18,000 - ₹22,000' },
  { title: 'Railway Recruitment Cell (Group D)', eligibility: '10th Pass / ITI', dept: 'Indian Railways', salary: '₹18,000 - ₹25,000' },
  { title: 'Post Office GDS', eligibility: '10th Pass', dept: 'India Post', salary: '₹10,000 - ₹15,000' },
  { title: 'State Police (Constable)', eligibility: '10th/12th Pass', dept: 'State Govt', salary: '₹21,000 - ₹30,000' },
  { title: 'Indian Army (Agniveer)', eligibility: '10th Pass', dept: 'Defense', salary: '₹30,000 + Benefits' },
  { title: 'Indian Navy (MR)', eligibility: '10th Pass', dept: 'Defense', salary: '₹30,000 + Benefits' },
  { title: 'Coast Guard (Navik DB)', eligibility: '10th Pass', dept: 'Defense', salary: '₹21,000 - ₹25,000' },
  { title: 'DRDO (MTS)', eligibility: '10th Pass / ITI', dept: 'Research', salary: '₹18,000 - ₹22,000' },
  { title: 'ISRO (Technician-B)', eligibility: '10th Pass + ITI', dept: 'Space', salary: '₹21,000 - ₹28,000' },
  { title: 'BHEL (Artisan)', eligibility: '10th Pass + ITI', dept: 'PSU', salary: '₹18,000 - ₹24,000' },
];

async function startServer() {
  const app = express();
  const httpServer = createServer(app);
  const io = new Server(httpServer);
  const PORT = 3000;

  app.use(express.json());

  // API routes
  app.get("/api/jobs", (req, res) => {
    res.json(GOVT_JOBS);
  });

  app.post("/api/jobs", (req, res) => {
    const newJob = req.body;
    if (newJob && newJob.title) {
      GOVT_JOBS.unshift(newJob);
      res.status(201).json(newJob);
    } else {
      res.status(400).json({ error: "Invalid job data" });
    }
  });

  // Socket.io for Live Guidance
  io.on("connection", (socket) => {
    console.log("A user connected:", socket.id);

    socket.on("send_message", (data) => {
      // Broadcast message to everyone (simple chat for demo)
      io.emit("receive_message", data);
    });

    socket.on("disconnect", () => {
      console.log("User disconnected");
    });
  });

  // Vite middleware for development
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

  httpServer.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
