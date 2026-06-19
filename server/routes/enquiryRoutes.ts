import { Router } from 'express';
import { createEnquiry } from '../controllers/enquiryController.js';
import { validateEnquiry } from '../middleware/validateEnquiry.js';

export const enquiryRouter = Router();

enquiryRouter.post('/enquiry', validateEnquiry, createEnquiry);
