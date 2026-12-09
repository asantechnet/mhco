<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /** Remove the retired Services feature and all of its stored records. */
    public function up(): void
    {
        Schema::dropIfExists('service_initializations');
        Schema::dropIfExists('service_translations');
        Schema::dropIfExists('services');
    }

    /** The retired feature is intentionally not recreated on rollback. */
    public function down(): void
    {
        // Intentionally irreversible.
    }
};
