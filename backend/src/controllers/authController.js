const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const prisma = require('../models');
const { JWT_SECRET, JWT_EXPIRES_IN, SALT_ROUNDS } = require('../config');
const { sendSuccess, sendError } = require('../utils/response');

const register = async (req, res, next) => {
    try {
        const { name, email, password, role } = req.body;

        const existingUser = await prisma.user.findUnique({ where: { email } });
        if (existingUser) {
            return sendError(res, 'User already exists', 400);
        }

        const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

        const user = await prisma.user.create({
            data: {
                name,
                email,
                password: hashedPassword,
                role: role || 'user'
            }
        });

        sendSuccess(res, { id: user.id, name: user.name, email: user.email, role: user.role }, 'User registered successfully', 201);
    } catch (error) {
        next(error);
    }
};

const login = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        const user = await prisma.user.findUnique({ where: { email } });
        if (!user) {
            return sendError(res, 'Invalid credentials', 401);
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return sendError(res, 'Invalid credentials', 401);
        }

        const token = jwt.sign(
            { userId: user.id, role: user.role },
            JWT_SECRET,
            { expiresIn: JWT_EXPIRES_IN }
        );

        sendSuccess(res, {
            token,
            user: { id: user.id, name: user.name, email: user.email, role: user.role }
        }, 'Login successful');
    } catch (error) {
        next(error);
    }
};

module.exports = { register, login };
