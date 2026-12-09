<?php

namespace Database\Seeders;

use App\Models\BlogCategory;
use App\Models\BlogPost;
use App\Models\MediaItem;
use Illuminate\Database\Seeder;
use RuntimeException;

class MhcoBlogSeeder extends Seeder
{
    public function run(): void
    {
        foreach ($this->posts() as $post) {
            $category = BlogCategory::query()->updateOrCreate(['slug' => $post['category']['slug']]);

            foreach ($post['category']['translations'] as $locale => $name) {
                $category->translations()->updateOrCreate(['locale' => $locale], ['name' => $name]);
            }

            $record = BlogPost::query()->updateOrCreate(
                ['slug' => $post['slug']],
                [
                    'status' => 'published',
                    'published_at' => $post['published_at'],
                    'blog_category_id' => $category->id,
                    'featured_media_id' => $this->media($post['image'])->id,
                ],
            );

            foreach ($post['translations'] as $locale => $translation) {
                $record->translations()->updateOrCreate(
                    ['locale' => $locale],
                    [
                        'title' => $translation['title'],
                        'body' => $this->document($translation['heading'], $translation['paragraphs']),
                        'reading_minutes' => 4,
                    ],
                );
            }
        }
    }

    private function media(string $originalName): MediaItem
    {
        return MediaItem::query()
            ->where('original_name', $originalName)
            ->firstOr(fn (): never => throw new RuntimeException("MHCO blog image [{$originalName}] was not found in the Media Library."));
    }

    /** @param list<string> $paragraphs */
    private function document(string $heading, array $paragraphs): array
    {
        $content = [[
            'type' => 'heading',
            'attrs' => ['level' => 2],
            'content' => [['type' => 'text', 'text' => $heading]],
        ]];

        foreach ($paragraphs as $paragraph) {
            $content[] = [
                'type' => 'paragraph',
                'content' => [['type' => 'text', 'text' => $paragraph]],
            ];
        }

        return ['type' => 'doc', 'content' => $content];
    }

    /** @return list<array<string, mixed>> */
    private function posts(): array
    {
        return [
            [
                'slug' => 'bringing-essential-health-care-closer-to-families',
                'published_at' => '2026-11-20',
                'image' => 'Together-for-Health-and-Hope-last-update.png',
                'category' => [
                    'slug' => 'health-services',
                    'translations' => ['en' => 'Health Services', 'fa' => 'خدمات صحی', 'ps' => 'روغتیایي خدمتونه'],
                ],
                'translations' => [
                    'en' => [
                        'title' => 'Bringing Essential Health Care Closer to Families in Nangarhar',
                        'heading' => 'Health services built around everyday needs',
                        'paragraphs' => [
                            'MHCO is implementing the Basic Package of Health Services in Nangarhar to help families access essential, quality health care closer to where they live. The work centres on the needs of mothers, newborns, children, and other community members who rely on consistent primary care.',
                            'The programme supports a broad range of services, including maternal and child health care, health education, referral support, and treatment for common conditions. By connecting services with communities, teams can respond more quickly to concerns and help families make informed decisions about their health.',
                            'Preventing avoidable maternal, newborn, and child deaths remains a central priority. This requires respectful care, clear information, and reliable pathways for people who need further support. Community engagement helps services remain practical, accessible, and responsive.',
                            'MHCO’s approach recognises that stronger health outcomes grow from trust between health workers, families, and local communities. Continued listening and follow-up help turn routine care into lasting support for healthier families across Nangarhar.',
                        ],
                    ],
                    'fa' => [
                        'title' => 'نزدیک‌ساختن خدمات اساسی صحی به خانواده‌ها در ننگرهار',
                        'heading' => 'خدمات صحی بر بنیاد نیازهای روزمره',
                        'paragraphs' => [
                            'MHCO بستۀ اساسی خدمات صحی را در ننگرهار تطبیق می‌کند تا خانواده‌ها بتوانند به خدمات ضروری و باکیفیت صحی در نزدیک محل زندگی‌شان دسترسی داشته باشند. این کار بر نیازهای مادران، نوزادان، کودکان و دیگر اعضای جامعه که به مراقبت دوامدار ابتدایی نیاز دارند، تمرکز دارد.',
                            'این برنامه دامنه‌ای از خدمات را پشتیبانی می‌کند؛ از جمله مراقبت صحی مادر و کودک، آگاهی‌دهی صحی، کمک در ارجاع و درمان بیماری‌های رایج. پیوند خدمات با جامعه به تیم‌ها کمک می‌کند تا به نگرانی‌ها زودتر پاسخ دهند و خانواده‌ها تصمیم‌های آگاهانه‌تری درباره صحت خود بگیرند.',
                            'کاهش مرگ‌ومیر قابل پیشگیری مادران، نوزادان و کودکان همچنان یک اولویت اساسی است. این هدف به مراقبت محترمانه، معلومات روشن و مسیرهای قابل اعتماد برای افرادی که به کمک بیشتر نیاز دارند، وابسته است. مشارکت جامعه خدمات را عملی، قابل دسترس و پاسخگو نگه می‌دارد.',
                            'رویکرد MHCO می‌پذیرد که پیامدهای بهتر صحی از اعتماد میان کارکنان صحی، خانواده‌ها و جامعه‌های محلی شکل می‌گیرد. شنیدن دوامدار و پیگیری منظم می‌تواند مراقبت روزمره را به حمایت پایدار برای خانواده‌های سالم‌تر در سراسر ننگرهار تبدیل کند.',
                        ],
                    ],
                    'ps' => [
                        'title' => 'په ننګرهار کې کورنیو ته د اساسي روغتیایي خدمتونو نږدې کول',
                        'heading' => 'روغتیایي خدمتونه د ورځنیو اړتیاوو پر بنسټ',
                        'paragraphs' => [
                            'MHCO په ننګرهار کې د روغتیایي خدمتونو اساسي بسته پلي کوي، څو کورنۍ د خپل استوګنځي ترڅنګ اړینو او باکیفیته روغتیایي خدمتونو ته لاسرسی ومومي. دا کار د میندو، نویو زېږېدلو، ماشومانو او د ټولنې د نورو غړو پر اړتیاوو تمرکز لري چې دوامدارې لومړنۍ پاملرنې ته اړتیا لري.',
                            'پروګرام د میندو او ماشومانو روغتیایي پاملرنه، روغتیایي پوهاوی، د راجع کولو مرسته او د عامو ناروغیو درملنه په ګډون د خدمتونو پراخ لړ ملاتړ کوي. له ټولنې سره د خدمتونو نښلول ټیمونو ته اجازه ورکوي چې اندېښنو ته ژر ځواب ووایي او کورنیو سره د روغتیا په اړه د باخبره پرېکړو مرسته وکړي.',
                            'د میندو، نویو زېږېدلو او ماشومانو د مخنیوي وړ مړینو کمول لا هم اساسي لومړیتوب دی. دې موخې ته درناوی لرونکې پاملرنه، روښانه معلومات او هغو کسانو ته د باور وړ لارې پکار دي چې نورې مرستې ته اړتیا لري. د ټولنې ګډون خدمتونه عملي، د لاسرسي وړ او ځواب ویونکي ساتي.',
                            'د MHCO تګلاره دا مني چې غوره روغتیایي پایلې د روغتیایي کارکوونکو، کورنیو او سیمه‌ییزو ټولنو ترمنځ له باور څخه رامنځته کېږي. دوامداره اورېدل او منظم تعقیب کولای شي ورځنۍ پاملرنه په ټول ننګرهار کې د روغو کورنیو لپاره په تلپاتې ملاتړ بدله کړي.',
                        ],
                    ],
                ],
            ],
            [
                'slug' => 'nutrition-support-for-children-and-families-in-nangarhar',
                'published_at' => '2026-11-27',
                'image' => 'Commited-to-Every-childs-Nutrition-last-update.png',
                'category' => [
                    'slug' => 'nutrition',
                    'translations' => ['en' => 'Nutrition', 'fa' => 'تغذیه', 'ps' => 'تغذیه'],
                ],
                'translations' => [
                    'en' => [
                        'title' => 'Nutrition Support for Children and Families in Nangarhar',
                        'heading' => 'Timely support for healthier growth',
                        'paragraphs' => [
                            'Good nutrition gives children the foundation they need to grow, learn, and stay well. Through the Targeted Supplementary Feeding Programme in Nangarhar, MHCO works with families and communities to address nutrition needs with timely, practical support.',
                            'The programme is supported by the World Food Programme and runs from April through December 2026. It focuses on reaching people who need extra nutrition support while linking them with clear information and appropriate services.',
                            'Nutrition work is most effective when it is connected to everyday family life. Caregivers need understandable guidance, welcoming services, and a way to raise concerns early. Community-based engagement helps make those connections stronger.',
                            'By combining supplementary nutrition support with respectful communication and follow-up, MHCO aims to help children and families move toward healthier outcomes. The programme reflects a shared commitment that every child deserves the chance to grow well.',
                        ],
                    ],
                    'fa' => [
                        'title' => 'حمایت تغذیه‌ای از کودکان و خانواده‌ها در ننگرهار',
                        'heading' => 'حمایت به‌موقع برای رشد سالم‌تر',
                        'paragraphs' => [
                            'تغذیۀ خوب زمینه‌ای را فراهم می‌کند که کودکان برای رشد، یادگیری و سالم‌ماندن به آن نیاز دارند. MHCO از طریق برنامۀ تغذیۀ تکمیلی هدفمند در ننگرهار با خانواده‌ها و جامعه‌ها کار می‌کند تا به نیازهای تغذیه‌ای با حمایت به‌موقع و عملی پاسخ داده شود.',
                            'این برنامه با حمایت برنامۀ جهانی غذا اجرا می‌شود و از اپریل تا دسامبر ۲۰۲۶ ادامه دارد. تمرکز آن بر رسیدن به افرادی است که به حمایت بیشتر تغذیه‌ای نیاز دارند و در عین حال آنان را با معلومات روشن و خدمات مناسب پیوند می‌دهد.',
                            'کار در بخش تغذیه زمانی مؤثرتر است که با زندگی روزمرۀ خانواده‌ها پیوند داشته باشد. مراقبت‌کنندگان به رهنمودهای قابل فهم، خدمات خوش‌آمدگو و راهی برای بیان زودهنگام نگرانی‌ها نیاز دارند. مشارکت مبتنی بر جامعه این پیوندها را نیرومندتر می‌سازد.',
                            'MHCO با یک‌جا ساختن حمایت تغذیه‌ای تکمیلی، گفت‌وگوی محترمانه و پیگیری، می‌کوشد کودکان و خانواده‌ها را به سوی نتایج صحی بهتر حمایت کند. این برنامه نشان‌دهندۀ تعهد مشترک است که هر کودک شایستۀ فرصت رشد سالم است.',
                        ],
                    ],
                    'ps' => [
                        'title' => 'په ننګرهار کې د ماشومانو او کورنیو لپاره تغذیوي ملاتړ',
                        'heading' => 'د لا سالمې ودې لپاره پر وخت ملاتړ',
                        'paragraphs' => [
                            'ښه تغذیه ماشومانو ته هغه بنسټ برابروي چې د ودې، زده کړې او روغ پاتې کېدو لپاره یې اړتیا لري. MHCO په ننګرهار کې د هدفمن تکمیلي تغذیې پروګرام له لارې له کورنیو او ټولنو سره کار کوي، څو تغذیوي اړتیاوو ته پر وخت او عملي ملاتړ برابر شي.',
                            'دا پروګرام د خوړو نړیوال پروګرام په ملاتړ پلي کېږي او د ۲۰۲۶ کال له اپرېل څخه تر ډسمبر پورې دوام لري. تمرکز یې پر هغو خلکو دی چې اضافي تغذیوي ملاتړ ته اړتیا لري، او هممهاله یې له روښانه معلوماتو او مناسبو خدمتونو سره نښلوي.',
                            'د تغذیې کار هغه مهال اغېزمن وي چې د کورنیو له ورځني ژوند سره تړلی وي. پالونکي د پوهېدو وړ لارښوونو، هرکلي کوونکو خدمتونو او د اندېښنو د ژر شریکولو لارې ته اړتیا لري. د ټولنې پر بنسټ ګډون دغه اړیکې پیاوړې کوي.',
                            'MHCO د تکمیلي تغذیوي ملاتړ، درناوي لرونکو خبرو او تعقیب په یوځای کولو سره هڅه کوي چې ماشومان او کورنۍ د لا غوره روغتیایي پایلو پر لور ملاتړ کړي. دا پروګرام ګډه ژمنه څرګندوي چې هر ماشوم د سالمې ودې د فرصت وړ دی.',
                        ],
                    ],
                ],
            ],
            [
                'slug' => 'every-dose-brings-hope-for-children-in-nangarhar',
                'published_at' => '2026-12-04',
                'image' => 'Every-Dose-Brings-a-Hope-last-update.png',
                'category' => [
                    'slug' => 'immunization',
                    'translations' => ['en' => 'Immunization', 'fa' => 'واکسیناسیون', 'ps' => 'واکسیناسیون'],
                ],
                'translations' => [
                    'en' => [
                        'title' => 'Every Dose Brings Hope for Children in Nangarhar',
                        'heading' => 'Protecting families through routine immunization',
                        'paragraphs' => [
                            'Routine immunization is one of the most dependable ways to protect children and communities from vaccine-preventable diseases. MHCO delivers Expanded Programme on Immunization services across Nangarhar so that mothers and children can receive essential protection close to home.',
                            'The programme provides 11 essential vaccines. Each dose represents a practical step toward preventing illness and helping children begin life with stronger protection. Reliable access also helps caregivers keep vaccination schedules on track.',
                            'Clear information is an important part of every vaccination visit. When caregivers understand the purpose of each dose and know when to return, they can make confident choices for their children. Respectful communication builds trust in the service.',
                            'MHCO continues to work with communities to make immunization services accessible and welcoming. Every completed dose is a sign of care for one child and a contribution to a healthier future for families throughout Nangarhar.',
                        ],
                    ],
                    'fa' => [
                        'title' => 'هر دوز، امیدی برای کودکان ننگرهار',
                        'heading' => 'حفاظت از خانواده‌ها از راه واکسیناسیون منظم',
                        'paragraphs' => [
                            'واکسیناسیون منظم یکی از مطمئن‌ترین راه‌ها برای حفاظت کودکان و جامعه‌ها در برابر بیماری‌های قابل پیشگیری با واکسین است. MHCO خدمات برنامۀ گستردۀ واکسیناسیون را در سراسر ننگرهار ارائه می‌کند تا مادران و کودکان بتوانند در نزدیک محل زندگی خود محافظت ضروری دریافت کنند.',
                            'این برنامه ۱۱ واکسین اساسی را فراهم می‌سازد. هر دوز گامی عملی برای پیشگیری از بیماری و کمک به آغاز زندگی کودکان با محافظت بیشتر است. دسترسی قابل اعتماد همچنان به مراقبت‌کنندگان کمک می‌کند تا برنامه‌های واکسیناسیون را به‌موقع دنبال کنند.',
                            'معلومات روشن بخش مهم هر مراجعه برای واکسیناسیون است. هنگامی که مراقبت‌کنندگان هدف هر دوز را بدانند و زمان مراجعه بعدی را بشناسند، می‌توانند برای کودکان خود با اطمینان تصمیم بگیرند. گفت‌وگوی محترمانه اعتماد به خدمات را بیشتر می‌سازد.',
                            'MHCO همچنان با جامعه‌ها کار می‌کند تا خدمات واکسیناسیون قابل دسترس و خوش‌آمدگو باشد. هر دوز تکمیل‌شده نشانۀ مراقبت از یک کودک و سهمی در آیندۀ سالم‌تر برای خانواده‌ها در سراسر ننگرهار است.',
                        ],
                    ],
                    'ps' => [
                        'title' => 'هر دوز د ننګرهار ماشومانو ته هیله راوړي',
                        'heading' => 'د منظم واکسیناسیون له لارې د کورنیو ساتنه',
                        'paragraphs' => [
                            'منظم واکسیناسیون د واکسین په وسیله د مخنیوي وړ ناروغیو څخه د ماشومانو او ټولنو د ساتنې له تر ټولو باوري لارو څخه ده. MHCO په ټول ننګرهار کې د واکسیناسیون پراخ پروګرام خدمتونه وړاندې کوي، څو میندې او ماشومان خپل کور ته نږدې اړینه ساتنه ترلاسه کړي.',
                            'دا پروګرام ۱۱ اړین واکسینونه برابروي. هر دوز د ناروغۍ د مخنیوي او د ماشومانو د ژوند د لا قوي ساتنې سره د پیل لپاره یو عملي ګام دی. د باور وړ لاسرسی له پالونکو سره هم مرسته کوي چې د واکسین مهالویشونه پر وخت تعقیب کړي.',
                            'روښانه معلومات د واکسیناسیون د هرې لیدنې مهمه برخه ده. کله چې پالونکي د هر دوز موخه درک کړي او پوه شي چې کله بېرته راشي، د خپلو ماشومانو لپاره په ډاډه زړه پرېکړه کولای شي. درناوی لرونکې اړیکه په خدمت باور جوړوي.',
                            'MHCO له ټولنو سره کار ته دوام ورکوي، څو د واکسیناسیون خدمتونه د لاسرسي وړ او هرکلي کوونکي وي. هر بشپړ شوی دوز د یوه ماشوم د پاملرنې نښه او په ټول ننګرهار کې د کورنیو د لا سالم راتلونکي لپاره ونډه ده.',
                        ],
                    ],
                ],
            ],
        ];
    }
}
