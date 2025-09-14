const express=require("express");
const authRoutes=require("./routes/authRoutes");
const notesRoutes=require("./routes/notesRoutes");
const path=require("path");
const cookieParser=require("cookie-parser");
const cors=require('cors');

require("dotenv").config();
//Middleware

const app=express();
app.use(express.json());
app.use(cookieParser());
app.use(
    cors({
        origin:"http://localhost:5173",
        credentials:true,
    })
)
app.use("/uploads",express.static(path.join(__dirname,"uploads")));
app.use("/api/auth",authRoutes);
app.use("/api/notes",notesRoutes);
const PORT=process.env.PORT||3000;
app.listen(PORT,()=>{
    console.log(`Server running on Port http://localhost:${PORT}`);
})