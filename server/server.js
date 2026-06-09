const express = require ('express');
const cors = require ("cors");
const bodyparser =  require ("body-parser");
const sqlite3 = require ('sqlite3').verbose();
const app = express()
const PORT = 3000

const authRoute = require("./routes/authRoute")
app.get('/', (req,res) => {
    res.send ('Ndaa, we are up');
});

app.use(cors());
app.use(bodyparser.json({limit:"500mb"}))
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});

const db = new sqlite3.Database("./Just.db", sqlite3.OPEN_READWRITE, (err)=>{
    if(err){
        console.error("Error connecting to db, REASON:", err.message);   
    }
    else{
        console.log("Succesfully connected to the database");
        db.run("PRAGMA busy_timeout = 6000");
        db.run("PRAGMA journal_mode = WAL"); // Allows read and write at the same time
    }
});

app.use("/api/auth", authRoute);