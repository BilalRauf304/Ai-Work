import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';
import { triggerN8n } from '../lib/api';

export default function LeadsList() {
  const [leads, setLeads] = useState([]);

  const fetchLeads = async () => {
    const { data, error } = await supabase.from('leads').select('*').order('id', { ascending: false });
    if (error) {
      console.error('Error fetching leads:', error);
    } else {
      setLeads(data || []);
    }
  };

  useEffect(() => { fetchLeads(); }, []);

  const handleStatusChange = async (id, newStatus) => {
    const { data, error } = await supabase.from('leads').update({ status: newStatus }).eq('id', id).select();
    if (error) {
      console.error('Error updating lead:', error);
      return;
    }
    if (data && data[0]) await triggerN8n('update', data[0]);
    fetchLeads();
  };

  return (
    <div className="p-6 bg-white rounded-2xl shadow-md">
      <h2 className="text-xl font-semibold mb-4">Leads List</h2>
      <table className="w-full border">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-2 border">Name</th>
            <th className="p-2 border">Email</th>
            <th className="p-2 border">Phone</th>
            <th className="p-2 border">Status</th>
          </tr>
        </thead>
        <tbody>
          {leads.length === 0 ? (
            <tr>
              <td colSpan="4" className="text-center p-4">No leads yet</td>
            </tr>
          ) : (
            leads.map((lead) => (
              <tr key={lead.id} className="text-center">
                <td className="border p-2">{lead.name}</td>
                <td className="border p-2">{lead.email}</td>
                <td className="border p-2">{lead.phone}</td>
                <td className="border p-2">
                  <select
                    value={lead.status}
                    onChange={(e) => handleStatusChange(lead.id, e.target.value)}
                    className="border rounded p-1"
                  >
                    <option>New</option>
                    <option>Contacted</option>
                    <option>Converted</option>
                  </select>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
