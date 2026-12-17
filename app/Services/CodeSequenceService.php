<?php

namespace App\Services;

use Illuminate\Support\Facades\DB;
use RuntimeException;

class CodeSequenceService
{
    public function next(string $sequenceName, string $prefix): string
    {
        $number = DB::transaction(function () use ($sequenceName): int {
            $sequence = DB::table('code_sequences')
                ->where('sequence_name', $sequenceName)
                ->lockForUpdate()
                ->first();

            if ($sequence === null) {
                throw new RuntimeException("Code sequence [{$sequenceName}] is not configured.");
            }

            $number = (int) $sequence->last_number + 1;

            DB::table('code_sequences')
                ->where('sequence_name', $sequenceName)
                ->update(['last_number' => $number]);

            return $number;
        });

        return sprintf('%s-%03d', $prefix, $number);
    }
}
