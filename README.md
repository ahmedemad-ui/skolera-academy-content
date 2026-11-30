# Skolera Academy Content

دروس شرح سيستم LMS و ERP (ملفات PDF وفيديوهات) + ملف `lessons.json` بقائمة الدروس اللي برنامج «بوصلة سكوليرا» بيقراها.

---

## حالة الدروس (آخر تحديث: 2026-11-30)

> ده المرجع الوحيد لحالة الدروس. أي حد أو أي أكونت Claude بيشتغل على الريبو يراجعه الأول، ويحدّثه في نفس الـ commit اللي بيرفع فيه درس.

### ✅ مرفوع على الأبلكيشن (18 درس)

| # | السيستم | النوع | الدرس | الـ id | فيديو |
|---|---|---|---|---|---|
| 1 | LMS | مدرسة | تسجيل غياب الطلاب يدوي | `lms-admin-attendance-manual` | — |
| 2 | LMS | مدرسة | إرسال إعلان جديد | `lms-admin-announcements-send` | — |
| 3 | LMS | مدرسة | عرض المواد ومتابعة المدرسين | `lms-admin-courses-view` | — |
| 4 | LMS | مدرسة | استخراج يوزرنيم وباسورد الطلاب (3 طرق) | `lms-admin-reports-student-credentials` | — |
| 5 | LMS | مدرسة | عمل كويز أونلاين لفصل أو لطلاب معينين | `lms-teacher-quizzes-create` | — |
| 6 | LMS | مدرسة | عمل Grade Item ورصد الدرجات | `lms-teacher-grades-add-item` | ✅ |
| 7 | ERP | مدرسة | إضافة ولي أمر جديد | `erp-affairs-parents-add` | ⚠️ |
| 8 | ERP | مدرسة | إضافة طالب جديد | `erp-affairs-students-add` | ⚠️ |
| 9 | ERP | مدرسة | تعيين مادة اختيارية لطالب واحد | `erp-affairs-electives-assign-student` | ⚠️ |
| 10 | ERP | مدرسة | تعيين المدرسين ورئيس القسم على المادة | `erp-affairs-subjects-assign-teachers` | ⚠️ |
| 11 | ERP | مدرسة | نقل الطلاب لصف أو فصل تاني | `erp-affairs-students-migrate` | ⚠️ |
| 12 | ERP | مدرسة | إضافة موظف جديد | `erp-hr-employees-add` | ⚠️ |
| 13 | ERP | مدرسة | أرشفة موظف | `erp-hr-employees-archive` | ⚠️ |
| 14 | ERP | مدرسة | تعيين مدرس على المواد من ملفه | `erp-hr-teachers-assign-subjects` | — |
| 15 | ERP | مدرسة | تغيير اسم مرحلة في Parent Helpdesk | `erp-helpdesk-stages-rename` | — |
| 16 | ERP | جامعة | مراجعة بيانات الطالب وطباعة تقاريره | `erp-uni-students-review` | — |
| 17 | ERP | جامعة | تصدير بيانات الطلاب في ملف Excel | `erp-uni-students-export` | — |
| 18 | ERP | جامعة | تعيين المواد للطالب | `erp-uni-subjects-assign-student` | — |

⚠️ = الفيديو مرفوع في `videos/erp/` بس لسه `"video": null` في `lessons.json`، فزرار الفيديو مش ظاهر.

### ⏳ لسه هتتعمل

| # | السيستم | الدرس | الحالة |
|---|---|---|---|
| – | LMS | دروس LMS اللي اتسحب صوتها من فيديوهات سكوليرا | القايمة لسه مش مكتوبة هنا، ضيفها |

---

## قواعد رفع درس

1. **مفيش أي اسم مدرسة أو جامعة** في الدرس، لا في الكلام ولا في الصور ولا في الفيديو. لأن الريبو ده **public**. غطّي (blur) اسم الشركة اللي فوق على اليمين، واللوجو، واللينك (`xxx.skoleraerp.com`)، وأي إيميل فيه الدومين بتاع العميل.
2. **دروس المدارس ودروس الجامعات منفصلين.** اكتب `"type": "school"` أو `"type": "university"`، ومتخلطش خطوات ده بده.
3. **متكتبش أسماء تجريبية** زي `Test` في الأعمدة أو البيانات اللي في الصور. استخدم أسامي حقيقية الشكل زي `Quiz 1`.
4. **الأماكن:** الـ PDF في `lessons/lms/` أو `lessons/erp/`، والفيديو في `videos/lms/` أو `videos/erp/`، واسم الملف هو الـ `id`.
5. زوّد الدرس في `lessons.json` (شكل الحقول في README بتاع `skolera-compass`)، وحدّث الجداول اللي فوق وتاريخ آخر تحديث، في نفس الـ commit.
