import { Router } from 'express';
import { sendSMS } from './sms';

const router = Router();

router.post('/send-alert', async (req, res) => {
  const { phone, message } = req.body;
  if (!phone || !message) return res.status(400).json({ error: 'Missing data' });
  const result = await sendSMS(phone, message);
  res.json(result);
});

export default router;
