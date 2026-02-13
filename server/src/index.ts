import express from "express";
import cors from "cors";
import todoRoutes from "./routes/todo.route.ts";


const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", todoRoutes);

// app.get("/api/hello", (req, res) => {
//   res.json({ message: "Hello from Express!" });
// });

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
