const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

// Https://nn-server.duckdns.org:3000
app.get('/' , (req ,res)=>{
    res.send("Hello")
})

app.get('/h1', (req,res)=>{
    res.send('<h1>Hello world</h1>')
})

app.get('/json', (req,res)=>{
    res.json({"key" : "value"})
})

let items = [
    {id : 1 , Name : "Item1" },
    {id : 2 , Name : "Item2" },
    {id : 3 , Name : "Item3" },
    {id : 4 , Name : "Item4" },
    {id : 5 , Name : "Item5" },
]

app.post('/items' , (req , res)=>{
    const {id ,name } = req.body;
    const newItem = {
        id : items.length+1 , name : name
    }
    items.push(newItem);
    res.status(201).json(newItem);
})

app.get('/items' , (req , res)=>{
    res.json(items);
})

app.put('/items/:id' , (req , res )=>{
    const {id} =req.params;
    const { name } = req.body;
    const itemIndex = items.findIndex(items => items.id === parseInt(id) )
    if(itemIndex === -1){
        res.status(404).send("Item not found");
    }
        items[itemIndex].name = name;
        res.json(items[itemIndex]);
})

app.delete('/items/:id' , (req , res)=>{
    const { id } = req.params;
    const itemIndex = items.find(items => items.id === parseInt(id) );
    if(itemIndex === -1){
        res.status(404).send("Item not found");
    }
    items.splice(itemIndex , 1);
    res.status(204).send()
})

app.listen(port, ()=> {
    console.log(`Server is Running http://localhost:${port}`);
})