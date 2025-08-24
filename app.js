const express = require('express');
const morgan = require('morgan')
const app = express()
const dbConnection = require ('./config/db')
const userModel = require('./models/user')

app.use (morgan('dev'))
app.use(express.json())
app.use(express.urlencoded({extented: true}))
app.use(express.static("public"))

app.set("view engine" ,'ejs')



app.get('/',(req, res) => {
  res.render('index')
})

app.get('/about', (req, res) => {
  res.send('about page')
})

app.get('/profile', (req, res) => {
  res.send('profile page')
})

app.get('/register',(req,res) =>  {
    res.render('register')
})

app.post('/register', async (req, res) =>{
      const { username , email, password } =req.body

    const newuser = await userModel.create({
        username: username,
        email: email,
        password: password

      })
    res.send (newuser)

})

app.get('/get-users', (req, res) => {

  userModel.find({
    username: 'd'
  }).then((users) => {

   console.log(users)
    res.send(users)

  })
})

app.get('/update-user', async (req,res) =>{
   await userModel.findOneAndUpdate( {
    username: 'c'
  },{
    email: 'bd@com'
  })
  res.send("user updated")
})

app.get('/delete-user', async (req, res) => {
  await userModel.findOneAndDelete  ({ 
    username: 'admin'
   })
   res.send('user deleted')
})


app.post('/get-form-data', (req,res) =>{
console.log(req.body)
res.send('data received')}
)

app.listen(3000)