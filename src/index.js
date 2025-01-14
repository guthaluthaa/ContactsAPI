const express = require('express');

const routes = require('./routes');
const app = express();

app.use(express.json()); //receber body
app.use(routes);
app.use((error,request,response,next) => {
    console.log(error);
    response.sendStatus(500);       
});


app.listen(3000,() => console.log("Server running on Port: 3000"));

