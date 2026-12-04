const express = require("express");
const app = express();
app.use(express.json())
//let test = 9;
//test = 4;
let users = [{ id:1, name:"neeraja", course:"node"},
    { id:2, name:"saida", course:"react"},
    { id:3, name:"aadya", course:"data science"},
    { id:4, name:"arha/avyan", course:"UX"}];
//define a route
app.get('/user/:id', (req, res) => {
    const id=req.params.id;
    console.log(id)
    //const {id} = req.params;(
    //const id = req.params;
    //console.log("My name is " + id);
    //console.log("My name is " + JSON.stringify(id));
    const user=users.find((user)=>{
        return user.id===parseInt(id)
    })
    console.log("user",JSON.stringify(user))
    res.json({message:"successfully fetch the user",data:user})
    //res.send('My name is ${id}');
});

app.post('/user', (req, res) => {
    const body = req.body;
    console.log('body', body)
    users=users.concat(req.body)
    res.json({ message: 'successful', data: body,users })
});

app.put('/user/:id',(req,res) => {
    const id = parseInt(req.params.id);
    const updatedData=req.body;
    const userIndex=users.findIndex(user => user.id === id);
    if(userIndex===-1){
        return res.status(404).json({
        message:"user not found"
    });
}

users[userIndex]={...users[userIndex],...updatedData};
res.json( {
    message:"user successfully updated",
    data: users[userIndex]
});

});

app.delete('/user/:id',(req,res)=>{
    const id = parseInt(req.params.id);
    const user=users.find(user=>user.id===id);
    if(!user){
        return res.status(404).json({
            message:"user not found"
        });
    }
    users = users.filter(user =>user.id !==id);
    res.json({
        message:"user successfully deleted",
        users
    });
});
//start the server
const port = 5000;
app.listen(port, () => {
    console.log('server is running on http://localhost:$(port)');

});