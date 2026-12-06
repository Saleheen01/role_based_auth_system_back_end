const userModel = require('../models/user.model');
const jwt = require('jsonwebtoken');



async function register(req, res) {
    const { username, email, password, role = "user" } = req.body;

    const isUserExist = await userModel.findOne({

        $or: [
            { username },
            { email }
        ]
    });

    if (isUserExist) {
        return res.status(409).json({ message: 'Username or email already exists' });
    }


    const user = await userModel.create({
        username,
        email,
        password,
        role
    });

    const token = jwt.sign({
         id: user._id,
         role: user.role }, 
        process.env.JWT_SECRET

    );

    res.status(201).json({ 
        message: 'User registered successfully',token });

}