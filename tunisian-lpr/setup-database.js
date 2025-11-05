import { createClient } from '@supabase/supabase-js';
import fs from 'fs';
import path from 'path';

const supabaseUrl = 'https://cluhhduzhsxrrxhwawxi.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNsdWhoZHV6aHN4cnJ4aHdhd3hpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjIyOTczODcsImV4cCI6MjA3Nzg3MzM4N30.uZsCWOvpzV3EQe-xSMSbb7RwIIj9zM7y7iPl2AuflpY';

const supabase = createClient(supabaseUrl, supabaseKey);

async function setupDatabase() {
  console.log('Setting up PlateOCR database...');
  
  try {
    // Create the vehicles table
    console.log('Creating vehicles table...');
    const { error: tableError } = await supabase.rpc('exec_sql', {
      sql: `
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
      `
    });

    if (tableError) {
      console.log('Table might already exist, continuing...');
    } else {
      console.log('✅ Vehicles table created successfully');
    }

    // Load and insert vehicle data
    console.log('Loading vehicle data...');
    const vehicleDataPath = path.join(process.cwd(), '../data/tunisian_vehicles.json');
    const vehicleData = JSON.parse(fs.readFileSync(vehicleDataPath, 'utf8'));
    
    console.log(`Inserting ${vehicleData.length} vehicles...`);
    
    // Insert data in batches to avoid timeout
    const batchSize = 10;
    for (let i = 0; i < vehicleData.length; i += batchSize) {
      const batch = vehicleData.slice(i, i + batchSize);
      
      const { error: insertError } = await supabase
        .from('vehicles')
        .insert(batch);
      
      if (insertError) {
        console.error(`Error inserting batch ${Math.floor(i / batchSize) + 1}:`, insertError.message);
      } else {
        console.log(`✅ Inserted batch ${Math.floor(i / batchSize) + 1}/${Math.ceil(vehicleData.length / batchSize)}`);
      }
    }

    // Verify data insertion
    const { data: count, error: countError } = await supabase
      .from('vehicles')
      .select('id', { count: 'exact' });

    if (!countError) {
      console.log(`✅ Database setup complete! Total vehicles: ${count?.length || 0}`);
    }

    // Test a sample query
    const { data: sample, error: sampleError } = await supabase
      .from('vehicles')
      .select('*')
      .limit(3);

    if (!sampleError && sample) {
      console.log('✅ Sample records:');
      sample.forEach(vehicle => {
        console.log(`  - ${vehicle.license_plate}: ${vehicle.owner_name} (${vehicle.vehicle_make} ${vehicle.vehicle_model})`);
      });
    }

  } catch (error) {
    console.error('❌ Database setup failed:', error);
  }
}

setupDatabase();