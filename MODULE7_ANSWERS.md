# מודול 7: עיצוב נתונים (Data Design) - תשובות

## חלק 1: תרגיל חימום — ניתוח אפליקציה מוכרת

**האפליקציה שבחרתי:** Wolt — מסך מסעדה עם תפריט

### ישויות שזיהיתי במסך

| שם הישות | תיאור קצר | 3-4 תכונות עיקריות |
|---|---|---|
| Restaurant | מסעדה שניתן להזמין ממנה | id, name, address, rating, delivery_fee |
| MenuItem | פריט בתפריט המסעדה | id, restaurant_id, name, description, price, image_url |
| Category | קטגוריית מזון בתפריט | id, name, restaurant_id |
| Review | ביקורת על המסעדה | id, restaurant_id, user_name, rating, comment |
| DeliveryOption | אפשרות משלוח / זמן הגעה | id, restaurant_id, estimated_time, fee, is_express |

### קשרים בין הישויות

| ישות A | סוג הקשר | ישות B | הסבר |
|---|---|---|---|
| Restaurant | One-to-Many | MenuItem | לכל מסעדה יש הרבה פריטי תפריט |
| Restaurant | One-to-Many | Review | לכל מסעדה יש ביקורות רבות |
| Restaurant | One-to-Many | Category | לכל מסעדה יש מספר קטגוריות |
| MenuItem | Many-to-One | Category | כל פריט שייך לקטגוריה אחת |
| Restaurant | One-to-Many | DeliveryOption | לכל מסעדה יש כמה אפשרויות משלוח |

### ERD מקוצר

```
Restaurant --< MenuItem
Restaurant --< Review
Restaurant --< Category
MenuItem >-- Category
Restaurant --< DeliveryOption
```

---

## חלק 2: זיהוי ישויות בפרויקט שלי — Happy Vacation

### רשימת עמודים וישותיהם

| שם העמוד | ישויות שזוהו | הערות |
|---|---|---|
| HomePage | Destination, Category, TripPlan (trip cards), SearchQuery | עמוד בית מציג יעדים, קטגוריות, המלצות ותכנון ראשוני |
| DestinationPage | Destination, Highlight, GalleryImage, BookingDetail | עמוד יעד מציג פרטי יעד, גלריה, אטרקציות וכרטיס הזמנה |
| SearchPage | Destination, Filter, SortOption | חיפוש יעדים עם סינונים ומיון |
| PlannerPage | TripPlan, Activity, DaySchedule, Summary | עמוד תכנון מסלול עם פעילויות לפי יום וסיכום עלויות |

### ישויות מסכמות (ללא כפילויות)

| שם הישות | תיאור | באילו עמודים מופיעה |
|---|---|---|
| Destination | יעד טיול עם מידע על מקום | HomePage, DestinationPage, SearchPage |
| Category | קטגוריית יעד / סוג טיול | HomePage, SearchPage |
| TripPlan | מסלול טיול שנשמר או מתוכנן | HomePage, PlannerPage |
| Activity | פעילות שעוברת במסלול לפי יום ושעה | PlannerPage |
| User | משתמש של האפליקציה | עתידי, לבעלות על מסלולים |

---

## חלק 3: הגדרת תכונות (Attributes)

### ישות 1: Destination

| שם התכונה | סוג נתון | תיאור | מוצג ב-UI? |
|---|---|---|---|
| id | Number | מזהה ייחודי ליעד | לא |
| name | Text | שם היעד | כן |
| country | Text | מדינה / אזור | כן |
| description | Text | טקסט תיאור יעד | כן |
| image_url | URL | כתובת תמונה של היעד | כן |
| rating | Number | דירוג ממוצע | כן |
| price | Number | מחיר ממוצע לאדם | כן |
| category_id | Number | קישור לקטגוריה | לא ישירות, כן בתוך קטגוריה |
| created_at | Date | תאריך יצירה | לא |
| updated_at | Date | תאריך עדכון | לא |

### ישות 2: Category

| שם התכונה | סוג נתון | תיאור | מוצג ב-UI? |
|---|---|---|---|
| id | Number | מזהה ייחודי לקטגוריה | לא |
| name | Text | שם הקטגוריה | כן |
| description | Text | תיאור קצר של הקטגוריה | לא |
| slug | Text | מזהה URL ידידותי | לא |
| created_at | Date | תאריך יצירה | לא |
| updated_at | Date | תאריך עדכון | לא |

### ישות 3: TripPlan

| שם התכונה | סוג נתון | תיאור | מוצג ב-UI? |
|---|---|---|---|
| id | Number | מזהה ייחודי למסלול | לא |
| user_id | Number | מי יצר את המסלול | לא |
| destination_id | Number | היעד של המסלול | כן (שם יעד) |
| title | Text | שם או כותרת המסלול | כן (כותרת הדף) |
| start_date | Date | תאריך התחלה | כן |
| end_date | Date | תאריך סיום | כן |
| total_cost | Number | עלות כוללת משוערת | כן |
| status | Text | מצב המסלול (מתוזמן, שמור) | לא |
| created_at | Date | תאריך יצירה | לא |
| updated_at | Date | תאריך עדכון | לא |

### ישות 4: Activity

| שם התכונה | סוג נתון | תיאור | מוצג ב-UI? |
|---|---|---|---|
| id | Number | מזהה ייחודי לפעילות | לא |
| trip_plan_id | Number | הקשר למסלול | לא |
| day_label | Text | שם היום (יום 1, יום 2) | כן |
| time | Text | זמן התחלה | כן |
| title | Text | שם הפעילות | כן |
| location | Text | מיקום הפעילות | כן |
| duration | Text | משך זמן משוער | כן |
| cost | Number | עלות הפעילות | כן |
| type | Text | אייקון / סוג הפעילות | כן |
| created_at | Date | תאריך יצירה | לא |
| updated_at | Date | תאריך עדכון | לא |

### ישות 5: User

| שם התכונה | סוג נתון | תיאור | מוצג ב-UI? |
|---|---|---|---|
| id | Number | מזהה משתמש ייחודי | לא |
| name | Text | שם המשתמש | לא כרגע |
| email | Text | אימייל | לא כרגע |
| password_hash | Text | סיסמה מאובטחת | לא |
| avatar_url | URL | תמונת פרופיל | לא |
| role | Text | תפקיד (user/admin) | לא |
| created_at | Date | תאריך יצירה | לא |
| updated_at | Date | תאריך עדכון | לא |

---

## חלק 4: מיפוי קשרים (Relationships)

| ישות A | סוג הקשר | ישות B | הסבר | טבלת חיבור |
|---|---|---|---|---|
| User | One-to-Many | TripPlan | משתמש אחד יכול להכיל כמה מסלולים | — |
| Destination | One-to-Many | TripPlan | יעד אחד יכול להופיע בכמה מסלולי תכנון | — |
| Category | One-to-Many | Destination | קטגוריה אחת מחלקת הרבה יעדים | — |
| TripPlan | One-to-Many | Activity | מסלול אחד כולל הרבה פעילויות | — |

> במודל הזה אין צורך בטבלת חיבור, כי כל הקשרים הם One-to-Many.

---

## חלק 5: מטריצת CRUD

| ישות | Create | Read | Update | Delete |
|---|---|---|---|---|
| Destination | לא נוצר דרך ה-UI כרגע | צופה ביעדים בדף הבית, חיפוש, ודף יעד | עריכת יעד לא מיושמת | מחיקה לא מיושמת |
| TripPlan | יצירת מסלול חדש בדף Planner בעת פתיחת מסלול | הצגת סיכום מסלול ופעילויות ב-Planner | עדכון פעילות, תאריכים ועלות במסלול | מחיקת פעילות מתוך המסלול |
| Activity | הוספת פעילות חדשה ליום במסלול | צפייה ברשימת פעילויות | עריכת שדות פעילות (לא קיים UI מפורש, אך יכול להיות מתוכנן) | מחיקת פעילות מהמסלול באמצעות ✕ |
| Category | לא נוצר דרך ה-UI | הצגת קטגוריות בדף הבית ובחיפוש | לא מיושם | לא מיושם |
| User | לא נוצר דרך UI כיום | משתמש משויך למסלולים | עריכת פרופיל לא מיושם | מחיקת משתמש לא מיושם |

---

## חלק 6: דיאגרמת ERD

### ERD טקסטואלי (בעזרת Mermaid)

```mermaid
erDiagram
    USER ||--o{ TRIP_PLAN : owns
    DESTINATION ||--o{ TRIP_PLAN : "planned_in"
    CATEGORY ||--o{ DESTINATION : classifies
    TRIP_PLAN ||--o{ ACTIVITY : contains

    USER {
        int id PK
        string name
        string email
        string password_hash
        string avatar_url
        string role
        datetime created_at
        datetime updated_at
    }
    CATEGORY {
        int id PK
        string name
        string description
        string slug
        datetime created_at
        datetime updated_at
    }
    DESTINATION {
        int id PK
        string name
        string country
        text description
        string image_url
        float rating
        decimal price
        int category_id FK
        datetime created_at
        datetime updated_at
    }
    TRIP_PLAN {
        int id PK
        int user_id FK
        int destination_id FK
        string title
        date start_date
        date end_date
        decimal total_cost
        string status
        datetime created_at
        datetime updated_at
    }
    ACTIVITY {
        int id PK
        int trip_plan_id FK
        string day_label
        string time
        string title
        string location
        string duration
        decimal cost
        string type
        datetime created_at
        datetime updated_at
    }
```

### ERD בתמצית
- `User` 1 --- * `TripPlan`
- `Destination` 1 --- * `TripPlan`
- `Category` 1 --- * `Destination`
- `TripPlan` 1 --- * `Activity`

## בונוס: הרשאות לפי תפקיד

| ישות | פעולה (CRUD) | מי מורשה? | הסבר |
|---|---|---|---|
| TripPlan | Create | User | כל משתמש יכול ליצור מסלול חדש שלו |
| TripPlan | Read | Owner, Admin | הבעלים רואה את המסלולים שלו, מנהל רואה את כולם |
| TripPlan | Update | Owner, Admin | הבעלים יכול לשנות את המסלול שלו |
| TripPlan | Delete | Owner, Admin | הבעלים או מנהל יכולים למחוק מסלול |
| Activity | Create | Owner | הוספת פעילות למסלול של המשתמש |
| Activity | Read | Owner | משתמש יכול לראות את פעילויות המסלול שלו |
| Activity | Update | Owner | משתמש יכול לערוך פעילויות שלו |
| Activity | Delete | Owner | משתמש יכול למחוק פעילויות מהמסלול שלו |
| Destination | Read | Everyone | כל המשתמשים יכולים לראות יעדים |
| Category | Read | Everyone | קטגוריות זמינות לצפייה לכל המשתמשים |

---

## צ׳קליסט לפני הגשה

- [x] תרגיל החימום (חלק 1) מלא — ישויות, קשרים, ERD מקוצר
- [x] כל עמוד ב-Frontend נסרק ומופו ממנו ישויות (חלק 2)
- [x] רשימת הישויות המסכמת מלאה ללא כפילויות
- [x] לכל ישות מוגדרות תכונות עם סוגי נתונים (חלק 3)
- [x] תכונות ״נסתרות״ (id, created_at, user_id) נכללות
- [x] כל הקשרים בין ישויות ממופים עם סוג הקשר הנכון (חלק 4)
- [x] מטריצת CRUD מלאה לכל הישויות (חלק 5)
- [x] דיאגרמת ERD מצורפת – כוללת ישויות, תכונות, וקשרים (חלק 6)
- [x] ה-ERD תואם את הטבלאות שמילאתם בחלקים 2-4
