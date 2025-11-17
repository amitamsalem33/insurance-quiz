// =================================================================
// חלק 1: הגדרת השאלון (כל השאלות המדויקות שלך)
// =================================================================

const quizData = [
    {
        question: "מהי הבעיה המרכזית ב'כפל ביטוחי' בביטוחי בריאות, למשל כאשר ישנו כיסוי לניתוחים גם בביטוח פרטי וגם בביטוח משלים של קופת החולים (שב\"ן)?",
        options: [
            "חברות הביטוח עלולות לבטל את שתי הפוליסות במקרה של תביעה.",
            "הבירוקרטיה לקבלת החזר הופכת למסובכת פי שניים.",
            "ברוב המקרים, המבוטח יקבל פיצוי כספי כפול, גם מחברת הביטוח וגם מקופת החולים.",
            "המבוטח משלם פרמיה כפולה אך בעת הצורך יקבל החזר רק ממקור אחד על אותה הוצאה רפואית."
        ],
        correct: 3 // תשובה D (אינדקס מתחיל מ-0)
    },
    {
        question: "בעקבות הרפורמה בביטוחי הבריאות, מה קורה החל מיוני 2024 למבוטחים רבים המחזיקים בפוליסת ניתוחים מסוג 'מהשקל הראשון' ובנוסף חברים בביטוח משלים (שב\"ן) של קופת חולים?",
        options: [
            "הם מועברים אוטומטית לפוליסת 'משלים שב\"ן', שהפרמיה שלה בדרך כלל זולה יותר.",
            "הם נדרשים לעבור הליך 'חיתום רפואי' מחדש כדי להישאר בפוליסה.",
            "דמי הביטוח (הפרמיה) לפוליסת 'מהשקל הראשון' שלהם מוזלים אוטומטית ב-50%.",
            "הפוליסה שלהם מסוג 'מהשקל הראשון' מתבטלת אוטומטית ללא חלופה."
        ],
        correct: 0 // תשובה A
    },
    {
        question: "מהי המטרה העיקרית של אתר 'הר הביטוח' הממשלתי?",
        options: [
            "להגיש תביעות ביטוח באופן מקוון לכל חברות הביטוח.",
            "לאפשר לכל אזרח לצפות ברשימה מרוכזת של כל פוליסות הביטוח הרשומות על שמו.",
            "לדרג את איכות השירות של חברות הביטוח השונות.",
            "לרכוש פוליסות ביטוח חדשות ישירות ממשרד האוצר."
        ],
        correct: 1 // תשובה B
    },
    {
        question: "מהו יתרון מרכזי של ביטוח תרופות פרטי על פני הכיסוי הקיים בביטוח המשלים של קופת החולים (שב\"ן)?",
        options: [
            "רק ביטוח פרטי מאפשר לקבל תרופות עם מרשם רופא.",
            "ההשתתפות העצמית בביטוח פרטי תמיד אפסית, בניגוד לשב\"ן.",
            "הביטוח המשלים (שב\"ן) מכסה רק תרופות שיוצרו בישראל.",
            "ביטוח פרטי מכסה תרופות מצילות או מאריכות חיים שאינן כלולות בסל הבריאות, כיסוי שהשב\"ן אינו רשאי להציע."
        ],
        correct: 3 // תשובה D
    },
    {
        question: "מהו החיסרון הבולט ביותר של ביטוח בריאות קבוצתי (למשל, דרך מקום העבודה)?",
        options: [
            "דמי הביטוח החודשיים (פרמיה) גבוהים יותר מאשר בביטוח פרטי אישי.",
            "לא ניתן לצרף בני משפחה לביטוח קבוצתי.",
            "הכיסוי הביטוחי מסתיים בדרך כלל עם עזיבת מקום העבודה או סיום ההסכם הקבוצתי.",
            "הפוליסה אינה מכסה ניתוחים בחו\"ל, בניגוד לביטוח פרטי."
        ],
        correct: 2 // תשובה C
    },
    {
        question: "מהו תפקידו של הליך ה'חיתום הרפואי' בעת הצטרפות לביטוח בריאות פרטי-אישי?",
        options: [
            "זהו תהליך הערכת מצבו הרפואי של המועמד, שלפיו חברת הביטוח קובעת אם ובאילו תנאים לבטחו.",
            "זהו הליך בו המבוטח חותם סופית על מסמכי הפוליסה.",
            "זוהי בדיקה רפואית חובה שהמבוטח עובר לפני כל ניתוח המכוסה בפוליסה.",
            "זהו תהליך ממשלתי הקובע את מחיר סל הבריאות הממלכתי."
        ],
        correct: 0 // תשובה A
    },
    {
        question: "בהליך הגשת תביעת ביטוח בריאות, מה עלול להיות הסיכון במילוי חלקי או לא מדויק של טופס התביעה?",
        options: [
            "השמטת מידע או טעות במילוי עלולים לעכב את הטיפול בתביעה או אף להוביל לדחייתה.",
            "הסיכון הוא מינימלי, מכיוון שסוכן הביטוח אחראי לוודא את נכונות כל הפרטים שהוגשו.",
            "חברת הביטוח תשלם פיצוי מופחת ב-25% באופן אוטומטי, כקנס על מילוי רשלני.",
            "במקרה של טעות, התביעה תאושר, אך המבוטח יידרש לשלם עמלה נוספת על הטיפול החוזר בתיק."
        ],
        correct: 0 // תשובה A
    },
    {
        question: "בהתאם ל'פירמידת הבריאות' בישראל, מהו ההבדל העיקרי בין שב\"ן של קופת חולים לבין ביטוח בריאות פרטי בכל הנוגע לכיסוי 'תרופות מצילות חיים'?",
        options: [
            "ביטוח פרטי מכסה את כל התרופות ללא יוצא מן הכלל, בעוד שב\"ן מכסה רק 50% מהן.",
            "בשב\"ן יש תקרה של 100,000 ₪ לתרופות אלו, ובביטוח פרטי התקרה היא מיליון ₪.",
            "אין הבדל משמעותי; שני הגופים מציעים כיסוי דומה, מה שיוצר כפל ביטוחי נפוץ.",
            "שב\"ן אינו רשאי להציע מימון לתרופות מצילות או מאריכות חיים שאינן בסל, בעוד שזהו אחד הכיסויים המרכזיים בביטוח פרטי."
        ],
        correct: 3 // תשובה D
    },
    {
        question: "מדוע חשוב לבדוק את תיק הביטוח הפרטי מדי מספר שנים, גם אם לא חל שינוי במצבכם האישי?",
        options: [
            "מכיוון שרפורמות בשוק הביטוח עשויות להציע כיסויים טובים יותר במחירים נמוכים יותר, שאינם מוחלים אוטומטית על פוליסות ישנות.",
            "כי חברות הביטוח מחויבות על פי חוק להציע הנחה למבוטחים ותיקים בכל שנתיים.",
            "מכיוון שפוליסות ביטוח בריאות פרטיות מתבטלות אוטומטית כל 3 שנים.",
            "כדי לוודא שכתובת המגורים מעודכנת, אחרת הפוליסה אינה תקפה."
        ],
        correct: 0 // תשובה A
    },
    {
        // זו שאלת המשוב שלך (ה-10)
        question: "ולסיום: עד כמה עניין אותך השאלון?",
        options: [
            "כלל לא עניין",
            "במידה מועטה",
            "במידה בינונית",
            "עניין אותי",
            "מאוד עניין וחידש לי"
        ],
        correct: -1 // אין תשובה נכונה, זו שאלת סקר
    }
];

// =================================================================
// חלק 2: הלוגיקה של המנוע (נטו חוויה, בלי שליחה)
// =================================================================

document.addEventListener("DOMContentLoaded", () => {

    // --- איתור אלמנטים ---
    const scenes = {
        start: document.getElementById('scene-start'),
        quiz: document.getElementById('scene-quiz'),
        result: document.getElementById('scene-result')
    };
    const btnStart = document.getElementById('btn-start');
    const progressBar = document.getElementById('progress-bar');
    
    // --- משתני מצב ---
    let currentQuestionIndex = 0;
    const totalQuestions = quizData.length;
    const userAnswers = {}; // אובייקט לאיסוף התשובות (רק לחישוב הציון)

    // פונקציית המתנה (עבור אנימציות)
    const wait = (ms) => new Promise(resolve => setTimeout(resolve, ms));

    // --- מעבר בין סצנות ---
    const transitionScene = async (fromScene, toScene) => {
        fromScene.classList.remove('active');
        await wait(100); // נותן ל-CSS להתעדכן
        toScene.classList.add('active');
    };

    // --- התחלת השאלון ---
    btnStart.addEventListener('click', () => {
        const fullName = document.getElementById('fullName').value;
        const phone = document.getElementById('phone').value;

        if (fullName.trim() === "" || phone.trim() === "") {
            alert("אנא מלא את כל הפרטים כדי להתחיל.");
            return;
        }
        
        // שומרים את הפרטים רק בזיכרון המקומי, לא שולחים לשום מקום
        userAnswers.fullName = fullName;
        userAnswers.phone = phone;

        transitionScene(scenes.start, scenes.quiz);
        loadQuestion(currentQuestionIndex);
    });

    // --- טעינת שאלה ---
    const loadQuestion = (index) => {
        const questionData = quizData[index];
        const questionKey = `q${index + 1}`;
        
        // עדכון מד התקדמות
        progressBar.style.width = `${((index + 1) / totalQuestions) * 100}%`;

        // בניית ה-HTML של השאלה והתשובות
        let optionsHTML = '<div class="options-grid">';
        questionData.options.forEach((option, i) => {
            const optionValue = (questionData.correct === -1) ? i + 1 : i; // ערך: 0-3 או 1-5
            optionsHTML += `
                <button class="option-btn" data-value="${optionValue}">
                    ${option}
                </button>
            `;
        });
        optionsHTML += '</div>';

        // הזרקת ה-HTML לסצנת השאלון
        scenes.quiz.innerHTML = `
            <h2 class="question-text">${questionData.question}</h2>
            ${optionsHTML}
        `;

        // הוספת מאזינים לכפתורי התשובות
        document.querySelectorAll('.option-btn').forEach(btn => {
            btn.addEventListener('click', handleAnswerClick);
        });
    };

    // --- הפונקציה ה"פסיכית" (טיפול בבחירת תשובה) ---
    const handleAnswerClick = async (e) => {
        const selectedBtn = e.currentTarget;
        const selectedValue = selectedBtn.dataset.value;
        
        // שמירת התשובה
        userAnswers[`q${currentQuestionIndex + 1}`] = selectedValue;

        // "נועל" את הבחירה ויזואלית
        selectedBtn.classList.add('selected');
        selectedBtn.closest('.options-grid').classList.add('answered');

        // ממתין 800ms כדי שהמשתמש יראה את הבחירה שלו
        await wait(800); 

        // מעבר לשאלה הבאה או סיום
        currentQuestionIndex++;
        if (currentQuestionIndex < totalQuestions) {
            // אנימציית יציאה
            scenes.quiz.classList.remove('active');
            await wait(500); // ממתין לאנימציית היציאה
            loadQuestion(currentQuestionIndex); // טוען את השאלה הבאה
            scenes.quiz.classList.add('active'); // אנימציית כניסה
        } else {
            finishQuiz();
        }
    };

    // --- סיום השאלון ---
    const finishQuiz = async () => {
        // 1. חישוב הציון (הלוגיקה נשארת)
        let score = 0;
        const totalScoreQuestions = quizData.filter(q => q.correct !== -1).length;
        const pointsPerQuestion = 100 / totalScoreQuestions;

        for (let i = 0; i < totalScoreQuestions; i++) {
            if (parseInt(userAnswers[`q${i + 1}`]) === quizData[i].correct) {
                score += pointsPerQuestion;
            }
        }
        const finalScore = Math.round(score);
        userAnswers.score = finalScore;

        // 2. בניית סצנת התוצאה
        scenes.result.innerHTML = `
            <h2 class="result-title">האבחון הושלם!</h2>
            <div class="score-display">${finalScore}</div>
            <p class="score-feedback">${getScoreFeedback(finalScore)}</p>
            <div class="final-cta" style="background: rgba(0, 240, 181, 0.1); padding: 1.5rem; border-radius: 10px;">
                <p style="color: var(--color-text); font-weight: 600;">תודה! (בגרסה המלאה, הנתונים היו נשלחים כעת).</p>
            </div>
        `;
        
        // 3. מעבר לסצנת התוצאה
        await transitionScene(scenes.quiz, scenes.result);
        
        // 4. אין שליחה! רק מדפיסים לקונסול כדי לראות שהכל עבד
        console.log("השאלון הסתיים. נתונים סופיים (מקומי):", userAnswers);
    };
    
    // קביעת משוב לפי ציון
    const getScoreFeedback = (score) => {
        if (score >= 80) return "ציון מעולה! נראה שהתיק שלך בנוי היטב.";
        if (score >= 50) return "ציון טוב, אך זיהינו מספר פערים לשיפור.";
        return "הציון מצביע על פערים משמעותיים. זו הזדמנות לבנות לך הגנה חזקה באמת.";
    };
});