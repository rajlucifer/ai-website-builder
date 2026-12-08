

export const getCurrentUser = async(req,res)=>{
    try{
        if(!req.user){
            return res.status(404).json({
                success:false,
                message:"user not found"

            })
        }
        return res.status(200).json({
            success:true,
            message:"user found successfully",
            user:req.user
        })


    }
    catch(error){
        return res.status(500).json({
            message:`get current user error{error}`
        })

    }

}