import type { Request, Response } from 'express';
import type { ApiResponse, EnquiryRequestBody } from '../types/enquiry.js';

export function createEnquiry(_req: Request<unknown, ApiResponse, EnquiryRequestBody>, res: Response<ApiResponse>) {
  return res.status(201).json({
    success: true,
    message: 'Enquiry submitted successfully'
  });
}
