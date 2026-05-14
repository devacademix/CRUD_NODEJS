const express = require('express');
const app = express();

const userModel = require('./userModel');

app.get('/', (req, res) => {
    res.send('hey');
})

app.get('/create', async (req, res) => {
    try {
        let createUser = await userModel.create({
            name: "harsh",
            email: "harsh@gmail.com",
            username: "Vishal"
        })
        res.send(createUser);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
})


app.get('/read', async (req, res) => {
    try {
        const readUser = await userModel.find();
        res.json(readUser);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get('/update', async (req, res) => {
    try {
        const UpdateUser = await userModel.findOneAndUpdate({ username: "harsh" }, { name: "Updated Vishal" }, { new: true })
        res.json({ message: "User updated", UpdateUser })

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
})

app.get('/delete', async (req, res) => {
    try {
        const deleteUser = await userModel.findOneAndDelete({ username: "Vishal" });

        if (!deleteUser) {
            return res.status(404).json({ message: "User not found" });
        }

        res.json({ message: "User deleted successfully", user: deleteUser });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


app.listen(3000);