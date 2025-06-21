<?php

namespace App\Exports;

use Maatwebsite\Excel\Concerns\FromQuery;
use Maatwebsite\Excel\Concerns\WithHeadings;
use Maatwebsite\Excel\Concerns\WithMapping;
use Maatwebsite\Excel\Concerns\WithDrawings;
use PhpOffice\PhpSpreadsheet\Worksheet\Drawing;
use Maatwebsite\Excel\Concerns\WithEvents;
use Maatwebsite\Excel\Events\AfterSheet;

class BeritaExport implements FromQuery, WithHeadings, WithMapping, WithDrawings, WithEvents
{
    protected $query;
    protected $rowNumber = 0;
    protected $images = [];

    public function __construct($query)
    {
        $this->query = $query;
    }

    public function query()
    {
        return $this->query;
    }

    public function headings(): array
    {
        return [
            'No',
            'Judul',
            'Deskripsi',
            'Tanggal Agenda',
            'Kategori',
            'Link',
            'Prioritas',
            'Status',
            'Agenda',
            'Dibuat Oleh',
            'Gambar 1',
            'Gambar 2',
            'Gambar 3',
        ];
    }

    public function map($berita): array
    {
        $this->rowNumber++;
        $description = $berita->description;
        $description = str_replace(['<br>', '<br/>', '<br />', '</p><p>'], "\n", $description);
        $description = strip_tags($description);
        $imagePaths = $berita->files->take(3)->map(function ($file) {
            return storage_path("app/public/" . $file->file_path);
        })->toArray();
        $this->images[$this->rowNumber] = $imagePaths;

        return [
            $this->rowNumber,
            $berita->title,
            $description,
            $berita->date,
            $berita->category,
            $berita->link,
            $berita->priority,
            $berita->status,
            optional($berita->agenda)->name,
            optional($berita->user->unitKerja)->name,
            'Gambar 1',
            'Gambar 2',
            'Gambar 3',
        ];
    }
    public function drawings()
    {
        $drawings = [];

        foreach ($this->images as $row => $paths) {
            foreach ($paths as $index => $path) {
                if (!$path || !file_exists($path)) {
                    continue;
                }

                $column = chr(75 + $index);
                $drawing = new Drawing();
                $drawing->setName('File');
                $drawing->setDescription('Gambar Berita');
                $drawing->setPath($path);
                $drawing->setHeight(100);
                $drawing->setCoordinates($column . ($row + 1));

                $drawings[] = $drawing;
            }
        }

        return $drawings;
    }
    public function registerEvents(): array
    {
        return [
            AfterSheet::class => function (AfterSheet $event) {
                // Set lebar kolom secara manual
                $event->sheet->getDelegate()->getColumnDimension('A')->setWidth(5);   // No
                $event->sheet->getDelegate()->getColumnDimension('B')->setWidth(40);  // Judul
                $event->sheet->getDelegate()->getColumnDimension('C')->setWidth(60);  // Deskripsi
                $event->sheet->getDelegate()->getColumnDimension('D')->setWidth(20);  // Tanggal
                $event->sheet->getDelegate()->getColumnDimension('E')->setWidth(20);  // Kategori
                $event->sheet->getDelegate()->getColumnDimension('F')->setWidth(30);  // Link
                $event->sheet->getDelegate()->getColumnDimension('G')->setWidth(15);  // Prioritas
                $event->sheet->getDelegate()->getColumnDimension('H')->setWidth(15);  // Status
                $event->sheet->getDelegate()->getColumnDimension('I')->setWidth(25);  // Agenda
                $event->sheet->getDelegate()->getColumnDimension('J')->setWidth(25);  // Dibuat Oleh
                $event->sheet->getDelegate()->getColumnDimension('K')->setWidth(25);  // Gambar 1
                $event->sheet->getDelegate()->getColumnDimension('L')->setWidth(25);  // Gambar 2
                $event->sheet->getDelegate()->getColumnDimension('M')->setWidth(25);  // Gambar 3

                // Optional: Bungkus teks kolom deskripsi
                $event->sheet->getDelegate()
                    ->getStyle('C2:C' . ($this->rowNumber + 1))
                    ->getAlignment()
                    ->setWrapText(true);

                // Optional: Atur tinggi baris untuk gambar
                for ($i = 2; $i <= $this->rowNumber + 1; $i++) {
                    $event->sheet->getDelegate()->getRowDimension($i)->setRowHeight(120);
                }
            }
        ];
    }
}
