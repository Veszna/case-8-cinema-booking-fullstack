import User from '../models/User.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET) {
    throw new Error('JWT_SECRET is missing from environment variables.');
}

// kontrollerar inloggningsuppgifter och skapar en token
export async function handleLoginUser(req, res) {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({
                message: 'Username and password are required.',
            });
        }

        const user = await User.findOne({ username });

        if (!user) {
            return res.status(401).json({
                message: 'Invalid username or password.',
            });
        }

        const passwordMatch = await bcrypt.compare(password, user.password);

        if (!passwordMatch) {
            return res.status(401).json({
                message: 'Invalid username or password.',
            });
        }

        const token = jwt.sign(
            {
                userId: user._id,
                role: user.role,
            },
            JWT_SECRET,
            { expiresIn: '1h' }
        );

        res.json({
            username: user.username,
            role: user.role,
            token,
        });

    } catch (error) {
        res.status(500).json({
            message: 'Could not log in.',
        });
    }
}

// hämtar alla användare (endast för admin)
export async function handleGetUsers(req, res) {
    try {
        const users = await User.find().select('-password');

        res.json(users);
    } catch (error) {
        res.status(500).json({
            message: 'Could not retrieve users.',
        });
    }
}

// kontrollerar token vid anrop till skyddade routes
export function authenticateToken(req, res, next) {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({
            message: 'Unauthorized. Token is missing.',
        });
    }

    const token = authHeader.split(' ')[1];

    jwt.verify(token, JWT_SECRET, (error, user) => {
        if (error) {
            return res.status(403).json({
                message: 'Forbidden. Invalid or expired token.',
            });
        }

        req.user = user;
        next();
    });
}

// kontrollerar användarroll vid anrop till skyddade routes
export function authorizeRoles(...allowedRoles) {
    return (req, res, next) => {
        if (!allowedRoles.includes(req.user.role)) {
            return res.status(403).json({
                message: 'Forbidden. You do not have permission.',
            });
        }

        next();
    };
}