<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Carbon;
use Illuminate\Support\Str;

/**
 * @property int $id
 * @property string|null $share_token
 * @property string $fsr_number
 * @property string $customer_name
 * @property string|null $mo
 * @property Carbon|null $date
 * @property string|null $contact_person
 * @property array<string, mixed>|null $data
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
#[Fillable(['share_token', 'fsr_number', 'customer_name', 'mo', 'date', 'contact_person', 'data'])]
class FsrReport extends Model
{
    /**
     * Bootstrap the model and generate a unique share token on creation.
     */
    protected static function booted(): void
    {
        static::creating(function (self $report): void {
            if (empty($report->share_token)) {
                $report->share_token = Str::random(32);
            }
        });
    }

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
