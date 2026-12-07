import Task from '../models/Task.js';

export const getTasks = async (req, res) => {
    try {
        const tasks = await Task.find({ userId: req.user._id });

        res.status(200).json(tasks);
    } catch (error) {
        res.status(500).json({
            message: 'Помилка отримання завдань',
            error: error.message
        });
    }
};

export const createTask = async (req, res) => {
    try {
        const { title } = req.body;

        if (!title || title.trim().length < 3) {
            return res.status(400).json({
                message: 'Назва повинна містити мінімум 3 символи'
            });
        }

        const task = await Task.create({
            title: title.trim(),
            userId: req.user._id
        });

        res.status(201).json({
            message: 'Завдання успішно створено',
            task
        });
    } catch (error) {
        res.status(500).json({
            message: 'Помилка створення завдання',
            error: error.message
        });
    }
};

export const updateTask = async (req, res) => {
    try {
        const task = await Task.findOne({
            _id: req.params.id,
            userId: req.user._id
        });

        if (!task) {
            return res.status(404).json({
                message: 'Завдання не знайдено'
            });
        }

        if (req.body.title !== undefined) {
            task.title = req.body.title.trim();
        }

        if (req.body.completed !== undefined) {
            task.completed = req.body.completed;
        }

        await task.save();

        res.status(200).json({
            message: 'Завдання оновлено',
            task
        });
    } catch (error) {
        res.status(500).json({
            message: 'Помилка оновлення завдання',
            error: error.message
        });
    }
};

export const deleteTask = async (req, res) => {
    try {
        const task = await Task.findOneAndDelete({
            _id: req.params.id,
            userId: req.user._id
        });

        if (!task) {
            return res.status(404).json({
                message: 'Завдання не знайдено'
            });
        }

        res.status(200).json({
            message: 'Завдання успішно видалено'
        });
    } catch (error) {
        res.status(500).json({
            message: 'Помилка видалення завдання',
            error: error.message
        });
    }
};