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

// skapar en ny användare (endast för admin)
export async function handleCreateUser(req, res) {
    try {
        const { username, password, role } = req.body;

        if (!username || !password || !role) {
            return res.status(400).json({
                message: 'Username, password and role are required.',
            });
        }

        if (!['admin', 'cashier'].includes(role)) {
            return res.status(400).json({
                message: 'Invalid user role.',
            });
        }

        const existingUser = await User.findOne({ username });

        if (existingUser) {
            return res.status(409).json({
                message: 'Username already exists.',
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = await User.create({
            username,
            password: hashedPassword,
            role,
        });

        res.status(201).json({
            _id: newUser._id,
            username: newUser.username,
            role: newUser.role,
        });

    } catch (error) {
        res.status(500).json({
            message: 'Could not create user.',
        });
    }
}

// tar bort en användare (endast för admin)
export async function handleDeleteUser(req, res) {
    try {
        const userId = req.params.id;

        // Kontrollera att användaren finns
        const userToDelete = await User.findById(userId);

        if (!userToDelete) {
            return res.status(404).json({
                message: 'User not found.',
            });
        }

        // Admin får inte ta bort sitt eget konto
        if (userToDelete._id.toString() === req.user.userId) {
            return res.status(400).json({
                message: 'You cannot delete your own account.',
            });
        }

        // Kontrollera att det finns minst en annan admin kvar
        if (userToDelete.role === 'admin') {
            const adminCount = await User.countDocuments({ role: 'admin' });

            if (adminCount <= 1) {
                return res.status(400).json({
                    message: 'The last admin cannot be deleted.',
                });
            }
        }

        await User.findByIdAndDelete(userId);

        res.json({
            message: 'User deleted successfully.',
        });

    } catch (error) {
        res.status(500).json({
            message: 'Could not delete user.',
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