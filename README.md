# Skolera Academy Content

دروس شرح سيستم LMS و ERP (ملفات PDF) + ملف lessons.json بقائمة الدروس.

---

## حالة الدروس (آخر تحديث: 2026-11-30)

### ✅ مرفوع على الأبلكيشن (12 درس)

| # | السيستم | الدرس | الـ id |
|---|---|---|---|
| 1 | LMS | تسجيل غياب الطلاب يدوي | `lms-admin-attendance-manual` |
| 2 | LMS | إرسال إعلان جديد | `lms-admin-announcements-send` |
| 3 | LMS | عرض المواد ومتابعة المدرسين | `lms-admin-courses-view` |
| 4 | LMS | استخراج يوزرنيم وباسورد الطلاب (3 طرق) | `lms-admin-reports-student-credentials` |
| 5 | ERP | إضافة ولي أمر جديد | `erp-affairs-parents-add` |
| 6 | ERP | إضافة طالب جديد | `erp-affairs-students-add` |
| 7 | ERP | تعيين مادة اختيارية لطالب واحد | `erp-affairs-electives-assign-student` |
| 8 | ERP | تعيين المدرسين ورئيس القسم على المادة | `erp-affairs-subjects-assign-teachers` |
| 9 | ERP | نقل الطلاب لصف أو فصل تاني | `erp-affairs-students-migrate` |
| 10 | ERP | إضافة موظف جديد | `erp-hr-employees-add` |
| 11 | ERP | أرشفة موظف | `erp-hr-employees-archive` |
| 12 | ERP | تعيين مدرس على المواد من ملفه | `erp-hr-teachers-assign-subjects` |

> ملحوظة: فيه 7 فيديوهات ERP مرفوعة في `videos/erp/`، بس كلها لسه `"video": null` في `lessons.json`، يعني زرار الفيديو مش بيظهر.

### ⏳ شروحات معمولة بس لسه مش على الأبلكيشن

الملفات دي موجودة على جهاز أحمد في فولدر `Desktop\Skolera`. كلها معمولة لمدرسة أو جامعة معينة وفيها بيانات حقيقية، فلازم تتعدّل وتبقى عامة قبل ما تترفع، لأن الـ repo ده **public**.

| # | السيستم | الدرس | معمول لـ | النوع | مكانه على الجهاز |
|---|---|---|---|---|---|
| 1 | LMS (مدرس) | عمل كويز لفصل أو طلاب معينين | مدارس اسكندرية | PDF | `Skolera\` |
| 2 | LMS (مدرس) | عمل Grade Item ورصد الدرجات | مدرسة ثمار | PDF + فيديو | `Skolera\Themar\` |
| 3 | ERP | تغيير اسم مرحلة في الـ Helpdesk | مدارس اسكندرية | PDF | `Skolera\Alexindria School\` |
| 4 | ERP | مراجعة بيانات الطلاب | – | PDF (عربي + إنجليزي) | `Skolera\` |
| 5 | ERP (جامعة) | خطوات تعيين المواد للطلاب | جامعة رشيد | PDF | `Skolera\Rashid University\` |
| 6 | ERP (جامعة) | استخراج بيانات الطلاب | جامعة رشيد | PDF | `Skolera\Rashid University\شئون الطلاب\` |

> دروس الجامعة (5 و6) ماتتحطش مع دروس المدارس (`"type": "school"`)، لأن سيستم الجامعة متظبط بشكل مختلف خالص.

### طريقة التحديث

لما درس يترفع: احذف السطر بتاعه من جدول «⏳ لسه مش على الأبلكيشن»، وضيفه في جدول «✅ مرفوع» وفي `lessons.json`، وغيّر تاريخ آخر تحديث.
