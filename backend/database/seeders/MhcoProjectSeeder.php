<?php

namespace Database\Seeders;

use App\Models\Project;
use Illuminate\Database\Seeder;

class MhcoProjectSeeder extends Seeder
{
    public function run(): void
    {
        foreach ($this->projects() as $project) {
            $record = Project::query()->updateOrCreate(['reference' => $project['reference']], [
                'start_date' => $project['start_date'], 'end_date' => $project['end_date'], 'project_status' => $project['project_status'], 'publication_status' => 'published',
            ]);
            foreach ($project['translations'] as $locale => $translation) {
                $record->translations()->updateOrCreate(['locale' => $locale], $translation);
            }
        }
    }

    /** @return list<array<string, mixed>> */
    private function projects(): array
    {
        return [
            $this->project('AFG/PCA2025419/PD20261705', '2026-02-01', '2026-12-31', 'ongoing', ['Basic Package of Health Services (BPHS) Nangarhar', 'بسته اساسی خدمات صحی (BPHS) ننگرهار', 'د ننګرهار د روغتیايي خدمتونو اساسي بسته (BPHS)'], ['UNICEF', 'یونیسف', 'یونیسف']),
            $this->project('AF01-2770', '2026-04-01', '2026-12-31', 'ongoing', ['Targeted Supplementary Feeding Program (TSFP)', 'برنامه تغذیه تکمیلی هدفمند (TSFP)', 'د هدفمنې تکمیلي تغذیې پروګرام (TSFP)'], ['WFP', 'برنامه جهانی غذا', 'د خوړو نړیوال پروګرام']),
            $this->project('MHCO-2026-03', '2026-01-01', '2026-12-31', 'ongoing', ['Community Health and Nutrition Outreach', 'دسترسی جامعه به خدمات صحت و تغذیه', 'د ټولنې روغتیا او تغذیې ته رسېدنه'], ['Partner Support', 'حمایت شرکا', 'د همکارانو ملاتړ']),
            $this->project('MHCO-2025-01', '2025-01-01', '2025-12-31', 'completed', ['Community Education Support', 'حمایت از آموزش جامعه‌محور', 'د ټولنې پر بنسټ د زده‌کړې ملاتړ'], ['Partner Support', 'حمایت شرکا', 'د همکارانو ملاتړ']),
            $this->project('MHCO-2024-02', '2024-03-01', '2024-12-31', 'completed', ['WASH Services for Communities', 'خدمات آب و حفظ‌الصحه برای جوامع', 'ټولنو ته د اوبو او حفظ‌الصحې خدمتونه'], ['Partner Support', 'حمایت شرکا', 'د همکارانو ملاتړ']),
            $this->project('MHCO-2024-03', '2024-02-01', '2024-11-30', 'completed', ['Livelihood Skills Development', 'انکشاف مهارت‌های معیشتی', 'د معیشتي مهارتونو پراختیا'], ['Partner Support', 'حمایت شرکا', 'د همکارانو ملاتړ']),
        ];
    }

    /** @param array{0: string, 1: string, 2: string} $titles
     * @param array{0: string, 1: string, 2: string} $donors
     * @return array<string, mixed> */
    private function project(string $reference, string $start, string $end, string $status, array $titles, array $donors): array
    {
        return ['reference' => $reference, 'start_date' => $start, 'end_date' => $end, 'project_status' => $status, 'translations' => ['en' => ['title' => $titles[0], 'donor' => $donors[0]], 'fa' => ['title' => $titles[1], 'donor' => $donors[1]], 'ps' => ['title' => $titles[2], 'donor' => $donors[2]]]];
    }
}
