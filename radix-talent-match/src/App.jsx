import { BrowserRouter } from 'react-router-dom';
import AppProviders from '@/contexts/AppProviders';
import AppRoutes from '@/routes/AppRoutes';
import { useEffect } from "react";
import { supabase } from "./lib/supabase";

export default function App() {

  useEffect(() => {
    console.log("Supabase Connected:", supabase);
  }, []);

  return (
    <BrowserRouter>
      <AppProviders>
        <AppRoutes />
      </AppProviders>
    </BrowserRouter>
  );
}