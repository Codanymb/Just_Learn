const sha256 = require ("sha256");
const jwt = require ("jsonwebtoken");
const passwordValidator = require ("password-validator");
const emailValidator = require ("email-validator");
const {db} = require ("../database/db");
const bodyparser = require ("body-parser");
const { use } = require("react");

const password_validator = (password) => {
    const schema = new passwordValidator();

    const pass_schema = schema
    .is().min(5)
    .has().uppercase()
    .has().lowercase()
    .has().symbols();

    return pass_schema.validate(password, {details:true});
};

const register = async (req, res) =>{
    const{ first_name, last_name, email, password,profile_picture, bio, role} = req.body;

    const validationErrors = password_validator(password);
    if(validationErrors.length > 0){
        return res.status(400).json ({ msg: validationErrors, status: false});
    }

    if(!emailValidator.validate(email)){
        return res.status(400).json({"msg": "Incorrect email format", "status": false});
    }
    const hashedPass = sha256 (password);
    const user_query = "SELECT * from users where email =?"

    db.get(user_query, [email], (err, user)=> {
        if(err){
            console.error('Error', err.message);
            return res.status(500).json ({"msg": "Internal server error", "status": false})
        }
        if(user){
            return res.status(400).json({"msg": "User Already Exist", "status": false})
        }

        const role = "user";

        const add_query = "INSERT INTO users ( first_name, last_name, email, password,profile_picture, bio, role) VALUES (?,?,?,?,?,?,?)";
        db.run(add_query, [ first_name, last_name, email, hashedPass,profile_picture, bio, role], function(err){
            if(err){
                console.error('Error inserting data:', err.message)
                return res.status(500).json({"msg": "Internal server error", "status": false});
            }
            res.status(200).json({"message": "USER CREATION SUCCESS", "status": true});
        });
    });
};

const login = (req, res)=>{
    const {email, password} =  req.body;

    const user_query = "SELECT * FROM users WHERE email =?";
    db.get(user_query, [email], (err,user) =>{
        if(err){
            console.error('Database error:', err.message);
            return res.status(500).json({status:false, message: "Internal server error"});
        }

        if(!user){
            return res.status(401).json({
                status:false, message:" User not found"
            });
        }

        const hashedPass = sha256(password);
        if(hashedPass !== user.password){
            return res.status(401).json({
                status:false, message: "Wrong password/email"
            });
        }

        const payload = {id: user.id, role:user.role, email:user.email};
        const token = jwt.sign(payload, "private_key");

        return res.status(200).json({
            status: true,
            message:"Successfully logged in",
            token, payload
        });

       
    });
};

process.on('SIGNT', ()=>{
    db.close((err)=>{
        if(err){
            console.error('Error closing database', err.message);
        }
        console.log('Database connection closed');
        process.exit(0)
    });
});

module.exports={
    register,login
};