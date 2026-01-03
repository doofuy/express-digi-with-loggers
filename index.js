// well this is my fooking entry point

import 'dotenv/config'; // we do it as soon as possible that is at the entry point of our application...

import express from "express";
import logger from "./logger.js";
import morgan from "morgan";

const app = express();
const port = process.env.PORT || 3000;




//---

const morganFormat = ":method :url :status :response-time ms";

// morgan middleware:--- make sure this comes after the app = express(), until app is created you can not inject middleware into that.

app.use(
  morgan(morganFormat, {
    stream: {
      write: (message) => {
        const logObject = {
          method: message.split(" ")[0],
          url: message.split(" ")[1],
          status: message.split(" ")[2],
          responseTime: message.split(" ")[3],
        };
        logger.info(JSON.stringify(logObject));
      },
    },
  })
);


//---




// app.get("/git-hub", (req,res) =>{
//     res.send("github.com/duufoy")
// })

//--- my very own crud operation:---
app.use(express.json()) // without this req.body is undefined, it lets the server read JSON data sent by the client

let games = [] // if i restart this server the data is gone
let nextId = 1

// add a new game
app.post("/game", (req, res)=>{
    // logger.info("A post request is made to addd a new game");

    const {name, price} = req.body
    const newGame = {id: nextId++, game: name, price: price}

    games.push(newGame)

    res.status(201).send(newGame);
})

// get all the games
app.get("/games",(req,res)=>{
    res.status(201).send(games)
})

// get game by id
app.get("/games/:id", (req,res)=>{
    const game = games.find(t => t.id === parseInt(req.params.id))

    if(!game){
        return res.status(404).send("Game not found!!!")
    }

    res.status(201).send(game)
})

// update
app.put("/games/:id", (req, res)=>{
    const oldGame = games.find(t => t.id === parseInt(req.params.id))

    if(!oldGame){
       return res.status(404).send("Game not found!!!")
    }

    const {name , price} = req.body

    oldGame.game = name 
    oldGame.price = price

    res.status(200).send(oldGame);
})

// delete
app.delete("/games/:id", (req,res)=>{
    const index = games.findIndex(t => t.id === parseInt(req.params.id))
    if(index === -1){
        return res.status(404).send("Game not found")
    }

    games.splice(index, 1)

    res.status(200).send("The game has been deleted!!!")
})



// ---

app.listen(port, () =>{
    console.log(`Server is running at port: ${port}`)
} )// connect the server to the port, with a callback.