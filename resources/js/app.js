import { supabase } from './supabase';

async function testConnection() {
    try {
        const { data, error } = await supabase.auth.getSession();

        if (error) {
            throw error;
        }

        console.log('Supabase initialized successfully!');
        console.log('Logged in:', !!data.session);

    } catch (error) {
        console.error('Supabase error:', error.message);
    }
}

testConnection();