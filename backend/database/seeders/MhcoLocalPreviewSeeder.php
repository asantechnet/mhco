<?php

namespace Database\Seeders;

use App\Models\InformationEntry;
use App\Models\Vacancy;
use Illuminate\Database\Seeder;

class MhcoLocalPreviewSeeder extends Seeder
{
    public function run(): void
    {
        foreach ($this->jobs() as $job) {
            $record = Vacancy::query()->updateOrCreate(['slug' => $job['slug']], ['status' => 'published', 'closing_date' => '2027-03-31']);
            foreach ($job['translations'] as $locale => $translation) {
                $record->translations()->updateOrCreate(['locale' => $locale], [...$translation, 'description' => $this->document($translation['description'])]);
            }
        }

        foreach ($this->information() as $entry) {
            $record = InformationEntry::query()
                ->where('type', $entry['type'])
                ->where('translations->en->title', $entry['translations']['en']['title'])
                ->firstOrNew();
            $record->fill([
                'type' => $entry['type'],
                'status' => 'published',
                'start_date' => $entry['start_date'] ?? null,
                'end_date' => $entry['end_date'] ?? null,
                'translations' => $entry['translations'],
            ]);
            $record->save();
        }
    }

    /** @return array{type: string, content: list<array<string, mixed>>} */
    private function document(string $text): array
    {
        return ['type' => 'doc', 'content' => [['type' => 'paragraph', 'content' => [['type' => 'text', 'text' => $text]]]]];
    }

    /** @return list<array<string, mixed>> */
    private function jobs(): array
    {
        return [
            ['slug' => 'field-coordinator-nangarhar', 'translations' => [
                'en' => ['title' => 'Field Coordinator', 'summary' => 'Lead field coordination and support programme delivery with communities and partners.', 'description' => 'The Field Coordinator supports planning, coordination, and follow-up for programme activities. The role works closely with field teams, local stakeholders, and programme management to help ensure timely and accountable delivery.', 'department' => 'Programmes', 'employment_type' => 'Full-time', 'location' => 'Nangarhar Province'],
                'fa' => ['title' => 'هماهنگ‌کننده ساحوی', 'summary' => 'هماهنگی ساحوی و پشتیبانی از اجرای برنامه‌ها با جوامع و شرکا.', 'description' => 'هماهنگ‌کننده ساحوی از برنامه‌ریزی، هماهنگی و پیگیری فعالیت‌های برنامه حمایت می‌کند. این وظیفه با تیم‌های ساحوی، مسئولان محلی و مدیریت برنامه برای اجرای به‌موقع و پاسخگو همکاری می‌نماید.', 'department' => 'برنامه‌ها', 'employment_type' => 'تمام‌وقت', 'location' => 'ولایت ننگرهار'],
                'ps' => ['title' => 'ساحوي همغږی کوونکی', 'summary' => 'له ټولنو او همکارانو سره د پروګرامونو د پلي کېدو ساحوي همغږي او ملاتړ.', 'description' => 'ساحوي همغږی کوونکی د پروګرامي فعالیتونو د پلان جوړونې، همغږۍ او تعقیب ملاتړ کوي. دا دنده له ساحوي ټیمونو، ځايي مسؤلینو او د پروګرام له مدیریت سره د پر وخت او حساب ورکوونکي پلي کېدو لپاره کار کوي.', 'department' => 'پروګرامونه', 'employment_type' => 'بشپړ وخت', 'location' => 'ننګرهار ولایت'],
            ]],
            ['slug' => 'nutrition-officer-jalalabad', 'translations' => [
                'en' => ['title' => 'Nutrition Officer', 'summary' => 'Support quality nutrition services, community engagement, and programme monitoring.', 'description' => 'The Nutrition Officer supports the delivery and monitoring of nutrition activities. The role contributes to quality services, accurate reporting, and effective coordination with health facilities and communities.', 'department' => 'Health and Nutrition', 'employment_type' => 'Full-time', 'location' => 'Jalalabad, Nangarhar'],
                'fa' => ['title' => 'افسر تغذیه', 'summary' => 'حمایت از خدمات باکیفیت تغذیه، مشارکت جامعه و نظارت برنامه.', 'description' => 'افسر تغذیه از تطبیق و نظارت فعالیت‌های تغذیه حمایت می‌کند. این وظیفه در خدمات باکیفیت، گزارش‌دهی دقیق و هماهنگی مؤثر با مراکز صحی و جوامع سهم می‌گیرد.', 'department' => 'صحت و تغذیه', 'employment_type' => 'تمام‌وقت', 'location' => 'جلال‌آباد، ننگرهار'],
                'ps' => ['title' => 'د تغذیې افسر', 'summary' => 'د باکیفیته تغذیې خدمتونو، د ټولنې د ګډون او د پروګرام د څارنې ملاتړ.', 'description' => 'د تغذیې افسر د تغذیې د فعالیتونو د پلي کېدو او څارنې ملاتړ کوي. دا دنده د باکیفیته خدمتونو، دقیق راپور ورکولو او له روغتیايي مرکزونو او ټولنو سره د اغېزمنې همغږۍ برخه اخلي.', 'department' => 'روغتیا او تغذیه', 'employment_type' => 'بشپړ وخت', 'location' => 'جلال‌آباد، ننګرهار'],
            ]],
            ['slug' => 'monitoring-evaluation-officer-kabul', 'translations' => [
                'en' => ['title' => 'Monitoring and Evaluation Officer', 'summary' => 'Strengthen programme monitoring, learning, data quality, and reporting.', 'description' => 'The Monitoring and Evaluation Officer supports data collection, quality assurance, analysis, and reporting across programmes. The role helps teams use evidence to improve implementation and accountability.', 'department' => 'Monitoring and Evaluation', 'employment_type' => 'Full-time', 'location' => 'Kabul, Afghanistan'],
                'fa' => ['title' => 'افسر نظارت و ارزیابی', 'summary' => 'تقویت نظارت برنامه، یادگیری، کیفیت داده‌ها و گزارش‌دهی.', 'description' => 'افسر نظارت و ارزیابی از جمع‌آوری داده‌ها، تضمین کیفیت، تحلیل و گزارش‌دهی در برنامه‌ها حمایت می‌کند. این وظیفه به تیم‌ها کمک می‌کند تا از شواهد برای بهبود تطبیق و پاسخگویی استفاده نمایند.', 'department' => 'نظارت و ارزیابی', 'employment_type' => 'تمام‌وقت', 'location' => 'کابل، افغانستان'],
                'ps' => ['title' => 'د څارنې او ارزونې افسر', 'summary' => 'د پروګرام د څارنې، زده کړې، د معلوماتو د کیفیت او راپور ورکولو پیاوړتیا.', 'description' => 'د څارنې او ارزونې افسر په پروګرامونو کې د معلوماتو راټولولو، د کیفیت تضمین، تحلیل او راپور ورکولو ملاتړ کوي. دا دنده له ټیمونو سره مرسته کوي چې د پلي کېدو او حساب ورکونې د ښه والي لپاره له شواهدو کار واخلي.', 'department' => 'څارنه او ارزونه', 'employment_type' => 'بشپړ وخت', 'location' => 'کابل، افغانستان'],
            ]],
        ];
    }

    /** @return list<array<string, mixed>> */
    private function information(): array
    {
        $reports = [
            ['annual-programme-report-2025', 'Annual Programme Report 2025', 'گزارش سالانه برنامه‌ها ۲۰۲۵', 'د ۲۰۲۵ کال کلنی پروګرامي راپور', '2025-01-01', '2025-12-31'],
            ['health-nutrition-report-2025', 'Health and Nutrition Report 2025', 'گزارش صحت و تغذیه ۲۰۲۵', 'د روغتیا او تغذیې راپور ۲۰۲۵', '2025-01-01', '2025-12-31'],
            ['community-engagement-report-2025', 'Community Engagement Report 2025', 'گزارش مشارکت جامعه ۲۰۲۵', 'د ټولنې د ګډون راپور ۲۰۲۵', '2025-01-01', '2025-12-31'],
            ['organizational-progress-report-2025', 'Organizational Progress Report 2025', 'گزارش پیشرفت سازمانی ۲۰۲۵', 'د سازماني پرمختګ راپور ۲۰۲۵', '2025-01-01', '2025-12-31'],
        ];
        $policies = [
            ['human-resources-policy', 'Human Resources Policy', 'پالیسی منابع بشری', 'د بشري سرچینو پالیسي'],
            ['finance-policy', 'Finance Policy', 'پالیسی مالی', 'مالي پالیسي'],
            ['procurement-policy', 'Procurement Policy', 'پالیسی تدارکات', 'د تدارکاتو پالیسي'],
            ['security-policy', 'Security Policy', 'پالیسی امنیتی', 'امنیتي پالیسي'],
        ];
        $entries = [];
        foreach ($reports as [$slug, $en, $fa, $ps, $start, $end]) {
            $entries[] = ['type' => 'reports', 'slug' => $slug, 'start_date' => $start, 'end_date' => $end, 'translations' => ['en' => ['title' => $en], 'fa' => ['title' => $fa], 'ps' => ['title' => $ps]]];
        }
        foreach ($policies as [$slug, $en, $fa, $ps]) {
            $entries[] = ['type' => 'policies', 'slug' => $slug, 'translations' => ['en' => ['title' => $en, 'description' => 'This policy provides guidance for accountable, respectful, and effective organisational practice.'], 'fa' => ['title' => $fa, 'description' => 'این پالیسی رهنمودی برای عملکرد پاسخگو، محترمانه و مؤثر سازمانی فراهم می‌سازد.'], 'ps' => ['title' => $ps, 'description' => 'دا پالیسي د حساب ورکوونکي، درناوي ډک او اغېزمن سازماني عمل لپاره لارښود برابروي.']]];
        }

        return $entries;
    }
}
