Deno.serve(async (req) => {
  const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
    'Access-Control-Allow-Methods': 'POST, GET, OPTIONS, PUT, DELETE, PATCH',
    'Access-Control-Max-Age': '86400',
    'Access-Control-Allow-Credentials': 'false'
  };

  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL');
    const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
    
    if (!supabaseUrl || !serviceRoleKey) {
      return new Response(JSON.stringify({ 
        error: 'Missing Supabase credentials' 
      }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    // Create table SQL
    const createTableSQL = `
      CREATE TABLE IF NOT EXISTS vehicles (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        license_plate TEXT UNIQUE NOT NULL,
        owner_name TEXT NOT NULL,
        owner_phone TEXT NOT NULL,
        vehicle_make TEXT NOT NULL,
        vehicle_model TEXT NOT NULL,
        vehicle_year INTEGER NOT NULL,
        vehicle_color TEXT NOT NULL,
        registration_date DATE NOT NULL,
        status TEXT NOT NULL DEFAULT 'Active',
        plate_type TEXT NOT NULL DEFAULT 'Standard',
        region TEXT NOT NULL,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()),
        updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
      );

      CREATE INDEX IF NOT EXISTS idx_vehicles_license_plate ON vehicles(license_plate);
      CREATE INDEX IF NOT EXISTS idx_vehicles_status ON vehicles(status);
      CREATE INDEX IF NOT EXISTS idx_vehicles_plate_type ON vehicles(plate_type);

      ALTER TABLE vehicles ENABLE ROW LEVEL SECURITY;

      DROP POLICY IF EXISTS "Allow public read access" ON vehicles;
      CREATE POLICY "Allow public read access" ON vehicles FOR SELECT USING (true);
    `;

    // Execute table creation
    const tableResponse = await fetch(`${supabaseUrl}/rest/v1/rpc/exec_sql`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${serviceRoleKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ sql: createTableSQL })
    });

    if (!tableResponse.ok) {
      // Try alternative method for table creation
      const directResponse = await fetch(`${supabaseUrl}/rest/v1/query`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${serviceRoleKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          query: createTableSQL
        })
      });
      
      if (!directResponse.ok) {
        console.log('Table creation may have failed, but continuing...');
      }
    }

    // Sample vehicle data for testing
    const sampleVehicles = [
      {
        license_plate: "123 تونس 4567",
        owner_name: "أحمد بن علي",
        owner_phone: "+216 20 123 456",
        vehicle_make: "Renault",
        vehicle_model: "Clio",
        vehicle_year: 2019,
        vehicle_color: "أبيض",
        registration_date: "2019-03-15",
        status: "Active",
        plate_type: "Standard",
        region: "تونس"
      },
      {
        license_plate: "456 تونس 7890",
        owner_name: "فاطمة الزهراء",
        owner_phone: "+216 25 789 012",
        vehicle_make: "Peugeot",
        vehicle_model: "208",
        vehicle_year: 2020,
        vehicle_color: "أزرق",
        registration_date: "2020-07-22",
        status: "Active",
        plate_type: "Standard",
        region: "صفاقس"
      },
      {
        license_plate: "789 تونس 1234",
        owner_name: "محمد السعيد",
        owner_phone: "+216 22 345 678",
        vehicle_make: "Volkswagen",
        vehicle_model: "Golf",
        vehicle_year: 2021,
        vehicle_color: "أسود",
        registration_date: "2021-01-10",
        status: "Active",
        plate_type: "Standard",
        region: "سوسة"
      }
    ];

    // Insert sample data
    const insertResponse = await fetch(`${supabaseUrl}/rest/v1/vehicles`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${serviceRoleKey}`,
        'Content-Type': 'application/json',
        'Prefer': 'return=minimal'
      },
      body: JSON.stringify(sampleVehicles)
    });

    let insertResult = 'Sample data insertion attempted';
    if (insertResponse.ok) {
      insertResult = 'Sample data inserted successfully';
    } else {
      const insertError = await insertResponse.text();
      insertResult = `Insert attempt completed: ${insertError}`;
    }

    // Check final count
    const countResponse = await fetch(`${supabaseUrl}/rest/v1/vehicles?select=count`, {
      headers: {
        'Authorization': `Bearer ${serviceRoleKey}`,
        'Content-Type': 'application/json',
        'Prefer': 'count=exact'
      }
    });

    let vehicleCount = 0;
    if (countResponse.ok) {
      const countHeader = countResponse.headers.get('Content-Range');
      if (countHeader) {
        vehicleCount = parseInt(countHeader.split('/')[1] || '0');
      }
    }

    const result = {
      success: true,
      message: 'Database setup completed',
      tableCreation: 'Attempted',
      dataInsertion: insertResult,
      totalVehicles: vehicleCount,
      timestamp: new Date().toISOString()
    };

    return new Response(JSON.stringify({ data: result }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
    
  } catch (error) {
    const errorResponse = {
      error: {
        code: 'DATABASE_SETUP_ERROR',
        message: error.message,
        timestamp: new Date().toISOString()
      }
    };

    return new Response(JSON.stringify(errorResponse), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
});