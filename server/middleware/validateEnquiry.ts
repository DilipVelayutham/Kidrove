import type { NextFunction, Request, Response } from 'express';
import type { ApiResponse, EnquiryRequestBody } from '../types/enquiry.js';

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRegex = /^[6-9]\d{9}$/;
const nameRegex = /^[A-Za-z\s.'-]{2,}$/;

export function validateEnquiry(req: Request<unknown, ApiResponse, Partial<EnquiryRequestBody>>, res: Response<ApiResponse>, next: NextFunction) {
  const { name, email, phone } = req.body;

  const hasValidName = typeof name === 'string' && nameRegex.test(name.trim());
  const hasValidEmail = typeof email === 'string' && emailRegex.test(email.trim());
  const hasValidPhone = typeof phone === 'string' && phoneRegex.test(phone.trim());

  if (!hasValidName || !hasValidEmail || !hasValidPhone) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed'
    });
  }

  req.body = {
    name: name.trim(),
    email: email.trim().toLowerCase(),
    phone: phone.trim()
  };

  return next();
}
