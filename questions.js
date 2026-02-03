// מאגר השאלות בפורמט JSON בתוך JavaScript.
// לכל נושא יש 20 שאלות בהתאם לבקשה.

window.QUESTIONS_DATA = {
  meta: {
    language: "he",
    version: "1.1"
  },
  topics: [
    {
      id: "conditions",
      title: "משפטי תנאי וביטויים",
      questions: [
        {
          id: "cond-1",
          prompt:
            "יש מספר שלם. כתבו קוד שבודק אם הוא חיובי, שלילי או אפס ומדפיס הודעה מתאימה.",
          code:
            "int x = {{1}};\nif (x {{2}} 0) {\n    System.out.println(\"חיובי\");\n} else if (x {{3}} 0) {\n    System.out.println(\"שלילי\");\n} else {\n    System.out.println(\"אפס\");\n}",
          answers: ["5", ">", "<"],
          wordBank: ["5", "<", ">", "=="],
          explanation:
            "בדיקה מול 0 מספיקה: חיובי גדול מ-0, שלילי קטן מ-0, אחרת זה אפס."
        },
        {
          id: "cond-2",
          prompt:
            "יש שני מספרים. כתבו קוד שמדפיס את הגדול מביניהם.",
          code:
            "int a = 7;\nint b = 3;\nint max = (a {{1}} b) ? a : b;\nSystem.out.println({{2}});",
          answers: [">", "max"],
          wordBank: [">", "<", "max", "a", "b"],
          explanation: "אופרטור תנאי מחזיר a אם a גדול מ-b, אחרת b."
        },
        {
          id: "cond-3",
          prompt:
            "בדקו האם מספר זוגי והדפיסו True/False.",
          code:
            "int n = 12;\nboolean even = (n % {{1}} == 0);\nSystem.out.println({{2}});",
          answers: ["2", "even"],
          wordBank: ["2", "3", "even", "n"],
          explanation: "מספר זוגי מתחלק ב-2 ללא שארית."
        },
        {
          id: "cond-4",
          prompt:
            "אם הציון קטן מ-60 הדפס נכשל, אחרת הצליח.",
          code:
            "int grade = 58;\nif (grade {{1}} 60) {\n    System.out.println(\"נכשל\");\n} {{2}} {\n    System.out.println(\"הצליח\");\n}",
          answers: ["<", "else"],
          wordBank: ["<", ">", "else", "elseif"],
          explanation: "תנאי אחד מספיק: קטן מ-60 נכשל, אחרת הצליח."
        },
        {
          id: "cond-5",
          prompt:
            "בדקו אם מספר בטווח 1 עד 10 כולל.",
          code:
            "int x = 9;\nboolean inRange = (x {{1}} 1) && (x {{2}} 10);\nSystem.out.println({{3}});",
          answers: [">=", "<=", "inRange"],
          wordBank: [">=", "<=", ">", "<", "inRange"],
          explanation: "טווח כולל משתמש ב->= ו-<=."
        },
        {
          id: "cond-6",
          prompt:
            "בדקו אם מחרוזת היא null לפני שימוש בה.",
          code:
            "String s = null;\nif (s {{1}} null) {\n    System.out.println(\"אין ערך\");\n}",
          answers: ["=="],
          wordBank: ["==", "!=", ".equals"],
          explanation: "בדיקת null נעשית עם ==."
        },
        {
          id: "cond-7",
          prompt:
            "אם המספר חיובי וגם זוגי הדפס \"חיובי זוגי\".",
          code:
            "int n = 8;\nif (n {{1}} 0 {{2}} n % 2 == 0) {\n    System.out.println(\"חיובי זוגי\");\n}",
          answers: [">", "&&"],
          wordBank: [">", "<", "&&", "||"],
          explanation: "צריך שני תנאים: גדול מ-0 וגם זוגי."
        },
        {
          id: "cond-8",
          prompt:
            "אם x אינו 0 הדפס \"לא אפס\".",
          code:
            "int x = 4;\nif (x {{1}} 0) {\n    System.out.println(\"לא אפס\");\n}",
          answers: ["!="] ,
          wordBank: ["!=", "==", ">"],
          explanation: "כדי לבדוק אי-שוויון משתמשים ב-!=."
        },
        {
          id: "cond-9",
          prompt:
            "בדקו אם מספר מתחלק ב-3 או ב-5.",
          code:
            "int n = 15;\nboolean ok = (n % 3 == 0) {{1}} (n % 5 == 0);\nSystem.out.println({{2}});",
          answers: ["||", "ok"],
          wordBank: ["&&", "||", "ok", "n"],
          explanation: "מספיק שהוא מתחלק באחד מהם, לכן OR."
        },
        {
          id: "cond-10",
          prompt:
            "הגדירו משתנה בוליאני שמציין אם האות היא גדולה (A-Z).",
          code:
            "char c = 'G';\nboolean upper = (c {{1}} 'A') && (c {{2}} 'Z');\nSystem.out.println({{3}});",
          answers: [">=", "<=", "upper"],
          wordBank: [">=", "<=", ">", "<", "upper"],
          explanation: "טווח אותיות גדול כולל A עד Z."
        },
        {
          id: "cond-11",
          prompt:
            "הדפיסו \"זוגי\" או \"אי-זוגי\" לפי מספר.",
          code:
            "int n = 7;\nString label = (n % 2 == 0) ? {{1}} : {{2}};\nSystem.out.println(label);",
          answers: ["\"זוגי\"", "\"אי-זוגי\""],
          wordBank: ["\"זוגי\"", "\"אי-זוגי\"", "\"חיובי\""],
          explanation: "טרנרי מחזיר מחרוזת לפי התנאי."
        },
        {
          id: "cond-12",
          prompt:
            "בדקו אם אורך מחרוזת גדול מ-5.",
          code:
            "String s = \"hello\";\nboolean longStr = s.{{1}}() {{2}} 5;\nSystem.out.println({{3}});",
          answers: ["length", ">", "longStr"],
          wordBank: ["length", "isEmpty", ">", "<", "longStr"],
          explanation: "length() מחזיר אורך, משווים ל-5."
        },
        {
          id: "cond-13",
          prompt:
            "בדקו אם מספר בין 10 ל-20 לא כולל הקצוות.",
          code:
            "int x = 15;\nboolean mid = (x {{1}} 10) && (x {{2}} 20);\nSystem.out.println({{3}});",
          answers: [">", "<", "mid"],
          wordBank: [">", "<", ">=", "<=", "mid"],
          explanation: "אי-כלילה משתמש ב-> ו-<."
        },
        {
          id: "cond-14",
          prompt:
            "אם המשתמש לא מחובר הדפס \"נא להתחבר\".",
          code:
            "boolean loggedIn = false;\nif ({{1}}loggedIn) {\n    System.out.println(\"נא להתחבר\");\n}",
          answers: ["!"],
          wordBank: ["!", "==", "!=", "&&"],
          explanation: "היפוך בוליאני עם !."
        },
        {
          id: "cond-15",
          prompt:
            "בדקו אם מספר הוא בדיוק 100.",
          code:
            "int x = 100;\nif (x {{1}} 100) {\n    System.out.println(\"מאה\");\n}",
          answers: ["=="],
          wordBank: ["==", "=", "!="],
          explanation: "השוואה משתמשת ב-==, לא =."
        },
        {
          id: "cond-16",
          prompt:
            "אם הטמפרטורה מעל 30 הדפס \"חם\" אחרת \"נעים\".",
          code:
            "int t = 28;\nString msg = (t {{1}} 30) ? \"חם\" : \"נעים\";\nSystem.out.println({{2}});",
          answers: [">", "msg"],
          wordBank: [">", "<", "msg", "t"],
          explanation: "טרנרי יוצר בחירה בין שתי מחרוזות."
        },
        {
          id: "cond-17",
          prompt:
            "בדקו אם מספר מתחלק ב-4 וגם ב-6.",
          code:
            "int n = 24;\nboolean ok = (n % 4 == 0) {{1}} (n % 6 == 0);\nSystem.out.println({{2}});",
          answers: ["&&", "ok"],
          wordBank: ["&&", "||", "ok"],
          explanation: "צריך שני תנאים יחד ולכן AND."
        },
        {
          id: "cond-18",
          prompt:
            "בדקו האם המחרוזת שווה ל-\"java\".",
          code:
            "String s = \"java\";\nif (s.{{1}}(\"java\")) {\n    System.out.println(\"שווה\");\n}",
          answers: ["equals"],
          wordBank: ["equals", "==", "compare"],
          explanation: "השוואת תוכן מחרוזות עושים עם equals."
        },
        {
          id: "cond-19",
          prompt:
            "בדקו אם מספר קטן מ-0 או גדול מ-100.",
          code:
            "int x = 120;\nboolean out = (x {{1}} 0) {{2}} (x {{3}} 100);\nSystem.out.println({{4}});",
          answers: ["<", "||", ">", "out"],
          wordBank: ["<", ">", "||", "&&", "out"],
          explanation: "מחוץ לטווח: קטן מ-0 או גדול מ-100."
        },
        {
          id: "cond-20",
          prompt:
            "אם אורך המחרוזת הוא 0 הדפס \"ריקה\".",
          code:
            "String s = \"\";\nif (s.{{1}}() {{2}} 0) {\n    System.out.println(\"ריקה\");\n}",
          answers: ["length", "=="],
          wordBank: ["length", "isEmpty", "==", "!="],
          explanation: "אפשר לבדוק אורך שווה ל-0."
        }
      ]
    },
    {
      id: "loops",
      title: "לולאות",
      questions: [
        {
          id: "loop-1",
          prompt:
            "כתבו לולאה שמדפיסה את המספרים 1 עד 5 (כולל) בשורה אחת כל מספר.",
          code:
            "for (int i = {{1}}; i {{2}} 5; i{{3}}) {\n    System.out.println(i);\n}",
          answers: ["1", "<=", "++"],
          wordBank: ["1", "0", "<", "<=", "++", "--"],
          explanation:
            "מתחילים ב-1, ממשיכים כל עוד i קטן או שווה ל-5, ומגדילים את i בכל סיבוב."
        },
        {
          id: "loop-2",
          prompt: "הדפיסו את המספרים 10 עד 1 בסדר יורד.",
          code:
            "for (int i = {{1}}; i {{2}} 1; i{{3}}) {\n    System.out.println(i);\n}",
          answers: ["10", ">=", "--"],
          wordBank: ["10", "1", ">=", "<=", "--", "++"],
          explanation: "לולאה יורדת מתחילה ב-10 ומקטינה עד 1."
        },
        {
          id: "loop-3",
          prompt: "הדפיסו רק מספרים זוגיים מ-2 עד 10.",
          code:
            "for (int i = {{1}}; i {{2}} 10; i {{3}} 2) {\n    System.out.println(i);\n}",
          answers: ["2", "<=", "+="],
          wordBank: ["2", "0", "<=", "<", "+=", "++"],
          explanation: "הקפיצה היא ב-2 כדי להדפיס רק זוגיים."
        },
        {
          id: "loop-4",
          prompt: "חשבו סכום המספרים 1 עד 100.",
          code:
            "int sum = 0;\nfor (int i = 1; i {{1}} 100; i++) {\n    sum {{2}} i;\n}\nSystem.out.println(sum);",
          answers: ["<=", "+="],
          wordBank: ["<=", "<", "+=", "-="],
          explanation: "מוסיפים כל i לסכום."
        },
        {
          id: "loop-5",
          prompt: "לולאת while שמדפיסה 0 עד 4.",
          code:
            "int i = 0;\nwhile (i {{1}} 4) {\n    System.out.println(i);\n    i{{2}};\n}",
          answers: ["<=", "++"],
          wordBank: ["<=", "<", "++", "--"],
          explanation: "ב-while חייבים לעדכן את המשתנה ידנית."
        },
        {
          id: "loop-6",
          prompt: "לולאת do-while שמדפיסה לפחות פעם אחת.",
          code:
            "int i = 0;\ndo {\n    System.out.println(i);\n    i++;\n} while (i {{1}} 3);",
          answers: ["<"],
          wordBank: ["<", ">", "<=", ">="],
          explanation: "do-while מריץ גוף ואז בודק תנאי."
        },
        {
          id: "loop-7",
          prompt: "עברו על מערך והדפיסו כל איבר.",
          code:
            "int[] arr = {1,2,3};\nfor (int i = 0; i {{1}} arr.length; i++) {\n    System.out.println(arr[i]);\n}",
          answers: ["<"],
          wordBank: ["<", "<=", ">"],
          explanation: "אינדקסים רצים מ-0 עד length-1."
        },
        {
          id: "loop-8",
          prompt: "לולאת foreach שמדפיסה איברים.",
          code:
            "int[] arr = {4,5,6};\nfor (int value {{1}} arr) {\n    System.out.println(value);\n}",
          answers: [":"],
          wordBank: [":", ";", "in"],
          explanation: "תחביר foreach ב-Java משתמש בנקודתיים."
        },
        {
          id: "loop-9",
          prompt: "לולאה שמדפיסה את האותיות a עד e.",
          code:
            "for (char c = 'a'; c {{1}} 'e'; c{{2}}) {\n    System.out.println(c);\n}",
          answers: ["<=", "++"],
          wordBank: ["<", "<=", "++", "--"],
          explanation: "אפשר להשתמש ב-char בלולאה."
        },
        {
          id: "loop-10",
          prompt: "משתמשים ב-break כדי לעצור בלולאה כשמגיעים ל-5.",
          code:
            "for (int i = 1; i <= 10; i++) {\n    if (i == 5) {\n        {{1}};\n    }\n}\n",
          answers: ["break"],
          wordBank: ["break", "continue", "return"],
          explanation: "break יוצא מהלולאה מיד."
        },
        {
          id: "loop-11",
          prompt: "משתמשים ב-continue כדי לדלג על 3.",
          code:
            "for (int i = 1; i <= 5; i++) {\n    if (i == 3) {\n        {{1}};\n    }\n    System.out.println(i);\n}",
          answers: ["continue"],
          wordBank: ["continue", "break", "return"],
          explanation: "continue מדלג לסיבוב הבא."
        },
        {
          id: "loop-12",
          prompt: "לולאה שמכפילה את i בכל סיבוב עד 32.",
          code:
            "for (int i = 1; i {{1}} 32; i {{2}} 2) {\n    System.out.println(i);\n}",
          answers: ["<=", "*="],
          wordBank: ["<=", "<", "*=", "+="],
          explanation: "הכפלה מצטברת עם *= 2."
        },
        {
          id: "loop-13",
          prompt: "חשב כמות ספרות במספר על ידי חלוקה ב-10.",
          code:
            "int n = 1234;\nint count = 0;\nwhile (n {{1}} 0) {\n    count++;\n    n {{2}} 10;\n}\nSystem.out.println(count);",
          answers: [">", "/="],
          wordBank: [">", "!=", "/=", "%="],
          explanation: "מחלקים ב-10 עד שמגיעים ל-0."
        },
        {
          id: "loop-14",
          prompt: "לולאה שמדפיסה 0,3,6,9.",
          code:
            "for (int i = 0; i {{1}} 9; i {{2}} 3) {\n    System.out.println(i);\n}",
          answers: ["<=", "+="],
          wordBank: ["<=", "<", "+=", "++"],
          explanation: "הקפיצה היא 3."
        },
        {
          id: "loop-15",
          prompt: "לולאה פנימית שמדפיסה טבלה 1 עד 3.",
          code:
            "for (int i = 1; i <= 3; i++) {\n    for (int j = 1; j <= 3; j++) {\n        System.out.println(i {{1}} j);\n    }\n}",
          answers: ["*"],
          wordBank: ["*", "+", "-"],
          explanation: "מכפלת i ו-j יוצרת טבלת כפל."
        },
        {
          id: "loop-16",
          prompt: "לולאה שמדפיסה את האינדקסים של מערך במפורש.",
          code:
            "int[] arr = {2,4,6};\nfor (int i = 0; i {{1}} arr.length; i++) {\n    System.out.println(\"index=\" + i);\n}",
          answers: ["<"],
          wordBank: ["<", "<=", ">"],
          explanation: "האינדקס האחרון הוא length-1."
        },
        {
          id: "loop-17",
          prompt: "לולאת while שממשיכה כל עוד המשתנה חיובי.",
          code:
            "int n = 5;\nwhile (n {{1}} 0) {\n    System.out.println(n);\n    n{{2}};\n}",
          answers: [">", "--"],
          wordBank: [">", "<", "--", "++"],
          explanation: "מקטינים עד שמגיעים ל-0."
        },
        {
          id: "loop-18",
          prompt: "לולאה שמדפיסה כל תו במחרוזת.",
          code:
            "String s = \"java\";\nfor (int i = 0; i {{1}} s.length(); i++) {\n    System.out.println(s.charAt(i));\n}",
          answers: ["<"],
          wordBank: ["<", "<=", ">"],
          explanation: "charAt משתמש באינדקסים תקינים."
        },
        {
          id: "loop-19",
          prompt: "חשב סכום של מספרים במערך עם foreach.",
          code:
            "int[] arr = {1,2,3};\nint sum = 0;\nfor (int v {{1}} arr) {\n    sum {{2}} v;\n}\nSystem.out.println(sum);",
          answers: [":", "+="],
          wordBank: [":", "+=", "-=", "in"],
          explanation: "foreach עובר על ערכים ישירות."
        },
        {
          id: "loop-20",
          prompt: "לולאה שמדפיסה רק ערכים הגדולים מ-5 במערך.",
          code:
            "int[] arr = {2,6,8};\nfor (int v : arr) {\n    if (v {{1}} 5) {\n        System.out.println(v);\n    }\n}",
          answers: [">"],
          wordBank: [">", "<", "=="],
          explanation: "תנאי בתוך לולאה מסנן ערכים."
        }
      ]
    },
    {
      id: "arrays",
      title: "מערכים",
      questions: [
        {
          id: "array-1",
          prompt:
            "יש מערך מספרים. כתבו קוד שמחשב את הסכום של כל איברי המערך.",
          code:
            "int[] arr = {1, 2, 3, 4};\nint sum = {{1}};\nfor (int i = 0; i {{2}} arr.length; i++) {\n    sum {{3}} arr[i];\n}\nSystem.out.println(sum);",
          answers: ["0", "<", "+="],
          wordBank: ["0", "1", "<", "<=", "+=", "-="],
          explanation:
            "מתחילים ב-0 ומוסיפים כל איבר למשתנה sum."
        },
        {
          id: "array-2",
          prompt: "מצאו את הערך המקסימלי במערך.",
          code:
            "int[] arr = {3,7,2,9};\nint max = arr[0];\nfor (int i = 1; i {{1}} arr.length; i++) {\n    if (arr[i] {{2}} max) {\n        max = arr[i];\n    }\n}\nSystem.out.println(max);",
          answers: ["<", ">"],
          wordBank: ["<", ">", "<=", ">="],
          explanation: "עוברים מהאיבר השני ומשווים למקסימום."
        },
        {
          id: "array-3",
          prompt: "חשבו ממוצע של מערך מספרים.",
          code:
            "int[] arr = {2,4,6,8};\nint sum = 0;\nfor (int v : arr) {\n    sum {{1}} v;\n}\ndouble avg = (double) sum / {{2}};\nSystem.out.println(avg);",
          answers: ["+=", "arr.length"],
          wordBank: ["+=", "-=", "arr.length", "arr.size"],
          explanation: "הממוצע הוא סכום חלקי כמות איברים."
        },
        {
          id: "array-4",
          prompt: "החליפו בין האיבר הראשון לאחרון במערך.",
          code:
            "int[] arr = {1,2,3,4};\nint temp = arr[0];\narr[0] = arr[{{1}}];\narr[{{2}}] = temp;",
          answers: ["arr.length - 1", "arr.length - 1"],
          wordBank: ["arr.length - 1", "arr.length", "0"],
          explanation: "האינדקס האחרון הוא length-1."
        },
        {
          id: "array-5",
          prompt: "מצאו את הערך המינימלי במערך.",
          code:
            "int[] arr = {3,7,2,9};\nint min = arr[0];\nfor (int i = 1; i < arr.length; i++) {\n    if (arr[i] {{1}} min) {\n        min = arr[i];\n    }\n}\nSystem.out.println(min);",
          answers: ["<"],
          wordBank: ["<", ">", "<=", ">="],
          explanation: "ערך קטן יותר מעדכן את המינימום."
        },
        {
          id: "array-6",
          prompt: "בדקו אם ערך מסוים קיים במערך.",
          code:
            "int[] arr = {1,2,3};\nint target = 2;\nboolean found = false;\nfor (int v : arr) {\n    if (v {{1}} target) {\n        found = true;\n    }\n}\nSystem.out.println(found);",
          answers: ["=="],
          wordBank: ["==", "!=", ">"],
          explanation: "השוואה לערך היעד עם ==."
        },
        {
          id: "array-7",
          prompt: "חשבו את מספר האיברים הזוגיים במערך.",
          code:
            "int[] arr = {2,3,4,5};\nint count = 0;\nfor (int v : arr) {\n    if (v % 2 == 0) {\n        count{{1}};\n    }\n}\nSystem.out.println(count);",
          answers: ["++"],
          wordBank: ["++", "--", "+=2"],
          explanation: "מגדילים ספירה לכל איבר זוגי."
        },
        {
          id: "array-8",
          prompt: "הכפילו כל איבר במערך ב-2.",
          code:
            "int[] arr = {1,2,3};\nfor (int i = 0; i < arr.length; i++) {\n    arr[i] {{1}} 2;\n}",
          answers: ["*="],
          wordBank: ["*=", "+=", "-="],
          explanation: "כפל מצטבר עם *=."
        },
        {
          id: "array-9",
          prompt: "הדפיסו את האיבר האחרון במערך.",
          code:
            "int[] arr = {5,6,7};\nSystem.out.println(arr[{{1}}]);",
          answers: ["arr.length - 1"],
          wordBank: ["arr.length - 1", "arr.length", "0"],
          explanation: "אינדקס אחרון הוא length-1."
        },
        {
          id: "array-10",
          prompt: "צרו מערך בגודל 5 עם ערכי ברירת מחדל.",
          code:
            "int[] arr = new int[{{1}}];",
          answers: ["5"],
          wordBank: ["5", "4", "10"],
          explanation: "הגודל מועבר לבנאי של המערך."
        },
        {
          id: "array-11",
          prompt: "סכמו רק את האיברים במיקומים זוגיים (0,2,4...).",
          code:
            "int[] arr = {1,2,3,4};\nint sum = 0;\nfor (int i = 0; i < arr.length; i{{1}}) {\n    sum {{2}} arr[i];\n}\nSystem.out.println(sum);",
          answers: ["+= 2", "+="],
          wordBank: ["+= 2", "++", "+=", "-=", "-= 2"],
          explanation: "קופצים כל שני אינדקסים."
        },
        {
          id: "array-12",
          prompt: "בדקו אם המערך ריק (אורך 0).",
          code:
            "int[] arr = {};\nboolean empty = arr.length {{1}} 0;\nSystem.out.println({{2}});",
          answers: ["==", "empty"],
          wordBank: ["==", "!=", "empty", "length"],
          explanation: "אורך 0 מציין מערך ריק."
        },
        {
          id: "array-13",
          prompt: "מצאו את סכום האיברים החל מהאינדקס 1.",
          code:
            "int[] arr = {9,8,7};\nint sum = 0;\nfor (int i = {{1}}; i < arr.length; i++) {\n    sum {{2}} arr[i];\n}\nSystem.out.println(sum);",
          answers: ["1", "+="],
          wordBank: ["0", "1", "+=", "-="],
          explanation: "מתחילים מאינדקס 1."
        },
        {
          id: "array-14",
          prompt: "הדפיסו את מספר האיברים במערך.",
          code:
            "int[] arr = {1,2,3,4};\nSystem.out.println(arr.{{1}});",
          answers: ["length"],
          wordBank: ["length", "size", "count"],
          explanation: "למערך יש שדה length."
        },
        {
          id: "array-15",
          prompt: "מצאו את האינדקס של הערך 7 במערך.",
          code:
            "int[] arr = {3,7,9};\nint index = -1;\nfor (int i = 0; i < arr.length; i++) {\n    if (arr[i] {{1}} 7) {\n        index = i;\n    }\n}\nSystem.out.println(index);",
          answers: ["=="],
          wordBank: ["==", "!=", ">"],
          explanation: "משווים לערך המבוקש."
        },
        {
          id: "array-16",
          prompt: "העתיקו מערך למערך חדש באותו אורך.",
          code:
            "int[] src = {1,2,3};\nint[] dst = new int[src.length];\nfor (int i = 0; i < src.length; i++) {\n    dst[i] = src[{{1}}];\n}",
          answers: ["i"],
          wordBank: ["i", "0", "src.length"],
          explanation: "כל אינדקס מועתק לאותו אינדקס."
        },
        {
          id: "array-17",
          prompt: "בדקו אם כל האיברים חיוביים.",
          code:
            "int[] arr = {1,2,3};\nboolean allPos = true;\nfor (int v : arr) {\n    if (v {{1}} 0) {\n        allPos = false;\n    }\n}\nSystem.out.println(allPos);",
          answers: ["<="],
          wordBank: ["<=", ">=", "<"],
          explanation: "אם נמצא איבר לא חיובי, התשובה false."
        },
        {
          id: "array-18",
          prompt: "סכמו רק את האיברים הגדולים מ-5.",
          code:
            "int[] arr = {2,6,8};\nint sum = 0;\nfor (int v : arr) {\n    if (v {{1}} 5) {\n        sum {{2}} v;\n    }\n}\nSystem.out.println(sum);",
          answers: [">", "+="],
          wordBank: [">", "<", "+=", "-="],
          explanation: "מסננים עם תנאי ואז מוסיפים."
        },
        {
          id: "array-19",
          prompt: "מצאו אם יש כפילויות במערך קטן (השוו כל זוג).",
          code:
            "int[] arr = {1,2,2};\nboolean dup = false;\nfor (int i = 0; i < arr.length; i++) {\n    for (int j = i+1; j < arr.length; j++) {\n        if (arr[i] {{1}} arr[j]) {\n            dup = true;\n        }\n    }\n}\nSystem.out.println(dup);",
          answers: ["=="],
          wordBank: ["==", "!=", ">"],
          explanation: "השוואת כל זוג מזהה כפילויות."
        },
        {
          id: "array-20",
          prompt: "מצאו את המיקום של הערך המינימלי במערך.",
          code:
            "int[] arr = {5,2,7};\nint minIndex = 0;\nfor (int i = 1; i < arr.length; i++) {\n    if (arr[i] < arr[minIndex]) {\n        minIndex = {{1}};\n    }\n}\nSystem.out.println(minIndex);",
          answers: ["i"],
          wordBank: ["i", "0", "arr.length"],
          explanation: "שומרים את האינדקס של המינימום."
        }
      ]
    },
    {
      id: "functions",
      title: "פונקציות",
      questions: [
        {
          id: "func-1",
          prompt:
            "כתבו פונקציה שמקבלת שני מספרים ומחזירה את המקסימום ביניהם.",
          code:
            "public static int max(int a, int b) {\n    if (a {{1}} b) {\n        return a;\n    }\n    return {{2}};\n}",
          answers: [">=", "b"],
          wordBank: [">", ">=", "<", "b", "a"],
          explanation:
            "אם a גדול או שווה ל-b מחזירים a, אחרת מחזירים b."
        },
        {
          id: "func-2",
          prompt: "כתבו פונקציה שמחזירה סכום שני מספרים.",
          code:
            "public static int add(int x, int y) {\n    return x {{1}} y;\n}",
          answers: ["+"],
          wordBank: ["+", "-", "*"],
          explanation: "מחזירים את סכום הפרמטרים."
        },
        {
          id: "func-3",
          prompt: "כתבו פונקציה שמחזירה אמת אם מספר זוגי.",
          code:
            "public static boolean isEven(int n) {\n    return n % 2 {{1}} 0;\n}",
          answers: ["=="],
          wordBank: ["==", "!=", ">"],
          explanation: "זוגי אם השארית 0."
        },
        {
          id: "func-4",
          prompt: "כתבו פונקציה שמחזירה אורך מחרוזת.",
          code:
            "public static int len(String s) {\n    return s.{{1}}();\n}",
          answers: ["length"],
          wordBank: ["length", "size", "isEmpty"],
          explanation: "length() מחזיר את האורך."
        },
        {
          id: "func-5",
          prompt: "כתבו פונקציה שמדפיסה שלום למשתמש.",
          code:
            "public static void greet(String name) {\n    System.out.println(\"שלום \" {{1}} name);\n}",
          answers: ["+"],
          wordBank: ["+", "-", "*"],
          explanation: "חיבור מחרוזות עם +."
        },
        {
          id: "func-6",
          prompt: "כתבו פונקציה שמחזירה את הערך המוחלט.",
          code:
            "public static int abs(int x) {\n    if (x < 0) {\n        return {{1}};\n    }\n    return x;\n}",
          answers: ["-x"],
          wordBank: ["-x", "x", "0"],
          explanation: "אם שלילי מחזירים את ההפוך."
        },
        {
          id: "func-7",
          prompt: "כתבו פונקציה שמחזירה מינימום של שני מספרים.",
          code:
            "public static int min(int a, int b) {\n    if (a {{1}} b) {\n        return a;\n    }\n    return b;\n}",
          answers: ["<="],
          wordBank: ["<", "<=", ">"],
          explanation: "אם a קטן או שווה ל-b הוא המינימום."
        },
        {
          id: "func-8",
          prompt: "כתבו פונקציה שמקבלת מערך ומחזירה את סכומו.",
          code:
            "public static int sum(int[] arr) {\n    int total = 0;\n    for (int v : arr) {\n        total {{1}} v;\n    }\n    return total;\n}",
          answers: ["+="],
          wordBank: ["+=", "-=", "*="],
          explanation: "מצטברים לתוך total."
        },
        {
          id: "func-9",
          prompt: "כתבו פונקציה שמחזירה את הממוצע של מערך.",
          code:
            "public static double avg(int[] arr) {\n    int sum = 0;\n    for (int v : arr) {\n        sum += v;\n    }\n    return (double) sum / {{1}};\n}",
          answers: ["arr.length"],
          wordBank: ["arr.length", "arr.size"],
          explanation: "הממוצע הוא סכום חלקי אורך."
        },
        {
          id: "func-10",
          prompt: "כתבו פונקציה שמחזירה אמת אם המחרוזת ריקה.",
          code:
            "public static boolean isEmptyStr(String s) {\n    return s.{{1}}();\n}",
          answers: ["isEmpty"],
          wordBank: ["isEmpty", "length", "equals"],
          explanation: "isEmpty() מחזיר true כשהאורך 0."
        },
        {
          id: "func-11",
          prompt: "כתבו פונקציה שמחזירה את הספרה האחרונה במספר.",
          code:
            "public static int lastDigit(int n) {\n    return n % {{1}};\n}",
          answers: ["10"],
          wordBank: ["10", "2", "5"],
          explanation: "שארית חלוקה ב-10 היא הספרה האחרונה."
        },
        {
          id: "func-12",
          prompt: "כתבו פונקציה שמחזירה אמת אם המספר חיובי.",
          code:
            "public static boolean isPositive(int n) {\n    return n {{1}} 0;\n}",
          answers: [">"],
          wordBank: [">", "<", "=="],
          explanation: "חיובי גדול מ-0."
        },
        {
          id: "func-13",
          prompt: "כתבו פונקציה שמחזירה מחרוזת גדולה (uppercase).",
          code:
            "public static String toUpper(String s) {\n    return s.{{1}}();\n}",
          answers: ["toUpperCase"],
          wordBank: ["toUpperCase", "toLowerCase", "trim"],
          explanation: "toUpperCase מחזיר אותיות גדולות."
        },
        {
          id: "func-14",
          prompt: "כתבו פונקציה שמחזירה אמת אם הערך נמצא במערך.",
          code:
            "public static boolean contains(int[] arr, int target) {\n    for (int v : arr) {\n        if (v {{1}} target) {\n            return true;\n        }\n    }\n    return false;\n}",
          answers: ["=="],
          wordBank: ["==", "!=", ">"],
          explanation: "מחזירים true אם נמצא."
        },
        {
          id: "func-15",
          prompt: "כתבו פונקציה שמדפיסה כוכביות לפי מספר.",
          code:
            "public static void stars(int n) {\n    for (int i = 0; i {{1}} n; i++) {\n        System.out.print(\"*\");\n    }\n}",
          answers: ["<"],
          wordBank: ["<", "<=", ">"],
          explanation: "לולאה רצה n פעמים."
        },
        {
          id: "func-16",
          prompt: "כתבו פונקציה שמחזירה ריבוע של מספר.",
          code:
            "public static int square(int x) {\n    return x {{1}} x;\n}",
          answers: ["*"],
          wordBank: ["*", "+", "-"],
          explanation: "ריבוע הוא כפל עצמי."
        },
        {
          id: "func-17",
          prompt: "כתבו פונקציה שמחזירה מחרוזת ללא רווחים בתחילה ובסוף.",
          code:
            "public static String clean(String s) {\n    return s.{{1}}();\n}",
          answers: ["trim"],
          wordBank: ["trim", "split", "replace"],
          explanation: "trim מסיר רווחים בקצוות."
        },
        {
          id: "func-18",
          prompt: "כתבו פונקציה שמחזירה את המינימום במערך.",
          code:
            "public static int min(int[] arr) {\n    int min = arr[0];\n    for (int i = 1; i < arr.length; i++) {\n        if (arr[i] < min) {\n            min = arr[{{1}}];\n        }\n    }\n    return min;\n}",
          answers: ["i"],
          wordBank: ["i", "0", "arr.length"],
          explanation: "מעדכנים מינימום לפי האינדקס הנוכחי."
        },
        {
          id: "func-19",
          prompt: "כתבו פונקציה שמחזירה אמת אם המחרוזת שווה ל-\"java\".",
          code:
            "public static boolean isJava(String s) {\n    return s.{{1}}(\"java\");\n}",
          answers: ["equals"],
          wordBank: ["equals", "==", "compare"],
          explanation: "equals משווה תוכן."
        },
        {
          id: "func-20",
          prompt: "כתבו פונקציה שמחזירה מספר בין 0 ל-1 אקראי.",
          code:
            "public static double random01() {\n    return {{1}}.random();\n}",
          answers: ["Math"],
          wordBank: ["Math", "Random", "System"],
          explanation: "Math.random() מחזיר ערך בין 0 ל-1."
        }
      ]
    },
    {
      id: "strings",
      title: "מחרוזות",
      questions: [
        {
          id: "str-1",
          prompt:
            "קיים מחרוזת. כתבו קוד שבודק אם היא ריקה ומדפיס הודעה מתאימה.",
          code:
            "String text = {{1}};\nif (text.{{2}}()) {\n    System.out.println(\"ריקה\");\n} else {\n    System.out.println(\"לא ריקה\");\n}",
          answers: ["\"\"", "isEmpty"],
          wordBank: ["\"\"", "null", "length", "isEmpty"],
          explanation:
            "isEmpty() בודקת אם האורך של המחרוזת הוא 0."
        },
        {
          id: "str-2",
          prompt: "הדפיסו את אורך המחרוזת.",
          code:
            "String s = \"hello\";\nSystem.out.println(s.{{1}}());",
          answers: ["length"],
          wordBank: ["length", "size", "isEmpty"],
          explanation: "length() מחזיר את האורך."
        },
        {
          id: "str-3",
          prompt: "בדקו האם המחרוזת שווה ל-\"java\".",
          code:
            "String s = \"java\";\nboolean ok = s.{{1}}(\"java\");\nSystem.out.println(ok);",
          answers: ["equals"],
          wordBank: ["equals", "==", "compare"],
          explanation: "equals משווה תוכן."
        },
        {
          id: "str-4",
          prompt: "הדפיסו את התו הראשון במחרוזת.",
          code:
            "String s = \"code\";\nchar first = s.charAt({{1}});\nSystem.out.println(first);",
          answers: ["0"],
          wordBank: ["0", "1", "s.length()-1"],
          explanation: "האינדקס הראשון הוא 0."
        },
        {
          id: "str-5",
          prompt: "הדפיסו את התו האחרון במחרוזת.",
          code:
            "String s = \"code\";\nchar last = s.charAt(s.length() {{1}} 1);\nSystem.out.println(last);",
          answers: ["-"],
          wordBank: ["-", "+", "*"],
          explanation: "האינדקס האחרון הוא length-1."
        },
        {
          id: "str-6",
          prompt: "החליפו את כל הרווחים בקו תחתון.",
          code:
            "String s = \"a b c\";\nString out = s.{{1}}(\" \", \"_\");\nSystem.out.println(out);",
          answers: ["replace"],
          wordBank: ["replace", "split", "trim"],
          explanation: "replace מחליף תווים במחרוזת."
        },
        {
          id: "str-7",
          prompt: "הדפיסו את המחרוזת באותיות גדולות.",
          code:
            "String s = \"java\";\nSystem.out.println(s.{{1}}());",
          answers: ["toUpperCase"],
          wordBank: ["toUpperCase", "toLowerCase", "trim"],
          explanation: "toUpperCase מחזיר אותיות גדולות."
        },
        {
          id: "str-8",
          prompt: "הדפיסו את המחרוזת ללא רווחים בתחילה ובסוף.",
          code:
            "String s = \"  hi  \";\nSystem.out.println(s.{{1}}());",
          answers: ["trim"],
          wordBank: ["trim", "split", "replace"],
          explanation: "trim מסיר רווחים בקצוות."
        },
        {
          id: "str-9",
          prompt: "בדקו אם המחרוזת מתחילה ב-\"ab\".",
          code:
            "String s = \"abc\";\nboolean ok = s.{{1}}(\"ab\");\nSystem.out.println(ok);",
          answers: ["startsWith"],
          wordBank: ["startsWith", "endsWith", "contains"],
          explanation: "startsWith בודק תחילית."
        },
        {
          id: "str-10",
          prompt: "בדקו אם המחרוזת מסתיימת ב-\".jpg\".",
          code:
            "String s = \"photo.jpg\";\nboolean ok = s.{{1}}(\".jpg\");\nSystem.out.println(ok);",
          answers: ["endsWith"],
          wordBank: ["endsWith", "startsWith", "contains"],
          explanation: "endsWith בודק סיומת."
        },
        {
          id: "str-11",
          prompt: "בדקו אם המחרוזת מכילה את \"va\".",
          code:
            "String s = \"java\";\nboolean ok = s.{{1}}(\"va\");\nSystem.out.println(ok);",
          answers: ["contains"],
          wordBank: ["contains", "equals", "indexOf"],
          explanation: "contains בודק תת-מחרוזת."
        },
        {
          id: "str-12",
          prompt: "מצאו את המיקום של התו 'a' במחרוזת.",
          code:
            "String s = \"java\";\nint index = s.{{1}}('a');\nSystem.out.println(index);",
          answers: ["indexOf"],
          wordBank: ["indexOf", "charAt", "lastIndex"],
          explanation: "indexOf מחזיר אינדקס של תו."
        },
        {
          id: "str-13",
          prompt: "פצל את המחרוזת לפי פסיק.",
          code:
            "String s = \"a,b,c\";\nString[] parts = s.{{1}}(\",\");",
          answers: ["split"],
          wordBank: ["split", "replace", "trim"],
          explanation: "split מחזיר מערך חלקים."
        },
        {
          id: "str-14",
          prompt: "שרשרו שם פרטי ומשפחה עם רווח.",
          code:
            "String first = \"Dana\";\nString last = \"Levi\";\nString full = first {{1}} \" \" {{2}} last;",
          answers: ["+", "+"],
          wordBank: ["+", "-", "*"],
          explanation: "חיבור מחרוזות עם +."
        },
        {
          id: "str-15",
          prompt: "המירו מחרוזת למספר שלם.",
          code:
            "String s = \"123\";\nint n = Integer.{{1}}(s);",
          answers: ["parseInt"],
          wordBank: ["parseInt", "valueOf", "toString"],
          explanation: "parseInt ממיר מחרוזת ל-int."
        },
        {
          id: "str-16",
          prompt: "המירו מספר שלם למחרוזת.",
          code:
            "int n = 50;\nString s = String.{{1}}(n);",
          answers: ["valueOf"],
          wordBank: ["valueOf", "parseInt", "toString"],
          explanation: "String.valueOf ממיר ל-string."
        },
        {
          id: "str-17",
          prompt: "בדקו אם שתי מחרוזות שוות ללא התחשבות ברישיות.",
          code:
            "String a = \"Java\";\nString b = \"java\";\nboolean ok = a.{{1}}(b);\nSystem.out.println(ok);",
          answers: ["equalsIgnoreCase"],
          wordBank: ["equalsIgnoreCase", "equals", "compareTo"],
          explanation: "equalsIgnoreCase מתעלם מרישיות."
        },
        {
          id: "str-18",
          prompt: "הדפיסו כל תו במחרוזת בלולאה.",
          code:
            "String s = \"hi\";\nfor (int i = 0; i {{1}} s.length(); i++) {\n    System.out.println(s.charAt(i));\n}",
          answers: ["<"],
          wordBank: ["<", "<=", ">"],
          explanation: "אינדקסים תקינים: 0 עד length-1."
        },
        {
          id: "str-19",
          prompt: "בדקו אם מחרוזת ריקה או null בצורה בטוחה.",
          code:
            "String s = null;\nboolean empty = (s {{1}} null) || s.isEmpty();\nSystem.out.println(empty);",
          answers: ["=="],
          wordBank: ["==", "!=", ".equals"],
          explanation: "קודם בודקים null כדי להימנע משגיאה."
        },
        {
          id: "str-20",
          prompt: "החליפו את כל האותיות 'a' ב-'o'.",
          code:
            "String s = \"java\";\nString out = s.{{1}}('a', 'o');\nSystem.out.println(out);",
          answers: ["replace"],
          wordBank: ["replace", "split", "trim"],
          explanation: "replace מחליף תווים."
        }
      ]
    }
  ]
};
