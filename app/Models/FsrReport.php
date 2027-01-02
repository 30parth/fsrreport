<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property string $fsr_number
 * @property string $customer_name
 * @property string|null $mo
 * @property Carbon|null $date
 * @property string|null $contact_person
 * @property array<string, mixed>|null $data
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
#[Fillable(['fsr_number', 'customer_name', 'mo', 'date', 'contact_person', 'data'])]
class FsrReport extends Model
{
    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'date' => 'date',
            'data' => 'array',
        ];
    }
}
