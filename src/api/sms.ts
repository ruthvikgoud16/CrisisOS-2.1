// Mock implementation of a production SMS Gateway service
export const sendSMS = async (phoneNumber: string, message: string) => {
  console.log(`[SMS Gateway] Sending to ${phoneNumber}: ${message}`);
  // In production, this would integrate with Twilio, Route Mobile, or MSG91 APIs
  // Using an environment-variable based API key
  return { success: true, messageId: 'simulated-id' };
};
