const User = require('../Models/Usermodels');

// data insert

const Create = async(req,res)=>{
try{
    const { name, email, password } = req.body;
    const result = await User.create({ name, email, password });
    res.status(201).json({message: 'data insert',
data:result
});
    

}
catch(error){
    res.status(500).json({
    success:false,
message: 'internal server error'
})


}

}

module.exports=Create;
