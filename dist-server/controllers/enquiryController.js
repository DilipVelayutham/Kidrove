export function createEnquiry(_req, res) {
    return res.status(201).json({
        success: true,
        message: 'Enquiry submitted successfully'
    });
}
