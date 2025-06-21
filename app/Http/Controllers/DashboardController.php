<?php

namespace App\Http\Controllers;

use App\Models\Agenda;
use App\Models\Berita;
use App\Models\User;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class DashboardController extends Controller
{
    /**
     * Display a listing of the resource.
     */

    public function index()
    {
        return Inertia::render('Dashboard', [
            'user' => $this->getUserData(),
        ]);
    }


    public function getUserData()
    {
        // Jumlah total semua data user
        $totalUser = User::count();

        // Batas akhir minggu lalu
        $endOfLastWeek = Carbon::now()->subWeek()->endOfWeek();

        // Total berita hingga akhir minggu lalu
        $totalSampaiMingguLalu = User::where('created_at', '<=', $endOfLastWeek)->count();

        // Hitung penambahan minggu ini
        $penambahanMingguIni = $totalUser - $totalSampaiMingguLalu;
        $perubahan = '+' . $penambahanMingguIni;

        return [
            'total' => $totalUser,
            'perubahan_mingguan' => $perubahan,
        ];
    }
}
