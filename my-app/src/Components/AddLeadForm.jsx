
import { useState } from 'react';

import { supabase } from '../lib/supabaseClient';

import { triggerN8n } from '../lib/api';
 
export default function AddLeadForm() {

  const [form, setForm] = useState({ name: '', email: '', phone: '', status: 'New' });

  const [loading, setLoading] = useState(false);
 
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
 
  const handleSubmit = async (e) => {

    e.preventDefault();

    setLoading(true);

    const { data, error } = await supabase.from('leads').insert([form]).select();
 
    if (!error) {

      await triggerN8n('add', data[0]);

      alert('Lead added successfully!');

      setForm({ name: '', email: '', phone: '', status: 'New' });

    } else {

      console.error(error);

      alert('Error adding lead');

    }

    setLoading(false);

  };
 
  return (
<form className="p-6 bg-white rounded-2xl shadow-md space-y-4" onSubmit={handleSubmit}>
<input name="name" placeholder="Name" value={form.name} onChange={handleChange} className="w-full border p-2 rounded" required />
<input name="email" placeholder="Email" value={form.email} onChange={handleChange} className="w-full border p-2 rounded" required />
<input name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} className="w-full border p-2 rounded" />
<select name="status" value={form.status} onChange={handleChange} className="w-full border p-2 rounded">
<option>New</option>
<option>Contacted</option>
<option>Converted</option>
</select>
<button disabled={loading} className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">

        {loading ? 'Adding...' : 'Add Lead'}
</button>
</form>

  );

}

 