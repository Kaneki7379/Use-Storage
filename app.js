const express = require('express');
const app = express();
const path = require('path');
const userModel = require('./models/user');

app.set('view engine', 'ejs');
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
    res.render('index');
});

app.get('/read', async (req, res) => {
    let allusers = await userModel.find();
    res.render('read', { users: allusers });
});

app.get('/delete/:id', async (req, res) => {
    await userModel.findOneAndDelete({ _id: req.params.id });
    res.redirect("/read");
});

app.get('/edit/:userid', async (req,res)=>{
    try {
        let user = await userModel.findById(req.params.userid);
        res.render("edit",{user});
    } catch (err) {
        res.send("Invalid user id");
    }
});

app.post('/update/:userid', async (req,res)=>{
    try {
        let { name, email, imageurl } = req.body;
        await userModel.findOneAndUpdate(
            { _id: req.params.userid },
            { name, email, imageurl },
            { new: true }
        );
        res.redirect("/read");
    } catch (err) {
        res.send("Invalid user id");
    }
});

app.post('/create', async (req, res) => {
    let { name, email, imageurl } = req.body;
    await userModel.create({
        name,
        email,
        imageurl
    });
    res.redirect('/read');
});

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
