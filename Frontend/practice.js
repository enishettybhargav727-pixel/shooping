app.post("/login",async (req,res)=>{




    try{


const {email,password} = req.body;
    const user = await  User.findOne({email :email})
    if(!user) return res.status(400).json({message:"email is invalid"})
    const ismatch = await bcrypt.compare(password,user.password) ;
    if(!ismatch) return res.status(400).json({message:"passowrd is invalid"})
    req.session.userId = user._id;
res.stats(200).json({message:"loggined succesfully"})
      }
catch(err){

res.status(500).josn({message:err.message})
}
  
    

}

)













app.post("/login",async (req,res)=>{

    const {email,password} = req.body;
    const user = await  User.findOne({email :email})
    if(!user) return res.send("email not found")
    const ismatch = await bcrypt.compare(password,user.password) ;
    if(!ismatch) return res.send("password is not matched");
    req.session.userId = user._id;
    res.render("dashboard")
})