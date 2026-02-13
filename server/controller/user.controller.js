import UserModel from '../models/user.model.js'

export const getCurrentUser = async (req, res) => {
    try {
        const userId = req.userId
        const user = await UserModel.findById(userId)
        if (!user) {
            return res.status(400).json({message:'user not found'})
        }
        return res.json(user)
    } catch (error) {
        return res.status(500).json({message:'failed to get user'})
    }
}