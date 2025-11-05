// Supabase Edge Function for Vehicle Management (Admin Operations)
import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, GET, OPTIONS, PUT, DELETE, PATCH',
  'Access-Control-Max-Age': '86400',
};

interface VehicleData {
  license_plate: string;
  owner_name: string;
  owner_phone: string;
  vehicle_make: string;
  vehicle_model: string;
  vehicle_year: number;
  vehicle_color: string;
  registration_date: string;
  status: 'Active' | 'Expired' | 'Suspended';
  plate_type: 'Standard' | 'Government' | 'Commercial' | 'Taxi' | 'Rental';
  region: string;
}

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  try {
    // Get authorization header
    const authHeader = req.headers.get('authorization');
    console.log('Auth header present:', !!authHeader);
    if (!authHeader) {
      return new Response(
        JSON.stringify({ error: 'Authorization header required' }),
        { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Get Supabase client
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    
    // Verify user authentication and admin role
    const userResponse = await fetch(`${supabaseUrl}/auth/v1/user`, {
      headers: { authorization: authHeader }
    });
    
    if (!userResponse.ok) {
      console.error('Auth verification failed:', userResponse.status, userResponse.statusText);
      return new Response(
        JSON.stringify({ error: 'Invalid authentication', details: await userResponse.text() }),
        { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }
    
    const userData = await userResponse.json();
    const userId = userData.id;
    console.log('Authenticated user:', userId);
    
    // Check if user has admin role (with join to user_roles table)
    const adminCheckResponse = await fetch(
      `${supabaseUrl}/rest/v1/users?id=eq.${userId}&select=role_id,is_active,user_roles!inner(role_name)`,
      {
        headers: {
          authorization: authHeader,
          apikey: serviceRoleKey,
          'Content-Type': 'application/json'
        }
      }
    );
    
    if (!adminCheckResponse.ok) {
      return new Response(
        JSON.stringify({ error: 'Failed to verify admin role', details: await adminCheckResponse.text() }),
        { status: 403, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }
    
    const adminData = await adminCheckResponse.json();
    if (!adminData.length || !adminData[0].is_active) {
      return new Response(
        JSON.stringify({ error: 'Access denied: Admin role required', details: 'User not found or inactive' }),
        { status: 403, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }
    
    // Check if user is admin
    const userRole = adminData[0].user_roles?.[0]?.role_name;
    if (userRole !== 'admin') {
      return new Response(
        JSON.stringify({ error: 'Access denied: Admin role required', details: `User role: ${userRole}` }),
        { status: 403, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }
    
    // Handle different HTTP methods
    const url = new URL(req.url);
    const method = req.method;
    
    if (method === 'GET') {
      // List vehicles with pagination
      const page = parseInt(url.searchParams.get('page') || '1');
      const limit = parseInt(url.searchParams.get('limit') || '20');
      const search = url.searchParams.get('search') || '';
      const offset = (page - 1) * limit;
      
      // Build the main query
      let query = `${supabaseUrl}/rest/v1/vehicles?select=*&order=created_at.desc&offset=${offset}&limit=${limit}`;
      
      if (search) {
        query += `&or=(license_plate.ilike.*${search}*,owner_name.ilike.*${search}*)`;
      }
      
      // Get total count for pagination
      let countQuery = `${supabaseUrl}/rest/v1/vehicles?select=count`;
      if (search) {
        countQuery += `&or=(license_plate.ilike.*${search}*,owner_name.ilike.*${search}*)`;
      }
      
      const [vehiclesResponse, countResponse] = await Promise.all([
        fetch(query, {
          headers: {
            authorization: authHeader,
            apikey: serviceRoleKey,
            'Content-Type': 'application/json'
          }
        }),
        fetch(countQuery, {
          headers: {
            authorization: authHeader,
            apikey: serviceRoleKey,
            'Content-Type': 'application/json',
            'Prefer': 'count=exact'
          }
        })
      ]);
      
      if (!vehiclesResponse.ok) {
        throw new Error('Failed to fetch vehicles');
      }
      
      if (!countResponse.ok) {
        throw new Error('Failed to get vehicle count');
      }
      
      const vehicles = await vehiclesResponse.json();
      const countHeader = countResponse.headers.get('content-range');
      const totalCount = countHeader ? parseInt(countHeader.split('/')[1]) : vehicles.length;
      
      return new Response(
        JSON.stringify({ 
          data: vehicles, 
          page, 
          limit, 
          total: totalCount,
          totalPages: Math.ceil(totalCount / limit)
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }
    
    if (method === 'POST') {
      // Create new vehicle
      const vehicleData: VehicleData = await req.json();
      
      // Validate required fields
      if (!vehicleData.license_plate || !vehicleData.owner_name) {
        return new Response(
          JSON.stringify({ error: 'license_plate and owner_name are required' }),
          { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      
      const createResponse = await fetch(`${supabaseUrl}/rest/v1/vehicles`, {
        method: 'POST',
        headers: {
          authorization: authHeader,
          apikey: serviceRoleKey,
          'Content-Type': 'application/json',
          Prefer: 'return=representation'
        },
        body: JSON.stringify({
          ...vehicleData,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        })
      });
      
      if (!createResponse.ok) {
        const error = await createResponse.text();
        return new Response(
          JSON.stringify({ error: 'Failed to create vehicle', details: error }),
          { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      
      const newVehicle = await createResponse.json();
      
      // Log the action
      await fetch(`${supabaseUrl}/rest/v1/admin_logs`, {
        method: 'POST',
        headers: {
          authorization: authHeader,
          apikey: serviceRoleKey,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          user_id: userId,
          action: 'CREATE_VEHICLE',
          table_name: 'vehicles',
          record_id: newVehicle[0]?.id,
          new_data: vehicleData
        })
      });
      
      return new Response(
        JSON.stringify({ data: newVehicle[0] }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }
    
    if (method === 'PUT') {
      // Update vehicle
      const vehicleId = url.searchParams.get('id');
      if (!vehicleId) {
        return new Response(
          JSON.stringify({ error: 'Vehicle ID required' }),
          { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      
      const updateData = await req.json();
      updateData.updated_at = new Date().toISOString();
      
      const updateResponse = await fetch(
        `${supabaseUrl}/rest/v1/vehicles?id=eq.${vehicleId}`,
        {
          method: 'PATCH',
          headers: {
            authorization: authHeader,
            apikey: serviceRoleKey,
            'Content-Type': 'application/json',
            Prefer: 'return=representation'
          },
          body: JSON.stringify(updateData)
        }
      );
      
      if (!updateResponse.ok) {
        const error = await updateResponse.text();
        return new Response(
          JSON.stringify({ error: 'Failed to update vehicle', details: error }),
          { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      
      const updatedVehicle = await updateResponse.json();
      
      // Log the action
      await fetch(`${supabaseUrl}/rest/v1/admin_logs`, {
        method: 'POST',
        headers: {
          authorization: authHeader,
          apikey: serviceRoleKey,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          user_id: userId,
          action: 'UPDATE_VEHICLE',
          table_name: 'vehicles',
          record_id: vehicleId,
          new_data: updateData
        })
      });
      
      return new Response(
        JSON.stringify({ data: updatedVehicle[0] }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }
    
    if (method === 'DELETE') {
      // Delete vehicle
      const vehicleId = url.searchParams.get('id');
      if (!vehicleId) {
        return new Response(
          JSON.stringify({ error: 'Vehicle ID required' }),
          { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      
      // Get current vehicle data for logging
      const currentVehicleResponse = await fetch(
        `${supabaseUrl}/rest/v1/vehicles?id=eq.${vehicleId}`,
        {
          headers: {
            authorization: authHeader,
            apikey: serviceRoleKey,
            'Content-Type': 'application/json'
          }
        }
      );
      
      const currentVehicle = await currentVehicleResponse.json();
      
      const deleteResponse = await fetch(
        `${supabaseUrl}/rest/v1/vehicles?id=eq.${vehicleId}`,
        {
          method: 'DELETE',
          headers: {
            authorization: authHeader,
            apikey: serviceRoleKey,
            'Content-Type': 'application/json'
          }
        }
      );
      
      if (!deleteResponse.ok) {
        return new Response(
          JSON.stringify({ error: 'Failed to delete vehicle' }),
          { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      
      // Log the action
      await fetch(`${supabaseUrl}/rest/v1/admin_logs`, {
        method: 'POST',
        headers: {
          authorization: authHeader,
          apikey: serviceRoleKey,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          user_id: userId,
          action: 'DELETE_VEHICLE',
          table_name: 'vehicles',
          record_id: vehicleId,
          old_data: currentVehicle[0]
        })
      });
      
      return new Response(
        JSON.stringify({ message: 'Vehicle deleted successfully' }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }
    
    return new Response(
      JSON.stringify({ error: 'Method not allowed' }),
      { status: 405, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
    
  } catch (error) {
    console.error('Admin vehicles function error:', error);
    return new Response(
      JSON.stringify({ error: 'Internal server error', message: error.message }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});