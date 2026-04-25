<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Service;
use App\Models\Booking;

class AdminController extends Controller
{
    public function dashboard()
    {
        $services = Service::all();
        $bookings = Booking::all();

        return response()->json([
            'services' => $services,
            'bookings' => $bookings,
            'total_services' => $services->count(),
            'total_bookings' => $bookings->count(),
        ]);
    }
}