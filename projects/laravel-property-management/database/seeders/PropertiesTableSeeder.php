<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class PropertiesTableSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Generate 5 properties with fixed values
        for ($i = 1; $i <= 5; $i++) {
            DB::table('properties')->insert([
                'ptype_id' => 1, // Set a fixed property type ID
                'amenities_id' => 1, // Set a fixed amenities ID
                'property_name' => 'Property ' . $i, // Vary property name
                'property_slug' => Str::slug('Property ' . $i),
                'property_code' => 'PROP' . $i, // Vary property code
                'property_status' => 'available',
                'lowest_price' => 200000, // Fixed price for demonstration
                'max_price' => 500000, // Fixed price for demonstration
                'property_thambnail' => 'thumbnail.jpg',
                'short_descp' => 'Short description of Property ' . $i,
                'long_descp' => 'Long description of Property ' . $i,
                'bedrooms' => 3, // Fixed number of bedrooms
                'bathrooms' => 2, // Fixed number of bathrooms
                'garage' => 1, // Fixed garage availability
                'garage_size' => 2, // Fixed garage size
                'property_size' => 2500, // Fixed property size
                'property_video' => 'video.mp4',
                'address' => '123 Main Street',
                'city' => 'Example City',
                'state' => 'Example State',
                'postal_code' => '12345',
                'neighborhood' => 'Example Neighborhood',
                'latitude' => '12.345678',
                'longitude' => '-45.678901',
                'featured' => 0, // Not featured
                'hot' => 0, // Not hot
                'agent_id' => 1, // Fixed agent ID
                'status' => 'active'
            ]);
        }
    }
}
