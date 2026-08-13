const { where } = require("sequelize");
const User = require("../models/userModel");

//Insert Users

const createUser = async (req, res)=>{
      const {name, email, phone} = req.body;

      try{
             const user = await User.create({
                  name,
                  email,
                  phone
             });

             res.status(201).json({
                 message: "User inserted Successfully!",
                 user
             })
      }
      catch(e){
           res.status(500).json({
               message: "User inserted Error found!",
               e: e.message
           })
      }
};


//Get all users

const getUsers = async (req, res)=>{
     try{
           const users = await User.findAll();

           res.json(users);
     }
     catch(err){
        res.status(500).json({
             message: "Fetching users Error!",
             err: err.message
        })
     }
};



//Delete Users

const deleteUser = async (req, res)=>{
    const userId = req.params.id;
    
    try{
          const delUser = await User.destroy({
              where:{
                  id: userId
              }
          })

          if(delUser === 0){
              return res.status(404).json({
                 message: "User not found!"
              })
          };

          res.json({
              message: "User deleted Successfully!"
          })
    }
    catch(err){
         res.status(500).json({
             message: "Error deleting user!",
             err: err.message
         })
    }
};

module.exports = {createUser, getUsers, deleteUser};