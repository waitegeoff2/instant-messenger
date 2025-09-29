// npm install express express-session pg passport passport-local ejs dotenv express-validator bcryptjs 
const path = require("node:path");
const express = require("express");
const app = express();
const session = require("express-session");
const passport = require("passport");
require('dotenv').config();
require('./config/passport');
const prisma = require('./db/prisma')
const { PrismaSessionStore } = require('@quixo3/prisma-session-store');
const cors = require('cors');

//this allows the app to parse form data into req.
app.use(express.urlencoded({ extended: true }));

//LOOK AT THE EXPRESS CORS MIDDLEWARE NEXT TIME (https://expressjs.com/en/resources/middleware/cors.html#enabling-cors-pre-flight)
app.use(cors({
  origin: 'http://localhost:5173', // process.env.FRONTEND_URL,
  credentials: true
}));

console.log(process.env.FRONTEND_URL)

app.use(express.json())

//static assets path (CSS, etc.)
const assetsPath = path.join(__dirname, "public");
app.use(express.static(assetsPath));

//store sessions using prisma
//store sessions using prisma
app.use(
  session({
     cookie: {
     sameSite: 'none',
     maxAge: 7 * 24 * 60 * 60 * 1000 // ms
    },
    secret: process.env.SESSION_SECRET,
    resave: true,
    saveUninitialized: true,
    store: new PrismaSessionStore(
      prisma,
      {
        checkPeriod: 2 * 60 * 1000,  //ms
        dbRecordIdIsSessionId: true,
        dbRecordIdFunction: undefined,
      }
    )
  })
);
app.use(passport.session());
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

app.use("/", indexRouter)
app.use('/access', loginRouter)
app.use('/chat', chatRoomRouter)
app.use('/profile', profileRouter)
app.use('/contact', contactRouter)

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