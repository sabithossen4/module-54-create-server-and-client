const express = require('express')
const app = express();
const cors= require ('cors');
const port = process.env.PORT ||  3000;
app.use(cors());

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Hello World!')
})

const users =[
  {id : 1, name:'Hasnat', email: 'hasnat@abdula.com'},
  {id : 2, name:'Toha', email: 'abu@toha.com'},
]

app.get('/users', (req , res) => { 
  app.post('/users', (req,res) =>{
    console.log(req.body);
    console.log('users post method');
    const newUser=req.body;
    newUser.id=users.length+1;
    users.push(newUser);
    res.send(newUser)
  })
  res.send(users);
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
})
