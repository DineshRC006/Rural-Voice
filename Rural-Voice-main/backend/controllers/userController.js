const User = require('../models/User');

const getUsers = async (req, res, next) => {
    try {
        const { village } = req.query;
        let query = {};

        if (village) {
            query.village = village;
        }

        query.isApproved = true;

        const users = await User.find(query).select('name role village mobile isBanned');
        res.json(users);
    } catch (error) {
        next(error);
    }
};

const banUser = async (req, res, next) => {
    try {
        const user = await User.findById(req.params.id);

        if (user) {
            user.isBanned = !user.isBanned; // Toggle ban
            await user.save();
            res.json({ message: `User ${user.isBanned ? 'banned' : 'unbanned'}` });
        } else {
            res.status(404);
            throw new Error('User not found');
        }
    } catch (error) {
        next(error);
    }
};

const getPendingUsers = async (req, res, next) => {
    try {
        const { village } = req.query;
        let query = { isApproved: false };

        if (village) {
            query.village = village;
        }

        const users = await User.find(query).select('-password -__v');
        res.json(users);
    } catch (error) {
        next(error);
    }
};

const approveUser = async (req, res, next) => {
    try {
        const { role } = req.body;
        const user = await User.findById(req.params.id);

        if (user) {
            user.isApproved = true;
            if (role) {
                user.role = role;
            }
            await user.save();
            res.json({ message: 'User approved successfully', user });
        } else {
            res.status(404);
            throw new Error('User not found');
        }
    } catch (error) {
        next(error);
    }
};

module.exports = { getUsers, banUser, getPendingUsers, approveUser };
