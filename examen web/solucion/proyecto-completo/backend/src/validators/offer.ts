import { body } from "express-validator";

export const createOfferValidator = [
    body('name').isString().trim().isLength({ min: 1, max: 255 }).withMessage('invalid name'),
    body('discountPercentage').not().isArray().isInt({ min: 1, max: 100 }).withMessage('invalid discount percentage'),
];
