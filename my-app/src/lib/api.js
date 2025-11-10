import axios from 'axios';

const N8N_WEBHOOK_ADD = import.meta.env.VITE_N8N_WEBHOOK_ADD;
const N8N_WEBHOOK_UPDATE = import.meta.env.VITE_N8N_WEBHOOK_UPDATE;

export const triggerN8n = async (action, data) => {
  try {
    const url = action === 'add' ? N8N_WEBHOOK_ADD : N8N_WEBHOOK_UPDATE;
    if (!url) return;
    await axios.post(url, data); // send lead data to n8n
  } catch (err) {
    console.error('n8n trigger error:', err);
  }
};
