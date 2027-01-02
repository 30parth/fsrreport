<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property string|null $prefix
 * @property string $number
 * @property string|null $suffix
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
#[Fillable(['prefix', 'number', 'suffix'])]
class NumberFormat extends Model
{
    /**
     * Get the single number format record, creating the default if missing.
     */
    public static function current(): self
    {
        return self::query()->firstOrCreate([], [
            'prefix' => 'FSR',
            'number' => '00174',
            'suffix' => null,
        ]);
    }

    /**
     * Build the full formatted FSR number string.
     */
    public function formattedNumber(): string
    {
        return ($this->prefix ?? '') . $this->number . ($this->suffix ?? '');
    }

    /**
     * Increment the numeric sequence while preserving leading zero padding.
     */
    public function incrementNumber(): void
    {
        $length = strlen($this->number);
        $next = (int) $this->number + 1;

        $this->update([
            'number' => str_pad((string) $next, $length, '0', STR_PAD_LEFT),
        ]);
    }
}
