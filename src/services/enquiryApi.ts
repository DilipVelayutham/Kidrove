import type { EnquiryApiResponse, EnquiryFormValues } from '../types/workshop';

export async function submitEnquiry(payload: EnquiryFormValues): Promise<EnquiryApiResponse> {
  const response = await fetch('/api/enquiry', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload)
  });

  const data = (await response.json()) as EnquiryApiResponse;

  if (!response.ok) {
    throw new Error(data.message || 'Unable to submit enquiry');
  }

  return data;
}
