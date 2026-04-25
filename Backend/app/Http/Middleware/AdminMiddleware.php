<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class AdminMiddleware
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        // Add your admin logic here
        // For example: check if user is admin
        // if (!auth()->user()->is_admin) {
        //     return response()->json(['error' => 'Unauthorized'], 403);
        // }

        return $next($request);
    }
}