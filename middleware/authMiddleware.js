import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const protect = async (req, res, next) => {
    let token;

    if (
        req.headers.authorization &&
        req.headers.authorization.startsWith('Bearer ')
    ) {
        try {
            token = req.headers.authorization.split(' ')[1];

            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            req.user = await User.findById(decoded.id).select('-password');

            if (!req.user) {
                return res.status(401).json({
                    message: 'Користувача не знайдено'
                });
            }

            next();
        } catch (error) {
            return res.status(401).json({
                message: 'Недійсний або прострочений токен'
            });
        }
    } else {
        return res.status(401).json({
            message: 'Доступ заборонено. Токен відсутній'
        });
    }
};

export default protect;