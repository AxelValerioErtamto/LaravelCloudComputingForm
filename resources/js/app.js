//
import { supabase } from './supabase';

supabase.auth.getSession().then(({ data, error }) => {
    if (error) {
        console.error('Supabase error:', error);
    } else {
        console.log('Supabase initialized successfully!');
    }
});