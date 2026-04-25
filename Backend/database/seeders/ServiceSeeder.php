<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Service;

class ServiceSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $services = [
            ['name' => 'Basic Wash', 'description' => 'Exterior cleaning', 'price' => 50],
            ['name' => 'Full Wash', 'description' => 'Inside + outside', 'price' => 100],
            ['name' => 'Premium Wash', 'description' => 'Full wash + wax', 'price' => 200],
            ['name' => 'Interior Deep Clean', 'description' => 'Vacuum + shampoo seats', 'price' => 120],
            ['name' => 'Engine Cleaning', 'description' => 'Clean engine compartment safely', 'price' => 150],
            ['name' => 'Tire & Wheel Shine', 'description' => 'Polish tires and wheels', 'price' => 40],
            ['name' => 'Glass & Window Cleaning', 'description' => 'Inside + outside glass cleaning', 'price' => 30],
            ['name' => 'Wax & Polish', 'description' => 'Protect paint with wax', 'price' => 180],
            ['name' => 'Odor Removal', 'description' => 'Eliminate bad smells inside car', 'price' => 80],
            ['name' => 'Full Detailing', 'description' => 'Complete interior + exterior detailing', 'price' => 300],
        ];

        foreach ($services as $service) {
            Service::create($service);
        }
    }
}