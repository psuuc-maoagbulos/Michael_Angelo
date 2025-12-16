const express = require('express');
const session = require('express-session');
const connectDB = require('./db/connection');

const app = express();
app.use(express.json());
app.use(express.urlencoded({extended:true}));

app.use(session({
    secret:'my-secret-key',
    resave:false,
    saveUninitialized:false,
    cookie:{secure:false}
}));

app.set('view engine', 'ejs');
app.use(express.static('public'));

connectDB();

app.get('/',(req,res)=>{
    res.redirect('/users');
})

const userRoute = require('./routes/userRoutes');
app.use('/users',userRoute);

app.listen(3000,()=>{
    console.log("server running on http://localhost:3000");
});
