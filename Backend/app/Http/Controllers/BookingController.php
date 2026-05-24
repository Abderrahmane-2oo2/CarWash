<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Booking;

class BookingController extends Controller
{
    public function store(Request $request)
    {
        $request->validate([
            'name'       => 'required|string',
            'phone'      => 'required|string',
            'date'       => 'required|date',
            'service_id' => 'required|exists:services,id',
        ]);

        $booking = Booking::create($request->all());

        return response()->json($booking, 201);
    }
}