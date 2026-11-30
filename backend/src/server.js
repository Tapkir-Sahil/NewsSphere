import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();

app.use(cors({
  origin: "http://localhost:5173"
}));

app.use(express.json());

//Home route Response
app.get("/",(req, res)=>{
  res.send("This home route of APP")
})


//Test API
app.get("/api/health",(req , res)=>{
  res.status(200).json({
    success: true,
    message: "Backend is running."
  });
});

//Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, ()=>{
  console.log(`server is running on:${PORT}`)
});
