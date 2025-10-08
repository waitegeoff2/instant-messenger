// npm install express express-session pg passport passport-local ejs dotenv express-validator bcryptjs 
const path = require("node:path");
const express = require("express");
const app = express();
const session = require("express-session");
const passport = require("passport");
require('dotenv').config();
require('./config/passport');
require('./config/multer')
require('./config/supabase')
const prisma = require('./db/prisma')
const { PrismaSessionStore } = require('@quixo3/prisma-session-store');
const cors = require('cors');

// //multer/supabase
// const multer = require('multer');
// const { createClient } = require('@supabase/supabase-js');
// const fs = require('fs'); // For reading temporary file

// // Initialize Supabase client (move to different file)
// const supabaseUrl = process.env.SUPABASE_URL;
// const supabaseAnonKey = process.env.SUPABASE_ANON_KEY;
// const supabase = createClient(supabaseUrl, supabaseAnonKey);

// const storage = multer.memoryStorage();
// const upload = multer({ storage: storage });


//this allows the app to parse form data into req.
app.use(express.urlencoded({ extended: true }));

//LOOK AT THE EXPRESS CORS MIDDLEWARE NEXT TIME (https://expressjs.com/en/resources/middleware/cors.html#enabling-cors-pre-flight)
app.use(cors())

app.use(express.json())

//static assets path (CSS, etc.)
const assetsPath = path.join(__dirname, "public");
app.use(express.static(assetsPath));

app.use(express.urlencoded({ extended: false }));

//CURRENTUSER middleware: to allow access to currentUser in views to render the current user without having to pass it in
// insert this code somewhere between where you instantiate the passport middleware 
app.use((req, res, next) => {
  res.locals.currentUser = req.user;
  next();
});

//router
const indexRouter = require("./routes/indexRouter")
const loginRouter = require('./routes/loginRouter')
const chatRoomRouter = require('./routes/chatRoomRouter')
const profileRouter = require('./routes/profileRouter')
const contactRouter = require('./routes/contactRouter')
const uploadRouter = require('./routes/uploadRouter')

app.use("/", indexRouter)
app.use('/access', loginRouter)
app.use('/chat', chatRoomRouter)
app.use('/profile', profileRouter)
app.use('/contact', contactRouter)
app.use('/upload', uploadRouter)

// Error middleware: Every thrown error in the application or the previous middleware function calling `next` with an error as an argument will eventually go to this middleware function
app.use((error, req, res, next) => {
  console.error(`Uhoh something went wrong: ${error}`);
  //with throw new Error("OH NO!");
  // You will  see an OH NO! in the page, with a status code of 500 that can be seen in the network tab of the dev tools
  res.status(500).send(error);
});


const PORT = 3000;
app.listen(PORT, () => {
  console.log(`App listening on port ${PORT}!`);
});