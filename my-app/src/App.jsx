//   import AddLeadForm from './AddLeadForm';
// import LeadsList from './LeadsList';

// export default function App() {
//   return (
//     <div className="min-h-screen bg-gray-50 p-8 space-y-8">
//       <h1 className="text-3xl font-bold text-center">Mini CRM Dashboard</h1>
//       <AddLeadForm />
//       <LeadsList />
//     </div>
//   );
// }
import AddLeadForm from "./Components/AddLeadForm";
import LeadsList from "./Components/LeadsList";
import { supabase } from './lib/supabaseClient';

const fetchLeads = async () => {
  const { data, error } = await supabase.from('leads').select('*');
  console.log(data, error);
};

fetchLeads();

// import { ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 p-8 space-y-8">
      <h1 className="text-3xl font-bold text-center">Mini CRM Dashboard</h1>
      <AddLeadForm />
      <LeadsList />
      {/* <ToastContainer position="top-right" /> */}
    </div>
  );
}
