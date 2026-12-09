<?php

namespace Database\Seeders;

use App\Models\MediaItem;
use App\Models\Program;
use App\Models\ProgramCategory;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use RuntimeException;

class MhcoProgramSeeder extends Seeder
{
    public function run(): void
    {
        foreach ($this->programs() as $program) {
            $category = ProgramCategory::query()->updateOrCreate(['slug' => $program['category']['slug']]);

            foreach ($program['category']['translations'] as $locale => $name) {
                $category->translations()->updateOrCreate(['locale' => $locale], ['name' => $name]);
            }

            $record = Program::query()->updateOrCreate(
                ['slug' => $program['slug']],
                [
                    'status' => 'published',
                    'published_at' => $program['published_at'],
                    'program_category_id' => $category->id,
                    'featured_media_id' => $this->media($program['image'])->id,
                ],
            );

            foreach ($program['translations'] as $locale => $translation) {
                $record->translations()->updateOrCreate(
                    ['locale' => $locale],
                    [
                        'title' => $translation['title'],
                        'description' => $this->document($translation['description']),
                        'location' => $translation['location'],
                    ],
                );
            }
        }
    }

    private function media(string $originalName): MediaItem
    {
        $existing = MediaItem::query()
            ->where('original_name', $originalName)
            ->first();

        if ($existing) {
            return $existing;
        }

        $source = base_path('../frontend/public/assets/media/'.$originalName);

        if (! is_file($source)) {
            throw new RuntimeException("MHCO program image [{$originalName}] was not found.");
        }

        $extension = pathinfo($source, PATHINFO_EXTENSION);
        $path = 'media/'.Str::uuid().'.'.$extension;
        $contents = file_get_contents($source);

        if ($contents === false || ! Storage::disk('public')->put($path, $contents)) {
            throw new RuntimeException("MHCO program image [{$originalName}] could not be imported.");
        }

        $dimensions = getimagesize($source) ?: [null, null];

        return MediaItem::query()->create([
            'path' => $path,
            'original_name' => $originalName,
            'mime_type' => mime_content_type($source) ?: 'image/png',
            'file_size' => filesize($source),
            'width' => $dimensions[0],
            'height' => $dimensions[1],
        ]);
    }

    /** @return array{type: string, content: list<array<string, mixed>>} */
    private function document(string $text): array
    {
        return [
            'type' => 'doc',
            'content' => [[
                'type' => 'paragraph',
                'content' => [['type' => 'text', 'text' => $text]],
            ]],
        ];
    }

    /** @return list<array<string, mixed>> */
    private function programs(): array
    {
        return [
            [
                'slug' => 'basic-package-health-services-nangarhar',
                'published_at' => '2026-02-01',
                'image' => 'Together-for-Health-and-Hope-last-update.png',
                'category' => [
                    'slug' => 'health-services',
                    'translations' => ['en' => 'Health Services', 'fa' => 'خدمات صحی', 'ps' => 'روغتیايي خدمتونه'],
                ],
                'translations' => [
                    'en' => [
                        'title' => 'Basic Package of Health Services (BPHS) — Nangarhar',
                        'location' => 'Nangarhar Province, Afghanistan',
                        'description' => 'MHCO is implementing the Basic Package of Health Services (BPHS) in Nangarhar. The program is committed to reducing preventable maternal, newborn, and child mortality and improving family health outcomes through comprehensive, accessible, and high-quality healthcare services.',
                    ],
                    'fa' => [
                        'title' => 'بسته اساسی خدمات صحی (BPHS) — ننگرهار',
                        'location' => 'ولایت ننگرهار، افغانستان',
                        'description' => 'MHCO برنامه بسته اساسی خدمات صحی (BPHS) را در ننگرهار تطبیق می‌کند. این برنامه متعهد به کاهش مرگ‌ومیر قابل پیشگیری مادران، نوزادان و کودکان و بهبود نتایج صحی خانواده‌ها از طریق ارائه خدمات صحی همه‌جانبه، قابل دسترس و باکیفیت است.',
                    ],
                    'ps' => [
                        'title' => 'د روغتیايي خدمتونو اساسي بسته (BPHS) — ننګرهار',
                        'location' => 'ننګرهار ولایت، افغانستان',
                        'description' => 'MHCO په ننګرهار کې د روغتیايي خدمتونو اساسي بسته (BPHS) پلي کوي. دا پروګرام د هر اړخیزو، د لاسرسي وړ او باکیفیته روغتیايي خدمتونو له لارې د میندو، نویو زیږېدلو او ماشومانو د مخنیوي وړ مړینې کمولو او د کورنیو روغتیايي پایلو ښه کولو ته ژمن دی.',
                    ],
                ],
            ],
            [
                'slug' => 'targeted-supplementary-feeding-program-nangarhar',
                'published_at' => '2026-04-01',
                'image' => 'Commited-to-Every-childs-Nutrition-last-update.png',
                'category' => [
                    'slug' => 'nutrition',
                    'translations' => ['en' => 'Nutrition', 'fa' => 'تغذیه', 'ps' => 'تغذیه'],
                ],
                'translations' => [
                    'en' => [
                        'title' => 'Targeted Supplementary Feeding Program (TSFP)',
                        'location' => 'Nangarhar Province, Afghanistan',
                        'description' => 'The Targeted Supplementary Feeding Program (TSFP) is an ongoing MHCO project in Nangarhar Province. The project runs from April to December 2026 and is supported by the World Food Programme (WFP).',
                    ],
                    'fa' => [
                        'title' => 'برنامه تغذیه تکمیلی هدفمند (TSFP)',
                        'location' => 'ولایت ننگرهار، افغانستان',
                        'description' => 'برنامه تغذیه تکمیلی هدفمند (TSFP) یک پروژه در حال اجرای MHCO در ولایت ننگرهار است. این پروژه از اپریل تا دسامبر ۲۰۲۶ اجرا می‌شود و توسط برنامه جهانی غذا (WFP) حمایت می‌گردد.',
                    ],
                    'ps' => [
                        'title' => 'د هدفمنې تکمیلي تغذیې پروګرام (TSFP)',
                        'location' => 'ننګرهار ولایت، افغانستان',
                        'description' => 'د هدفمنې تکمیلي تغذیې پروګرام (TSFP) په ننګرهار ولایت کې د MHCO روانه پروژه ده. دا پروژه د ۲۰۲۶ کال له اپرېل څخه تر ډسمبر پورې پلي کېږي او د خوړو نړیوال پروګرام (WFP) یې ملاتړ کوي.',
                    ],
                ],
            ],
            [
                'slug' => 'expanded-programme-immunization-nangarhar',
                'published_at' => '2026-12-09',
                'image' => 'Every-Dose-Brings-a-Hope-last-update.png',
                'category' => [
                    'slug' => 'immunization',
                    'translations' => ['en' => 'Immunization', 'fa' => 'واکسیناسیون', 'ps' => 'واکسیناسیون'],
                ],
                'translations' => [
                    'en' => [
                        'title' => 'Expanded Programme on Immunization (EPI)',
                        'location' => 'Nangarhar Province, Afghanistan',
                        'description' => 'MHCO delivers comprehensive Expanded Programme on Immunization (EPI) services across Nangarhar Province. The program provides 11 essential vaccines to help protect mothers and children against vaccine-preventable diseases.',
                    ],
                    'fa' => [
                        'title' => 'برنامه گسترده واکسیناسیون (EPI)',
                        'location' => 'ولایت ننگرهار، افغانستان',
                        'description' => 'MHCO خدمات همه‌جانبه برنامه گسترده واکسیناسیون (EPI) را در سراسر ولایت ننگرهار ارائه می‌کند. این برنامه ۱۱ واکسین اساسی را برای کمک به حفاظت مادران و کودکان در برابر بیماری‌های قابل پیشگیری با واکسین فراهم می‌سازد.',
                    ],
                    'ps' => [
                        'title' => 'د واکسیناسیون پراخ پروګرام (EPI)',
                        'location' => 'ننګرهار ولایت، افغانستان',
                        'description' => 'MHCO په ټول ننګرهار ولایت کې د واکسیناسیون پراخ پروګرام (EPI) هر اړخیز خدمتونه وړاندې کوي. دا پروګرام ۱۱ اړین واکسینونه برابروي، ترڅو میندې او ماشومان د واکسین په وسیله د مخنیوي وړ ناروغیو پر وړاندې خوندي کړي.',
                    ],
                ],
            ],
        ];
    }
}
