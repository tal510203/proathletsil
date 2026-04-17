import { useState, useEffect, useRef, createContext, useContext } from "react";
import {
  LineChart, Line, BarChart, Bar, RadarChart, Radar, PolarGrid,
  PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, XAxis, YAxis,
  CartesianGrid, Tooltip, ReferenceLine
} from "recharts";
import {
  Users, Dumbbell, Calendar, BarChart2, Settings, Bell, Plus, X,
  ChevronRight, ChevronLeft, Activity, TrendingUp, User, ClipboardList,
  Home, CheckCircle, ArrowUp, ArrowDown, Save, CreditCard,
  Play, Upload, Video, FileText, Trash2, GripVertical, ChevronDown, ChevronUp, Link
} from "lucide-react";

// ─── TRANSLATIONS ─────────────────────────────────────────────────────────────
const T = {
  en: {
    dir:"ltr", appName:"Pro Athletes IL", appSub:"Elite Soccer Performance Platform",
    coachPortal:"Coach Portal", athletePortal:"Athlete Portal",
    enterCoach:"Enter as Coach →", enterAthlete:"Enter as Athlete →",
    coachDesc:"Manage athletes, create training programs, schedule sessions, and track progress.",
    athleteDesc:"View your programs, check daily calendar, log workouts, and track your performance.",
    switchRole:"Switch Role", manage:"MANAGE", training:"TRAINING",
    dashboard:"Dashboard", athletes:"Athletes", programs:"Programs",
    calendar:"Calendar", testing:"Testing", settings:"Settings",
    myPrograms:"My Programs", myCalendar:"My Calendar",
    logWorkout:"Log Workout", myProfile:"My Profile",
    dashWelcome:"Welcome back, Coach. Here's your overview for today.",
    athletesLabel:"Athletes", activePrograms:"Active Programs",
    thisWeek:"This Week", completionRate:"Completion Rate",
    updatedRecently:"updated recently", sessionsScheduled:"sessions scheduled",
    vsLastWeek:"vs last week", thisMonth:"+2 this month",
    completionWeeks:"Completion Rate — Last 8 Weeks",
    sessionsPerAthlete:"Sessions Per Athlete — This Month",
    programDist:"Program Type Distribution",
    recentAthletes:"Recent Athletes", todaySchedule:"Today's Schedule",
    athletesSubtitle:"Manage your athletes and their training.",
    addAthlete:"Add Athlete", searchAthletes:"Search athletes...",
    noAthletesTitle:"No athletes found", noAthletesDesc:"Try a different search term",
    programsCount:"Programs",
    programsSubtitle:"Create and manage training programs with exercises and videos.",
    newProgram:"New Program", exercises:"exercises",
    calendarSubtitle:"View and manage training schedules, games, and sessions.",
    addSession:"Add Session", schedule:"Schedule",
    noOtherSessions:"No other sessions today",
    days:["MON","TUE","WED","THU","FRI","SAT","SUN"],
    months:["January","February","March","April","May","June","July","August","September","October","November","December"],
    legendTraining:"Training", legendGame:"Game", legendPractice:"Practice", legendRecovery:"Recovery",
    testingTitle:"Testing & Results",
    testingSubtitle:"Record and track athlete performance tests — jumps, sprints, strength, and more.",
    recordResult:"Record Result", allAthletes:"All Athletes", allTests:"All Tests",
    date:"Date", athlete:"Athlete", test:"Test", result:"Result", trend:"Trend", notes:"Notes",
    better:"Better", lower:"Lower",
    notifications:"Notifications", markAllRead:"Mark all as read",
    notif1:"Carlos Mendez logged Pre-Season Strength",
    notif2:"Andre Silva missed today's session",
    notif3:"New test result recorded for Diego Rojas",
    notif4:"Lucas Rivera reported fatigue 9/10",
    overview:"Overview", history:"History", tests:"Tests",
    coachNotes:"Coach Notes", perfAttributes:"Performance Attributes",
    noTests:"No test results for this athlete yet.",
    fatigueTrend:"Fatigue Trend — Last 7 Workouts",
    profileSubtitle:"Your stats and recent activity.",
    activePrograms2:"Active Programs", sessionsMonth:"Sessions This Month",
    fatigueChart:"Fatigue — Last 7 Workouts", weekComp:"Week Comparison",
    thisWeekSessions:"This Week", lastWeekSessions:"Last Week",
    sessionsDelta:"↑ +1 session vs last week", recentWorkouts:"Recent Workouts",
    fatigue:"Fatigue", difficulty:"Difficulty",
    logSubtitle:"Record your reps, weights, and how you felt today.",
    todayProgram:"Today's Program", howFeel:"How did it feel?",
    fatigueLevel:"Fatigue Level", workoutDifficulty:"Workout Difficulty",
    fresh:"Fresh", exhausted:"Exhausted", easy:"Easy", veryHard:"Very Hard",
    notesCoach:"Notes for Coach",
    notesPlaceholder:"Describe any pain, discomfort, or issues during the workout...",
    notesSent:"This will be sent to your coach as part of your workout report.",
    logBtn:"Log Workout", addSet:"+ Add Set",
    set:"SET", reps:"REPS", weight:"WEIGHT (KG)",
    scheduleSession:"Schedule Session", recordTest:"Record Test",
    myProgramsSubtitle:"Your assigned training programs.",
    complete:"complete", myCalSubtitle:"Your training schedule, games, and sessions.",
    today:"Today",
    // Modal labels
    cancel:"Cancel", save:"Save", add:"Add",
    addAthleteTitle:"Add New Athlete",
    fullName:"Full Name", position:"Position", age:"Age", status:"Status",
    injuryNotes:"Injury / Health Notes",
    positions:["Midfielder","Striker","Defender","Goalkeeper","Winger","Fullback"],
    statuses:["active","resting","injured"],
    addProgramTitle:"Add New Program",
    programName:"Program Name", programType:"Type", durationLabel:"Duration",
    description:"Description", numExercises:"Number of Exercises",
    types:["Strength","Speed","Recovery","Endurance","Flexibility"],
    recordResultTitle:"Record Test Result",
    selectAthlete:"Select Athlete", testType:"Test Type",
    resultValue:"Result", unit:"Unit", testNotes:"Notes (optional)",
    testTypes:["10m Sprint","30m Sprint","Vertical Jump","Yo-Yo IR1","1RM Squat","Broad Jump","Plank Hold"],
    units:["s","cm","m","kg","min"],
    payments:"Payments",
    paymentsSubtitle:"Track monthly payments for all athletes.",
    addPayment:"Add Payment",
    addPaymentTitle:"Record Payment",
    paymentAthlete:"Athlete",
    paymentAmount:"Amount",
    paymentDate:"Payment Date",
    paymentMonth:"Month",
    paymentMethod:"Method",
    paymentNotes:"Notes (optional)",
    paymentMethods:["Cash","Bank Transfer","Credit Card","Other"],
    paymentMonths:["January","February","March","April","May","June","July","August","September","October","November","December"],
    paid:"Paid",
    unpaid:"Unpaid",
    partial:"Partial",
    overdue:"Overdue",
    totalCollected:"Total Collected",
    outstanding:"Outstanding",
    paidThisMonth:"Paid This Month",
    paymentHistory:"Payment History",
    monthlyFee:"Monthly Fee",
    lastPayment:"Last Payment",
    noPayments:"No payments recorded yet.",
    amount:"Amount",
    method:"Method",
    allStatus:"All Status",
    currency:"₪",
    setFee:"Set Fee",
    markPaid:"Mark as Paid",
    // Exercise & Video
    exerciseList:"Exercise List",
    addExercise:"Add Exercise",
    exerciseName:"Exercise Name",
    exerciseDesc:"Instructions / Description",
    exerciseVideo:"Demo Video",
    videoUrl:"YouTube / Video URL",
    uploadVideo:"Upload Video",
    orPasteLink:"or paste a link",
    sets:"Sets", repsLabel:"Reps", rest:"Rest (sec)",
    noExercises:"No exercises yet. Add the first one.",
    viewProgram:"View Program",
    programDetails:"Program Details",
    coachInstructions:"Coach Instructions",
    demoVideo:"Demo Video",
    noVideo:"No video added",
    addVideoLink:"Add video link",
    watchDemo:"Watch Demo",
    exerciseNotes:"Exercise Notes",
    // Auth
    loginTitle:"Sign In",
    loginSubtitle:"Enter your credentials to access Pro Athletes IL",
    emailLabel:"Email Address",
    passwordLabel:"Password",
    loginBtn:"Sign In",
    loginError:"Invalid email or password",
    loggingIn:"Signing in...",
    signUpTitle:"Create Your Account",
    signUpSubtitle:"You've been invited by your coach",
    yourName:"Your Full Name",
    signUpBtn:"Create Account",
    signingUp:"Creating account...",
    signUpError:"Sign up failed",
    inviteAthletes:"Invite Athletes",
    inviteTitle:"Invite Athlete",
    inviteEmail:"Athlete's Email",
    inviteBtn:"Generate Invite Link",
    inviteSent:"Invite link generated! Share it with your athlete.",
    copyLink:"Copy Link",
    copied:"Copied!",
    invalidInvite:"This invitation link is invalid or has expired.",
    coachLogin:"Coach Login",
    athleteLogin:"Athlete Login",
    logoutBtn:"Sign Out",
    addSessionTitle:"Add Training Session",
    sessionDate:"Date", sessionTime:"Time", sessionType:"Session Type",
    sessionProgram:"Program", sessionAthlete:"Athlete (optional)",
    sessionTypes:["Training","Game","Practice","Recovery"],
    successAdded:"✅ Added successfully!",
    // Program edit/delete
    editProgram:"Edit Program", deleteProgram:"Delete Program",
    confirmDelete:"Delete this program? This cannot be undone.",
    editExercises:"Edit Exercises",
    // Athlete calendar / load
    loadHistory:"Load History", weeklyPlan:"Weekly Schedule",
    athleteSchedule:"Athlete Schedule", noSessionsAthlete:"No sessions scheduled.",
    avgFee:"Avg Monthly Fee", balance:"Balance", paidMonth:"Paid This Month",
    noSessionsToday:"No sessions today",
    // Misc
    clickToView:"Click to view program",
    activityFeed:"Activity Feed",
    justNow:"just now",
    minAgo:"min ago",
    hrAgo:"hr ago",
    assignSession:"Assign Session",
    selectExercises:"Select Exercises for Session",
    programToAssign:"Select Program",
    includeExercise:"Include",
    customSets:"Sets",
    customReps:"Reps",
    sessionAssigned:"Session assigned!",
    noActivities:"No recent activity.",
    todaySession:"Today's Assigned Session",
    noSessionToday:"No session scheduled for today — select manually:",
    selfSchedule:"Add to My Schedule",
    selfAdded:"Self-Scheduled",
    backToToday:"← Back to today's session",
    switchManual:"Switch to manual",
    exercisesFromCoach:"exercises from coach",
    workoutLogged:"Workout logged successfully! 💪",
    weeklyView:"Weekly", monthlyView:"Monthly",
    gameDay:"Game Day Report", minutesPlayed:"Minutes Played",
    howFeltGame:"How did you feel?", injuryPain:"Injury Pain Level",
    noInjury:"No pain", painMax:"Severe pain",
    nextGame:"Next Game Date", gameNotes:"Game Notes",
    submitGame:"Submit Report", gameReportSaved:"Game report submitted! 💪",
    // Onboarding questionnaire
    onboardingTitle:"Complete Your Profile",
    onboardingSubtitle:"This helps your coach personalize your training plan",
    onboardingAge:"Age",
    onboardingPosition:"Position on Field",
    onboardingFoot:"Dominant Foot",
    onboardingClub:"Club / Team",
    onboardingHeight:"Height",
    onboardingWeight:"Weight",
    onboardingFootLeft:"Left",
    onboardingFootRight:"Right",
    onboardingFootBoth:"Both",
    onboardingSave:"Save My Profile",
    onboardingSkip:"Skip for now",
    onboardingStep:"Player Profile",
    // My Profile — player info section
    profileInfo:"Player Info",
    profileAge:"Age",
    profilePosition:"Position",
    profileFoot:"Dominant Foot",
    profileClub:"Club",
    profileHeight:"Height",
    profileWeight:"Weight",
    profileEmail:"Email",
    notSet:"Not set",
    editProfile:"Edit Profile",
    cmUnit:"cm",
    kgUnit:"kg",
  },
  he: {
    // Payments (Hebrew - added below existing he keys)
    dir:"rtl", appName:"Pro Athletes IL", appSub:"פלטפורמת ביצועים עילית לכדורגל",
    coachPortal:"פורטל מאמן", athletePortal:"פורטל ספורטאי",
    enterCoach:"כניסה כמאמן ←", enterAthlete:"כניסה כספורטאי ←",
    coachDesc:"נהל ספורטאים, צור תוכניות אימון, תזמן מפגשים ועקוב אחרי ההתקדמות.",
    athleteDesc:"צפה בתוכניות שלך, בדוק לוח זמנים יומי, רשום אימונים ועקוב אחרי הביצועים.",
    switchRole:"החלף תפקיד", manage:"ניהול", training:"אימון",
    dashboard:"לוח בקרה", athletes:"ספורטאים", programs:"תוכניות",
    calendar:"לוח שנה", testing:"מבחנים", settings:"הגדרות",
    myPrograms:"התוכניות שלי", myCalendar:"הלוח שלי",
    logWorkout:"רשום אימון", myProfile:"הפרופיל שלי",
    dashWelcome:"ברוך שובך, מאמן. הנה הסקירה שלך להיום.",
    athletesLabel:"ספורטאים", activePrograms:"תוכניות פעילות",
    thisWeek:"השבוע", completionRate:"אחוז השלמה",
    updatedRecently:"עודכנו לאחרונה", sessionsScheduled:"מפגשים מתוכננים",
    vsLastWeek:"לעומת שבוע שעבר", thisMonth:"+2 החודש",
    completionWeeks:"אחוז השלמה — 8 שבועות אחרונים",
    sessionsPerAthlete:"מפגשים לספורטאי — החודש",
    programDist:"התפלגות סוגי תוכניות",
    recentAthletes:"ספורטאים אחרונים", todaySchedule:"לוח זמנים היום",
    athletesSubtitle:"נהל את הספורטאים שלך והאימונים שלהם.",
    addAthlete:"הוסף ספורטאי", searchAthletes:"חפש ספורטאים...",
    noAthletesTitle:"לא נמצאו ספורטאים", noAthletesDesc:"נסה מונח חיפוש אחר",
    programsCount:"תוכניות",
    programsSubtitle:"צור ונהל תוכניות אימון עם תרגילים וסרטונים.",
    newProgram:"תוכנית חדשה", exercises:"תרגילים",
    calendarSubtitle:"צפה ונהל לוחות זמנים לאימונים, משחקים ומפגשים.",
    addSession:"הוסף מפגש", schedule:"לו\"ז",
    noOtherSessions:"אין מפגשים נוספים היום",
    days:["שני","שלישי","רביעי","חמישי","שישי","שבת","ראשון"],
    months:["ינואר","פברואר","מרץ","אפריל","מאי","יוני","יולי","אוגוסט","ספטמבר","אוקטובר","נובמבר","דצמבר"],
    legendTraining:"אימון", legendGame:"משחק", legendPractice:"אימון קבוצתי", legendRecovery:"התאוששות",
    testingTitle:"מבחנים ותוצאות",
    testingSubtitle:"רשום ועקוב אחרי מבחני ביצועים — קפיצות, ריצות, כוח ועוד.",
    recordResult:"רשום תוצאה", allAthletes:"כל הספורטאים", allTests:"כל המבחנים",
    date:"תאריך", athlete:"ספורטאי", test:"מבחן", result:"תוצאה", trend:"מגמה", notes:"הערות",
    better:"שיפור", lower:"ירידה",
    notifications:"התראות", markAllRead:"סמן הכל כנקרא",
    notif1:"קרלוס מנדז רשם אימון כוח טרום עונה",
    notif2:"אנדרה סילבה החמיץ את המפגש של היום",
    notif3:"תוצאת מבחן חדשה נרשמה לדייגו רוחאס",
    notif4:"לוקאס ריברה דיווח על עייפות 9/10",
    overview:"סקירה", history:"היסטוריה", tests:"מבחנים",
    coachNotes:"הערות מאמן", perfAttributes:"מאפייני ביצוע",
    noTests:"אין תוצאות מבחן לספורטאי זה עדיין.",
    fatigueTrend:"מגמת עייפות — 7 אימונים אחרונים",
    profileSubtitle:"הסטטיסטיקות שלך ופעילות אחרונה.",
    activePrograms2:"תוכניות פעילות", sessionsMonth:"מפגשים החודש",
    fatigueChart:"עייפות — 7 אימונים אחרונים", weekComp:"השוואה שבועית",
    thisWeekSessions:"השבוע", lastWeekSessions:"שבוע שעבר",
    sessionsDelta:"↑ +מפגש 1 לעומת שבוע שעבר", recentWorkouts:"אימונים אחרונים",
    fatigue:"עייפות", difficulty:"קושי",
    logSubtitle:"רשום חזרות, משקלים ואיך הרגשת היום.",
    todayProgram:"תוכנית היום", howFeel:"איך הרגשת?",
    fatigueLevel:"רמת עייפות", workoutDifficulty:"קושי האימון",
    fresh:"טרי", exhausted:"תשוש", easy:"קל", veryHard:"קשה מאוד",
    notesCoach:"הערות למאמן",
    notesPlaceholder:"תאר כאבים, אי נוחות, או בעיות במהלך האימון...",
    notesSent:"זה ישלח למאמן שלך כחלק מדוח האימון.",
    logBtn:"רשום אימון", addSet:"+ הוסף סט",
    set:"סט", reps:"חזרות", weight:"משקל (ק\"ג)",
    scheduleSession:"תזמן מפגש", recordTest:"רשום מבחן",
    myProgramsSubtitle:"תוכניות האימון שהוקצו לך.",
    complete:"הושלם", myCalSubtitle:"לוח הזמנים שלך לאימונים, משחקים ומפגשים.",
    today:"היום",
    cancel:"ביטול", save:"שמור", add:"הוסף",
    addAthleteTitle:"הוספת ספורטאי חדש",
    fullName:"שם מלא", position:"עמדה", age:"גיל", status:"סטטוס",
    injuryNotes:"הערות פציעה / בריאות",
    positions:["קשר","חלוץ","בלם","שוער","כנפיים","מגן"],
    statuses:["active","resting","injured"],
    addProgramTitle:"הוספת תוכנית אימון",
    programName:"שם התוכנית", programType:"סוג", durationLabel:"משך",
    description:"תיאור", numExercises:"מספר תרגילים",
    types:["כוח","מהירות","התאוששות","סיבולת","גמישות"],
    recordResultTitle:"רישום תוצאת מבחן",
    selectAthlete:"בחר ספורטאי", testType:"סוג מבחן",
    resultValue:"תוצאה", unit:"יחידה", testNotes:"הערות (אופציונלי)",
    testTypes:["ריצת 10 מטר","ריצת 30 מטר","קפיצה אנכית","Yo-Yo IR1","1RM סקוואט","קפיצה לרוחב","שכיבה סטטית"],
    units:["שנ","ס\"מ","מ","ק\"ג","דק"],
    addSessionTitle:"הוספת מפגש אימון",
    sessionDate:"תאריך", sessionTime:"שעה", sessionType:"סוג מפגש",
    sessionProgram:"תוכנית", sessionAthlete:"ספורטאי (אופציונלי)",
    sessionTypes:["אימון","משחק","אימון קבוצתי","התאוששות"],
    successAdded:"✅ נוסף בהצלחה!",
    // Program edit/delete
    editProgram:"ערוך תוכנית", deleteProgram:"מחק תוכנית",
    confirmDelete:"למחוק את התוכנית? פעולה זו לא ניתנת לביטול.",
    editExercises:"ערוך תרגילים",
    // Athlete calendar / load
    loadHistory:"היסטוריית עומס", weeklyPlan:"לו\"ז שבועי",
    athleteSchedule:"לוח זמנים", noSessionsAthlete:"אין מפגשים מתוכננים.",
    avgFee:"דמי מנוי ממוצע", balance:"יתרה", paidMonth:"שולם החודש",
    noSessionsToday:"אין מפגשים היום",
    clickToView:"לחץ לצפייה בתוכנית",
    // Payments
    payments:"תשלומים",
    paymentsSubtitle:"מעקב תשלומים חודשיים לכל המתאמנים.",
    addPayment:"הוסף תשלום",
    addPaymentTitle:"רישום תשלום",
    paymentAthlete:"ספורטאי",
    paymentAmount:"סכום",
    paymentDate:"תאריך תשלום",
    paymentMonth:"חודש",
    paymentMethod:"אמצעי תשלום",
    paymentNotes:"הערות (אופציונלי)",
    paymentMethods:["מזומן","העברה בנקאית","כרטיס אשראי","אחר"],
    paymentMonths:["ינואר","פברואר","מרץ","אפריל","מאי","יוני","יולי","אוגוסט","ספטמבר","אוקטובר","נובמבר","דצמבר"],
    paid:"שולם",
    unpaid:"לא שולם",
    partial:"חלקי",
    overdue:"באיחור",
    totalCollected:"סה\"כ נגבה",
    outstanding:"חוב פתוח",
    paidThisMonth:"שילמו החודש",
    paymentHistory:"היסטוריית תשלומים",
    monthlyFee:"דמי מנוי חודשיים",
    lastPayment:"תשלום אחרון",
    noPayments:"אין תשלומים רשומים עדיין.",
    amount:"סכום",
    method:"אמצעי",
    allStatus:"כל הסטטוסים",
    currency:"₪",
    setFee:"הגדר דמי מנוי",
    markPaid:"סמן כשולם",
    // Exercise & Video (Hebrew)
    exerciseList:"רשימת תרגילים",
    addExercise:"הוסף תרגיל",
    exerciseName:"שם תרגיל",
    exerciseDesc:"הנחיות / תיאור",
    exerciseVideo:"סרטון הדגמה",
    videoUrl:"קישור YouTube / וידאו",
    uploadVideo:"העלה וידאו",
    orPasteLink:"או הדבק קישור",
    sets:"סטים", repsLabel:"חזרות", rest:"מנוחה (שנ׳)",
    noExercises:"אין תרגילים עדיין. הוסף את הראשון.",
    viewProgram:"צפה בתוכנית",
    programDetails:"פרטי תוכנית",
    coachInstructions:"הנחיות מאמן",
    demoVideo:"סרטון הדגמה",
    noVideo:"לא נוסף סרטון",
    addVideoLink:"הוסף קישור לסרטון",
    watchDemo:"צפה בהדגמה",
    exerciseNotes:"הערות לתרגיל",
    // Auth (Hebrew)
    loginTitle:"כניסה למערכת",
    loginSubtitle:"הזן את פרטיך כדי לגשת ל-Pro Athletes IL",
    emailLabel:"כתובת אימייל",
    passwordLabel:"סיסמה",
    loginBtn:"כניסה",
    loginError:"אימייל או סיסמה שגויים",
    loggingIn:"מתחבר...",
    signUpTitle:"יצירת חשבון",
    signUpSubtitle:"הוזמנת על ידי המאמן שלך",
    yourName:"שם מלא",
    signUpBtn:"צור חשבון",
    signingUp:"יוצר חשבון...",
    signUpError:"יצירת החשבון נכשלה",
    inviteAthletes:"הזמן ספורטאים",
    inviteTitle:"הזמן ספורטאי",
    inviteEmail:"אימייל הספורטאי",
    inviteBtn:"צור קישור הזמנה",
    inviteSent:"קישור ההזמנה נוצר! שתף אותו עם הספורטאי.",
    copyLink:"העתק קישור",
    copied:"הועתק!",
    invalidInvite:"קישור ההזמנה לא תקין או פג תוקפו.",
    coachLogin:"כניסת מאמן",
    athleteLogin:"כניסת ספורטאי",
    logoutBtn:"יציאה",
    activityFeed:"עדכוני פעילות",
    justNow:"עכשיו",
    minAgo:"דק׳ אחרונות",
    hrAgo:"שעות",
    assignSession:"שבץ אימון",
    selectExercises:"בחר תרגילים למפגש",
    programToAssign:"בחר תוכנית",
    includeExercise:"כלול",
    customSets:"סטים",
    customReps:"חזרות",
    sessionAssigned:"אימון שובץ בהצלחה!",
    noActivities:"אין פעילות אחרונה.",
    todaySession:"אימון מתוכנן להיום",
    noSessionToday:"אין אימון מתוכנן להיום — בחר ידנית:",
    selfSchedule:"הוסף ללוח שלי",
    selfAdded:"תיאום עצמי",
    backToToday:"← חזרה לאימון של היום",
    switchManual:"מעבר לבחירה ידנית",
    exercisesFromCoach:"תרגילים מהמאמן",
    workoutLogged:"אימון נרשם בהצלחה! 💪",
    weeklyView:"שבועי", monthlyView:"חודשי",
    gameDay:"דוח משחק", minutesPlayed:"דקות משחק",
    howFeltGame:"איך הרגשת?", injuryPain:"רמת כאב מפציעה",
    noInjury:"ללא כאב", painMax:"כאב חזק",
    nextGame:"תאריך המשחק הבא", gameNotes:"הערות משחק",
    submitGame:"שלח דוח", gameReportSaved:"דוח המשחק נשלח! 💪",
    // שאלון קליטה
    onboardingTitle:"השלם את הפרופיל שלך",
    onboardingSubtitle:"זה עוזר למאמן להתאים את תוכנית האימון שלך",
    onboardingAge:"גיל",
    onboardingPosition:"עמדה במגרש",
    onboardingFoot:"רגל דומיננטית",
    onboardingClub:"קבוצה / מועדון",
    onboardingHeight:"גובה",
    onboardingWeight:"משקל",
    onboardingFootLeft:"שמאל",
    onboardingFootRight:"ימין",
    onboardingFootBoth:"שתיים",
    onboardingSave:"שמור פרופיל",
    onboardingSkip:"דלג לעכשיו",
    onboardingStep:"פרופיל שחקן",
    // My Profile
    profileInfo:"פרטי שחקן",
    profileAge:"גיל",
    profilePosition:"עמדה",
    profileFoot:"רגל דומיננטית",
    profileClub:"קבוצה",
    profileHeight:"גובה",
    profileWeight:"משקל",
    profileEmail:"אימייל",
    notSet:"לא הוגדר",
    editProfile:"ערוך פרופיל",
    cmUnit:"ס\"מ",
    kgUnit:"ק\"ג",
  }
};

// ─── LANGUAGE CONTEXT ────────────────────────────────────────────────────────
const LangCtx = createContext({ lang:"en", t:T.en, setLang:()=>{} });
const useLang = () => useContext(LangCtx);

// ─── MOBILE DETECTION HOOK ────────────────────────────────────────────────────
const useIsMobile = () => {
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== "undefined" ? window.innerWidth < 768 : false
  );
  useEffect(() => {
    const handler = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);
  return isMobile;
};

const LangToggle = () => {
  const { lang, setLang } = useLang();
  return (
    <button onClick={() => setLang(lang==="en"?"he":"en")}
      style={{ background:"#fff", border:"1px solid #dbeafe", borderRadius:8, padding:"6px 14px", fontSize:13, cursor:"pointer", fontWeight:600, color:"#1e40af" }}>
      {lang==="en" ? "🇮🇱 עברית" : "🇬🇧 English"}
    </button>
  );
};

// ─── APP LOGO SVG ─────────────────────────────────────────────────────────────
const AppLogoSVG = ({size=32}) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Background circle */}
    <circle cx="20" cy="20" r="20" fill="#0d1f42"/>
    {/* Left wing / eye-piece */}
    <path d="M4 12 L10 8 L18 13 L13 17 L7 16 Z" fill="white" opacity="0.92"/>
    {/* Right wing / eye-piece */}
    <path d="M36 12 L30 8 L22 13 L27 17 L33 16 Z" fill="white" opacity="0.92"/>
    {/* Center top bridge */}
    <path d="M18 13 L20 11 L22 13 L20 15 Z" fill="white" opacity="0.92"/>
    {/* Center V / chin */}
    <path d="M13 17 L20 24 L27 17 L20 19 Z" fill="white" opacity="0.92"/>
    {/* Star of David — simplified */}
    <polygon points="20,28 21.4,30.6 23,29 21.4,31.8 20,34 18.6,31.8 17,29 18.6,30.6" fill="#3b82f6" opacity="0.9"/>
    <line x1="20" y1="28" x2="20" y2="34" stroke="#3b82f6" strokeWidth="0.6"/>
    <line x1="17" y1="29.5" x2="23" y2="32.5" stroke="#3b82f6" strokeWidth="0.6"/>
    <line x1="23" y1="29.5" x2="17" y2="32.5" stroke="#3b82f6" strokeWidth="0.6"/>
  </svg>
);

// ─── DATA ────────────────────────────────────────────────────────────────────
const COLORS = ["#2563eb","#1d4ed8","#3b82f6","#0ea5e9","#7c3aed","#6366f1","#0284c7","#1e40af"];
const initials = name => name.split(" ").map(w=>w[0]).join("").toUpperCase().slice(0,2);

const defaultAthletes = [
  { id:1, name:"קרלוס מנדז",  nameEn:"Carlos Mendez", initials:"קמ", color:"#2563eb", position:"קשר",     positionEn:"Midfielder", age:22, status:"active",  programs:3, completion:92, notes:"היסטוריית נקע קרסול קל. מתאמן 3 פעמים בשבוע." },
  { id:2, name:"לוקאס ריברה", nameEn:"Lucas Rivera",  initials:"לר", color:"#1d4ed8", position:"חלוץ",   positionEn:"Striker",    age:20, status:"active",  programs:2, completion:85, notes:"ללא פציעות. 2 פעמים בשבוע אימון אישי." },
  { id:3, name:"מרקו סנטוס",  nameEn:"Marco Santos",  initials:"מס", color:"#7c3aed", position:"בלם",    positionEn:"Defender",   age:24, status:"active",  programs:2, completion:78, notes:"התאוששות ACL (לפני 8 חודשים)." },
  { id:4, name:"אנדרה סילבה", nameEn:"Andre Silva",   initials:"אס", color:"#0ea5e9", position:"שוער",   positionEn:"Goalkeeper", age:21, status:"resting", programs:1, completion:90, notes:"לחץ בכתף — במנוחה." },
  { id:5, name:"דייגו רוחאס", nameEn:"Diego Rojas",   initials:"דר", color:"#6366f1", position:"כנפיים", positionEn:"Winger",     age:19, status:"active",  programs:3, completion:88, notes:"מיתרים הדוקים. דגש על מהירות וזריזות." },
  { id:6, name:"רפאל טורס",   nameEn:"Rafael Torres", initials:"רט", color:"#0284c7", position:"קשר",     positionEn:"Midfielder", age:23, status:"active",  programs:2, completion:75, notes:"מתח חוזר בשוק. זקוק לחימום מיוחד." },
];

const defaultPrograms = [
  {
    id:1, name:{en:"Pre-Season Strength",he:"כוח טרום עונה"}, tag:{en:"Strength",he:"כוח"}, tagColor:"#2563eb",
    desc:{en:"Build foundational strength for the upcoming season.",he:"בניית כוח בסיסי לקראת העונה."},
    duration:{en:"6 weeks",he:"6 שבועות"}, athletes:6,
    exerciseList:[
      { id:101, name:{en:"Barbell Squat",he:"סקוואט עם מוט"}, sets:4, reps:"8-10", rest:90,
        desc:{en:"Keep chest up, knees tracking over toes. Descend until thighs are parallel to the floor.",he:"שמור על חזה גבוה, ברכיים מעל אצבעות הרגל. רד עד שהירכיים מקבילות לרצפה."},
        videoUrl:"https://www.youtube.com/watch?v=ultWZbUMPL8", videoFile:null },
      { id:102, name:{en:"Romanian Deadlift",he:"מתים רומניים"}, sets:3, reps:"10-12", rest:75,
        desc:{en:"Hinge at the hips, slight bend in knees. Feel stretch in hamstrings before returning.",he:"כופף בירכיים, כיפוף קל בברכיים. הרגש מתיחה בגב הירך לפני החזרה."},
        videoUrl:"https://www.youtube.com/watch?v=7j-2todZHZM", videoFile:null },
      { id:103, name:{en:"Bulgarian Split Squat",he:"סקוואט בולגרי"}, sets:3, reps:"10 per leg", rest:60,
        desc:{en:"Rear foot elevated on bench. Drive through front heel, keep torso upright.",he:"רגל אחורית מורמת על ספסל. דחוף דרך העקב הקדמי, שמור גו זקוף."},
        videoUrl:"https://www.youtube.com/watch?v=2C-uNgKwPLE", videoFile:null },
      { id:104, name:{en:"Hip Thrust",he:"הרמת ירך"}, sets:4, reps:"12", rest:60,
        desc:{en:"Upper back on bench, drive hips up and squeeze glutes at top.",he:"גב עליון על ספסל, הרם ירכיים ולחץ ישבן בראש התנועה."},
        videoUrl:"", videoFile:null },
    ]
  },
  {
    id:2, name:{en:"Speed & Agility",he:"מהירות וזריזות"}, tag:{en:"Speed",he:"מהירות"}, tagColor:"#7c3aed",
    desc:{en:"Improve first-step quickness and sprint speed.",he:"שיפור מהירות הצעד הראשון ומהירות ריצה."},
    duration:{en:"4 weeks",he:"4 שבועות"}, athletes:4,
    exerciseList:[
      { id:201, name:{en:"Ladder Drills",he:"תרגילי סולם"}, sets:4, reps:"2 rounds", rest:45,
        desc:{en:"Perform In-Out, Icky Shuffle, and Lateral patterns. Focus on foot speed, not intensity.",he:"בצע In-Out, Icky Shuffle ותבניות לרוחב. התמקד במהירות הרגל, לא בעצימות."},
        videoUrl:"https://www.youtube.com/watch?v=nBq48wDqY5c", videoFile:null },
      { id:202, name:{en:"Cone Drills — 5-10-5",he:"תרגילי קונוסים 5-10-5"}, sets:5, reps:"each direction", rest:60,
        desc:{en:"Place 3 cones 5 yards apart. Start middle, sprint right, sprint left, sprint back to middle.",he:"3 קונוסים 5 יארד זה מזה. התחל באמצע, ספרינט ימין, ספרינט שמאל, חזרה לאמצע."},
        videoUrl:"https://www.youtube.com/watch?v=Xjk5pBVvAjY", videoFile:null },
      { id:203, name:{en:"Resisted Sprints",he:"ספרינטים עם התנגדות"}, sets:6, reps:"20m", rest:90,
        desc:{en:"Use resistance band or parachute. Focus on forward lean and powerful arm drive.",he:"השתמש ברצועת גומי או מצנח. התמקד בנטייה קדימה ותנועת ידיים חזקה."},
        videoUrl:"", videoFile:null },
    ]
  },
  {
    id:3, name:{en:"Injury Prevention",he:"מניעת פציעות"}, tag:{en:"Recovery",he:"התאוששות"}, tagColor:"#f59e0b",
    desc:{en:"Mobility and flexibility to reduce injury risk.",he:"ניידות וגמישות לצמצום סיכון פציעות."},
    duration:{en:"Ongoing",he:"שוטף"}, athletes:6,
    exerciseList:[
      { id:301, name:{en:"Nordic Hamstring Curl",he:"קרל ירך נורדי"}, sets:3, reps:"6-8", rest:90,
        desc:{en:"Kneel on soft surface, partner holds ankles. Lower body as slowly as possible, catch yourself.",he:"כרע על משטח רך, שותף מחזיק קרסוליים. הורד גוף לאט ככל האפשר, תפוס את עצמך."},
        videoUrl:"https://www.youtube.com/watch?v=F7LJLF7hQUo", videoFile:null },
      { id:302, name:{en:"Copenhagen Adductor",he:"כפיפת מקרב קופנהגן"}, sets:3, reps:"10 per side", rest:45,
        desc:{en:"Side plank position, top foot on bench. Lift bottom leg to meet top leg.",he:"תנוחת פלנק צדדי, כף רגל עליונה על ספסל. הרם רגל תחתונה להצטרף לעליונה."},
        videoUrl:"", videoFile:null },
    ]
  },
  {
    id:4, name:{en:"Match Day Recovery",he:"התאוששות אחרי משחק"}, tag:{en:"Recovery",he:"התאוששות"}, tagColor:"#f59e0b",
    desc:{en:"Post-match recovery with foam rolling and stretching.",he:"התאוששות לאחר משחק עם גלגלת קצף ומתיחות."},
    duration:{en:"1 day",he:"יום אחד"}, athletes:8,
    exerciseList:[
      { id:401, name:{en:"Foam Roll — Quads & IT Band",he:"גלגלת קצף — ארבע ראשי ו-IT"}, sets:1, reps:"90 sec each", rest:0,
        desc:{en:"Slow, controlled rolling. Pause on tender spots for 20-30 seconds.",he:"גלגול איטי ומבוקר. עצור בנקודות רגישות 20-30 שניות."},
        videoUrl:"https://www.youtube.com/watch?v=mLVvToKOBiE", videoFile:null },
      { id:402, name:{en:"Hip Flexor Stretch",he:"מתיחת כופף ירך"}, sets:2, reps:"60 sec each side", rest:0,
        desc:{en:"Kneeling lunge position. Push hips forward gently until you feel the stretch.",he:"תנוחת התקפה כורע. דחוף ירכיים קדימה בעדינות עד שמרגיש מתיחה."},
        videoUrl:"", videoFile:null },
    ]
  },
];

const defaultTests = [
  { id:1, date:"2026-04-02", athleteId:5, test:"10m Sprint",   result:"1.65 s",  raw:1.65, unit:"s",  notes:"Fastest in squad", pb:true  },
  { id:2, date:"2026-04-02", athleteId:5, test:"Yo-Yo IR1",    result:"2280 m",  raw:2280, unit:"m",  notes:"",                 pb:false },
  { id:3, date:"2026-04-01", athleteId:1, test:"Vertical Jump", result:"58 cm",  raw:58,   unit:"cm", notes:"",                 pb:false },
  { id:4, date:"2026-04-01", athleteId:1, test:"10m Sprint",   result:"1.72 s",  raw:1.72, unit:"s",  notes:"",                 pb:false },
  { id:5, date:"2026-04-01", athleteId:2, test:"Vertical Jump", result:"62 cm",  raw:62,   unit:"cm", notes:"",                 pb:true  },
  { id:6, date:"2026-03-28", athleteId:3, test:"1RM Squat",    result:"120 kg",  raw:120,  unit:"kg", notes:"Post-rehab test",  pb:false },
];

const defaultSessions = [
  { id:1, date:"2026-04-08", time:"09:00", type:"Training",  program:"Speed & Agility",  athlete:"" },
  { id:2, date:"2026-04-07", time:"10:00", type:"Training",  program:"Pre-Season Strength", athlete:"Carlos Mendez" },
  { id:3, date:"2026-04-14", time:"14:00", type:"Game",      program:"",                  athlete:"Team" },
  // Today's session (coach-assigned with exercises)
  { id:4, date:"2026-04-13", time:"09:00", type:"Training",  program:"Pre-Season Strength", athlete:"Carlos Mendez",
    exercises:[
      {id:101, name:{en:"Barbell Squat",he:"סקוואט עם מוט"},       sets:4, reps:"8-10", rest:90, desc:{en:"Keep chest up, knees tracking over toes.",he:"שמור על חזה גבוה, ברכיים מעל אצבעות הרגל."}},
      {id:102, name:{en:"Romanian Deadlift",he:"מתים רומניים"},    sets:3, reps:"10-12",rest:75, desc:{en:"Hinge at the hips, feel the hamstring stretch.",he:"כופף בירכיים, הרגש מתיחה בגב הירך."}},
      {id:103, name:{en:"Bulgarian Split Squat",he:"סקוואט בולגרי"},sets:3, reps:"8",    rest:60, desc:{en:"Keep torso upright, drive through front heel.",he:"שמור על גו זקוף, דחוף דרך עקב הרגל הקדמית."}},
    ]
  },
  // Self-scheduled session (athlete added)
  { id:5, date:"2026-04-15", time:"07:00", type:"Recovery",  program:"Match Day Recovery", athlete:"Carlos Mendez", selfAdded:true },
  { id:6, date:"2026-04-17", time:"09:00", type:"Training",  program:"Speed & Agility",   athlete:"Carlos Mendez", selfAdded:true },
];

const defaultPayments = [
  { id:1, athleteId:1, amount:400, date:"2026-04-01", month:"April",   method:"Cash",          notes:"",               monthIdx:3 },
  { id:2, athleteId:2, amount:400, date:"2026-04-03", month:"April",   method:"Bank Transfer",  notes:"",               monthIdx:3 },
  { id:3, athleteId:3, amount:200, date:"2026-04-05", month:"April",   method:"Credit Card",    notes:"חלקי — שאר בסוף החודש", monthIdx:3 },
  { id:4, athleteId:5, amount:400, date:"2026-04-02", month:"April",   method:"Cash",           notes:"",               monthIdx:3 },
  { id:5, athleteId:1, amount:400, date:"2026-03-01", month:"March",   method:"Cash",           notes:"",               monthIdx:2 },
  { id:6, athleteId:2, amount:400, date:"2026-03-04", month:"March",   method:"Bank Transfer",  notes:"",               monthIdx:2 },
  { id:7, athleteId:3, amount:400, date:"2026-03-02", month:"March",   method:"Cash",           notes:"",               monthIdx:2 },
  { id:8, athleteId:4, amount:400, date:"2026-03-05", month:"March",   method:"Credit Card",    notes:"",               monthIdx:2 },
  { id:9, athleteId:5, amount:400, date:"2026-03-03", month:"March",   method:"Cash",           notes:"",               monthIdx:2 },
  { id:10,athleteId:6, amount:400, date:"2026-03-06", month:"March",   method:"Bank Transfer",  notes:"",               monthIdx:2 },
];

const defaultFees = { 1:400, 2:400, 3:400, 4:400, 5:400, 6:400 };

const weeklyCompletion = [
  {week:"Wk 1",rate:74},{week:"Wk 2",rate:78},{week:"Wk 3",rate:72},
  {week:"Wk 4",rate:81},{week:"Wk 5",rate:79},{week:"Wk 6",rate:84},
  {week:"Wk 7",rate:83},{week:"Wk 8",rate:87},
];

const workoutLog = [
  {date:"8 אפר",dateEn:"Apr 8", program:"כוח טרום עונה",programEn:"Pre-Season Strength",fatigue:6,difficulty:7},
  {date:"7 אפר",dateEn:"Apr 7", program:"מהירות וזריזות",programEn:"Speed & Agility",   fatigue:5,difficulty:6},
  {date:"5 אפר",dateEn:"Apr 5", program:"מניעת פציעות",  programEn:"Injury Prevention", fatigue:3,difficulty:4},
  {date:"3 אפר",dateEn:"Apr 3", program:"כוח טרום עונה",programEn:"Pre-Season Strength",fatigue:7,difficulty:8},
  {date:"1 אפר",dateEn:"Apr 1", program:"מהירות וזריזות",programEn:"Speed & Agility",   fatigue:4,difficulty:5},
  {date:"29 מרץ",dateEn:"Mar 29",program:"התאוששות",     programEn:"Match Day Recovery", fatigue:2,difficulty:3},
  {date:"27 מרץ",dateEn:"Mar 27",program:"כוח טרום עונה",programEn:"Pre-Season Strength",fatigue:8,difficulty:7},
];

const notifData = [
  {id:1,icon:"✅",textKey:"notif1",time:"2h ago",  unread:true },
  {id:2,icon:"⚠️",textKey:"notif2",time:"3h ago",  unread:true },
  {id:3,icon:"📊",textKey:"notif3",time:"1d ago",  unread:false},
  {id:4,icon:"🔴",textKey:"notif4",time:"1d ago",  unread:false},
];

// ─── HELPERS ─────────────────────────────────────────────────────────────────
const statusColors = { active:"#2563eb", resting:"#f59e0b", injured:"#ef4444" };

const statusLabels = { active:{en:"Active",he:"פעיל"}, resting:{en:"Resting",he:"במנוחה"}, injured:{en:"Injured",he:"פצוע"} };

const StatusBadge = ({status}) => {
  const {lang} = useLang();
  const c = statusColors[status]||"#2563eb";
  return <span style={{background:`${c}18`,color:c,border:`1px solid ${c}40`,fontSize:11,padding:"2px 8px",borderRadius:99,fontWeight:600}}>● {statusLabels[status]?.[lang]||status}</span>;
};

const Avatar = ({a,size=36}) => (
  <div style={{width:size,height:size,borderRadius:"50%",background:a.color,display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontWeight:700,fontSize:size*0.35,flexShrink:0}}>
    {a.initials}
  </div>
);

const Card = ({children,style={},onClick,hover=true}) => {
  const [hov,setHov] = useState(false);
  return (
    <div onClick={onClick} onMouseEnter={()=>hover&&setHov(true)} onMouseLeave={()=>setHov(false)}
      style={{background:"#fff",borderRadius:16,padding:20,border:"1px solid #dbeafe",cursor:onClick?"pointer":"default",transition:"all 0.2s ease",transform:hov?"translateY(-2px)":"none",boxShadow:hov?"0 8px 28px rgba(37,99,235,0.12)":"0 1px 4px rgba(37,99,235,0.06)",...style}}>
      {children}
    </div>
  );
};

const TagBadge = ({label,color}) => (
  <span style={{background:`${color}18`,color,border:`1px solid ${color}40`,fontSize:11,padding:"2px 8px",borderRadius:6,fontWeight:600}}>{label}</span>
);

const ProgressBar = ({value,color="#2563eb"}) => {
  const [w,setW] = useState(0);
  useEffect(()=>{const t=setTimeout(()=>setW(value),100);return()=>clearTimeout(t);},[value]);
  return (
    <div style={{flex:1,height:6,background:"#f0f0f0",borderRadius:99,overflow:"hidden"}}>
      <div style={{width:`${w}%`,height:"100%",background:color,borderRadius:99,transition:"width 1s ease"}}/>
    </div>
  );
};

const GreenBtn = ({label,onClick,icon}) => {
  const [hov,setHov]=useState(false);
  return (
    <button onClick={onClick} onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)}
      style={{background:hov?"#1d4ed8":"#2563eb",color:"#fff",border:"none",borderRadius:10,padding:"11px 18px",fontWeight:700,fontSize:13,cursor:"pointer",display:"flex",alignItems:"center",gap:6,transition:"all 0.2s",boxShadow:hov?"0 6px 18px #2563eb50":"0 2px 8px #2563eb30",letterSpacing:0.3,minHeight:44,whiteSpace:"nowrap"}}>
      {icon||<Plus size={15}/>} {label}
    </button>
  );
};

// ─── MODAL WRAPPER ────────────────────────────────────────────────────────────
const Modal = ({title,onClose,children,width=480}) => {
  const isMobile = useIsMobile();
  const sheet = isMobile ? {
    position:"fixed", bottom:0, left:0, right:0, top:"auto",
    borderRadius:"20px 20px 0 0", width:"100%", maxWidth:"100%",
    maxHeight:"90vh", animation:"sheetIn 0.25s ease",
  } : {
    position:"relative", borderRadius:20, width, maxWidth:"92vw",
    maxHeight:"90vh", animation:"modalIn 0.2s ease",
  };
  return (
    <div style={{position:"fixed",inset:0,zIndex:300,display:"flex",alignItems:isMobile?"flex-end":"center",justifyContent:"center"}}>
      <style>{`
        @keyframes modalIn{from{opacity:0;transform:scale(0.95)}to{opacity:1;transform:scale(1)}}
        @keyframes sheetIn{from{opacity:0;transform:translateY(40px)}to{opacity:1;transform:translateY(0)}}
      `}</style>
      <div onClick={onClose} style={{position:"absolute",inset:0,background:"rgba(6,15,30,0.6)",backdropFilter:"blur(4px)"}}/>
      <div style={{...sheet,background:"#fff",overflowY:"auto",boxShadow:"0 24px 64px rgba(37,99,235,0.18)",border:"1px solid #dbeafe"}}>
        {isMobile && <div style={{width:40,height:4,background:"#e5e7eb",borderRadius:2,margin:"12px auto 0"}}/>}
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"16px 20px",borderBottom:"1px solid #eff6ff",background:"linear-gradient(135deg,#eff6ff,#fff)",borderRadius:isMobile?"0":"20px 20px 0 0"}}>
          <h2 style={{margin:0,fontSize:16,fontWeight:700,color:"#1e3a8a"}}>{title}</h2>
          <button onClick={onClose} style={{background:"#eff6ff",border:"1px solid #dbeafe",borderRadius:8,cursor:"pointer",padding:8,display:"flex",color:"#2563eb",minWidth:36,minHeight:36,alignItems:"center",justifyContent:"center"}}><X size={16}/></button>
        </div>
        <div style={{padding:"16px 20px",paddingBottom:isMobile?"calc(16px + env(safe-area-inset-bottom))":"20px"}}>{children}</div>
      </div>
    </div>
  );
};

// ─── FORM FIELD ───────────────────────────────────────────────────────────────
const Field = ({label,children}) => (
  <div style={{marginBottom:16}}>
    <label style={{display:"block",fontSize:12,fontWeight:600,color:"#374151",marginBottom:6}}>{label}</label>
    {children}
  </div>
);
const Input = (props) => <input {...props} style={{width:"100%",padding:"11px 12px",borderRadius:8,border:"1px solid #e5e7eb",fontSize:15,boxSizing:"border-box",outline:"none",minHeight:44,...props.style}}/>;
const Select = ({options,value,onChange,...rest}) => (
  <select value={value} onChange={onChange} {...rest}
    style={{width:"100%",padding:"11px 12px",borderRadius:8,border:"1px solid #e5e7eb",fontSize:15,cursor:"pointer",background:"#fff",minHeight:44}}>
    {options.map(o=><option key={o.value??o} value={o.value??o}>{o.label??o}</option>)}
  </select>
);
const Textarea = (props) => <textarea {...props} style={{width:"100%",padding:"11px 12px",borderRadius:8,border:"1px solid #e5e7eb",fontSize:15,resize:"vertical",boxSizing:"border-box",minHeight:88,outline:"none",...props.style}}/>;

// ─── SUCCESS TOAST ────────────────────────────────────────────────────────────
const Toast = ({msg}) => {
  const isMobile = useIsMobile();
  return (
    <div style={{position:"fixed",bottom:isMobile?76:32,left:"50%",transform:"translateX(-50%)",background:"linear-gradient(135deg,#1e3a8a,#2563eb)",color:"#fff",padding:"11px 24px",borderRadius:14,fontSize:13,fontWeight:600,zIndex:999,animation:"toastIn 0.3s ease",boxShadow:"0 8px 24px rgba(37,99,235,0.4)",border:"1px solid #3b82f680",whiteSpace:"nowrap"}}>
      <style>{`@keyframes toastIn{from{opacity:0;transform:translateX(-50%) translateY(10px)}to{opacity:1;transform:translateX(-50%) translateY(0)}}`}</style>
      {msg}
    </div>
  );
};

// ─── VIDEO PLAYER ────────────────────────────────────────────────────────────
const VideoPlayer = ({url, file}) => {
  if (!url && !file) return null;
  const isYoutube = url && (url.includes("youtube.com/watch") || url.includes("youtu.be"));
  if (isYoutube) {
    const vid = url.match(/[?&]v=([^&]+)/)?.[1] || url.split("/").pop().split("?")[0];
    return (
      <div style={{borderRadius:10,overflow:"hidden",background:"#000",aspectRatio:"16/9",width:"100%"}}>
        <iframe width="100%" height="100%" src={`https://www.youtube.com/embed/${vid}`}
          frameBorder="0" allowFullScreen style={{display:"block"}}/>
      </div>
    );
  }
  const src = file ? URL.createObjectURL(file) : url;
  return <video src={src} controls style={{width:"100%",borderRadius:10,maxHeight:240,background:"#000"}}/>;
};

// ─── PROGRAM DETAIL MODAL ────────────────────────────────────────────────────
const ProgramDetailModal = ({program:p, onClose, isCoach=false, onEdit}) => {
  const {t, lang} = useLang();
  const isMobile = useIsMobile();
  const [expanded, setExpanded] = useState(null);
  if (!p) return null;
  const innerStyle = isMobile
    ? {position:"fixed",inset:0,background:"#fff",overflowY:"auto",zIndex:300,animation:"modalIn 0.2s ease"}
    : {position:"relative",background:"#fff",borderRadius:20,width:640,maxWidth:"96vw",maxHeight:"90vh",overflowY:"auto",boxShadow:"0 24px 64px rgba(37,99,235,0.18)",border:"1px solid #dbeafe",animation:"modalIn 0.2s ease"};
  return (
    <div style={{position:"fixed",inset:0,zIndex:300,display:"flex",alignItems:isMobile?"flex-start":"center",justifyContent:"center"}}>
      {!isMobile && <div onClick={onClose} style={{position:"absolute",inset:0,background:"rgba(6,15,30,0.65)",backdropFilter:"blur(4px)"}}/>}
      <div style={innerStyle}>
        {/* Header */}
        <div style={{padding:"22px 28px",background:"linear-gradient(135deg,#1e3a8a,#2563eb)",borderRadius:"20px 20px 0 0",color:"#fff"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
            <div>
              <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:8}}>
                <span style={{background:"rgba(255,255,255,0.2)",borderRadius:6,padding:"3px 10px",fontSize:11,fontWeight:700}}>{p.tag[lang]}</span>
                <span style={{fontSize:12,opacity:0.75}}>⏱ {p.duration[lang]}</span>
              </div>
              <h2 style={{margin:0,fontSize:20,fontWeight:800}}>{p.name[lang]}</h2>
              <p style={{margin:"8px 0 0",opacity:0.85,fontSize:13,lineHeight:1.5}}>{p.desc[lang]}</p>
            </div>
            <div style={{display:"flex",gap:8}}>
              {isCoach&&onEdit&&<button onClick={onEdit} style={{background:"rgba(255,255,255,0.2)",border:"1px solid rgba(255,255,255,0.3)",borderRadius:8,color:"#fff",padding:"6px 14px",fontSize:12,fontWeight:600,cursor:"pointer"}}>{t.editProgram}</button>}
              <button onClick={onClose} style={{background:"rgba(255,255,255,0.15)",border:"1px solid rgba(255,255,255,0.3)",borderRadius:8,color:"#fff",padding:8,cursor:"pointer",display:"flex"}}><X size={16}/></button>
            </div>
          </div>
        </div>
        {/* Exercise list */}
        <div style={{padding:"20px 28px"}}>
          <div style={{fontWeight:700,fontSize:14,color:"#1e3a8a",marginBottom:16,display:"flex",alignItems:"center",gap:8}}>
            <Dumbbell size={16} color="#2563eb"/> {t.exerciseList} ({(p.exerciseList||[]).length})
          </div>
          {(!p.exerciseList||p.exerciseList.length===0)
            ? <div style={{textAlign:"center",padding:40,color:"#9ca3af"}}>{t.noExercises}</div>
            : (p.exerciseList||[]).map((ex,i) => {
                const open = expanded===i;
                return (
                  <div key={ex.id||i} style={{border:"1px solid #dbeafe",borderRadius:12,marginBottom:10,overflow:"hidden",transition:"all 0.2s"}}>
                    {/* Exercise header */}
                    <div onClick={()=>setExpanded(open?null:i)}
                      style={{display:"flex",alignItems:"center",gap:12,padding:"14px 18px",cursor:"pointer",background:open?"#eff6ff":"#fff",transition:"background 0.15s"}}
                      onMouseEnter={e=>{if(!open)e.currentTarget.style.background="#f8fbff";}}
                      onMouseLeave={e=>{if(!open)e.currentTarget.style.background="#fff";}}>
                      <div style={{width:30,height:30,background:"#2563eb",borderRadius:8,display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontWeight:700,fontSize:13,flexShrink:0}}>{i+1}</div>
                      <div style={{flex:1}}>
                        <div style={{fontWeight:700,fontSize:14,color:"#1e3a8a"}}>{ex.name[lang]}</div>
                        <div style={{fontSize:12,color:"#6b7280",marginTop:2}}>
                          {ex.sets} {t.sets} × {ex.reps} {t.repsLabel}
                          {ex.rest>0&&<span style={{marginLeft:10}}>⏱ {ex.rest}s {t.rest.split("(")[0].trim()}</span>}
                        </div>
                      </div>
                      <div style={{display:"flex",alignItems:"center",gap:8}}>
                        {(ex.videoUrl||ex.videoFile)&&<span style={{background:"#dbeafe",color:"#1d4ed8",borderRadius:6,padding:"2px 8px",fontSize:11,fontWeight:600}}>📹 Video</span>}
                        {open?<ChevronUp size={16} color="#6b7280"/>:<ChevronDown size={16} color="#6b7280"/>}
                      </div>
                    </div>
                    {/* Expanded details */}
                    {open&&(
                      <div style={{padding:"0 18px 18px",background:"#fafcff",borderTop:"1px solid #eff6ff"}}>
                        {/* Stats row */}
                        <div style={{display:"flex",gap:8,marginTop:14,marginBottom:14}}>
                          {[[t.sets, ex.sets, "🔁"],[t.repsLabel, ex.reps, "💪"],[t.rest, ex.rest+"s", "⏱"]].map(([label,val,icon])=>(
                            <div key={label} style={{flex:1,background:"#eff6ff",borderRadius:8,padding:"10px 0",textAlign:"center",border:"1px solid #dbeafe"}}>
                              <div style={{fontSize:16}}>{icon}</div>
                              <div style={{fontWeight:700,fontSize:15,color:"#1e3a8a"}}>{val}</div>
                              <div style={{fontSize:11,color:"#6b7280"}}>{label}</div>
                            </div>
                          ))}
                        </div>
                        {/* Coach instructions */}
                        {ex.desc?.[lang]&&(
                          <div style={{background:"#fff",border:"1px solid #dbeafe",borderRadius:10,padding:14,marginBottom:12}}>
                            <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:8,fontWeight:600,fontSize:12,color:"#1e3a8a"}}>
                              <FileText size={14} color="#2563eb"/>{t.coachInstructions}
                            </div>
                            <p style={{margin:0,fontSize:13,color:"#374151",lineHeight:1.65}}>{ex.desc[lang]}</p>
                          </div>
                        )}
                        {/* Video */}
                        {(ex.videoUrl||ex.videoFile)
                          ? <div>
                              <div style={{fontWeight:600,fontSize:12,color:"#1e3a8a",marginBottom:8,display:"flex",alignItems:"center",gap:6}}><Video size={14} color="#2563eb"/>{t.demoVideo}</div>
                              <VideoPlayer url={ex.videoUrl} file={ex.videoFile}/>
                            </div>
                          : <div style={{textAlign:"center",padding:"14px",background:"#f8fbff",borderRadius:8,border:"1px dashed #bfdbfe",fontSize:12,color:"#93c5fd"}}>{t.noVideo}</div>
                        }
                      </div>
                    )}
                  </div>
                );
              })
          }
        </div>
      </div>
    </div>
  );
};

// ─── EDIT PROGRAM MODAL ───────────────────────────────────────────────────────
const EditProgramModal = ({program:p, onClose, onSave}) => {
  const {t, lang} = useLang();
  const [form, setForm] = useState({
    name: p.name[lang],
    type: p.tag[lang],
    duration: p.duration[lang],
    desc: p.desc[lang],
    exercises: [...(p.exerciseList||[])],
  });
  const setF = (k,v) => setForm(f=>({...f,[k]:v}));
  const handleSave = () => {
    onSave({
      ...p,
      name:{...p.name,[lang]:form.name},
      tag:{...p.tag,[lang]:form.type},
      desc:{...p.desc,[lang]:form.desc},
      duration:{...p.duration,[lang]:form.duration},
      exerciseList: form.exercises,
    });
    onClose();
  };
  return (
    <Modal title={t.editProgram} onClose={onClose} width={600}>
      <Field label={t.programName}><Input value={form.name} onChange={e=>setF("name",e.target.value)}/></Field>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
        <Field label={t.programType}>
          <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
            {t.types.map(tp=>{const c=tagColors[tp]||"#2563eb";return(
              <div key={tp} onClick={()=>setF("type",tp)}
                style={{padding:"4px 12px",borderRadius:20,cursor:"pointer",border:`2px solid ${form.type===tp?c:"#e5e7eb"}`,background:form.type===tp?`${c}12`:"#fff",fontSize:11,fontWeight:600,color:form.type===tp?c:"#6b7280"}}>
                {tp}
              </div>
            );})}
          </div>
        </Field>
        <Field label={t.durationLabel}><Input value={form.duration} onChange={e=>setF("duration",e.target.value)}/></Field>
      </div>
      <Field label={t.description}><Textarea value={form.desc} onChange={e=>setF("desc",e.target.value)}/></Field>
      <div style={{borderTop:"1px solid #eff6ff",paddingTop:12,marginTop:4}}>
        <ExerciseBuilder exercises={form.exercises} setExercises={exs=>setF("exercises",exs)} lang={lang} t={t}/>
      </div>
      <div style={{display:"flex",gap:10,marginTop:8,justifyContent:"flex-end"}}>
        <button onClick={onClose} style={{padding:"9px 20px",borderRadius:8,border:"1px solid #e5e7eb",background:"#fff",cursor:"pointer",fontSize:13,fontWeight:500}}>{t.cancel}</button>
        <GreenBtn label={t.save} onClick={handleSave} icon={<Save size={15}/>}/>
      </div>
    </Modal>
  );
};

// ─── ADD ATHLETE MODAL ────────────────────────────────────────────────────────
const AddAthleteModal = ({onClose,onAdd}) => {
  const {t,lang} = useLang();
  const [form,setForm] = useState({name:"",position:t.positions[0],age:"",status:"active",notes:""});
  const [errors,setErrors] = useState({});
  const [saving,setSaving] = useState(false);
  const set = (k,v) => { setForm(f=>({...f,[k]:v})); setErrors(e=>({...e,[k]:undefined})); };
  const validate = () => {
    const e={};
    if(!form.name.trim()) e.name = lang==="he"?"שדה חובה":"Name is required";
    if(!form.age||Number(form.age)<14||Number(form.age)>60) e.age = lang==="he"?"גיל בין 14-60":"Age must be 14–60";
    return e;
  };
  const handleSave = async () => {
    const e=validate();
    if(Object.keys(e).length>0){setErrors(e);return;}
    setSaving(true);
    const ini = form.name.split(" ").filter(Boolean).map(w=>w[0]).join("").toUpperCase().slice(0,2)||"??";
    const color = COLORS[Math.floor(Math.random()*COLORS.length)];
    const idx = t.positions.indexOf(form.position);
    const posEn = T.en.positions[idx] ?? form.position;
    onAdd({
      id: Date.now(), name:form.name, nameEn:form.name,
      initials:ini, color, position:form.position, positionEn:posEn,
      age:Number(form.age), status:form.status, programs:0, completion:0, notes:form.notes,
      exerciseList:[]
    });
    setSaving(false);
    onClose();
  };
  return (
    <Modal title={t.addAthleteTitle} onClose={onClose}>
      <Field label={t.fullName}>
        <Input placeholder={lang==="he"?"שם מלא":"Full name"} value={form.name} onChange={e=>set("name",e.target.value)}
          style={{border:`1px solid ${errors.name?"#ef4444":"#e5e7eb"}`}}/>
        {errors.name&&<div style={{color:"#ef4444",fontSize:11,marginTop:4}}>{errors.name}</div>}
      </Field>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
        <Field label={t.position}><Select options={t.positions} value={form.position} onChange={e=>set("position",e.target.value)}/></Field>
        <Field label={t.age}>
          <Input type="number" min={14} max={60} placeholder="22" value={form.age} onChange={e=>set("age",e.target.value)}
            style={{border:`1px solid ${errors.age?"#ef4444":"#e5e7eb"}`}}/>
          {errors.age&&<div style={{color:"#ef4444",fontSize:11,marginTop:4}}>{errors.age}</div>}
        </Field>
      </div>
      <Field label={t.status}>
        <div style={{display:"flex",gap:8}}>
          {["active","resting","injured"].map(s=>(
            <div key={s} onClick={()=>set("status",s)}
              style={{flex:1,padding:"8px 0",textAlign:"center",borderRadius:8,cursor:"pointer",border:`2px solid ${form.status===s?statusColors[s]:"#e5e7eb"}`,background:form.status===s?`${statusColors[s]}12`:"#fff",fontSize:12,fontWeight:600,color:form.status===s?statusColors[s]:"#6b7280",transition:"all 0.15s"}}>
              {statusLabels[s][lang]}
            </div>
          ))}
        </div>
      </Field>
      <Field label={t.injuryNotes}><Textarea placeholder={lang==="he"?"הערות בריאות, פציעות, הגבלות...":"Health notes, injuries, limitations..."} value={form.notes} onChange={e=>set("notes",e.target.value)}/></Field>
      <div style={{display:"flex",gap:10,marginTop:8,justifyContent:"flex-end"}}>
        <button onClick={onClose} style={{padding:"9px 20px",borderRadius:8,border:"1px solid #e5e7eb",background:"#fff",cursor:"pointer",fontSize:13,fontWeight:500}}>{t.cancel}</button>
        <GreenBtn label={saving?(lang==="he"?"שומר...":"Saving..."):t.add} onClick={handleSave} icon={<Plus size={15}/>}/>
      </div>
    </Modal>
  );
};

// ─── ADD PROGRAM MODAL ────────────────────────────────────────────────────────
const tagColors = {"Strength":"#2563eb","Speed":"#7c3aed","Recovery":"#f59e0b","Endurance":"#0ea5e9","Flexibility":"#06b6d4","כוח":"#2563eb","מהירות":"#7c3aed","התאוששות":"#f59e0b","סיבולת":"#0ea5e9","גמישות":"#06b6d4"};

// Shared exercise editor used by both AddProgram and EditProgram
const ExerciseBuilder = ({exercises, setExercises, lang, t}) => {
  const blank = {name:"", sets:3, reps:"10", rest:60, desc:{en:"",he:""}, videoUrl:"", videoFile:null};
  const [newEx, setNewEx] = useState(blank);
  const [adding, setAdding] = useState(false);
  const setNE = (k,v) => setNewEx(n=>({...n,[k]:v}));
  const confirm = () => {
    if (!newEx.name.trim()) return;
    setExercises(prev=>[...prev, {id:Date.now(), name:{en:newEx.name, he:newEx.name}, sets:newEx.sets, reps:newEx.reps, rest:newEx.rest, desc:{en:newEx.desc.en||newEx.desc, he:newEx.desc.he||newEx.desc}, videoUrl:newEx.videoUrl, videoFile:null}]);
    setNewEx(blank); setAdding(false);
  };
  const update = (i,k,v) => setExercises(prev=>prev.map((e,idx)=>idx===i?{...e,[k]:v}:e));
  const remove = (i) => setExercises(prev=>prev.filter((_,idx)=>idx!==i));
  return (
    <div>
      <div style={{fontWeight:700,fontSize:13,color:"#1e3a8a",marginBottom:10,display:"flex",alignItems:"center",justifyContent:"space-between"}}>
        <span style={{display:"flex",alignItems:"center",gap:6}}><Dumbbell size={14} color="#2563eb"/>{t.exerciseList} ({exercises.length})</span>
        <button onClick={()=>setAdding(true)} style={{background:"#eff6ff",border:"1px solid #bfdbfe",borderRadius:8,padding:"5px 12px",fontSize:12,fontWeight:600,color:"#2563eb",cursor:"pointer",display:"flex",alignItems:"center",gap:4}}>
          <Plus size={12}/>{t.addExercise}
        </button>
      </div>
      {exercises.map((ex,i)=>(
        <div key={i} style={{border:"1px solid #dbeafe",borderRadius:10,padding:14,marginBottom:8,background:"#fafcff"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
            <span style={{fontWeight:700,fontSize:13,color:"#1e3a8a",display:"flex",alignItems:"center",gap:6}}>
              <span style={{width:22,height:22,background:"#2563eb",borderRadius:6,display:"inline-flex",alignItems:"center",justifyContent:"center",color:"#fff",fontSize:11,fontWeight:700}}>{i+1}</span>
              {ex.name[lang]}
            </span>
            <button onClick={()=>remove(i)} style={{background:"#fee2e2",border:"none",borderRadius:6,padding:"3px 8px",cursor:"pointer",color:"#ef4444",fontSize:11}}>✕</button>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:8,marginBottom:8}}>
            <Field label={t.sets}><Input type="number" value={ex.sets} onChange={e=>update(i,"sets",Number(e.target.value))}/></Field>
            <Field label={t.repsLabel}><Input value={ex.reps} onChange={e=>update(i,"reps",e.target.value)}/></Field>
            <Field label={t.rest}><Input type="number" value={ex.rest} onChange={e=>update(i,"rest",Number(e.target.value))}/></Field>
          </div>
          <Field label={t.coachInstructions}><Textarea value={ex.desc?.[lang]||""} style={{minHeight:56}} onChange={e=>update(i,"desc",{...ex.desc,[lang]:e.target.value})}/></Field>
          <Field label={t.videoUrl}><Input placeholder="https://youtube.com/watch?v=..." value={ex.videoUrl||""} onChange={e=>update(i,"videoUrl",e.target.value)}/></Field>
          {(ex.videoUrl)&&<div style={{marginTop:6}}><VideoPlayer url={ex.videoUrl}/></div>}
        </div>
      ))}
      {adding&&(
        <div style={{border:"2px dashed #bfdbfe",borderRadius:12,padding:16,background:"#f0f8ff",marginBottom:8}}>
          <div style={{fontWeight:600,fontSize:13,color:"#1e3a8a",marginBottom:10}}>{t.addExercise}</div>
          <Field label={t.exerciseName}><Input placeholder={lang==="he"?"שם התרגיל":"Exercise name"} value={newEx.name} onChange={e=>setNE("name",e.target.value)}/></Field>
          <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:8}}>
            <Field label={t.sets}><Input type="number" value={newEx.sets} onChange={e=>setNE("sets",Number(e.target.value))}/></Field>
            <Field label={t.repsLabel}><Input value={newEx.reps} onChange={e=>setNE("reps",e.target.value)}/></Field>
            <Field label={t.rest}><Input type="number" value={newEx.rest} onChange={e=>setNE("rest",Number(e.target.value))}/></Field>
          </div>
          <Field label={t.coachInstructions}><Textarea placeholder={lang==="he"?"הוראות לתרגיל...":"Instructions for this exercise..."} value={typeof newEx.desc==="string"?newEx.desc:(newEx.desc[lang]||"")} onChange={e=>setNE("desc",{en:e.target.value,he:e.target.value})} style={{minHeight:60}}/></Field>
          <Field label={t.videoUrl}><Input placeholder="https://youtube.com/watch?v=..." value={newEx.videoUrl} onChange={e=>setNE("videoUrl",e.target.value)}/></Field>
          <div style={{display:"flex",gap:8,marginTop:8}}>
            <GreenBtn label={lang==="he"?"הוסף תרגיל":"Add Exercise"} onClick={confirm} icon={<Plus size={14}/>}/>
            <button onClick={()=>{setAdding(false);setNewEx(blank);}} style={{padding:"8px 16px",borderRadius:8,border:"1px solid #e5e7eb",background:"#fff",cursor:"pointer",fontSize:12}}>{t.cancel}</button>
          </div>
        </div>
      )}
    </div>
  );
};

const AddProgramModal = ({onClose,onAdd}) => {
  const {t,lang} = useLang();
  const [form,setForm] = useState({name:"",type:t.types[0],duration:"",desc:""});
  const [exercises,setExercises] = useState([]);
  const set = (k,v) => setForm(f=>({...f,[k]:v}));
  const handleSave = () => {
    if(!form.name.trim()) return;
    const idx = t.types.indexOf(form.type);
    const typeEn = T.en.types[idx] ?? form.type;
    const color = tagColors[form.type]||"#2563eb";
    onAdd({
      id:Date.now(),
      name:{en:form.name,he:form.name},
      tag:{en:typeEn,he:form.type},
      tagColor:color,
      desc:{en:form.desc,he:form.desc},
      duration:{en:form.duration||"Ongoing",he:form.duration||"שוטף"},
      athletes:0,
      exerciseList: exercises,
    });
    onClose();
  };
  return (
    <Modal title={t.addProgramTitle} onClose={onClose} width={580}>
      <Field label={t.programName}><Input placeholder={lang==="he"?"שם התוכנית":"Program name"} value={form.name} onChange={e=>set("name",e.target.value)}/></Field>
      <div style={{marginBottom:14}}>
        <label style={{fontSize:12,fontWeight:600,color:"#374151",marginBottom:6,display:"block"}}>{t.programType}</label>
        <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
          {t.types.map(tp=>{const c=tagColors[tp]||"#2563eb";return(
            <div key={tp} onClick={()=>set("type",tp)}
              style={{padding:"5px 14px",borderRadius:20,cursor:"pointer",border:`2px solid ${form.type===tp?c:"#e5e7eb"}`,background:form.type===tp?`${c}12`:"#fff",fontSize:12,fontWeight:600,color:form.type===tp?c:"#6b7280",transition:"all 0.15s"}}>
              {tp}
            </div>);
          })}
        </div>
      </div>
      <Field label={t.durationLabel}><Input placeholder={lang==="he"?"6 שבועות":"6 weeks"} value={form.duration} onChange={e=>set("duration",e.target.value)}/></Field>
      <Field label={t.description}><Textarea placeholder={lang==="he"?"תאר את מטרות התוכנית...":"Describe the program goals..."} value={form.desc} onChange={e=>set("desc",e.target.value)}/></Field>
      <div style={{borderTop:"1px solid #eff6ff",paddingTop:16,marginTop:4}}>
        <ExerciseBuilder exercises={exercises} setExercises={setExercises} lang={lang} t={t}/>
      </div>
      <div style={{display:"flex",gap:10,marginTop:16,justifyContent:"flex-end"}}>
        <button onClick={onClose} style={{padding:"9px 20px",borderRadius:8,border:"1px solid #e5e7eb",background:"#fff",cursor:"pointer",fontSize:13,fontWeight:500}}>{t.cancel}</button>
        <GreenBtn label={t.add} onClick={handleSave} icon={<Plus size={15}/>}/>
      </div>
    </Modal>
  );
};

// ─── RECORD RESULT MODAL ─────────────────────────────────────────────────────
const RecordResultModal = ({onClose,onAdd,athletes}) => {
  const {t,lang} = useLang();
  const [form,setForm] = useState({athleteId:athletes[0]?.id||"",test:t.testTypes[0],result:"",unit:t.units[0],notes:""});
  const set = (k,v) => setForm(f=>({...f,[k]:v}));
  const handleSave = () => {
    if(!form.result) return;
    onAdd({
      id:Date.now(), date:new Date().toISOString().slice(0,10),
      athleteId:Number(form.athleteId), test:form.test,
      result:`${form.result} ${form.unit}`, raw:Number(form.result),
      unit:form.unit, notes:form.notes, pb:false
    });
    onClose();
  };
  return (
    <Modal title={t.recordResultTitle} onClose={onClose}>
      <Field label={t.selectAthlete}>
        <Select value={form.athleteId} onChange={e=>set("athleteId",e.target.value)}
          options={athletes.map(a=>({value:a.id,label:lang==="he"?a.name:a.nameEn}))}/>
      </Field>
      <Field label={t.testType}><Select options={t.testTypes} value={form.test} onChange={e=>set("test",e.target.value)}/></Field>
      <div style={{display:"grid",gridTemplateColumns:"2fr 1fr",gap:12}}>
        <Field label={t.resultValue}><Input type="number" step="0.01" placeholder="0.00" value={form.result} onChange={e=>set("result",e.target.value)}/></Field>
        <Field label={t.unit}><Select options={t.units} value={form.unit} onChange={e=>set("unit",e.target.value)}/></Field>
      </div>
      <Field label={t.testNotes}><Input placeholder={lang==="he"?"הערות...":"Optional notes..."} value={form.notes} onChange={e=>set("notes",e.target.value)}/></Field>
      <div style={{display:"flex",gap:10,marginTop:8,justifyContent:"flex-end"}}>
        <button onClick={onClose} style={{padding:"9px 20px",borderRadius:8,border:"1px solid #e5e7eb",background:"#fff",cursor:"pointer",fontSize:13,fontWeight:500}}>{t.cancel}</button>
        <GreenBtn label={t.save} onClick={handleSave} icon={<Save size={15}/>}/>
      </div>
    </Modal>
  );
};

// ─── ADD SESSION MODAL ────────────────────────────────────────────────────────
const AddSessionModal = ({onClose,onAdd,athletes,programs,athleteMode=false,athleteName="",initialDate,initialTime}) => {
  const {t,lang} = useLang();
  const [form,setForm] = useState({date:initialDate||new Date().toISOString().split("T")[0],time:initialTime||"09:00",type:t.sessionTypes[0],program:"",athlete:athleteMode?athleteName:""});
  const set = (k,v) => setForm(f=>({...f,[k]:v}));
  const handleSave = () => {
    onAdd({id:Date.now(),...form, ...(athleteMode?{selfAdded:true}:{})});
    onClose();
  };
  return (
    <Modal title={t.addSessionTitle} onClose={onClose}>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
        <Field label={t.sessionDate}><Input type="date" value={form.date} onChange={e=>set("date",e.target.value)}/></Field>
        <Field label={t.sessionTime}><Input type="time" value={form.time} onChange={e=>set("time",e.target.value)}/></Field>
      </div>
      <Field label={t.sessionType}>
        <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
          {t.sessionTypes.map((st,i)=>{
            const cols=["#2563eb","#1d4ed8","#7c3aed","#0ea5e9"];
            const c=cols[i]||"#2563eb";
            return <div key={st} onClick={()=>set("type",st)}
              style={{padding:"6px 14px",borderRadius:20,cursor:"pointer",border:`2px solid ${form.type===st?c:"#e5e7eb"}`,background:form.type===st?`${c}12`:"#fff",fontSize:12,fontWeight:600,color:form.type===st?c:"#6b7280",transition:"all 0.15s"}}>
              {st}
            </div>;
          })}
        </div>
      </Field>
      <Field label={t.sessionProgram}>
        <Select value={form.program} onChange={e=>set("program",e.target.value)}
          options={[{value:"",label:lang==="he"?"ללא תוכנית":"No program"},...programs.map(p=>({value:p.name[lang],label:p.name[lang]}))]}/>
      </Field>
      {!athleteMode&&(
        <Field label={t.sessionAthlete}>
          <Select value={form.athlete} onChange={e=>set("athlete",e.target.value)}
            options={[{value:"",label:lang==="he"?"כל הקבוצה":"All team"},...athletes.map(a=>({value:lang==="he"?a.name:a.nameEn,label:lang==="he"?a.name:a.nameEn}))]}/>
        </Field>
      )}
      <div style={{display:"flex",gap:10,marginTop:8,justifyContent:"flex-end"}}>
        <button onClick={onClose} style={{padding:"9px 20px",borderRadius:8,border:"1px solid #e5e7eb",background:"#fff",cursor:"pointer",fontSize:13,fontWeight:500}}>{t.cancel}</button>
        <GreenBtn label={t.save} onClick={handleSave} icon={<Save size={15}/>}/>
      </div>
    </Modal>
  );
};

// ─── NOTIFICATION BELL ────────────────────────────────────────────────────────
const NotifBell = () => {
  const {t} = useLang();
  const [open,setOpen]=useState(false);
  const [notifs,setNotifs]=useState(notifData);
  const unread=notifs.filter(n=>n.unread).length;
  return (
    <div style={{position:"relative"}}>
      <div onClick={()=>setOpen(!open)} style={{cursor:"pointer",position:"relative",padding:6,borderRadius:8}}>
        <Bell size={20} color="#374151"/>
        {unread>0&&<div style={{position:"absolute",top:2,right:2,width:16,height:16,background:"#2563eb",borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:9,color:"#fff",fontWeight:700}}>{unread}</div>}
      </div>
      {open&&(
        <div style={{position:"absolute",top:40,right:0,width:320,background:"#fff",borderRadius:12,boxShadow:"0 8px 32px rgba(0,0,0,0.15)",border:"1px solid #f0f0f0",zIndex:100,overflow:"hidden"}}>
          <div style={{padding:"14px 16px",borderBottom:"1px solid #f0f0f0",display:"flex",justifyContent:"space-between"}}>
            <span style={{fontWeight:700,fontSize:14}}>{t.notifications}</span>
            <span onClick={()=>setNotifs(n=>n.map(x=>({...x,unread:false})))} style={{fontSize:12,color:"#2563eb",cursor:"pointer",fontWeight:600}}>{t.markAllRead}</span>
          </div>
          {notifs.map(n=>(
            <div key={n.id} style={{padding:"12px 16px",borderLeft:n.unread?"3px solid #2563eb":"3px solid transparent",background:n.unread?"#eff6ff":"#fff",borderBottom:"1px solid #f0f5ff",display:"flex",gap:10}}>
              <span style={{fontSize:16}}>{n.icon}</span>
              <div>
                <div style={{fontSize:13,color:"#1f2937",lineHeight:1.4}}>{t[n.textKey]}</div>
                <div style={{fontSize:11,color:"#9ca3af",marginTop:2}}>{n.time}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// ─── PAGE HEADER ─────────────────────────────────────────────────────────────
const PageHeader = ({title,subtitle,action,isCoach=true}) => {
  const isMobile = useIsMobile();
  return (
    <div style={{marginBottom:isMobile?16:28}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",flexWrap:"wrap",gap:10}}>
        <div style={{flex:1,minWidth:0}}>
          <h1 style={{fontSize:isMobile?19:24,fontWeight:800,color:"#1e3a8a",margin:0,letterSpacing:0.3,lineHeight:1.2}}>{title}</h1>
          {!isMobile && <p style={{color:"#60a5fa",fontSize:14,margin:"4px 0 0",fontWeight:500}}>{subtitle}</p>}
        </div>
        <div style={{display:"flex",alignItems:"center",gap:8,flexShrink:0}}>
          {isCoach&&!isMobile&&<NotifBell/>}
          {action}
        </div>
      </div>
    </div>
  );
};

// ─── SIDEBARS ─────────────────────────────────────────────────────────────────
// Desktop: fixed left rail (200px). Mobile: fixed bottom tab bar.
const CoachSidebar = ({page,setPage}) => {
  const {t} = useLang();
  const isMobile = useIsMobile();
  const items = [
    {id:"dashboard", icon:Home,      label:t.dashboard},
    {id:"athletes",  icon:Users,     label:t.athletes },
    {id:"programs",  icon:Dumbbell,  label:t.programs },
    {id:"calendar",  icon:Calendar,  label:t.calendar },
    {id:"testing",   icon:BarChart2, label:t.testing  },
    {id:"payments",  icon:CreditCard,label:t.payments },
  ];

  // ── Mobile: bottom tab bar ──────────────────────────────────────────────
  if (isMobile) return (
    <div style={{position:"fixed",bottom:0,left:0,right:0,zIndex:200,background:"linear-gradient(180deg,#060f1e,#0a1a35)",borderTop:"1px solid #1e3a6e",display:"flex",justifyContent:"space-around",alignItems:"center",height:60,paddingBottom:"env(safe-area-inset-bottom)"}}>
      {items.map(({id,icon:Icon,label})=>{
        const active=page===id;
        return (
          <div key={id} onClick={()=>setPage(id)}
            style={{display:"flex",flexDirection:"column",alignItems:"center",gap:2,padding:"8px 4px",cursor:"pointer",flex:1,minWidth:0}}>
            <Icon size={20} color={active?"#60a5fa":"#4b7bc4"}/>
            <span style={{fontSize:9,color:active?"#93c5fd":"#4b7bc4",fontWeight:active?700:400,textAlign:"center",letterSpacing:0.3,lineHeight:1.2,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",maxWidth:"100%"}}>
              {label}
            </span>
            {active && <div style={{width:4,height:4,borderRadius:"50%",background:"#2563eb",marginTop:1}}/>}
          </div>
        );
      })}
    </div>
  );

  // ── Desktop: left rail ──────────────────────────────────────────────────
  return (
    <div style={{width:200,background:"linear-gradient(180deg,#060f1e 0%,#0a1a35 100%)",display:"flex",flexDirection:"column",height:"100vh",position:"fixed",left:0,top:0,zIndex:10,borderRight:"1px solid #1e3a6e"}}>
      <div style={{padding:"20px 16px 14px",borderBottom:"1px solid #1e3a6e"}}>
        <div style={{display:"flex",alignItems:"center",gap:10}}>
          <AppLogoSVG size={36}/>
          <div>
            <div style={{color:"#fff",fontWeight:800,fontSize:14,letterSpacing:0.5}}>{t.appName}</div>
            <div style={{color:"#93c5fd",fontSize:10,fontWeight:500}}>{t.coachPortal}</div>
          </div>
        </div>
      </div>
      <div style={{padding:"14px 8px",flex:1}}>
        <div style={{color:"#4b7bc4",fontSize:10,padding:"4px 8px 10px",letterSpacing:1.5,fontWeight:700}}>{t.manage}</div>
        {items.map(({id,icon:Icon,label})=>{
          const active=page===id;
          return (
            <div key={id} onClick={()=>setPage(id)}
              style={{display:"flex",alignItems:"center",gap:10,padding:"9px 12px",borderRadius:10,cursor:"pointer",marginBottom:3,background:active?"#2563eb22":"transparent",borderLeft:active?"3px solid #2563eb":"3px solid transparent",boxShadow:active?"0 0 16px #2563eb18":"none",transition:"all 0.15s"}}
              onMouseEnter={e=>{if(!active)e.currentTarget.style.background="#ffffff0a";}}
              onMouseLeave={e=>{if(!active)e.currentTarget.style.background="transparent";}}>
              <Icon size={16} color={active?"#60a5fa":"#4b7bc4"}/>
              <span style={{color:active?"#93c5fd":"#4b7bc4",fontSize:13,fontWeight:active?700:400}}>{label}</span>
            </div>
          );
        })}
      </div>
      <div style={{padding:"12px 8px",borderTop:"1px solid #1e3a6e"}}>
        <div style={{display:"flex",alignItems:"center",gap:10,padding:"9px 12px",borderRadius:10,cursor:"pointer"}}
          onMouseEnter={e=>e.currentTarget.style.background="#ffffff0a"}
          onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
          <Settings size={16} color="#4b7bc4"/>
          <span style={{color:"#4b7bc4",fontSize:13}}>{t.settings}</span>
        </div>
      </div>
    </div>
  );
};

const AthleteSidebar = ({page,setPage}) => {
  const {t} = useLang();
  const isMobile = useIsMobile();
  const items=[
    {id:"my-programs",icon:Dumbbell,    label:t.myPrograms},
    {id:"my-calendar",icon:Calendar,    label:t.myCalendar},
    {id:"log-workout",icon:ClipboardList,label:t.logWorkout},
    {id:"my-profile", icon:User,        label:t.myProfile },
  ];

  // ── Mobile: bottom tab bar ──────────────────────────────────────────────
  if (isMobile) return (
    <div style={{position:"fixed",bottom:0,left:0,right:0,zIndex:200,background:"linear-gradient(180deg,#060f1e,#0a1a35)",borderTop:"1px solid #1e3a6e",display:"flex",justifyContent:"space-around",alignItems:"center",height:60,paddingBottom:"env(safe-area-inset-bottom)"}}>
      {items.map(({id,icon:Icon,label})=>{
        const active=page===id;
        return (
          <div key={id} onClick={()=>setPage(id)}
            style={{display:"flex",flexDirection:"column",alignItems:"center",gap:2,padding:"8px 4px",cursor:"pointer",flex:1,minWidth:0}}>
            <Icon size={20} color={active?"#60a5fa":"#4b7bc4"}/>
            <span style={{fontSize:9,color:active?"#93c5fd":"#4b7bc4",fontWeight:active?700:400,textAlign:"center",letterSpacing:0.3,lineHeight:1.2,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",maxWidth:"100%"}}>
              {label}
            </span>
            {active && <div style={{width:4,height:4,borderRadius:"50%",background:"#2563eb",marginTop:1}}/>}
          </div>
        );
      })}
    </div>
  );

  // ── Desktop: left rail ──────────────────────────────────────────────────
  return (
    <div style={{width:200,background:"linear-gradient(180deg,#060f1e 0%,#0a1a35 100%)",display:"flex",flexDirection:"column",height:"100vh",position:"fixed",left:0,top:0,zIndex:10,borderRight:"1px solid #1e3a6e"}}>
      <div style={{padding:"20px 16px 14px",borderBottom:"1px solid #1e3a6e"}}>
        <div style={{display:"flex",alignItems:"center",gap:10}}>
          <AppLogoSVG size={36}/>
          <div>
            <div style={{color:"#fff",fontWeight:800,fontSize:14,letterSpacing:0.5}}>{t.appName}</div>
            <div style={{color:"#93c5fd",fontSize:10,fontWeight:500}}>{t.athletePortal}</div>
          </div>
        </div>
      </div>
      <div style={{padding:"14px 8px",flex:1}}>
        <div style={{color:"#4b7bc4",fontSize:10,padding:"4px 8px 10px",letterSpacing:1.5,fontWeight:700}}>{t.training}</div>
        {items.map(({id,icon:Icon,label})=>{
          const active=page===id;
          return (
            <div key={id} onClick={()=>setPage(id)}
              style={{display:"flex",alignItems:"center",gap:10,padding:"9px 12px",borderRadius:10,cursor:"pointer",marginBottom:3,background:active?"#2563eb22":"transparent",borderLeft:active?"3px solid #2563eb":"3px solid transparent",boxShadow:active?"0 0 16px #2563eb18":"none",transition:"all 0.15s"}}
              onMouseEnter={e=>{if(!active)e.currentTarget.style.background="#ffffff0a";}}
              onMouseLeave={e=>{if(!active)e.currentTarget.style.background="transparent";}}>
              <Icon size={16} color={active?"#60a5fa":"#4b7bc4"}/>
              <span style={{color:active?"#93c5fd":"#4b7bc4",fontSize:13,fontWeight:active?700:400}}>{label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ─── ATHLETE DETAIL MODAL ────────────────────────────────────────────────────
// ─── ASSIGN SESSION MODAL ────────────────────────────────────────────────────
const AssignSessionModal = ({onClose, onAdd, athlete, programs, t, lang}) => {
  const [selProg, setSelProg] = useState(programs[0]?.id ?? "");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [time, setTime] = useState("09:00");
  const [selEx, setSelEx] = useState({});

  const program = programs.find(p=>p.id===Number(selProg));

  useEffect(()=>{
    if(program){
      const init={};
      (program.exerciseList||[]).forEach(ex=>{init[ex.id]={included:true,sets:ex.sets,reps:ex.reps};});
      setSelEx(init);
    }
  },[selProg]);

  const toggleEx=(id,field,val)=>setSelEx(prev=>({...prev,[id]:{...(prev[id]||{}), [field]:val}}));

  const handleSubmit=()=>{
    if(!program) return;
    const chosen=(program.exerciseList||[]).filter(ex=>selEx[ex.id]?.included!==false);
    onAdd({
      id:Date.now(), date, time, type:"Training",
      program:program.name[lang]||program.name.en,
      athlete:athlete.nameEn,
      exercises:chosen.map(ex=>({...ex,sets:selEx[ex.id]?.sets??ex.sets,reps:selEx[ex.id]?.reps??ex.reps}))
    });
    onClose();
  };

  return (
    <div style={{position:"fixed",inset:0,zIndex:300,display:"flex",alignItems:"center",justifyContent:"center",background:"rgba(0,0,0,0.55)"}}>
      <div style={{background:"#fff",borderRadius:18,padding:28,width:520,maxHeight:"85vh",overflowY:"auto",boxShadow:"0 24px 64px rgba(0,0,0,0.22)"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20}}>
          <div>
            <h2 style={{margin:0,fontSize:18,fontWeight:700,color:"#1e3a8a"}}>{t.assignSession}</h2>
            <div style={{fontSize:12,color:"#6b7280",marginTop:2}}>👤 {lang==="he"?athlete.name:athlete.nameEn}</div>
          </div>
          <button onClick={onClose} style={{background:"#f3f4f6",border:"none",borderRadius:8,padding:8,cursor:"pointer"}}><X size={18}/></button>
        </div>
        {/* Date & Time */}
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:16}}>
          <div>
            <label style={{fontSize:12,fontWeight:600,color:"#374151",display:"block",marginBottom:5}}>{t.sessionDate}</label>
            <input type="date" value={date} onChange={e=>setDate(e.target.value)} style={{width:"100%",padding:"9px 12px",borderRadius:9,border:"1px solid #e5e7eb",fontSize:13,outline:"none",boxSizing:"border-box"}}/>
          </div>
          <div>
            <label style={{fontSize:12,fontWeight:600,color:"#374151",display:"block",marginBottom:5}}>{t.sessionTime}</label>
            <input type="time" value={time} onChange={e=>setTime(e.target.value)} style={{width:"100%",padding:"9px 12px",borderRadius:9,border:"1px solid #e5e7eb",fontSize:13,outline:"none",boxSizing:"border-box"}}/>
          </div>
        </div>
        {/* Program selector */}
        <div style={{marginBottom:18}}>
          <label style={{fontSize:12,fontWeight:600,color:"#374151",display:"block",marginBottom:5}}>{t.programToAssign}</label>
          <select value={selProg} onChange={e=>setSelProg(e.target.value)}
            style={{width:"100%",padding:"9px 12px",borderRadius:9,border:"1px solid #e5e7eb",fontSize:13,outline:"none",background:"#fff"}}>
            {programs.map(p=><option key={p.id} value={p.id}>{p.name[lang]||p.name.en}</option>)}
          </select>
        </div>
        {/* Exercise selector */}
        {program&&(
          <div style={{marginBottom:20}}>
            <div style={{fontWeight:700,fontSize:13,color:"#1e3a8a",marginBottom:10,display:"flex",alignItems:"center",gap:6}}>
              <Dumbbell size={14} color="#2563eb"/>{t.selectExercises}
            </div>
            {(program.exerciseList||[]).length===0
              ?<div style={{color:"#9ca3af",fontSize:12,padding:"14px",background:"#f9fafb",borderRadius:10,textAlign:"center"}}>{t.noExercises}</div>
              :(program.exerciseList||[]).map(ex=>{
                const s=selEx[ex.id]||{included:true,sets:ex.sets,reps:ex.reps};
                return (
                  <div key={ex.id} style={{border:`1.5px solid ${s.included?"#bfdbfe":"#e5e7eb"}`,borderRadius:12,padding:"11px 14px",marginBottom:8,background:s.included?"#f8fbff":"#fafafa",transition:"all 0.15s"}}>
                    <div style={{display:"flex",alignItems:"center",gap:10}}>
                      <input type="checkbox" checked={!!s.included} onChange={e=>toggleEx(ex.id,"included",e.target.checked)}
                        style={{width:16,height:16,accentColor:"#2563eb",cursor:"pointer",flexShrink:0}}/>
                      <span style={{fontWeight:600,fontSize:13,flex:1,color:s.included?"#1e3a8a":"#9ca3af"}}>
                        {typeof ex.name==="object"?(ex.name[lang]||ex.name.en):ex.name}
                      </span>
                      {!s.included&&<span style={{fontSize:10,color:"#d1d5db",fontStyle:"italic"}}>excluded</span>}
                    </div>
                    {s.included&&(
                      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginTop:10,paddingLeft:26}}>
                        <div>
                          <label style={{fontSize:10,fontWeight:600,color:"#6b7280",display:"block",marginBottom:3}}>{t.customSets}</label>
                          <input type="number" min={1} max={20} value={s.sets}
                            onChange={e=>toggleEx(ex.id,"sets",Number(e.target.value))}
                            style={{width:"100%",padding:"6px 8px",borderRadius:7,border:"1px solid #dbeafe",fontSize:12,outline:"none",boxSizing:"border-box"}}/>
                        </div>
                        <div>
                          <label style={{fontSize:10,fontWeight:600,color:"#6b7280",display:"block",marginBottom:3}}>{t.customReps}</label>
                          <input value={s.reps}
                            onChange={e=>toggleEx(ex.id,"reps",e.target.value)}
                            style={{width:"100%",padding:"6px 8px",borderRadius:7,border:"1px solid #dbeafe",fontSize:12,outline:"none",boxSizing:"border-box"}}/>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })
            }
          </div>
        )}
        <div style={{display:"flex",justifyContent:"flex-end",gap:10,borderTop:"1px solid #f0f0f0",paddingTop:16}}>
          <button onClick={onClose} style={{padding:"9px 20px",borderRadius:9,border:"1px solid #e5e7eb",background:"#fff",cursor:"pointer",fontSize:13,fontWeight:600,color:"#6b7280"}}>{t.cancel}</button>
          <button onClick={handleSubmit} style={{padding:"9px 22px",borderRadius:9,border:"none",background:"linear-gradient(135deg,#2563eb,#1d4ed8)",color:"#fff",fontSize:13,fontWeight:700,cursor:"pointer",boxShadow:"0 4px 12px #2563eb40"}}>{t.assignSession}</button>
        </div>
      </div>
    </div>
  );
};

const AthleteDetailModal = ({athlete:a,onClose,tests,sessions=[],programs=[],onAddSession}) => {
  const {t,lang} = useLang();
  const [tab,setTab]=useState("overview");
  const [addingSession,setAddingSession]=useState(false);
  const today=new Date();
  const [calViewM,setCalViewM]=useState(today.getMonth());
  const [calViewY,setCalViewY]=useState(today.getFullYear());
  const [calSelDay,setCalSelDay]=useState(today.getDate());
  if(!a) return null;
  const radarData=[
    {subject:lang==="he"?"מהירות":"Speed",    value:80},
    {subject:lang==="he"?"כוח":"Strength",    value:75},
    {subject:lang==="he"?"סיבולת":"Endurance",value:85},
    {subject:lang==="he"?"זריזות":"Agility",  value:78},
    {subject:lang==="he"?"התאוששות":"Recovery",value:88},
  ];
  const myTests=tests.filter(r=>r.athleteId===a.id);
  const athleteName = lang==="he"?a.name:a.nameEn;
  const mySessions = sessions.filter(s=>s.athlete===a.nameEn||s.athlete===a.name||s.athlete==="").slice(0,8);
  const tabs=[{id:"overview",label:t.overview},{id:"programs",label:t.programs},{id:"history",label:t.history},{id:"tests",label:t.tests},{id:"calendar",label:t.athleteSchedule}];
  return (
    <div style={{position:"fixed",inset:0,zIndex:200,display:"flex"}}>
      <div onClick={onClose} style={{flex:1,background:"rgba(0,0,0,0.5)",backdropFilter:"blur(2px)"}}/>
      <div style={{width:560,background:"#fff",height:"100%",overflowY:"auto",boxShadow:"-8px 0 32px rgba(0,0,0,0.2)",animation:"slideIn 0.25s ease"}}>
        <style>{`@keyframes slideIn{from{transform:translateX(100%)}to{transform:translateX(0)}}`}</style>
        <div style={{padding:28}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:24}}>
            <div style={{display:"flex",gap:14,alignItems:"center"}}>
              <Avatar a={a} size={56}/>
              <div>
                <div style={{fontWeight:700,fontSize:20}}>{lang==="he"?a.name:a.nameEn}</div>
                <div style={{color:"#6b7280",fontSize:13}}>{lang==="he"?a.position:a.positionEn} · {a.age}y</div>
                <div style={{marginTop:6}}><StatusBadge status={a.status}/></div>
              </div>
            </div>
            <button onClick={onClose} style={{background:"#f3f4f6",border:"none",borderRadius:8,cursor:"pointer",padding:8}}><X size={18}/></button>
          </div>
          <div style={{display:"flex",gap:4,marginBottom:24,borderBottom:"1px solid #f0f0f0"}}>
            {tabs.map(({id,label})=>(
              <button key={id} onClick={()=>setTab(id)}
                style={{padding:"8px 14px",border:"none",background:"transparent",cursor:"pointer",fontWeight:tab===id?600:400,color:tab===id?"#2563eb":"#6b7280",borderBottom:tab===id?"2px solid #2563eb":"2px solid transparent",fontSize:13,transition:"all 0.15s"}}>
                {label}
              </button>
            ))}
          </div>
          {tab==="overview"&&(
            <div>
              <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:12,marginBottom:20}}>
                {[[t.completionRate,`${a.completion}%`],[t.programs,a.programs],[lang==="he"?"מפגשים/חודש":"Sessions/mo","18"]].map(([l,v])=>(
                  <div key={l} style={{background:"#f9fafb",borderRadius:12,padding:14,textAlign:"center"}}>
                    <div style={{fontSize:22,fontWeight:700}}>{v}</div>
                    <div style={{fontSize:11,color:"#9ca3af"}}>{l}</div>
                  </div>
                ))}
              </div>
              <div style={{background:"#f9fafb",borderRadius:12,padding:16,marginBottom:20}}>
                <div style={{fontWeight:600,fontSize:13,marginBottom:8}}>{t.coachNotes}</div>
                <p style={{fontSize:13,color:"#374151",margin:0,lineHeight:1.6}}>{a.notes||"—"}</p>
              </div>
              <div style={{fontWeight:600,fontSize:13,marginBottom:8}}>{t.perfAttributes}</div>
              <ResponsiveContainer width="100%" height={200}>
                <RadarChart data={radarData}>
                  <PolarGrid/><PolarAngleAxis dataKey="subject" tick={{fontSize:11}}/>
                  <PolarRadiusAxis angle={30} domain={[0,100]} tick={false}/>
                  <Radar dataKey="value" stroke="#2563eb" fill="#2563eb" fillOpacity={0.2}/>
                </RadarChart>
              </ResponsiveContainer>
            </div>
          )}
          {tab==="history"&&(
            <div>
              <div style={{fontWeight:600,fontSize:13,marginBottom:12}}>{t.fatigueTrend}</div>
              <ResponsiveContainer width="100%" height={120}>
                <LineChart data={workoutLog}>
                  <XAxis dataKey={lang==="he"?"date":"dateEn"} tick={{fontSize:10}}/>
                  <YAxis domain={[0,10]} tick={{fontSize:10}}/><Tooltip/>
                  <Line type="monotone" dataKey="fatigue" stroke="#ef4444" strokeWidth={2} dot={{r:3}}/>
                </LineChart>
              </ResponsiveContainer>
              {workoutLog.map((w,i)=>(
                <div key={i} style={{display:"flex",justifyContent:"space-between",padding:"10px 0",borderBottom:"1px solid #f3f4f6",fontSize:13}}>
                  <span style={{fontWeight:500}}>{lang==="he"?w.program:w.programEn}</span>
                  <span style={{color:"#9ca3af"}}>{lang==="he"?w.date:w.dateEn}</span>
                  <span style={{color:"#6b7280"}}>😮‍💨 {w.fatigue}/10 💪 {w.difficulty}/10</span>
                </div>
              ))}
            </div>
          )}
          {tab==="tests"&&(
            <div>
              {myTests.length===0
                ?<div style={{textAlign:"center",padding:40,color:"#9ca3af"}}>{t.noTests}</div>
                :myTests.map((r,i)=>(
                  <div key={i} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"12px 0",borderBottom:"1px solid #f3f4f6"}}>
                    <div>
                      <div style={{fontWeight:600,fontSize:13}}>{r.test}</div>
                      <div style={{fontSize:11,color:"#9ca3af"}}>{r.date}</div>
                    </div>
                    <div style={{display:"flex",alignItems:"center",gap:8}}>
                      <span style={{fontWeight:700,fontSize:15}}>{r.result}</span>
                      {r.pb&&<span style={{background:"#fef3c7",color:"#d97706",fontSize:10,padding:"2px 5px",borderRadius:4,fontWeight:700}}>PB</span>}
                    </div>
                  </div>
                ))
              }
            </div>
          )}
          {tab==="calendar"&&(
            <div>
              {/* Load history chart */}
              <div style={{marginBottom:20}}>
                <div style={{fontWeight:700,fontSize:13,color:"#1e3a8a",marginBottom:10,display:"flex",alignItems:"center",gap:6}}><Activity size={14} color="#2563eb"/>{t.loadHistory}</div>
                <ResponsiveContainer width="100%" height={130}>
                  <LineChart data={workoutLog}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f5ff"/>
                    <XAxis dataKey={lang==="he"?"date":"dateEn"} tick={{fontSize:10}}/>
                    <YAxis domain={[0,10]} tick={{fontSize:10}}/>
                    <Tooltip/>
                    <Line type="monotone" dataKey="fatigue" stroke="#ef4444" strokeWidth={2} dot={{r:3}} name={t.fatigue}/>
                    <Line type="monotone" dataKey="difficulty" stroke="#7c3aed" strokeWidth={2} strokeDasharray="4 2" dot={{r:3}} name={t.difficulty}/>
                  </LineChart>
                </ResponsiveContainer>
                <div style={{display:"flex",gap:14,marginTop:6,fontSize:11,color:"#6b7280"}}>
                  <span style={{display:"flex",alignItems:"center",gap:4}}><div style={{width:10,height:3,background:"#ef4444",borderRadius:2}}/>{t.fatigue}</span>
                  <span style={{display:"flex",alignItems:"center",gap:4}}><div style={{width:10,height:3,background:"#7c3aed",borderRadius:2}}/>{t.difficulty}</span>
                </div>
              </div>

              {/* Interactive MiniCalendar */}
              <div style={{background:"#f8fbff",border:"1px solid #e8f0fe",borderRadius:14,padding:16,marginBottom:16}}>
                <MiniCalendar
                  viewM={calViewM} viewY={calViewY} selectedDay={calSelDay}
                  onSelectDay={setCalSelDay} sessions={sessions} t={t} lang={lang}
                  onPrev={()=>{if(calViewM===0){setCalViewM(11);setCalViewY(y=>y-1);}else setCalViewM(m=>m-1);setCalSelDay(1);}}
                  onNext={()=>{if(calViewM===11){setCalViewM(0);setCalViewY(y=>y+1);}else setCalViewM(m=>m+1);setCalSelDay(1);}}
                />
              </div>

              {/* Selected day sessions */}
              {(()=>{
                const pad=n=>String(n).padStart(2,"0");
                const selDate=`${calViewY}-${pad(calViewM+1)}-${pad(calSelDay)}`;
                const daySess=sessions.filter(s=>s.date===selDate&&(s.athlete===a.nameEn||s.athlete===a.name||!s.athlete));
                const typeColor={Training:"#2563eb",Game:"#ef4444",Practice:"#8b5cf6",Recovery:"#f59e0b",אימון:"#2563eb",משחק:"#ef4444","אימון קבוצתי":"#8b5cf6",התאוששות:"#f59e0b"};
                return (
                  <div>
                    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
                      <div style={{fontWeight:700,fontSize:13,color:"#1e3a8a",display:"flex",alignItems:"center",gap:6}}>
                        <Calendar size={14} color="#2563eb"/>
                        {calSelDay} {t.months[calViewM]} {calViewY}
                      </div>
                      <button onClick={()=>setAddingSession(true)}
                        style={{background:"linear-gradient(135deg,#2563eb,#1d4ed8)",border:"none",borderRadius:8,padding:"6px 14px",fontSize:11,fontWeight:700,color:"#fff",cursor:"pointer",display:"flex",alignItems:"center",gap:5,boxShadow:"0 3px 10px #2563eb40"}}>
                        <Plus size={12}/>{t.assignSession}
                      </button>
                    </div>
                    {daySess.length===0
                      ?<div style={{textAlign:"center",padding:"18px",background:"#f8fbff",borderRadius:10,color:"#93c5fd",fontSize:12,border:"1px dashed #bfdbfe"}}>{t.noSessionsAthlete}</div>
                      :daySess.map((s,i)=>{
                        const c=typeColor[s.type]||"#2563eb";
                        return (
                          <div key={s.id||i} style={{background:`${c}0f`,border:`1px solid ${c}30`,borderLeft:`3px solid ${c}`,borderRadius:10,padding:"10px 14px",marginBottom:8}}>
                            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:4}}>
                              <TagBadge label={s.type} color={c}/>
                              <span style={{fontSize:11,color:"#9ca3af"}}>{s.time}</span>
                            </div>
                            <div style={{fontWeight:600,fontSize:13,color:"#1e3a8a"}}>{s.program||s.type}</div>
                            {s.exercises&&s.exercises.length>0&&(
                              <div style={{fontSize:11,color:"#6b7280",marginTop:3}}>
                                📋 {s.exercises.length} {lang==="he"?"תרגילים":"exercises"}:&nbsp;
                                {s.exercises.slice(0,3).map(ex=>typeof ex.name==="object"?(ex.name[lang]||ex.name.en):ex.name).join(" · ")}
                                {s.exercises.length>3&&" ..."}
                              </div>
                            )}
                          </div>
                        );
                      })
                    }
                  </div>
                );
              })()}
              {addingSession&&<AssignSessionModal onClose={()=>setAddingSession(false)} onAdd={(s)=>{if(onAddSession)onAddSession(s);setAddingSession(false);}} athlete={a} programs={programs} t={t} lang={lang}/>}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ─── DASHBOARD ───────────────────────────────────────────────────────────────
const Dashboard = ({athletes,programs,onOpenAthleteModal,onOpenProgramModal}) => {
  const {t,lang} = useLang();
  const isMobile = useIsMobile();
  const sessData = athletes.slice(0,6).map(a=>({name:lang==="he"?a.name.split(" ")[0]:a.nameEn.split(" ")[0],sessions:Math.floor(Math.random()*14)+4}));
  return (
    <div>
      <PageHeader title={t.dashboard} subtitle={t.dashWelcome}/>
      {/* Stats grid: 2 columns on mobile, 4 on desktop */}
      <div style={{display:"grid",gridTemplateColumns:isMobile?"repeat(2,1fr)":"repeat(4,1fr)",gap:isMobile?10:16,marginBottom:isMobile?16:24}}>
        {[
          {label:t.athletesLabel,value:athletes.length,sub:t.thisMonth,icon:Users,color:"#2563eb"},
          {label:t.activePrograms,value:programs.length,sub:`${programs.length} ${t.updatedRecently}`,icon:Dumbbell,color:"#1d4ed8"},
          {label:t.thisWeek,value:"24",sub:t.sessionsScheduled,icon:Calendar,color:"#7c3aed"},
          {label:t.completionRate,value:"87%",sub:`+5% ${t.vsLastWeek}`,icon:TrendingUp,color:"#0ea5e9"},
        ].map(({label,value,sub,icon:Icon,color})=>(
          <Card key={label} style={{padding:isMobile?14:20}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
              <div>
                <div style={{color:"#6b7280",fontSize:isMobile?11:13,marginBottom:4}}>{label}</div>
                <div style={{fontSize:isMobile?22:28,fontWeight:700,color:"#111827"}}>{value}</div>
                {!isMobile&&<div style={{fontSize:12,color:"#9ca3af",marginTop:4}}>{sub}</div>}
              </div>
              <div style={{width:isMobile?32:40,height:isMobile?32:40,background:`${color}18`,borderRadius:10,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                <Icon size={isMobile?16:20} color={color}/>
              </div>
            </div>
          </Card>
        ))}
      </div>
      {/* Charts: 1 col on mobile, 3 on desktop */}
      <div style={{display:"grid",gridTemplateColumns:isMobile?"1fr":"repeat(3,1fr)",gap:isMobile?10:16,marginBottom:isMobile?16:24}}>
        <Card style={{padding:20}}>
          <div style={{fontWeight:600,fontSize:13,marginBottom:4}}>{t.completionWeeks}</div>
          <ResponsiveContainer width="100%" height={160}>
            <LineChart data={weeklyCompletion}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0"/>
              <XAxis dataKey="week" tick={{fontSize:10}}/><YAxis domain={[60,100]} tick={{fontSize:10}}/>
              <Tooltip/><Line type="monotone" dataKey="rate" stroke="#2563eb" strokeWidth={2.5} dot={{r:3,fill:"#2563eb"}}/>
            </LineChart>
          </ResponsiveContainer>
        </Card>
        <Card style={{padding:20}}>
          <div style={{fontWeight:600,fontSize:13,marginBottom:16}}>{t.sessionsPerAthlete}</div>
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={sessData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false}/>
              <XAxis dataKey="name" tick={{fontSize:10}}/><YAxis tick={{fontSize:10}}/>
              <Tooltip/><Bar dataKey="sessions" fill="#2563eb" radius={[4,4,0,0]}/>
            </BarChart>
          </ResponsiveContainer>
        </Card>
        <Card style={{padding:20}}>
          <div style={{fontWeight:600,fontSize:13,marginBottom:16}}>{t.programDist}</div>
          {[
            {label:lang==="he"?"כוח":"Strength",value:35,color:"#2563eb"},
            {label:lang==="he"?"מהירות":"Speed",value:25,color:"#7c3aed"},
            {label:lang==="he"?"התאוששות":"Recovery",value:40,color:"#0ea5e9"},
          ].map(({label,value,color})=>(
            <div key={label} style={{marginBottom:12}}>
              <div style={{display:"flex",justifyContent:"space-between",fontSize:12,marginBottom:4}}>
                <span>{label}</span><span style={{color,fontWeight:600}}>{value}%</span>
              </div>
              <ProgressBar value={value} color={color}/>
            </div>
          ))}
        </Card>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
        <Card style={{padding:20}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}>
            <div style={{fontWeight:600,fontSize:14}}>{t.recentAthletes}</div>
            <button onClick={onOpenAthleteModal} style={{background:"#eff6ff",border:"none",borderRadius:8,color:"#2563eb",fontWeight:600,fontSize:12,cursor:"pointer",padding:"5px 12px",display:"flex",alignItems:"center",gap:4}}><Plus size={12}/>{t.addAthlete}</button>
          </div>
          {athletes.slice(0,5).map((a,i)=>(
            <div key={a.id} style={{display:"flex",alignItems:"center",gap:12,padding:"10px 0",borderBottom:i<4?"1px solid #f9fafb":"none"}}>
              <Avatar a={a} size={36}/>
              <div style={{flex:1}}>
                <div style={{fontWeight:600,fontSize:13}}>{lang==="he"?a.name:a.nameEn}</div>
                <div style={{fontSize:12,color:"#9ca3af"}}>{lang==="he"?a.position:a.positionEn}</div>
              </div>
              <div style={{width:8,height:8,borderRadius:"50%",background:statusColors[a.status]||"#2563eb"}}/>
            </div>
          ))}
        </Card>
        <Card style={{padding:20}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}>
            <div style={{fontWeight:600,fontSize:14}}>{t.programs}</div>
            <button onClick={onOpenProgramModal} style={{background:"#eff6ff",border:"none",borderRadius:8,color:"#2563eb",fontWeight:600,fontSize:12,cursor:"pointer",padding:"5px 12px",display:"flex",alignItems:"center",gap:4}}><Plus size={12}/>{t.newProgram}</button>
          </div>
          {programs.slice(0,4).map((p,i)=>(
            <div key={p.id} style={{display:"flex",alignItems:"center",gap:12,padding:"10px 0",borderBottom:i<3?"1px solid #f9fafb":"none"}}>
              <div style={{width:8,height:8,borderRadius:"50%",background:p.tagColor,flexShrink:0}}/>
              <div style={{flex:1}}>
                <div style={{fontWeight:600,fontSize:13}}>{safeField(p.name,lang)}</div>
                <div style={{fontSize:12,color:"#9ca3af"}}>{(p.exerciseList||[]).length} {t.exercises} · {safeField(p.duration,lang)}</div>
              </div>
              <TagBadge label={safeField(p.tag,lang)} color={p.tagColor||"#2563eb"}/>
            </div>
          ))}
        </Card>
      </div>

      {/* ─── ACTIVITY FEED ─── */}
      {(() => {
        const feedItems = [
          {type:"complete",icon:"✅",bg:"#f0fdf4",border:"#86efac",dot:"#22c55e",
           en:{msg:"Carlos Mendez completed Pre-Season Strength",sub:"Fatigue: 6/10 · Difficulty: 7/10"}, he:{msg:"קרלוס מנדז השלים כוח טרום עונה",sub:"עייפות: 6/10 · קושי: 7/10"},min:5},
          {type:"fatigue",icon:"😮‍💨",bg:"#fef3c7",border:"#fde68a",dot:"#f59e0b",
           en:{msg:"Lucas Rivera reported high fatigue",sub:"Fatigue 8/10 — may need extra recovery time"},he:{msg:"לוקאס ריברה דיווח על עייפות גבוהה",sub:"עייפות 8/10 — ייתכן שיזדקק לזמן התאוששות נוסף"},min:12},
          {type:"missed",icon:"⚠️",bg:"#fef2f2",border:"#fecaca",dot:"#ef4444",
           en:{msg:"Andre Silva missed today's session",sub:"Scheduled: Recovery Training · 09:00"}, he:{msg:"אנדרה סילבה החמיץ את מפגש היום",sub:"מתוכנן: אימון התאוששות · 09:00"},min:45},
          {type:"test",icon:"📊",bg:"#eff6ff",border:"#bfdbfe",dot:"#2563eb",
           en:{msg:"New test result: Diego Rojas",sub:"Vertical Jump: 68 cm — Personal Best 🏆"}, he:{msg:"תוצאת מבחן חדשה: דייגו רוחאס",sub:"קפיצה אנכית: 68 ס\"מ — שיא אישי 🏆"},min:60},
          {type:"note",icon:"💬",bg:"#f5f3ff",border:"#ddd6fe",dot:"#7c3aed",
           en:{msg:"Marco Santos sent a coach note",sub:"Left knee tightness reported during squats"}, he:{msg:"מרקו סנטוס שלח הערה למאמן",sub:"דיווח על מתח בברך שמאל במהלך סקוואט"},min:90},
          {type:"complete",icon:"✅",bg:"#f0fdf4",border:"#86efac",dot:"#22c55e",
           en:{msg:"Rafael Torres completed Speed & Agility",sub:"Fatigue: 5/10 · Difficulty: 6/10"}, he:{msg:"רפאל טורס השלים מהירות וזריזות",sub:"עייפות: 5/10 · קושי: 6/10"},min:120},
        ];
        const timeStr = (min) => {
          if(min < 1) return t.justNow;
          if(min < 60) return `${min} ${t.minAgo}`;
          return `${Math.floor(min/60)} ${t.hrAgo}`;
        };
        return (
          <Card style={{padding:20,marginTop:16}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:18}}>
              <div style={{fontWeight:700,fontSize:14,color:"#1e3a8a",display:"flex",alignItems:"center",gap:8}}>
                <Bell size={16} color="#2563eb"/>{t.activityFeed}
              </div>
              <span style={{fontSize:11,color:"#9ca3af",background:"#f0f5ff",padding:"3px 10px",borderRadius:20,border:"1px solid #dbeafe"}}>
                {lang==="he"?"עדכון חי":"Live updates"}
                <span style={{display:"inline-block",width:6,height:6,borderRadius:"50%",background:"#22c55e",marginLeft:5,verticalAlign:"middle"}}/>
              </span>
            </div>
            <div style={{display:"flex",flexDirection:"column",gap:8}}>
              {feedItems.map((item,i)=>{
                const txt = lang==="he"?item.he:item.en;
                return (
                  <div key={i} style={{display:"flex",alignItems:"flex-start",gap:12,padding:"12px 14px",borderRadius:12,background:item.bg,border:`1px solid ${item.border}`,transition:"all 0.15s"}}
                    onMouseEnter={e=>e.currentTarget.style.transform="translateX(3px)"}
                    onMouseLeave={e=>e.currentTarget.style.transform="none"}>
                    <div style={{fontSize:18,lineHeight:1,marginTop:1,flexShrink:0}}>{item.icon}</div>
                    <div style={{flex:1,minWidth:0}}>
                      <div style={{fontWeight:600,fontSize:13,color:"#1e3a8a",marginBottom:2,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{txt.msg}</div>
                      <div style={{fontSize:11,color:"#6b7280"}}>{txt.sub}</div>
                    </div>
                    <div style={{fontSize:11,color:"#9ca3af",whiteSpace:"nowrap",marginTop:1,flexShrink:0}}>{timeStr(item.min)}</div>
                  </div>
                );
              })}
            </div>
          </Card>
        );
      })()}
    </div>
  );
};

// ─── ATHLETES PAGE ────────────────────────────────────────────────────────────
const AthletesPage = ({athletes,tests,sessions,programs,onOpenModal,onAddSession}) => {
  const {t,lang} = useLang();
  const isMobile = useIsMobile();
  const [selected,setSelected]=useState(null);
  const [search,setSearch]=useState("");
  const [inviteCode,setInviteCode]=useState(null);
  const [inviteLoading,setInviteLoading]=useState(false);
  const [copiedInvite,setCopiedInvite]=useState(false);
  const filtered=athletes.filter(a=>(lang==="he"?a.name:a.nameEn).toLowerCase().includes(search.toLowerCase()));

  const handleGenerateCode = async () => {
    setInviteLoading(true);
    const { data, error } = await mockApi.invites.generate();
    setInviteLoading(false);
    if(error){ alert(error.message); return; }
    setInviteCode(data?.code || data);
  };

  const handleCopyCode = () => {
    if(!inviteCode) return;
    navigator.clipboard.writeText(inviteCode).then(()=>{ setCopiedInvite(true); setTimeout(()=>setCopiedInvite(false),2000); });
  };

  return (
    <div>
      <PageHeader title={t.athletes} subtitle={t.athletesSubtitle} action={
        <div style={{display:"flex",gap:8}}>
          <GreenBtn label={t.addAthlete} onClick={onOpenModal}/>
          <button onClick={handleGenerateCode} disabled={inviteLoading}
            style={{padding:"8px 14px",background:"linear-gradient(135deg,#7c3aed,#6d28d9)",border:"none",borderRadius:8,color:"#fff",fontWeight:700,fontSize:12,cursor:"pointer",display:"flex",alignItems:"center",gap:5}}>
            🔗 {lang==="he"?"קוד הזמנה":"Invite Code"}
          </button>
        </div>
      }/>

      {/* Invite code display card */}
      {inviteCode && (
        <div style={{background:"linear-gradient(135deg,#ede9fe,#ddd6fe)",border:"2px solid #7c3aed",borderRadius:12,padding:"14px 16px",marginBottom:16,display:"flex",alignItems:isMobile?"flex-start":"center",justifyContent:"space-between",gap:12,flexWrap:"wrap"}}>
          <div>
            <div style={{fontSize:11,fontWeight:700,color:"#6d28d9",marginBottom:4,textTransform:"uppercase",letterSpacing:0.5}}>
              {lang==="he"?"קוד הזמנה לשחקנים":"Athlete Invite Code"}
            </div>
            <div style={{fontSize:22,fontWeight:900,color:"#4c1d95",letterSpacing:3,fontFamily:"monospace"}}>{inviteCode}</div>
            <div style={{fontSize:11,color:"#7c3aed",marginTop:4}}>{lang==="he"?"תקף 30 יום — שלח לשחקן כדי שיתחבר אליך":"Valid 30 days — share with your athlete to connect"}</div>
          </div>
          <div style={{display:"flex",gap:8}}>
            <button onClick={handleCopyCode}
              style={{padding:"8px 14px",background:copiedInvite?"#059669":"#7c3aed",border:"none",borderRadius:8,color:"#fff",fontWeight:700,fontSize:12,cursor:"pointer"}}>
              {copiedInvite?(lang==="he"?"הועתק!":"Copied!"):(lang==="he"?"העתק":"Copy")}
            </button>
            <button onClick={()=>setInviteCode(null)}
              style={{padding:"8px 10px",background:"rgba(0,0,0,0.1)",border:"none",borderRadius:8,color:"#4c1d95",cursor:"pointer",fontWeight:700}}>✕</button>
          </div>
        </div>
      )}
      <input value={search} onChange={e=>setSearch(e.target.value)} placeholder={t.searchAthletes}
        style={{width:"100%",padding:"12px 16px",borderRadius:10,border:"1px solid #e5e7eb",fontSize:15,marginBottom:16,outline:"none",boxSizing:"border-box",minHeight:44}}/>
      {filtered.length===0
        ?<div style={{textAlign:"center",padding:"60px 0",color:"#9ca3af"}}>
            <Users size={48} style={{margin:"0 auto 12px",display:"block",opacity:0.3}}/>
            <div style={{fontWeight:600,fontSize:16,marginBottom:6}}>{t.noAthletesTitle}</div>
            <div style={{fontSize:13}}>{t.noAthletesDesc}</div>
            <div style={{marginTop:16}}><GreenBtn label={t.addAthlete} onClick={onOpenModal}/></div>
          </div>
        :<div style={{display:"grid",gridTemplateColumns:isMobile?"1fr":"repeat(3,1fr)",gap:isMobile?10:16}}>
            {filtered.map(a=>(
              <Card key={a.id} onClick={()=>setSelected(a)} hover>
                <div style={{display:"flex",gap:12,alignItems:"center",marginBottom:10}}>
                  <Avatar a={a}/>
                  <div>
                    <div style={{fontWeight:600,fontSize:14}}>{lang==="he"?a.name:a.nameEn}</div>
                    <div style={{fontSize:12,color:"#9ca3af"}}>{lang==="he"?a.position:a.positionEn} · {a.age}y</div>
                  </div>
                </div>
                <p style={{fontSize:12,color:"#6b7280",margin:"0 0 12px",lineHeight:1.5}}>{a.notes||"—"}</p>
                <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:10}}>
                  <span style={{fontSize:12,color:"#6b7280"}}>{t.programsCount}: <strong>{a.programs}</strong></span>
                  <ProgressBar value={a.completion}/>
                  <span style={{fontSize:12,fontWeight:600,color:"#2563eb",whiteSpace:"nowrap"}}>{a.completion}%</span>
                </div>
                <StatusBadge status={a.status}/>
              </Card>
            ))}
          </div>
      }
      {selected&&<AthleteDetailModal athlete={selected} onClose={()=>setSelected(null)} tests={tests} sessions={sessions} programs={programs} onAddSession={onAddSession}/>}
    </div>
  );
};

// ─── PROGRAMS PAGE ────────────────────────────────────────────────────────────
// Helper: safely access bilingual field
const safeField = (obj, lang, fallback="") => {
  if (!obj) return fallback;
  if (typeof obj === "string") return obj;
  return obj[lang] || obj.en || obj.he || fallback;
};

const ProgramsPage = ({programs,onOpenModal,onEditProgram,onDeleteProgram}) => {
  const {t,lang} = useLang();
  const isMobile = useIsMobile();
  const [viewing, setViewing] = useState(null);
  const [editing, setEditing] = useState(null);
  return (
    <div>
      <PageHeader title={t.programs} subtitle={t.programsSubtitle} action={<GreenBtn label={t.newProgram} onClick={onOpenModal}/>}/>
      {programs.length===0
        ?<div style={{textAlign:"center",padding:"60px 0",color:"#9ca3af"}}>
            <Dumbbell size={48} style={{margin:"0 auto 12px",display:"block",opacity:0.3}}/>
            <div style={{fontWeight:600,fontSize:16,marginBottom:6}}>{lang==="he"?"אין תוכניות עדיין":"No programs yet"}</div>
            <div style={{marginTop:16}}><GreenBtn label={t.newProgram} onClick={onOpenModal}/></div>
          </div>
        :<div style={{display:"grid",gridTemplateColumns:isMobile?"1fr":"1fr 1fr",gap:isMobile?10:16}}>
            {programs.map(p=>(
              <Card key={p.id} hover onClick={()=>setViewing(p)} style={{cursor:"pointer"}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:10}}>
                  <TagBadge label={safeField(p.tag,lang)} color={p.tagColor||"#2563eb"}/>
                  <div style={{display:"flex",gap:6}}>
                    <button onClick={e=>{e.stopPropagation();setEditing(p);}}
                      style={{background:"#eff6ff",border:"1px solid #dbeafe",borderRadius:7,padding:"4px 10px",cursor:"pointer",fontSize:11,fontWeight:600,color:"#2563eb",display:"flex",alignItems:"center",gap:4}}>
                      ✏️ {t.editProgram}
                    </button>
                    <button onClick={e=>{e.stopPropagation();if(window.confirm(t.confirmDelete))onDeleteProgram(p.id);}}
                      style={{background:"#fee2e2",border:"1px solid #fecaca",borderRadius:7,padding:"4px 10px",cursor:"pointer",fontSize:11,fontWeight:600,color:"#ef4444",display:"flex",alignItems:"center",gap:4}}>
                      🗑️
                    </button>
                  </div>
                </div>
                <div style={{fontWeight:700,fontSize:16,marginBottom:4,color:"#1e3a8a"}}>{safeField(p.name,lang)}</div>
                <p style={{fontSize:13,color:"#6b7280",margin:"0 0 14px",lineHeight:1.5}}>{safeField(p.desc,lang)}</p>
                <div style={{display:"flex",gap:16,fontSize:12,color:"#9ca3af"}}>
                  <span>📋 {(p.exerciseList||[]).length} {t.exercises}</span>
                  <span>⏱ {safeField(p.duration,lang)}</span>
                  <span style={{color:p.tagColor||"#2563eb"}}>● {p.athletes||0} {t.athletes}</span>
                </div>
              </Card>
            ))}
          </div>
      }
      {viewing&&<ProgramDetailModal program={viewing} onClose={()=>setViewing(null)} isCoach={true} onEdit={()=>{setEditing(viewing);setViewing(null);}}/>}
      {editing&&<EditProgramModal program={editing} onClose={()=>setEditing(null)} onSave={updated=>{onEditProgram(updated);setEditing(null);}}/>}
    </div>
  );
};

// ─── MINI CALENDAR GRID (shared) ─────────────────────────────────────────────
const MiniCalendar = ({viewM, viewY, selectedDay, onSelectDay, sessions, t, lang, onPrev, onNext}) => {
  const daysInMonth = new Date(viewY, viewM+1, 0).getDate();
  // Get first day of month, convert Sun=0 to Mon=0 offset
  const rawFirst = new Date(viewY, viewM, 1).getDay();
  const offset = (rawFirst+6)%7; // Mon-based offset
  const days = Array.from({length:daysInMonth},(_,i)=>i+1);
  const today = new Date();
  const isToday = (d) => d===today.getDate()&&viewM===today.getMonth()&&viewY===today.getFullYear();
  const pad = (n) => String(n).padStart(2,"0");
  // Build dot map from sessions
  const dotMap = {};
  sessions.forEach(s=>{
    const [sy,sm,sd]=s.date.split("-").map(Number);
    if(sy===viewY&&sm-1===viewM){
      const c=s.type==="Game"||s.type==="משחק"?"#ef4444":s.type==="Recovery"||s.type==="התאוששות"?"#f59e0b":"#2563eb";
      dotMap[sd]=[...(dotMap[sd]||[]),c];
    }
  });
  return (
    <div>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:18}}>
        <button onClick={onPrev} style={{border:"1px solid #dbeafe",background:"#eff6ff",borderRadius:8,cursor:"pointer",padding:"5px 10px",display:"flex",alignItems:"center",color:"#2563eb"}}><ChevronLeft size={14}/></button>
        <span style={{fontWeight:700,fontSize:15,color:"#1e3a8a"}}>{t.months[viewM]} {viewY}</span>
        <button onClick={onNext} style={{border:"1px solid #dbeafe",background:"#eff6ff",borderRadius:8,cursor:"pointer",padding:"5px 10px",display:"flex",alignItems:"center",color:"#2563eb"}}><ChevronRight size={14}/></button>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:3}}>
        {t.days.map(d=><div key={d} style={{textAlign:"center",fontSize:10,fontWeight:700,color:"#93c5fd",padding:"4px 0"}}>{d.slice(0,3)}</div>)}
        {Array.from({length:offset}).map((_,i)=><div key={"blank"+i}/>)}
        {days.map(d=>{
          const isSelected=d===selectedDay;
          const isTod=isToday(d);
          return (
            <div key={d} onClick={()=>onSelectDay(d)}
              style={{textAlign:"center",padding:"7px 4px",borderRadius:8,cursor:"pointer",background:isSelected?"#2563eb":isTod?"#eff6ff":"transparent",border:isSelected?"none":isTod?"1.5px solid #bfdbfe":"1.5px solid transparent",transition:"all 0.1s"}}
              onMouseEnter={e=>{if(!isSelected)e.currentTarget.style.background="#eff6ff";}}
              onMouseLeave={e=>{if(!isSelected)e.currentTarget.style.background=isTod?"#eff6ff":"transparent";}}>
              <div style={{fontSize:12,fontWeight:isSelected||isTod?700:400,color:isSelected?"#fff":isTod?"#2563eb":"#374151"}}>{d}</div>
              {dotMap[d]&&<div style={{display:"flex",justifyContent:"center",gap:2,marginTop:2}}>{dotMap[d].slice(0,3).map((c,i)=><div key={i} style={{width:4,height:4,borderRadius:"50%",background:isSelected?"rgba(255,255,255,0.7)":c}}/>)}</div>}
            </div>
          );
        })}
      </div>
      <div style={{display:"flex",gap:14,marginTop:14,flexWrap:"wrap"}}>
        {[[t.legendTraining,"#2563eb"],[t.legendGame,"#ef4444"],[t.legendPractice,"#8b5cf6"],[t.legendRecovery,"#f59e0b"]].map(([l,c])=>(
          <div key={l} style={{display:"flex",alignItems:"center",gap:4,fontSize:10}}>
            <div style={{width:7,height:7,borderRadius:"50%",background:c}}/><span style={{color:"#6b7280"}}>{l}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

// ─── WEEK HELPER ─────────────────────────────────────────────────────────────
const getMonWeekStart = (date) => {
  const d = new Date(date); d.setHours(0,0,0,0);
  const day = d.getDay(); // 0=Sun
  d.setDate(d.getDate() + (day===0 ? -6 : 1-day));
  return d;
};

// ─── WEEKLY VIEW (interactive: click-to-add, drag-move, drag-resize) ─────────
const WeeklyView = ({sessions, t, lang, weekStart, onPrev, onNext, isCoach=true, onSlotClick, onUpdateSession}) => {
  const HOUR_START=5, HOUR_END=23;
  const [hourH,setHourH]=useState(64);
  const HOUR_H=hourH; // alias so all existing references below work unchanged
  const pad=n=>String(n).padStart(2,"0");
  const now=new Date();
  const todayStr=`${now.getFullYear()}-${pad(now.getMonth()+1)}-${pad(now.getDate())}`;
  const hours=Array.from({length:HOUR_END-HOUR_START},(_,i)=>HOUR_START+i);
  const days=Array.from({length:7},(_,i)=>{const d=new Date(weekStart);d.setDate(d.getDate()+i);return d;});
  const typeColor={Training:"#2563eb",Game:"#ef4444",Practice:"#8b5cf6",Recovery:"#f59e0b",אימון:"#2563eb",משחק:"#ef4444","אימון קבוצתי":"#8b5cf6",התאוששות:"#f59e0b"};
  const dayNames=lang==="he"?["שני","שלישי","רביעי","חמישי","שישי","שבת","ראשון"]:["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];

  // Refs to avoid stale closures in global event handlers
  const gridRef=useRef(null);
  const dragRef=useRef(null);
  const daysRef=useRef(days);
  daysRef.current=days;

  // Drag state for re-render (ghost preview)
  const [drag,setDrag]=useState(null);
  const [hover,setHover]=useState(null); // {di, h}

  const getTop=(timeStr)=>{const[h,m]=(timeStr||"08:00").split(":").map(Number);return Math.max(0,(h-HOUR_START)*HOUR_H+(m/60)*HOUR_H);};
  const getBlockH=(s)=>Math.max(HOUR_H*0.5,((s.duration||60)/60)*HOUR_H);

  const layoutSessions=(daySess)=>{
    const placed=[];
    daySess.forEach(s=>{
      const top=getTop(s.time),bot=top+getBlockH(s);
      let col=0;
      const used=placed.filter(p=>getTop(p.s.time)<bot&&getTop(p.s.time)+getBlockH(p.s)>top).map(p=>p.col);
      while(used.includes(col))col++;
      placed.push({s,col});
    });
    return placed.map(p=>{
      const top=getTop(p.s.time),bot=top+getBlockH(p.s);
      const ov=placed.filter(q=>getTop(q.s.time)<bot&&getTop(q.s.time)+getBlockH(q.s)>top);
      return{...p,totalCols:Math.max(...ov.map(q=>q.col))+1};
    });
  };

  const getCoordsFromEvent=(clientX,clientY)=>{
    const grid=gridRef.current;
    if(!grid)return null;
    const rect=grid.getBoundingClientRect();
    const scrollTop=grid.scrollTop;
    const relX=clientX-rect.left;
    const relY=clientY-rect.top+scrollTop;
    const TW=48;
    const colW=(rect.width-TW)/7;
    const di=Math.max(0,Math.min(6,Math.floor((relX-TW)/colW)));
    const raw=HOUR_START+relY/HOUR_H;
    const snapped=Math.round(raw*2)/2;
    const clamped=Math.max(HOUR_START,Math.min(HOUR_END-0.5,snapped));
    const h=Math.floor(clamped),m=clamped%1===0.5?30:0;
    return{di,h,m,relY};
  };

  // Global mouse handlers — installed once, read from refs
  useEffect(()=>{
    const onMove=(e)=>{
      const d=dragRef.current;
      if(!d)return;
      const coords=getCoordsFromEvent(e.clientX,e.clientY);
      if(!coords)return;
      const dist=Math.hypot(e.clientX-d.startX,e.clientY-d.startY);
      let newDur=d.session.duration||60;
      if(d.mode==="resize"){
        const[oh,om]=d.session.time.split(":").map(Number);
        const origTopPx=(oh-HOUR_START)*HOUR_H+(om/60)*HOUR_H;
        const newH=Math.max(HOUR_H*0.5,coords.relY-origTopPx);
        newDur=Math.max(30,Math.round((newH/HOUR_H)*60/30)*30);
      }
      const updated={...d,coords,isDragging:dist>5,newDur};
      dragRef.current=updated;
      setDrag({...updated});
    };
    const onUp=(e)=>{
      const d=dragRef.current;
      dragRef.current=null;
      setDrag(null);
      document.body.style.cursor="";
      if(!d||!d.isDragging||!d.coords||!onUpdateSession)return;
      if(d.mode==="move"){
        const day=daysRef.current[d.coords.di];
        onUpdateSession(d.session.id,{
          date:`${day.getFullYear()}-${pad(day.getMonth()+1)}-${pad(day.getDate())}`,
          time:`${pad(d.coords.h)}:${pad(d.coords.m)}`
        });
      }else if(d.mode==="resize"){
        onUpdateSession(d.session.id,{duration:d.newDur||60});
      }
    };
    window.addEventListener("mousemove",onMove);
    window.addEventListener("mouseup",onUp);
    return()=>{window.removeEventListener("mousemove",onMove);window.removeEventListener("mouseup",onUp);};
  },[]); // intentionally empty — uses refs only

  const startDrag=(mode,session,e)=>{
    e.preventDefault();e.stopPropagation();
    const d={mode,session,startX:e.clientX,startY:e.clientY,coords:null,isDragging:false,newDur:session.duration||60};
    dragRef.current=d;setDrag({...d});
    document.body.style.cursor=mode==="resize"?"s-resize":"grabbing";
  };

  const getDaySessions=(d)=>{
    const ds=`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
    return sessions.filter(s=>s.date===ds).sort((a,b)=>a.time.localeCompare(b.time));
  };

  const navBtn={border:"1px solid #dbeafe",background:"#eff6ff",borderRadius:8,cursor:"pointer",padding:"5px 10px",display:"flex",alignItems:"center",color:"#2563eb"};
  const canDrag=(s)=>isCoach||s.selfAdded;

  const isMobile = useIsMobile();
  return (
    <div style={{background:"#fff",borderRadius:14,border:"1px solid #dbeafe",overflow:"hidden",userSelect:drag?"none":"auto"}}>
      {/* Week nav */}
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:isMobile?"10px 12px":"12px 20px",borderBottom:"1px solid #e8f0fe",background:"#f8fbff",flexWrap:"wrap",gap:6}}>
        <button onClick={onPrev} style={navBtn}><ChevronLeft size={14}/></button>
        <span style={{fontWeight:700,fontSize:14,color:"#1e3a8a"}}>
          {days[0].getDate()} {t.months[days[0].getMonth()]} – {days[6].getDate()} {t.months[days[6].getMonth()]} {days[0].getFullYear()}
        </span>
        <div style={{display:"flex",alignItems:"center",gap:6}}>
          <button onClick={()=>setHourH(h=>Math.max(24,h-16))} style={{...navBtn,padding:"5px 9px",fontSize:16,fontWeight:700}} title={lang==="he"?"זום אאוט":"Zoom out"}>−</button>
          <span style={{fontSize:11,color:"#6b7280",minWidth:36,textAlign:"center"}}>{Math.round((hourH/64)*100)}%</span>
          <button onClick={()=>setHourH(h=>Math.min(112,h+16))} style={{...navBtn,padding:"5px 9px",fontSize:16,fontWeight:700}} title={lang==="he"?"זום אין":"Zoom in"}>+</button>
          <button onClick={onNext} style={navBtn}><ChevronRight size={14}/></button>
        </div>
      </div>

      {/* Horizontally scrollable grid wrapper on mobile */}
      <div style={{overflowX:isMobile?"auto":"visible"}}>
      {/* Day headers */}
      <div style={{display:"grid",gridTemplateColumns:`48px repeat(7,${isMobile?"80px":"1fr"})`,borderBottom:"2px solid #e8f0fe",background:"#f8fbff",minWidth:isMobile?608:"auto"}}>
        <div style={{padding:8}}/>
        {days.map((d,i)=>{
          const ds=`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
          const isToday=ds===todayStr;
          const cnt=getDaySessions(d).length;
          return(
            <div key={i} style={{textAlign:"center",padding:"8px 4px",borderLeft:"1px solid #e8f0fe"}}>
              <div style={{fontSize:10,fontWeight:700,color:"#9ca3af",textTransform:"uppercase",letterSpacing:0.5}}>{dayNames[i]}</div>
              <div style={{width:28,height:28,borderRadius:"50%",background:isToday?"#2563eb":"transparent",display:"flex",alignItems:"center",justifyContent:"center",margin:"3px auto 2px"}}>
                <span style={{fontSize:13,fontWeight:700,color:isToday?"#fff":d.getDay()===0||d.getDay()===6?"#9ca3af":"#1e3a8a"}}>{d.getDate()}</span>
              </div>
              {cnt>0&&<div style={{fontSize:9,color:"#2563eb",fontWeight:600}}>{cnt} {lang==="he"?"אימ׳":"sess"}</div>}
            </div>
          );
        })}
      </div>

      {/* Scrollable time grid */}
      <div ref={gridRef} style={{display:"grid",gridTemplateColumns:`48px repeat(7,${isMobile?"80px":"1fr"})`,maxHeight:580,overflowY:"auto",cursor:drag?.isDragging?(drag.mode==="resize"?"s-resize":"grabbing"):"default",minWidth:isMobile?608:"auto"}}>
        {/* Hour labels */}
        <div style={{borderRight:"1px solid #e8f0fe"}}>
          {hours.map(h=>(
            <div key={h} style={{height:HOUR_H,borderBottom:`1px solid ${h%2===0?"#eef2ff":"#f8faff"}`,display:"flex",alignItems:"flex-start",justifyContent:"flex-end",paddingRight:6,paddingTop:4}}>
              <span style={{fontSize:9,color:"#9ca3af",fontWeight:600,whiteSpace:"nowrap"}}>{pad(h)}:00</span>
            </div>
          ))}
        </div>

        {/* Day columns */}
        {days.map((d,di)=>{
          const ds=`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
          const isToday=ds===todayStr;
          const layout=layoutSessions(getDaySessions(d));
          const isDragTargetCol=drag?.isDragging&&drag?.mode==="move"&&drag?.coords?.di===di;

          return(
            <div key={di}
              style={{position:"relative",borderLeft:"1px solid #eef2ff",background:isToday?"#fafcff":"transparent"}}
              onClick={(e)=>{
                if(dragRef.current?.isDragging)return;
                if(e.target.closest("[data-sb]"))return;
                const grid=gridRef.current;if(!grid)return;
                const rect=grid.getBoundingClientRect();
                const relY=e.clientY-rect.top+grid.scrollTop;
                const raw=HOUR_START+relY/HOUR_H;
                const snapped=Math.round(raw*2)/2;
                const h=Math.floor(snapped),m=snapped%1===0.5?30:0;
                onSlotClick&&onSlotClick(ds,`${pad(h)}:${pad(m)}`);
              }}
              onMouseMove={(e)=>{
                if(drag)return;
                const grid=gridRef.current;if(!grid)return;
                const rect=grid.getBoundingClientRect();
                const relY=e.clientY-rect.top+grid.scrollTop;
                setHover({di,h:Math.floor(HOUR_START+relY/HOUR_H)});
              }}
              onMouseLeave={()=>{if(!drag)setHover(null);}}>

              {/* Grid lines */}
              {hours.map(h=>(
                <div key={h} style={{height:HOUR_H,borderBottom:`1px solid ${h%2===0?"#eef2ff":"#f8faff"}`,
                  background:hover?.di===di&&hover?.h===h&&!drag?"rgba(37,99,235,0.035)":"transparent",
                  transition:"background 0.1s"}}/>
              ))}

              {/* Hover add hint */}
              {hover?.di===di&&!drag&&(
                <div style={{position:"absolute",top:(hover.h-HOUR_START)*HOUR_H+2,left:3,right:3,
                  height:HOUR_H-4,borderRadius:7,background:"rgba(37,99,235,0.05)",
                  border:"1.5px dashed #bfdbfe",display:"flex",alignItems:"center",
                  justifyContent:"center",pointerEvents:"none",zIndex:1}}>
                  <span style={{fontSize:10,color:"#93c5fd",fontWeight:700}}>＋ {pad(hover.h)}:00</span>
                </div>
              )}

              {/* Current time line */}
              {isToday&&(()=>{
                const tp=(now.getHours()-HOUR_START)*HOUR_H+(now.getMinutes()/60)*HOUR_H;
                return tp>=0&&tp<(HOUR_END-HOUR_START)*HOUR_H
                  ?<div style={{position:"absolute",left:0,right:0,top:tp,height:2,background:"#ef4444",zIndex:4,pointerEvents:"none"}}>
                     <div style={{width:8,height:8,borderRadius:"50%",background:"#ef4444",position:"absolute",left:-4,top:-3}}/>
                   </div>:null;
              })()}

              {/* Ghost: move preview in target column */}
              {isDragTargetCol&&drag.isDragging&&(()=>{
                const ghostTop=getTop(`${pad(drag.coords.h)}:${pad(drag.coords.m)}`);
                const c=typeColor[drag.session.type]||"#2563eb";
                return(
                  <div style={{position:"absolute",left:2,right:2,top:ghostTop,
                    height:getBlockH(drag.session),background:`${c}20`,
                    border:`2px dashed ${c}`,borderRadius:7,
                    display:"flex",alignItems:"center",justifyContent:"center",
                    pointerEvents:"none",zIndex:8}}>
                    <span style={{fontSize:11,fontWeight:700,color:c}}>
                      {pad(drag.coords.h)}:{pad(drag.coords.m)}
                    </span>
                  </div>
                );
              })()}

              {/* Session blocks */}
              {layout.map(({s,col,totalCols})=>{
                const top=getTop(s.time);
                if(top>=(HOUR_END-HOUR_START)*HOUR_H)return null;
                const c=typeColor[s.type]||"#2563eb";
                const cw=100/totalCols;
                const isThis=drag?.session?.id===s.id;
                const blockH=isThis&&drag.isDragging&&drag.mode==="resize"
                  ?(drag.newDur/60)*HOUR_H:getBlockH(s);
                const isMoving=isThis&&drag.isDragging&&drag.mode==="move";

                return(
                  <div key={s.id} data-sb="1"
                    style={{
                      position:"absolute",
                      top:top+1,
                      left:`calc(${col*cw}% + 2px)`,
                      width:`calc(${cw}% - 4px)`,
                      height:blockH,
                      background:isMoving?`${c}08`:`${c}18`,
                      border:`1.5px solid ${isMoving?`${c}20`:`${c}55`}`,
                      borderLeft:`3px solid ${isMoving?`${c}30`:c}`,
                      borderRadius:6,
                      overflow:"hidden",
                      cursor:canDrag(s)?"grab":"default",
                      zIndex:isThis?6:2,
                      opacity:isMoving?0.35:1,
                      transition:isThis?"none":"box-shadow 0.15s",
                      boxShadow:isThis&&!isMoving&&drag.isDragging?"0 4px 18px rgba(0,0,0,0.18)":"none",
                    }}
                    onMouseDown={canDrag(s)?(e)=>{
                      const rect=e.currentTarget.getBoundingClientRect();
                      startDrag(e.clientY>rect.bottom-12?"resize":"move",s,e);
                    }:undefined}
                    onMouseEnter={e=>{if(!drag)e.currentTarget.style.boxShadow="0 2px 10px rgba(0,0,0,0.12)";}}
                    onMouseLeave={e=>{if(!drag)e.currentTarget.style.boxShadow="none";}}>

                    <div style={{padding:"3px 6px",height:"calc(100% - 12px)",overflow:"hidden"}}>
                      <div style={{fontSize:9,fontWeight:700,color:c,lineHeight:1}}>
                        {s.time}{s.duration&&s.duration!==60?` · ${s.duration}m`:""}
                      </div>
                      <div style={{fontSize:10,fontWeight:700,color:"#1e3a8a",lineHeight:1.25,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",marginTop:1}}>
                        {s.program||s.type}
                      </div>
                      {isCoach&&s.athlete&&<div style={{fontSize:9,color:"#6b7280",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>👤{s.athlete.split(" ")[0]}</div>}
                      {s.selfAdded&&<div style={{fontSize:8,color:"#7c3aed"}}>✏️</div>}
                    </div>

                    {/* Resize handle */}
                    {canDrag(s)&&(
                      <div data-sb="1"
                        style={{position:"absolute",bottom:0,left:0,right:0,height:12,cursor:"s-resize",
                          display:"flex",alignItems:"center",justifyContent:"center"}}
                        onMouseDown={(e)=>{e.stopPropagation();startDrag("resize",s,e);}}>
                        <div style={{width:22,height:3,borderRadius:2,background:`${c}70`}}/>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>
      </div>{/* end overflow-x scroll wrapper */}
    </div>
  );
};

// ─── CALENDAR PAGE ────────────────────────────────────────────────────────────
const CalendarPage = ({sessions,athletes,programs,onOpenModal,onAddSession,onUpdateSession}) => {
  const {t,lang} = useLang();
  const [viewMode,setViewMode] = useState("week"); // default weekly
  const [slotInfo,setSlotInfo] = useState(null); // {date,time} for click-to-add
  const [viewM,setViewM] = useState(new Date().getMonth());
  const [viewY,setViewY] = useState(new Date().getFullYear());
  const [selDay,setSelDay] = useState(new Date().getDate());
  const [weekStart,setWeekStart] = useState(()=>getMonWeekStart(new Date()));
  const prevMonth=()=>{if(viewM===0){setViewM(11);setViewY(y=>y-1);}else setViewM(m=>m-1);setSelDay(1);};
  const nextMonth=()=>{if(viewM===11){setViewM(0);setViewY(y=>y+1);}else setViewM(m=>m+1);setSelDay(1);};
  const prevWeek=()=>setWeekStart(d=>{const nd=new Date(d);nd.setDate(nd.getDate()-7);return nd;});
  const nextWeek=()=>setWeekStart(d=>{const nd=new Date(d);nd.setDate(nd.getDate()+7);return nd;});
  const pad=(n)=>String(n).padStart(2,"0");
  const selDate=`${viewY}-${pad(viewM+1)}-${pad(selDay)}`;
  const daySessions=sessions.filter(s=>s.date===selDate);
  const typeColor={Training:"#2563eb",Game:"#ef4444",Practice:"#8b5cf6",Recovery:"#f59e0b",אימון:"#2563eb",משחק:"#ef4444","אימון קבוצתי":"#8b5cf6",התאוששות:"#f59e0b"};

  const ViewToggle = () => (
    <div style={{display:"flex",background:"#f0f5ff",borderRadius:9,padding:3,gap:3}}>
      {[["month",t.monthlyView,"📅"],["week",t.weeklyView,"📆"]].map(([mode,label,icon])=>(
        <button key={mode} onClick={()=>setViewMode(mode)}
          style={{padding:"5px 14px",borderRadius:7,border:"none",fontSize:12,fontWeight:600,cursor:"pointer",
                  background:viewMode===mode?"#2563eb":"transparent",color:viewMode===mode?"#fff":"#6b7280",transition:"all 0.15s"}}>
          {icon} {label}
        </button>
      ))}
    </div>
  );

  return (
    <div>
      <PageHeader title={t.calendar} subtitle={t.calendarSubtitle}
        action={<div style={{display:"flex",gap:10,alignItems:"center"}}><ViewToggle/><GreenBtn label={t.addSession} onClick={onOpenModal}/></div>}/>

      {viewMode==="week" ? (
        <>
          <WeeklyView sessions={sessions} t={t} lang={lang} weekStart={weekStart}
            onPrev={prevWeek} onNext={nextWeek} isCoach={true}
            onSlotClick={(date,time)=>setSlotInfo({date,time})}
            onUpdateSession={onUpdateSession}/>
          {slotInfo&&<AddSessionModal onClose={()=>setSlotInfo(null)} onAdd={(s)=>{onAddSession&&onAddSession(s);setSlotInfo(null);}} athletes={athletes} programs={programs} athleteMode={false} initialDate={slotInfo.date} initialTime={slotInfo.time}/>}
        </>
      ) : (
        <div style={{display:"grid",gridTemplateColumns:"1fr 280px 240px",gap:16}}>
          <Card style={{padding:24}}>
            <MiniCalendar viewM={viewM} viewY={viewY} selectedDay={selDay} onSelectDay={setSelDay} sessions={sessions} t={t} lang={lang} onPrev={prevMonth} onNext={nextMonth}/>
          </Card>
          <Card style={{padding:20}}>
            <div style={{fontWeight:700,fontSize:14,marginBottom:16,color:"#1e3a8a"}}>{selDay} {t.months[viewM]} — {t.schedule}</div>
            {daySessions.length===0
              ?<div style={{color:"#93c5fd",fontSize:12,textAlign:"center",padding:"24px 0",background:"#f8fbff",borderRadius:10,border:"1px dashed #bfdbfe"}}>{t.noOtherSessions}</div>
              :daySessions.map(s=>{
                const c=typeColor[s.type]||"#2563eb";
                return (
                  <div key={s.id} style={{background:`${c}0f`,borderRadius:10,padding:12,marginBottom:8,borderLeft:`3px solid ${c}`}}>
                    <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
                      <div style={{display:"flex",alignItems:"center",gap:6}}>
                        <TagBadge label={s.type} color={c}/>
                        {s.selfAdded&&<span style={{fontSize:9,color:"#7c3aed",background:"#f5f3ff",border:"1px solid #ddd6fe",padding:"1px 5px",borderRadius:8,fontWeight:700}}>✏️ {lang==="he"?"ספורטאי":"Athlete"}</span>}
                      </div>
                      <span style={{fontSize:12,color:"#6b7280"}}>{s.time}</span>
                    </div>
                    <div style={{fontWeight:600,fontSize:13,color:"#1e3a8a"}}>{s.program||s.type}</div>
                    {s.athlete&&<div style={{fontSize:12,color:"#6b7280",marginTop:4}}>👤 {s.athlete}</div>}
                    {s.exercises?.length>0&&<div style={{fontSize:11,color:"#2563eb",marginTop:3,fontWeight:500}}>📋 {s.exercises.length} {lang==="he"?"תרגילים":"exercises"}</div>}
                  </div>
                );
              })
            }
            <button onClick={onOpenModal} style={{width:"100%",marginTop:10,padding:"9px",border:"1px dashed #bfdbfe",borderRadius:8,color:"#2563eb",background:"transparent",cursor:"pointer",fontSize:12,fontWeight:600,display:"flex",alignItems:"center",justifyContent:"center",gap:6}}>
              <Plus size={14}/>{t.addSession}
            </button>
          </Card>
          <Card style={{padding:20}}>
            <div style={{fontWeight:700,fontSize:14,marginBottom:16,color:"#1e3a8a"}}>{t.athletes}</div>
            {athletes.slice(0,5).map(a=>{
              const has=sessions.some(s=>s.date===selDate&&(s.athlete===a.nameEn||s.athlete===a.name));
              return (
                <div key={a.id} style={{display:"flex",gap:10,alignItems:"center",marginBottom:12}}>
                  <Avatar a={a} size={30}/>
                  <div style={{flex:1}}>
                    <div style={{fontSize:12,fontWeight:600,color:"#1e3a8a"}}>{lang==="he"?a.name:a.nameEn}</div>
                    <div style={{fontSize:11,color:has?"#2563eb":"#9ca3af",fontWeight:has?600:400}}>{has?t.legendTraining:(lang==="he"?"אין מפגשים":"No sessions")}</div>
                  </div>
                  {has&&<div style={{width:8,height:8,borderRadius:"50%",background:"#2563eb"}}/>}
                </div>
              );
            })}
          </Card>
        </div>
      )}
    </div>
  );
};

// ─── TESTING PAGE ─────────────────────────────────────────────────────────────
const TestingPage = ({tests,athletes,onOpenModal}) => {
  const {t,lang} = useLang();
  const [aFilter,setAFilter]=useState("all");
  const [tFilter,setTFilter]=useState("all");
  const filtered=tests.filter(r=>(aFilter==="all"||r.athleteId===Number(aFilter))&&(tFilter==="all"||r.test===tFilter));
  const showChart=aFilter!=="all"&&tFilter!=="all"&&filtered.length>0;
  return (
    <div>
      <PageHeader title={t.testingTitle} subtitle={t.testingSubtitle} action={<GreenBtn label={t.recordResult} onClick={onOpenModal}/>}/>
      <div style={{display:"flex",gap:12,marginBottom:20}}>
        <select value={aFilter} onChange={e=>setAFilter(e.target.value)} style={{padding:"9px 14px",borderRadius:8,border:"1px solid #e5e7eb",fontSize:13}}>
          <option value="all">{t.allAthletes}</option>
          {athletes.map(a=><option key={a.id} value={a.id}>{lang==="he"?a.name:a.nameEn}</option>)}
        </select>
        <select value={tFilter} onChange={e=>setTFilter(e.target.value)} style={{padding:"9px 14px",borderRadius:8,border:"1px solid #e5e7eb",fontSize:13}}>
          <option value="all">{t.allTests}</option>
          {[...new Set(tests.map(r=>r.test))].map(t2=><option key={t2}>{t2}</option>)}
        </select>
      </div>
      {showChart&&(
        <Card style={{marginBottom:20,padding:20}}>
          <div style={{fontWeight:600,fontSize:13,marginBottom:12}}>{athletes.find(a=>a.id===Number(aFilter))?.[lang==="he"?"name":"nameEn"]} — {tFilter}</div>
          <ResponsiveContainer width="100%" height={140}>
            <LineChart data={filtered}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0"/>
              <XAxis dataKey="date" tick={{fontSize:10}}/><YAxis tick={{fontSize:10}}/><Tooltip/>
              <ReferenceLine y={filtered.reduce((a,b)=>a+b.raw,0)/filtered.length} stroke="#9ca3af" strokeDasharray="4 2"/>
              <Line type="monotone" dataKey="raw" stroke="#2563eb" strokeWidth={2.5} dot={{r:4,fill:"#2563eb"}}/>
            </LineChart>
          </ResponsiveContainer>
        </Card>
      )}
      <Card style={{padding:0,overflow:"hidden"}}>
        <table style={{width:"100%",borderCollapse:"collapse"}}>
          <thead>
            <tr style={{background:"#f9fafb"}}>
              {[t.date,t.athlete,t.test,t.result,t.trend,t.notes,""].map((h,i)=>(
                <th key={i} style={{padding:"12px 16px",textAlign:"left",fontSize:12,fontWeight:600,color:"#6b7280",borderBottom:"1px solid #f0f0f0"}}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((r,i)=>{
              const ath=athletes.find(a=>a.id===r.athleteId);
              const prev=tests.find((x,xi)=>xi>tests.indexOf(r)&&x.athleteId===r.athleteId&&x.test===r.test);
              const trend=!prev?null:(r.raw<prev.raw&&r.unit==="s")||(r.raw>prev.raw&&r.unit!=="s")?"up":"down";
              return (
                <tr key={i} style={{borderBottom:"1px solid #f9fafb"}}
                  onMouseEnter={e=>e.currentTarget.style.background="#fafafa"}
                  onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
                  <td style={{padding:"14px 16px",fontSize:13,color:"#6b7280"}}>📅 {r.date}</td>
                  <td style={{padding:"14px 16px"}}>
                    {ath&&<div style={{display:"flex",alignItems:"center",gap:8}}>
                      <Avatar a={ath} size={26}/><span style={{fontSize:13,fontWeight:500}}>{lang==="he"?ath.name:ath.nameEn}</span>
                    </div>}
                  </td>
                  <td style={{padding:"14px 16px"}}><TagBadge label={r.test} color="#6b7280"/></td>
                  <td style={{padding:"14px 16px"}}>
                    <span style={{fontWeight:700,fontSize:14}}>{r.result}</span>
                    {r.pb&&<span style={{marginLeft:6,background:"#fef3c7",color:"#d97706",fontSize:10,padding:"2px 5px",borderRadius:4,fontWeight:700}}>PB</span>}
                  </td>
                  <td style={{padding:"14px 16px"}}>
                    {trend==="up"?<span style={{color:"#2563eb",display:"flex",alignItems:"center",gap:2,fontSize:13}}><ArrowUp size={14}/>{t.better}</span>
                      :trend==="down"?<span style={{color:"#ef4444",display:"flex",alignItems:"center",gap:2,fontSize:13}}><ArrowDown size={14}/>{t.lower}</span>
                        :<span style={{color:"#9ca3af"}}>—</span>}
                  </td>
                  <td style={{padding:"14px 16px",fontSize:13,color:"#6b7280"}}>{r.notes||"—"}</td>
                  <td style={{padding:"14px 16px"}}><button style={{background:"transparent",border:"none",cursor:"pointer",color:"#d1d5db"}}>🗑</button></td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {filtered.length===0&&(
          <div style={{textAlign:"center",padding:48,color:"#9ca3af"}}>
            <BarChart2 size={40} style={{margin:"0 auto 12px",display:"block",opacity:0.25}}/>
            <div style={{fontWeight:600,marginBottom:12}}>{lang==="he"?"אין תוצאות":"No results"}</div>
            <GreenBtn label={t.recordResult} onClick={onOpenModal}/>
          </div>
        )}
      </Card>
    </div>
  );
};

// ─── ATHLETE PORTAL PAGES ─────────────────────────────────────────────────────
const MyProfile = ({programs, workoutLogs=workoutLog, currentUser, tests=[], athletes=[]}) => {
  const {t,lang} = useLang();
  const isMobile = useIsMobile();

  // ── Identity — use currentUser (logged-in person), not hardcoded demo data ──
  const displayName  = currentUser?.name  || "Athlete";
  const displayEmail = currentUser?.email || "";
  // Profile fields saved during onboarding (or left blank)
  const age      = currentUser?.age;
  const position = currentUser?.position;
  const foot     = currentUser?.dominantFoot;
  const club     = currentUser?.club;
  const height   = currentUser?.height;
  const weight   = currentUser?.weight;

  // Generate avatar initials + colour from name (no external library)
  const PALETTE  = ["#2563eb","#7c3aed","#059669","#d97706","#dc2626","#0891b2"];
  const initials = displayName.split(" ").map(n=>n[0]).slice(0,2).join("").toUpperCase();
  const avatarBg = PALETTE[displayName.charCodeAt(0) % PALETTE.length];

  // Computed stats
  const completionPct = workoutLogs.length
    ? Math.round((workoutLogs.filter(w=>w.fatigue).length / workoutLogs.length) * 100)
    : 0;

  // Player info tiles (only rendered if user has at least one field filled in)
  const infoTiles = [
    [t.profileAge      ||"Age",            age      ? `${age} ${lang==="he"?"שנים":"yrs"}`   : null],
    [t.profilePosition ||"Position",       position || null],
    [t.profileFoot     ||"Dominant Foot",  foot     || null],
    [t.profileClub     ||"Club",           club     || null],
    [t.profileHeight   ||"Height",         height   ? `${height} ${t.cmUnit||"cm"}`           : null],
    [t.profileWeight   ||"Weight",         weight   ? `${weight} ${t.kgUnit||"kg"}`           : null],
  ].filter(([,v]) => v);

  return (
    <div>
      <PageHeader title={t.myProfile} subtitle={t.profileSubtitle} isCoach={false}/>
      <div style={{maxWidth:760,margin:"0 auto"}}>

        {/* ── Avatar + name ─────────────────────────────────────────────── */}
        <div style={{display:"flex",gap:16,alignItems:"center",marginBottom:isMobile?14:24}}>
          <div style={{width:isMobile?54:68,height:isMobile?54:68,borderRadius:"50%",background:avatarBg,display:"flex",alignItems:"center",justifyContent:"center",fontSize:isMobile?20:24,fontWeight:800,color:"#fff",flexShrink:0,boxShadow:`0 4px 14px ${avatarBg}60`}}>
            {initials}
          </div>
          <div>
            <div style={{fontWeight:700,fontSize:isMobile?18:22,color:"#111827"}}>{displayName}</div>
            <div style={{color:"#6b7280",fontSize:13,marginTop:2}}>
              {[position, age ? `${age}${lang==="he"?"":"y"}` : null].filter(Boolean).join(" · ") || displayEmail}
            </div>
            {club && <div style={{fontSize:12,color:"#2563eb",fontWeight:600,marginTop:2}}>⚽ {club}</div>}
          </div>
        </div>

        {/* ── Stats row ─────────────────────────────────────────────────── */}
        <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:isMobile?8:16,marginBottom:isMobile?14:24}}>
          {[
            [t.activePrograms2, programs.length,      Activity,   "#2563eb"],
            [t.sessionsMonth,   workoutLogs.length,   Calendar,   "#1d4ed8"],
            [t.completionRate,  `${completionPct}%`,  TrendingUp, "#7c3aed"],
          ].map(([l,v,Icon,c])=>(
            <Card key={l} style={{textAlign:"center",padding:20}}>
              <Icon size={24} color={c} style={{margin:"0 auto 8px",display:"block"}}/>
              <div style={{fontSize:28,fontWeight:700}}>{v}</div>
              <div style={{fontSize:12,color:"#9ca3af"}}>{l}</div>
            </Card>
          ))}
        </div>

        {/* ── Player Info card (only if onboarding data exists) ────────── */}
        {infoTiles.length > 0 ? (
          <Card style={{padding:20,marginBottom:20}}>
            <div style={{fontWeight:600,fontSize:14,marginBottom:16,display:"flex",alignItems:"center",gap:8}}>
              <User size={16} color="#2563eb"/>
              {t.profileInfo||"Player Info"}
            </div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:10}}>
              {infoTiles.map(([label,value])=>(
                <div key={label} style={{background:"#eff6ff",borderRadius:9,padding:"10px 14px",border:"1px solid #dbeafe"}}>
                  <div style={{fontSize:10,color:"#6b7280",fontWeight:600,marginBottom:4,textTransform:"uppercase",letterSpacing:0.5}}>{label}</div>
                  <div style={{fontWeight:700,fontSize:15,color:"#1e3a5f"}}>{value}</div>
                </div>
              ))}
            </div>
          </Card>
        ) : (
          <Card style={{padding:20,marginBottom:20,background:"#fffbeb",border:"1px solid #fde68a"}}>
            <div style={{display:"flex",alignItems:"center",gap:10,color:"#92400e"}}>
              <span style={{fontSize:20}}>📋</span>
              <div>
                <div style={{fontWeight:600,fontSize:13}}>{lang==="he"?"פרופיל לא הושלם":"Profile not completed"}</div>
                <div style={{fontSize:12,marginTop:2}}>{lang==="he"?"צא ממסך זה ובצע התחברות מחדש להשלמת הפרופיל":"Sign out and sign back in to complete your profile"}</div>
              </div>
            </div>
          </Card>
        )}

        {/* ── Charts ────────────────────────────────────────────────────── */}
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,marginBottom:24}}>
          <Card style={{padding:20}}>
            <div style={{fontWeight:600,fontSize:13,marginBottom:12}}>{t.fatigueChart}</div>
            <ResponsiveContainer width="100%" height={120}>
              <LineChart data={workoutLogs.slice(0,7)}>
                <XAxis dataKey={lang==="he"?"date":"dateEn"} tick={{fontSize:10}}/>
                <YAxis domain={[0,10]} tick={{fontSize:10}}/><Tooltip/>
                <Line type="monotone" dataKey="fatigue" stroke="#ef4444" strokeWidth={2} dot={{r:3}} name={t.fatigue}/>
                <Line type="monotone" dataKey="difficulty" stroke="#f59e0b" strokeWidth={2} dot={{r:3}} strokeDasharray="4 2" name={t.difficulty}/>
              </LineChart>
            </ResponsiveContainer>
          </Card>
          <Card style={{padding:20}}>
            <div style={{fontWeight:600,fontSize:13,marginBottom:12}}>{t.weekComp}</div>
            <div style={{background:"#eff6ff",borderRadius:10,padding:14,marginBottom:10,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <span style={{fontSize:13}}>{t.thisWeekSessions}</span>
              <span style={{fontWeight:700,fontSize:20,color:"#2563eb"}}>{workoutLogs.slice(0,7).length}</span>
            </div>
            <div style={{background:"#f9fafb",borderRadius:10,padding:14,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <span style={{fontSize:13}}>{t.lastWeekSessions}</span>
              <span style={{fontWeight:700,fontSize:20,color:"#6b7280"}}>{workoutLogs.slice(7,14).length}</span>
            </div>
            <div style={{textAlign:"center",marginTop:12,fontSize:13,color:"#2563eb",fontWeight:600}}>{t.sessionsDelta}</div>
          </Card>
        </div>

        {/* ── Performance Tests ─────────────────────────────────────────── */}
        {(()=>{
          // Find the athlete record matching the logged-in user's name
          const myAthleteRecord = athletes.find(a =>
            a.nameEn?.toLowerCase()===displayName.toLowerCase() ||
            a.name===displayName
          );
          const myTests = myAthleteRecord
            ? tests.filter(t=>t.athleteId===myAthleteRecord.id).sort((a,b)=>b.date.localeCompare(a.date))
            : [];
          return (
            <Card style={{padding:20,marginBottom:20}}>
              <div style={{fontWeight:600,fontSize:14,marginBottom:16,display:"flex",alignItems:"center",gap:8}}>
                <span style={{fontSize:18}}>📊</span>
                {lang==="he"?"מבדקי ביצועים":"Performance Tests"}
              </div>
              {myTests.length===0 ? (
                <div style={{textAlign:"center",padding:"20px 0",color:"#9ca3af",fontSize:13}}>
                  {lang==="he"?"המאמן טרם הזין תוצאות מבדקים עבורך":"No test results entered by your coach yet"}
                </div>
              ) : (
                <div style={{overflowX:"auto"}}>
                  <table style={{width:"100%",borderCollapse:"collapse",fontSize:13}}>
                    <thead>
                      <tr style={{borderBottom:"2px solid #e8f0fe"}}>
                        {[
                          lang==="he"?"תאריך":"Date",
                          lang==="he"?"מבדק":"Test",
                          lang==="he"?"תוצאה":"Result",
                          lang==="he"?"הערות":"Notes",
                          "PB"
                        ].map(h=>(
                          <th key={h} style={{padding:"8px 12px",textAlign:lang==="he"?"right":"left",color:"#6b7280",fontWeight:700,fontSize:11,textTransform:"uppercase",letterSpacing:0.5}}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {myTests.map((tst,i)=>(
                        <tr key={tst.id} style={{borderBottom:i<myTests.length-1?"1px solid #f3f4f6":"none",background:i%2===0?"#fafcff":"#fff"}}>
                          <td style={{padding:"10px 12px",color:"#6b7280",whiteSpace:"nowrap"}}>{tst.date}</td>
                          <td style={{padding:"10px 12px",fontWeight:600,color:"#1e3a8a"}}>{tst.test}</td>
                          <td style={{padding:"10px 12px",fontWeight:700,color:"#2563eb"}}>{tst.result}</td>
                          <td style={{padding:"10px 12px",color:"#6b7280",fontSize:12}}>{tst.notes||"—"}</td>
                          <td style={{padding:"10px 12px",textAlign:"center"}}>
                            {tst.pb
                              ? <span style={{background:"#fef3c7",color:"#92400e",fontWeight:700,fontSize:11,borderRadius:6,padding:"2px 8px",border:"1px solid #fde68a"}}>🏅 PB</span>
                              : <span style={{color:"#d1d5db",fontSize:12}}>—</span>
                            }
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </Card>
          );
        })()}

        {/* ── Recent workouts ───────────────────────────────────────────── */}
        <Card style={{padding:20}}>
          <div style={{fontWeight:600,fontSize:14,marginBottom:16}}>{t.recentWorkouts}</div>
          {workoutLogs.length===0 ? (
            <div style={{textAlign:"center",color:"#9ca3af",fontSize:13,padding:"20px 0"}}>
              {lang==="he"?"אין אימונים רשומים עדיין":"No workouts logged yet"}
            </div>
          ) : workoutLogs.slice(0,5).map((w,i)=>(
            <div key={w.id||i} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"12px 0",borderBottom:i<Math.min(workoutLogs.length-1,4)?"1px solid #f3f4f6":"none"}}>
              <div>
                <div style={{fontWeight:600,fontSize:13}}>{lang==="he"?w.program:w.programEn}</div>
                <div style={{fontSize:12,color:"#9ca3af"}}>{lang==="he"?w.date:w.dateEn}</div>
              </div>
              <div style={{display:"flex",gap:12,fontSize:12,color:"#6b7280"}}>
                <span>{t.fatigue}: <strong style={{color:w.fatigue>7?"#ef4444":"#374151"}}>{w.fatigue}/10</strong></span>
                <span>{t.difficulty}: <strong>{w.difficulty}/10</strong></span>
              </div>
            </div>
          ))}
        </Card>

      </div>
    </div>
  );
};

const LogWorkout = ({programs, sessions=[], athleteMe, onLogWorkout, workoutLogs=[], onGoToCalendar}) => {
  const {t,lang} = useLang();
  const today = new Date().toISOString().split("T")[0];
  const myName = athleteMe?.nameEn || defaultAthletes[0].nameEn;

  // Find ALL sessions for today (coach-assigned + self-scheduled)
  const todaySessions = sessions.filter(s=>s.date===today&&(!s.athlete||s.athlete===myName));
  // Coach-assigned ones take priority
  const coachSessions = todaySessions.filter(s=>!s.selfAdded);
  const selfSessions  = todaySessions.filter(s=>s.selfAdded);
  const allTodaySessions = [...coachSessions, ...selfSessions];

  const [selSessionIdx, setSelSessionIdx] = useState(0);
  const todaySession = allTodaySessions[selSessionIdx] || null;
  const todayProg = todaySession ? programs.find(p=>p.name.en===todaySession.program||p.name.he===todaySession.program||p.name[lang]===todaySession.program) : null;
  const sessionExercises = todaySession?.exercises?.length ? todaySession.exercises : (todayProg?.exerciseList||[]);

  const [manualMode,setManualMode] = useState(allTodaySessions.length===0);
  const [selProgId,setSelProgId] = useState(todayProg?.id||programs[0]?.id||"");
  const manualProg = programs.find(p=>p.id===Number(selProgId));
  const activeExercises = manualMode ? (manualProg?.exerciseList||[]) : sessionExercises;

  // Sets log per exercise: {exId: [{reps, weight}, ...]}
  const initLogs = (exs) => {
    const init={};
    exs.forEach(ex=>{init[ex.id]=Array.from({length:Number(ex.sets)||3},()=>({reps:"",weight:""}));});
    return init;
  };
  const [exLogs,setExLogs]=useState(()=>initLogs(activeExercises));

  useEffect(()=>{
    setExLogs(prev=>{
      const next={...prev};
      activeExercises.forEach(ex=>{ if(!next[ex.id]) next[ex.id]=Array.from({length:Number(ex.sets)||3},()=>({reps:"",weight:""})); });
      return next;
    });
  },[selProgId,manualMode]);

  const setLog=(exId,si,field,val)=>setExLogs(prev=>{const sets=[...(prev[exId]||[])];sets[si]={...sets[si],[field]:val};return{...prev,[exId]:sets};});
  const addSet=(exId)=>setExLogs(prev=>({...prev,[exId]:[...(prev[exId]||[]),{reps:"",weight:""}]}));
  const removeSet=(exId,si)=>setExLogs(prev=>({...prev,[exId]:prev[exId].filter((_,i)=>i!==si)}));

  const [fatigue,setFatigue]=useState(5);
  const [difficulty,setDifficulty]=useState(5);
  const [notes,setNotes]=useState("");
  const [saved,setSaved]=useState(false);

  // Game day state
  const isGameDay = todaySession&&!manualMode&&(todaySession.type==="Game"||todaySession.type==="משחק");
  const [minPlayed,setMinPlayed]=useState(90);
  const [gameFeel,setGameFeel]=useState(7);
  const [injuryPain,setInjuryPain]=useState(0);
  const [nextGameDate,setNextGameDate]=useState("");
  const [gameNotes,setGameNotes]=useState("");

  const exName=(ex)=>typeof ex.name==="object"?(ex.name[lang]||ex.name.en):ex.name;
  const exDesc=(ex)=>typeof ex.desc==="object"?(ex.desc[lang]||ex.desc.en||""):ex.desc||"";

  const handleLog=()=>{
    const d=new Date();
    const months={en:["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],he:["ינ׳","פב׳","מרץ","אפר׳","מאי","יוני","יולי","אוג׳","ספ׳","אוק׳","נוב׳","דצ׳"]};
    const progName = manualMode ? (manualProg?.name||{en:"",he:""}) : {en:todaySession?.program||"",he:todaySession?.program||""};
    const entry={
      id:Date.now(),
      date:`${d.getDate()} ${months.he[d.getMonth()]}`,
      dateEn:`${months.en[d.getMonth()]} ${d.getDate()}`,
      program:progName.he||progName.en,
      programEn:progName.en||progName.he,
      fatigue,difficulty,notes,
      exercises:activeExercises.map(ex=>({id:ex.id,name:ex.name,sets:(exLogs[ex.id]||[]).filter(s=>s.reps)}))
    };
    if(onLogWorkout) onLogWorkout(entry);
    setSaved(true);
    setTimeout(()=>setSaved(false),4000);
  };

  const handleGameLog=()=>{
    const d=new Date();
    const months={en:["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],he:["ינ׳","פב׳","מרץ","אפר׳","מאי","יוני","יולי","אוג׳","ספ׳","אוק׳","נוב׳","דצ׳"]};
    const entry={
      id:Date.now(),
      type:"game",
      date:`${d.getDate()} ${months.he[d.getMonth()]}`,
      dateEn:`${months.en[d.getMonth()]} ${d.getDate()}`,
      program:lang==="he"?"משחק":"Game",
      programEn:"Game",
      fatigue:10-gameFeel, difficulty:10-gameFeel,
      minutesPlayed:minPlayed, gameFeel, injuryPain, nextGameDate, notes:gameNotes
    };
    if(onLogWorkout) onLogWorkout(entry);
    setSaved(true);
    setTimeout(()=>setSaved(false),4000);
  };

  return (
    <div>
      <PageHeader title={t.logWorkout} subtitle={t.logSubtitle} isCoach={false}/>
      <div style={{maxWidth:720,margin:"0 auto",display:"flex",flexDirection:"column",gap:16}}>

        {/* Session source card */}
        <Card style={{padding:20}}>
          {allTodaySessions.length>0&&!manualMode ? (
            <div>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
                <div style={{display:"flex",alignItems:"center",gap:10}}>
                  <div style={{width:40,height:40,background:"linear-gradient(135deg,#eff6ff,#dbeafe)",borderRadius:11,display:"flex",alignItems:"center",justifyContent:"center"}}>
                    <Calendar size={18} color="#2563eb"/>
                  </div>
                  <div>
                    <div style={{fontWeight:700,fontSize:14,color:"#1e3a8a"}}>{t.todaySession}</div>
                    <div style={{fontSize:12,color:"#6b7280"}}>{todaySession?.time} · {todaySession?.type}</div>
                  </div>
                </div>
                <div style={{display:"flex",gap:6}}>
                  {onGoToCalendar&&<button onClick={onGoToCalendar}
                    style={{fontSize:11,color:"#7c3aed",background:"#f5f3ff",border:"1px solid #ddd6fe",borderRadius:6,padding:"4px 10px",cursor:"pointer",fontWeight:600}}>
                    📅 {lang==="he"?"לוח שנה":"Calendar"}
                  </button>}
                  <button onClick={()=>setManualMode(true)}
                    style={{fontSize:11,color:"#6b7280",background:"#f9fafb",border:"1px solid #e5e7eb",borderRadius:6,padding:"4px 10px",cursor:"pointer"}}>
                    {t.switchManual}
                  </button>
                </div>
              </div>
              {/* Session picker if multiple sessions today */}
              {allTodaySessions.length>1&&(
                <div style={{display:"flex",gap:6,marginBottom:12,flexWrap:"wrap"}}>
                  {allTodaySessions.map((s,i)=>(
                    <button key={s.id||i} onClick={()=>setSelSessionIdx(i)}
                      style={{fontSize:11,padding:"4px 12px",borderRadius:20,border:`2px solid ${i===selSessionIdx?"#2563eb":"#e5e7eb"}`,background:i===selSessionIdx?"#eff6ff":"#fff",color:i===selSessionIdx?"#2563eb":"#6b7280",cursor:"pointer",fontWeight:600}}>
                      {s.selfAdded?"✏️ ":""}{s.program||s.type} · {s.time}
                    </button>
                  ))}
                </div>
              )}
              <div style={{background:"linear-gradient(90deg,#eff6ff,#f0f9ff)",borderRadius:10,padding:"12px 16px",border:"1px solid #bfdbfe",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                <div>
                  <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:3}}>
                    <div style={{fontWeight:700,fontSize:15,color:"#1e3a8a"}}>{todaySession?.program}</div>
                    {todaySession?.selfAdded
                      ?<span style={{fontSize:10,background:"#f5f3ff",color:"#7c3aed",padding:"2px 7px",borderRadius:10,fontWeight:700,border:"1px solid #ddd6fe"}}>✏️ {t.selfAdded}</span>
                      :<span style={{fontSize:10,background:"#f0f9ff",color:"#0ea5e9",padding:"2px 7px",borderRadius:10,fontWeight:700,border:"1px solid #bae6fd"}}>🏆 {lang==="he"?"מהמאמן":"Coach"}</span>
                    }
                  </div>
                  <div style={{fontSize:12,color:"#2563eb",fontWeight:500}}>
                    📋 {sessionExercises.length} {t.exercisesFromCoach}
                  </div>
                </div>
                <div style={{fontSize:22}}>🏋️</div>
              </div>
            </div>
          ) : (
            <div>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
                <div style={{fontSize:13,fontWeight:600,color:"#374151"}}>{t.todayProgram}</div>
                <div style={{display:"flex",gap:6}}>
                  {onGoToCalendar&&<button onClick={onGoToCalendar}
                    style={{fontSize:11,color:"#7c3aed",background:"#f5f3ff",border:"1px solid #ddd6fe",borderRadius:6,padding:"4px 10px",cursor:"pointer",fontWeight:600}}>
                    📅 {lang==="he"?"הוסף ללוח שנה":"Add to calendar"}
                  </button>}
                  {allTodaySessions.length>0&&<button onClick={()=>setManualMode(false)}
                    style={{fontSize:11,color:"#2563eb",background:"#eff6ff",border:"1px solid #bfdbfe",borderRadius:6,padding:"4px 10px",cursor:"pointer",fontWeight:600}}>
                    {t.backToToday}
                  </button>}
                </div>
              </div>
              {allTodaySessions.length===0&&<div style={{fontSize:12,color:"#9ca3af",marginBottom:8}}>{t.noSessionToday}</div>}
              <select value={selProgId} onChange={e=>setSelProgId(e.target.value)}
                style={{width:"100%",padding:"10px 14px",borderRadius:9,border:"1px solid #e5e7eb",fontSize:13,outline:"none",background:"#fff"}}>
                {programs.map(p=><option key={p.id} value={p.id}>{p.name[lang]||p.name.en}</option>)}
              </select>
            </div>
          )}
        </Card>

        {/* Exercise cards */}
        {activeExercises.length===0&&(
          <Card style={{padding:32,textAlign:"center",color:"#9ca3af"}}>
            <Dumbbell size={40} style={{margin:"0 auto 10px",display:"block",opacity:0.25}}/>
            <div style={{fontSize:14}}>{lang==="he"?"אין תרגילים בתוכנית זו":"No exercises in this program"}</div>
          </Card>
        )}
        {activeExercises.map((ex,ei)=>{
          const logs=exLogs[ex.id]||[];
          const doneCount=logs.filter(s=>s.reps).length;
          return (
            <Card key={ex.id||ei} style={{padding:20}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:10}}>
                <div>
                  <div style={{fontWeight:700,fontSize:15,color:"#1e3a8a"}}>{exName(ex)}</div>
                  <div style={{fontSize:12,color:"#6b7280",marginTop:2}}>
                    🎯 {ex.sets} {lang==="he"?"סטים ×":"sets ×"} {ex.reps} {lang==="he"?"חזרות":"reps"}&nbsp;&nbsp;⏱ {ex.rest}{lang==="he"?"שנ׳":"s"} rest
                  </div>
                </div>
                {doneCount>0&&(
                  <span style={{background:"#f0fdf4",color:"#16a34a",fontSize:11,fontWeight:700,padding:"3px 8px",borderRadius:20,border:"1px solid #bbf7d0"}}>
                    ✓ {doneCount}/{logs.length}
                  </span>
                )}
              </div>
              <div style={{display:"grid",gridTemplateColumns:"34px 1fr 1fr 28px",gap:6,marginBottom:6,paddingBottom:6,borderBottom:"1px solid #f5f8ff"}}>
                {[t.set,t.reps,t.weight,""].map((h,i)=>(
                  <div key={i} style={{fontSize:10,color:"#9ca3af",fontWeight:700,textAlign:i===0?"center":"left"}}>{h}</div>
                ))}
              </div>
              {logs.map((row,si)=>(
                <div key={si} style={{display:"grid",gridTemplateColumns:"34px 1fr 1fr 28px",gap:6,marginBottom:7,alignItems:"center"}}>
                  <div style={{width:28,height:28,background:row.reps?"#2563eb":"#f3f4f6",borderRadius:7,display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:700,color:row.reps?"#fff":"#9ca3af",margin:"0 auto",transition:"all 0.2s"}}>{si+1}</div>
                  <input value={row.reps} onChange={e=>setLog(ex.id,si,"reps",e.target.value)}
                    placeholder="—" type="number" min={0}
                    style={{padding:"8px 10px",borderRadius:8,border:`1.5px solid ${row.reps?"#bfdbfe":"#e5e7eb"}`,fontSize:13,outline:"none",width:"100%",boxSizing:"border-box",background:row.reps?"#fafcff":"#fff",transition:"border 0.15s"}}/>
                  <input value={row.weight} onChange={e=>setLog(ex.id,si,"weight",e.target.value)}
                    placeholder="—" type="number" min={0} step={0.5}
                    style={{padding:"8px 10px",borderRadius:8,border:`1.5px solid ${row.weight?"#bfdbfe":"#e5e7eb"}`,fontSize:13,outline:"none",width:"100%",boxSizing:"border-box",background:row.weight?"#fafcff":"#fff",transition:"border 0.15s"}}/>
                  <button onClick={()=>removeSet(ex.id,si)}
                    style={{background:"transparent",border:"none",cursor:"pointer",color:"#d1d5db",fontSize:14,padding:0,display:"flex",alignItems:"center",justifyContent:"center",lineHeight:1}}>✕</button>
                </div>
              ))}
              <button onClick={()=>addSet(ex.id)}
                style={{color:"#2563eb",background:"transparent",border:"none",cursor:"pointer",fontSize:12,fontWeight:600,display:"flex",alignItems:"center",gap:4,marginTop:4}}>
                <Plus size={13}/>{t.addSet}
              </button>
              {exDesc(ex)&&(
                <div style={{marginTop:12,padding:"10px 14px",background:"#f8fbff",borderRadius:9,fontSize:12,color:"#374151",lineHeight:1.6,borderLeft:"3px solid #93c5fd"}}>
                  💡 {exDesc(ex)}
                </div>
              )}
            </Card>
          );
        })}

        {isGameDay ? (
          /* ── GAME DAY QUESTIONNAIRE ─────────────────────────────────── */
          <>
            <Card style={{padding:20,background:"linear-gradient(135deg,#fef2f2,#fff7ed)",border:"1.5px solid #fecaca"}}>
              <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:18}}>
                <div style={{fontSize:28}}>⚽</div>
                <div>
                  <div style={{fontWeight:800,fontSize:16,color:"#dc2626"}}>{t.gameDay}</div>
                  <div style={{fontSize:12,color:"#6b7280"}}>{todaySession.program||todaySession.type} · {todaySession.time}</div>
                </div>
              </div>

              {/* Minutes played */}
              <div style={{marginBottom:20}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
                  <span style={{fontWeight:600,fontSize:13}}>{t.minutesPlayed}</span>
                  <span style={{fontWeight:800,fontSize:22,color:"#dc2626"}}>{minPlayed}<span style={{fontSize:12,fontWeight:400,color:"#9ca3af"}}> min</span></span>
                </div>
                <input type="range" min={0} max={120} step={5} value={minPlayed} onChange={e=>setMinPlayed(Number(e.target.value))}
                  style={{width:"100%",accentColor:"#dc2626",height:6}}/>
                <div style={{display:"flex",justifyContent:"space-between",fontSize:11,color:"#9ca3af",marginTop:5}}><span>0</span><span>30</span><span>60</span><span>90</span><span>120</span></div>
              </div>

              {/* How did you feel */}
              <div style={{marginBottom:20}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
                  <span style={{fontWeight:600,fontSize:13}}>{t.howFeltGame}</span>
                  <span style={{fontWeight:800,fontSize:22,color:"#2563eb"}}>{gameFeel}<span style={{fontSize:12,fontWeight:400,color:"#9ca3af"}}>/10</span></span>
                </div>
                <input type="range" min={1} max={10} value={gameFeel} onChange={e=>setGameFeel(Number(e.target.value))}
                  style={{width:"100%",accentColor:"#2563eb",height:6}}/>
                <div style={{display:"flex",justifyContent:"space-between",fontSize:11,color:"#9ca3af",marginTop:5}}>
                  <span>{lang==="he"?"גרוע":"Poor"}</span><span>{lang==="he"?"מצוין":"Excellent"}</span>
                </div>
              </div>

              {/* Injury pain */}
              <div style={{marginBottom:20}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
                  <span style={{fontWeight:600,fontSize:13}}>{t.injuryPain}</span>
                  <span style={{fontWeight:800,fontSize:22,color:injuryPain===0?"#22c55e":injuryPain<=3?"#f59e0b":"#ef4444"}}>
                    {injuryPain===0?(lang==="he"?"✓ ללא":"✓ None"):injuryPain}
                    {injuryPain>0&&<span style={{fontSize:12,fontWeight:400,color:"#9ca3af"}}>/10</span>}
                  </span>
                </div>
                <input type="range" min={0} max={10} value={injuryPain} onChange={e=>setInjuryPain(Number(e.target.value))}
                  style={{width:"100%",accentColor:injuryPain===0?"#22c55e":injuryPain<=3?"#f59e0b":"#ef4444",height:6}}/>
                <div style={{display:"flex",justifyContent:"space-between",fontSize:11,color:"#9ca3af",marginTop:5}}>
                  <span>{t.noInjury}</span><span>{t.painMax}</span>
                </div>
              </div>

              {/* Next game */}
              <div style={{marginBottom:16}}>
                <label style={{display:"block",fontSize:12,fontWeight:600,color:"#374151",marginBottom:6}}>{t.nextGame}</label>
                <input type="date" value={nextGameDate} onChange={e=>setNextGameDate(e.target.value)}
                  style={{width:"100%",padding:"9px 12px",borderRadius:9,border:"1px solid #e5e7eb",fontSize:13,outline:"none",boxSizing:"border-box"}}/>
              </div>

              {/* Notes */}
              <div>
                <label style={{display:"block",fontSize:12,fontWeight:600,color:"#374151",marginBottom:6}}>{t.gameNotes}</label>
                <textarea value={gameNotes} onChange={e=>setGameNotes(e.target.value)}
                  placeholder={lang==="he"?"כאבים, ביצועים, אירועים בולטים...":"Pain, performance, notable events..."}
                  style={{width:"100%",padding:"10px 12px",borderRadius:9,border:"1px solid #e5e7eb",fontSize:13,resize:"vertical",minHeight:80,outline:"none",fontFamily:"inherit",boxSizing:"border-box",lineHeight:1.6}}/>
              </div>
            </Card>

            <GreenBtn label={t.submitGame} onClick={handleGameLog} icon={<CheckCircle size={16}/>}/>
          </>
        ) : (
          /* ── TRAINING DAY: Fatigue + Notes ──────────────────────────── */
          <>
            {/* Fatigue & Difficulty */}
            <Card style={{padding:20}}>
              <div style={{fontWeight:700,fontSize:14,color:"#1e3a8a",marginBottom:18}}>{t.howFeel}</div>
              {[[t.fatigueLevel,fatigue,setFatigue,"#ef4444",t.fresh,t.exhausted],[t.workoutDifficulty,difficulty,setDifficulty,"#7c3aed",t.easy,t.veryHard]].map(([label,val,setter,color,lo,hi])=>(
                <div key={label} style={{marginBottom:20}}>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
                    <span style={{fontWeight:600,fontSize:13}}>{label}</span>
                    <span style={{fontWeight:800,fontSize:20,color}}>{val}<span style={{fontSize:12,fontWeight:400,color:"#9ca3af"}}>/10</span></span>
                  </div>
                  <input type="range" min={1} max={10} value={val} onChange={e=>setter(Number(e.target.value))} style={{width:"100%",accentColor:color,height:6}}/>
                  <div style={{display:"flex",justifyContent:"space-between",fontSize:11,color:"#9ca3af",marginTop:5}}><span>{lo}</span><span>{hi}</span></div>
                </div>
              ))}
            </Card>

            {/* Notes */}
            <Card style={{padding:20}}>
              <div style={{display:"flex",gap:8,alignItems:"center",marginBottom:10}}>
                <span style={{fontSize:16}}>💬</span>
                <span style={{fontWeight:700,fontSize:14,color:"#1e3a8a"}}>{t.notesCoach}</span>
              </div>
              <textarea value={notes} onChange={e=>setNotes(e.target.value)} placeholder={t.notesPlaceholder}
                style={{width:"100%",padding:"10px 12px",borderRadius:9,border:"1px solid #e5e7eb",fontSize:13,resize:"vertical",minHeight:88,outline:"none",fontFamily:"inherit",boxSizing:"border-box",lineHeight:1.6}}/>
              <div style={{fontSize:12,color:"#9ca3af",marginTop:6}}>{t.notesSent}</div>
            </Card>

            <GreenBtn label={t.logBtn} onClick={handleLog} icon={<CheckCircle size={16}/>}/>
          </>
        )}

        {saved&&(
          <div style={{background:"linear-gradient(90deg,#f0fdf4,#ecfdf5)",border:"1px solid #86efac",borderRadius:12,padding:"14px 20px",textAlign:"center",fontSize:15,fontWeight:700,color:"#15803d",display:"flex",alignItems:"center",justifyContent:"center",gap:8}}>
            <CheckCircle size={18} color="#16a34a"/>{isGameDay?t.gameReportSaved:t.workoutLogged}
          </div>
        )}

        {/* Recent workouts */}
        {workoutLogs.length>0&&(
          <Card style={{padding:20}}>
            <div style={{fontWeight:700,fontSize:13,color:"#1e3a8a",marginBottom:12}}>{t.recentWorkouts}</div>
            {workoutLogs.slice(0,4).map((w,i)=>(
              <div key={w.id||i} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"9px 0",borderBottom:i<3?"1px solid #f5f8ff":"none"}}>
                <div>
                  <div style={{fontWeight:600,fontSize:13,color:"#374151"}}>{lang==="he"?w.program:w.programEn}</div>
                  <div style={{fontSize:11,color:"#9ca3af"}}>{lang==="he"?w.date:w.dateEn}</div>
                </div>
                <div style={{display:"flex",gap:10,fontSize:12,color:"#6b7280"}}>
                  <span title={t.fatigue}>😮‍💨 {w.fatigue}/10</span>
                  <span title={t.difficulty}>💪 {w.difficulty}/10</span>
                </div>
              </div>
            ))}
          </Card>
        )}
      </div>
    </div>
  );
};

const MyPrograms = ({programs}) => {
  const {t,lang} = useLang();
  const isMobile = useIsMobile();
  const [selected, setSelected] = useState(null);
  return (
    <div>
      <PageHeader title={t.myPrograms} subtitle={t.myProgramsSubtitle} isCoach={false}/>
      {programs.length===0
        ?<div style={{textAlign:"center",padding:"60px 0",color:"#9ca3af"}}><Dumbbell size={48} style={{margin:"0 auto 12px",display:"block",opacity:0.3}}/><div style={{fontWeight:600}}>{lang==="he"?"אין תוכניות עדיין":"No programs yet"}</div></div>
        :<div style={{display:"grid",gridTemplateColumns:isMobile?"1fr":"1fr 1fr",gap:isMobile?10:16}}>
            {programs.slice(0,6).map(p=>(
              <Card key={p.id} hover onClick={()=>setSelected(p)} style={{cursor:"pointer"}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:8}}>
                  <TagBadge label={p.tag[lang]} color={p.tagColor}/>
                  <span style={{fontSize:11,color:"#bfdbfe",background:"#eff6ff",borderRadius:5,padding:"2px 7px"}}>{(p.exerciseList||[]).length} {t.exercises}</span>
                </div>
                <div style={{fontWeight:700,fontSize:16,margin:"6px 0 6px",color:"#1e3a8a"}}>{p.name[lang]}</div>
                <p style={{fontSize:13,color:"#6b7280",margin:"0 0 12px",lineHeight:1.5}}>{p.desc[lang]}</p>
                <ProgressBar value={defaultAthletes[0].completion} color={p.tagColor}/>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginTop:8}}>
                  <span style={{fontSize:12,color:"#9ca3af"}}>{defaultAthletes[0].completion}% {t.complete}</span>
                  <span style={{fontSize:12,color:"#2563eb",fontWeight:600}}>{t.clickToView} →</span>
                </div>
              </Card>
            ))}
          </div>
      }
      {selected&&<ProgramDetailModal program={selected} onClose={()=>setSelected(null)} isCoach={false}/>}
    </div>
  );
};

const MyCalendar = ({sessions,programs,athletes,onAddSession,athleteMe,onGoToLog,onUpdateSession}) => {
  const {t,lang} = useLang();
  const now = new Date();
  const todayStr = now.toISOString().split("T")[0];
  const [viewMode,setViewMode]=useState("week"); // default weekly
  const [weekStart,setWeekStart]=useState(()=>getMonWeekStart(now));
  const [slotPreDate,setSlotPreDate]=useState(null);
  const [slotPreTime,setSlotPreTime]=useState(null);
  const [viewM,setViewM]=useState(now.getMonth());
  const [viewY,setViewY]=useState(now.getFullYear());
  const [selDay,setSelDay]=useState(now.getDate());
  const [addingLocal,setAddingLocal]=useState(false);
  const prevMonth=()=>{if(viewM===0){setViewM(11);setViewY(y=>y-1);}else setViewM(m=>m-1);setSelDay(1);};
  const nextMonth=()=>{if(viewM===11){setViewM(0);setViewY(y=>y+1);}else setViewM(m=>m+1);setSelDay(1);};
  const pad=n=>String(n).padStart(2,"0");
  const selDate=`${viewY}-${pad(viewM+1)}-${pad(selDay)}`;
  const myName=athleteMe?.nameEn||defaultAthletes[0].nameEn;
  // All sessions for this athlete (coach-assigned + self-added)
  const mySessions=sessions.filter(s=>!s.athlete||s.athlete===myName||s.athlete==="Team");
  const daySessions=mySessions.filter(s=>s.date===selDate);
  const isToday=selDate===todayStr;
  const typeColor={Training:"#2563eb",Game:"#ef4444",Practice:"#8b5cf6",Recovery:"#f59e0b",אימון:"#2563eb",משחק:"#ef4444","אימון קבוצתי":"#8b5cf6",התאוששות:"#f59e0b"};

  // Local AddSessionModal wrapper that pre-fills the selected date
  const MyCalendar_onUpdateSession = onUpdateSession;
  const LocalAddSession = () => {
    const {t:lt,lang:ll} = useLang();
    const [form,setLocalForm]=useState({date:slotPreDate||selDate,time:slotPreTime||"09:00",type:lt.sessionTypes[0],program:"",athlete:myName});
    const setF=(k,v)=>setLocalForm(f=>({...f,[k]:v}));
    const handleSave=()=>{onAddSession({id:Date.now(),...form,selfAdded:true});setAddingLocal(false);};
    return (
      <div style={{position:"fixed",inset:0,zIndex:300,display:"flex",alignItems:"center",justifyContent:"center",background:"rgba(0,0,0,0.5)"}}>
        <div style={{background:"#fff",borderRadius:18,padding:28,width:460,boxShadow:"0 24px 64px rgba(0,0,0,0.2)"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20}}>
            <div>
              <h2 style={{margin:0,fontSize:18,fontWeight:700,color:"#1e3a8a"}}>{lt.selfSchedule}</h2>
              <div style={{fontSize:12,color:"#6b7280",marginTop:2}}>📅 {selDay} {lt.months[viewM]} {viewY}</div>
            </div>
            <button onClick={()=>setAddingLocal(false)} style={{background:"#f3f4f6",border:"none",borderRadius:8,padding:8,cursor:"pointer"}}><X size={18}/></button>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:14}}>
            <div>
              <label style={{fontSize:12,fontWeight:600,color:"#374151",display:"block",marginBottom:5}}>{lt.sessionDate}</label>
              <input type="date" value={form.date} onChange={e=>setF("date",e.target.value)} style={{width:"100%",padding:"9px 12px",borderRadius:9,border:"1px solid #e5e7eb",fontSize:13,outline:"none",boxSizing:"border-box"}}/>
            </div>
            <div>
              <label style={{fontSize:12,fontWeight:600,color:"#374151",display:"block",marginBottom:5}}>{lt.sessionTime}</label>
              <input type="time" value={form.time} onChange={e=>setF("time",e.target.value)} style={{width:"100%",padding:"9px 12px",borderRadius:9,border:"1px solid #e5e7eb",fontSize:13,outline:"none",boxSizing:"border-box"}}/>
            </div>
          </div>
          <div style={{marginBottom:14}}>
            <label style={{fontSize:12,fontWeight:600,color:"#374151",display:"block",marginBottom:5}}>{lt.sessionType}</label>
            <div style={{display:"flex",gap:7,flexWrap:"wrap"}}>
              {lt.sessionTypes.map((st,i)=>{const cols=["#2563eb","#ef4444","#8b5cf6","#f59e0b"];const c=cols[i]||"#2563eb";return(
                <div key={st} onClick={()=>setF("type",st)} style={{padding:"5px 13px",borderRadius:20,cursor:"pointer",border:`2px solid ${form.type===st?c:"#e5e7eb"}`,background:form.type===st?`${c}12`:"#fff",fontSize:12,fontWeight:600,color:form.type===st?c:"#6b7280"}}>{st}</div>
              );})}
            </div>
          </div>
          <div style={{marginBottom:18}}>
            <label style={{fontSize:12,fontWeight:600,color:"#374151",display:"block",marginBottom:5}}>{lt.sessionProgram}</label>
            <select value={form.program} onChange={e=>setF("program",e.target.value)} style={{width:"100%",padding:"9px 12px",borderRadius:9,border:"1px solid #e5e7eb",fontSize:13,outline:"none",background:"#fff"}}>
              <option value="">{ll==="he"?"ללא תוכנית":"No program"}</option>
              {programs.map(p=><option key={p.id} value={p.name[ll]||p.name.en}>{p.name[ll]||p.name.en}</option>)}
            </select>
          </div>
          <div style={{display:"flex",justifyContent:"flex-end",gap:10}}>
            <button onClick={()=>setAddingLocal(false)} style={{padding:"9px 20px",borderRadius:9,border:"1px solid #e5e7eb",background:"#fff",cursor:"pointer",fontSize:13,fontWeight:600,color:"#6b7280"}}>{lt.cancel}</button>
            <button onClick={handleSave} style={{padding:"9px 22px",borderRadius:9,border:"none",background:"linear-gradient(135deg,#2563eb,#1d4ed8)",color:"#fff",fontSize:13,fontWeight:700,cursor:"pointer",boxShadow:"0 4px 12px #2563eb40"}}>{lt.add}</button>
          </div>
        </div>
      </div>
    );
  };

  const prevWeek=()=>setWeekStart(d=>{const nd=new Date(d);nd.setDate(nd.getDate()-7);return nd;});
  const nextWeek=()=>setWeekStart(d=>{const nd=new Date(d);nd.setDate(nd.getDate()+7);return nd;});

  const ViewToggle = () => (
    <div style={{display:"flex",background:"#f0f5ff",borderRadius:9,padding:3,gap:3}}>
      {[["month",t.monthlyView,"📅"],["week",t.weeklyView,"📆"]].map(([mode,label,icon])=>(
        <button key={mode} onClick={()=>setViewMode(mode)}
          style={{padding:"5px 12px",borderRadius:7,border:"none",fontSize:11,fontWeight:600,cursor:"pointer",
                  background:viewMode===mode?"#2563eb":"transparent",color:viewMode===mode?"#fff":"#6b7280",transition:"all 0.15s"}}>
          {icon} {label}
        </button>
      ))}
    </div>
  );

  return (
    <div>
      <PageHeader title={t.myCalendar} subtitle={t.myCalSubtitle} isCoach={false}
        action={<div style={{display:"flex",gap:8,alignItems:"center"}}><ViewToggle/><GreenBtn label={t.selfSchedule} onClick={()=>setAddingLocal(true)} icon={<Plus size={14}/>}/></div>}/>

      {viewMode==="week" ? (
        <WeeklyView sessions={mySessions} t={t} lang={lang} weekStart={weekStart}
          onPrev={prevWeek} onNext={nextWeek} isCoach={false}
          onSlotClick={(date,time)=>{setSlotPreDate(date);setSlotPreTime(time);setAddingLocal(true);}}
          onUpdateSession={onUpdateSession}/>
      ) : (
      <div style={{display:"grid",gridTemplateColumns:"1fr 300px",gap:16}}>
        {/* Calendar */}
        <Card style={{padding:24}}>
          <MiniCalendar viewM={viewM} viewY={viewY} selectedDay={selDay} onSelectDay={setSelDay}
            sessions={mySessions} t={t} lang={lang} onPrev={prevMonth} onNext={nextMonth}/>
        </Card>
        {/* Day panel */}
        <div style={{display:"flex",flexDirection:"column",gap:12}}>
          <Card style={{padding:18}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
              <div>
                <div style={{fontWeight:700,fontSize:14,color:"#1e3a8a"}}>{selDay} {t.months[viewM]}</div>
                {isToday&&<div style={{fontSize:11,color:"#2563eb",fontWeight:600,marginTop:2}}>● {t.today}</div>}
              </div>
              <button onClick={()=>setAddingLocal(true)}
                style={{background:"linear-gradient(135deg,#2563eb,#1d4ed8)",border:"none",borderRadius:8,padding:"6px 12px",fontSize:11,fontWeight:700,color:"#fff",cursor:"pointer",display:"flex",alignItems:"center",gap:4,boxShadow:"0 3px 8px #2563eb30"}}>
                <Plus size={11}/>{t.selfSchedule}
              </button>
            </div>
            {daySessions.length===0
              ?<div style={{color:"#93c5fd",fontSize:12,textAlign:"center",padding:"20px 0",background:"#f8fbff",borderRadius:8,border:"1px dashed #bfdbfe"}}>{t.noOtherSessions}</div>
              :daySessions.map((s,i)=>{
                const c=typeColor[s.type]||"#2563eb";
                return (
                  <div key={s.id||i} style={{background:`${c}0d`,borderLeft:`3px solid ${c}`,borderRadius:10,padding:"10px 12px",marginBottom:8,position:"relative"}}>
                    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:4}}>
                      <TagBadge label={s.type} color={c}/>
                      <span style={{fontSize:11,color:"#9ca3af"}}>{s.time}</span>
                    </div>
                    <div style={{fontWeight:700,fontSize:13,color:"#1e3a8a",marginBottom:3}}>{s.program||s.type}</div>
                    {s.exercises?.length>0&&(
                      <div style={{fontSize:11,color:"#2563eb",fontWeight:500,marginBottom:3}}>
                        📋 {s.exercises.length} {lang==="he"?"תרגילים":"exercises"}:&nbsp;
                        {s.exercises.slice(0,2).map(ex=>typeof ex.name==="object"?(ex.name[lang]||ex.name.en):ex.name).join(" · ")}
                        {s.exercises.length>2&&" ..."}
                      </div>
                    )}
                    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginTop:4}}>
                      {s.selfAdded
                        ?<span style={{fontSize:10,color:"#7c3aed",fontWeight:600}}>✏️ {t.selfAdded}</span>
                        :<span style={{fontSize:10,color:"#0ea5e9",fontWeight:600}}>🏆 {lang==="he"?"מהמאמן":"From coach"}</span>
                      }
                      {isToday&&onGoToLog&&(
                        <button onClick={onGoToLog}
                          style={{fontSize:10,fontWeight:700,color:"#fff",background:"linear-gradient(135deg,#2563eb,#1d4ed8)",border:"none",borderRadius:6,padding:"3px 9px",cursor:"pointer",display:"flex",alignItems:"center",gap:3}}>
                          <Activity size={9}/>💪 {lang==="he"?"רשום אימון":"Log Workout"}
                        </button>
                      )}
                    </div>
                  </div>
                );
              })
            }
          </Card>
          {/* Upcoming sessions */}
          <Card style={{padding:16}}>
            <div style={{fontWeight:700,fontSize:12,color:"#1e3a8a",marginBottom:10}}>{lang==="he"?"אימונים קרובים":"Upcoming sessions"}</div>
            {mySessions.filter(s=>s.date>=todayStr).sort((a,b)=>a.date.localeCompare(b.date)).slice(0,5).map((s,i)=>{
              const c=typeColor[s.type]||"#2563eb";
              const isSessionToday=s.date===todayStr;
              return (
                <div key={s.id||i} style={{display:"flex",gap:10,alignItems:"center",padding:"7px 0",borderBottom:i<4?"1px solid #f5f8ff":"none"}}>
                  <div style={{width:8,height:8,borderRadius:"50%",background:c,flexShrink:0}}/>
                  <div style={{flex:1}}>
                    <div style={{fontSize:12,fontWeight:600,color:"#1e3a8a"}}>{s.program||s.type}</div>
                    <div style={{fontSize:10,color:"#9ca3af"}}>{s.date===todayStr?(lang==="he"?"היום":"Today"):s.date} · {s.time}</div>
                  </div>
                  {s.selfAdded&&<span style={{fontSize:9,color:"#7c3aed",background:"#f5f3ff",padding:"2px 5px",borderRadius:4,fontWeight:600}}>✏️</span>}
                  {isSessionToday&&onGoToLog&&<button onClick={onGoToLog} style={{fontSize:9,color:"#fff",background:"#2563eb",border:"none",borderRadius:5,padding:"2px 7px",cursor:"pointer",fontWeight:700}}>▶ {lang==="he"?"רשום":"Log"}</button>}
                </div>
              );
            })}
            {mySessions.filter(s=>s.date>=todayStr).length===0&&(
              <div style={{fontSize:12,color:"#9ca3af",textAlign:"center",padding:"12px 0"}}>{lang==="he"?"אין אימונים קרובים":"No upcoming sessions"}</div>
            )}
          </Card>
        </div>
      </div>
      )} {/* end month view */}
      {addingLocal&&<LocalAddSession/>}
    </div>
  );
};

// ─── ADD PAYMENT MODAL ───────────────────────────────────────────────────────
const AddPaymentModal = ({onClose, onAdd, athletes}) => {
  const {t, lang} = useLang();
  const [form, setForm] = useState({
    athleteId: athletes[0]?.id || "",
    amount: "400",
    date: new Date().toISOString().slice(0,10),
    monthIdx: new Date().getMonth(),
    method: t.paymentMethods[0],
    notes: ""
  });
  const set = (k,v) => setForm(f=>({...f,[k]:v}));
  const handleSave = () => {
    if (!form.amount || !form.athleteId) return;
    onAdd({
      id: Date.now(),
      athleteId: Number(form.athleteId),
      amount: Number(form.amount),
      date: form.date,
      month: T.en.paymentMonths[form.monthIdx],
      monthIdx: Number(form.monthIdx),
      method: form.method,
      notes: form.notes
    });
    onClose();
  };
  return (
    <Modal title={t.addPaymentTitle} onClose={onClose}>
      <Field label={t.paymentAthlete}>
        <Select value={form.athleteId} onChange={e=>set("athleteId",e.target.value)}
          options={athletes.map(a=>({value:a.id, label:lang==="he"?a.name:a.nameEn}))}/>
      </Field>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
        <Field label={`${t.paymentAmount} (${t.currency})`}>
          <Input type="number" min={1} value={form.amount} onChange={e=>set("amount",e.target.value)}/>
        </Field>
        <Field label={t.paymentDate}>
          <Input type="date" value={form.date} onChange={e=>set("date",e.target.value)}/>
        </Field>
      </div>
      <Field label={t.paymentMonth}>
        <Select value={form.monthIdx} onChange={e=>set("monthIdx",e.target.value)}
          options={t.paymentMonths.map((m,i)=>({value:i,label:m}))}/>
      </Field>
      <Field label={t.paymentMethod}>
        <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
          {t.paymentMethods.map(m=>(
            <div key={m} onClick={()=>set("method",m)}
              style={{padding:"6px 14px",borderRadius:20,cursor:"pointer",border:`2px solid ${form.method===m?"#2563eb":"#e5e7eb"}`,background:form.method===m?"#eff6ff":"#fff",fontSize:12,fontWeight:600,color:form.method===m?"#2563eb":"#6b7280",transition:"all 0.15s"}}>
              {m==="Cash"||m==="מזומן"?"💵":m==="Bank Transfer"||m==="העברה בנקאית"?"🏦":m==="Credit Card"||m==="כרטיס אשראי"?"💳":"📝"} {m}
            </div>
          ))}
        </div>
      </Field>
      <Field label={t.paymentNotes}>
        <Input placeholder={lang==="he"?"הערה אופציונלית...":"Optional note..."} value={form.notes} onChange={e=>set("notes",e.target.value)}/>
      </Field>
      <div style={{display:"flex",gap:10,marginTop:8,justifyContent:"flex-end"}}>
        <button onClick={onClose} style={{padding:"9px 20px",borderRadius:8,border:"1px solid #e5e7eb",background:"#fff",cursor:"pointer",fontSize:13,fontWeight:500}}>{t.cancel}</button>
        <GreenBtn label={t.save} onClick={handleSave} icon={<Save size={15}/>}/>
      </div>
    </Modal>
  );
};

// ─── PAYMENTS PAGE ────────────────────────────────────────────────────────────
const PaymentsPage = ({athletes, payments, fees, setFees, onOpenModal}) => {
  const {t, lang} = useLang();
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterMonth, setFilterMonth] = useState(3); // April
  const [editingFee, setEditingFee] = useState(null);
  const [feeInput, setFeeInput] = useState("");

  const currentMonthPayments = payments.filter(p => p.monthIdx === filterMonth);

  const getAthleteStatus = (athleteId) => {
    const fee = fees[athleteId] || 400;
    const paid = currentMonthPayments.filter(p=>p.athleteId===athleteId).reduce((s,p)=>s+p.amount,0);
    if (paid === 0) {
      const today = new Date();
      return { status: today.getDate() > 10 ? "overdue" : "unpaid", paid: 0, fee, debt: fee };
    }
    if (paid >= fee) return { status:"paid", paid, fee, debt: 0 };
    return { status:"partial", paid, fee, debt: fee - paid };
  };

  const statusColor = { paid:"#2563eb", unpaid:"#9ca3af", partial:"#f59e0b", overdue:"#ef4444" };
  const statusLabel = {
    paid:    { en:"Paid",    he:"שולם"     },
    unpaid:  { en:"Unpaid",  he:"לא שולם"  },
    partial: { en:"Partial", he:"חלקי"     },
    overdue: { en:"Overdue", he:"באיחור"   },
  };

  const athleteRows = athletes.map(a => ({ ...a, ...getAthleteStatus(a.id) }));
  const filtered = filterStatus === "all" ? athleteRows : athleteRows.filter(a=>a.status===filterStatus);

  const totalFees = athletes.reduce((s,a)=>(s + (fees[a.id]||400)), 0);
  const totalCollected = athletes.reduce((s,a)=>{
    const { paid } = getAthleteStatus(a.id);
    return s + paid;
  }, 0);
  const paidCount = athleteRows.filter(a=>a.status==="paid").length;
  const outstanding = totalFees - totalCollected;

  const methodIcon = m => m==="Cash"||m==="מזומן"?"💵":m==="Bank Transfer"||m==="העברה בנקאית"?"🏦":m==="Credit Card"||m==="כרטיס אשראי"?"💳":"📝";

  return (
    <div>
      <PageHeader title={t.payments} subtitle={t.paymentsSubtitle}
        action={<GreenBtn label={t.addPayment} onClick={onOpenModal} icon={<CreditCard size={15}/>}/>}/>

      {/* Summary cards */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:16,marginBottom:24}}>
        {[
          {label:t.totalCollected, value:`${t.currency}${totalCollected.toLocaleString()}`, color:"#2563eb", icon:"💰"},
          {label:t.outstanding,    value:`${t.currency}${outstanding.toLocaleString()}`,    color:"#ef4444", icon:"⚠️"},
          {label:t.paidThisMonth,  value:`${paidCount}/${athletes.length}`,                 color:"#1d4ed8", icon:"✅"},
          {label:lang==="he"?"דמי מנוי ממוצע":"Avg Monthly Fee", value:`${t.currency}${Math.round(totalFees/athletes.length)}`, color:"#7c3aed", icon:"📋"},
        ].map(({label,value,color,icon})=>(
          <Card key={label}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
              <div>
                <div style={{color:"#6b7280",fontSize:12,marginBottom:6}}>{label}</div>
                <div style={{fontSize:24,fontWeight:700,color}}>{value}</div>
              </div>
              <span style={{fontSize:24}}>{icon}</span>
            </div>
          </Card>
        ))}
      </div>

      {/* Filters */}
      <div style={{display:"flex",gap:12,marginBottom:20,alignItems:"center"}}>
        <select value={filterMonth} onChange={e=>setFilterMonth(Number(e.target.value))}
          style={{padding:"9px 14px",borderRadius:8,border:"1px solid #e5e7eb",fontSize:13,cursor:"pointer",background:"#fff"}}>
          {t.paymentMonths.map((m,i)=><option key={i} value={i}>{m}</option>)}
        </select>
        <div style={{display:"flex",gap:8}}>
          {["all","paid","partial","unpaid","overdue"].map(s=>{
            const c = s==="all"?"#6b7280":statusColor[s];
            const lbl = s==="all"?(lang==="he"?"הכל":"All"):statusLabel[s]?.[lang]||s;
            return (
              <div key={s} onClick={()=>setFilterStatus(s)}
                style={{padding:"6px 14px",borderRadius:20,cursor:"pointer",border:`2px solid ${filterStatus===s?c:"#e5e7eb"}`,background:filterStatus===s?`${c}12`:"#fff",fontSize:12,fontWeight:600,color:filterStatus===s?c:"#6b7280",transition:"all 0.15s"}}>
                {lbl}
              </div>
            );
          })}
        </div>
      </div>

      {/* Athlete payment table */}
      <Card style={{padding:0,overflow:"hidden",marginBottom:24}}>
        <table style={{width:"100%",borderCollapse:"collapse"}}>
          <thead>
            <tr style={{background:"#f9fafb"}}>
              {[t.athlete, t.monthlyFee, lang==="he"?"שולם החודש":"Paid This Month", lang==="he"?"יתרה":"Balance", t.lastPayment, t.method, ""].map((h,i)=>(
                <th key={i} style={{padding:"12px 16px",textAlign:"left",fontSize:12,fontWeight:600,color:"#6b7280",borderBottom:"1px solid #f0f0f0"}}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map(a => {
              const lastPay = payments.filter(p=>p.athleteId===a.id).sort((x,y)=>y.date.localeCompare(x.date))[0];
              const sc = statusColor[a.status];
              return (
                <tr key={a.id} style={{borderBottom:"1px solid #f9fafb"}}
                  onMouseEnter={e=>e.currentTarget.style.background="#fafafa"}
                  onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
                  <td style={{padding:"14px 16px"}}>
                    <div style={{display:"flex",alignItems:"center",gap:10}}>
                      <Avatar a={a} size={32}/>
                      <div>
                        <div style={{fontWeight:600,fontSize:13}}>{lang==="he"?a.name:a.nameEn}</div>
                        <div style={{fontSize:11,color:"#9ca3af"}}>{lang==="he"?a.position:a.positionEn}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{padding:"14px 16px"}}>
                    {editingFee===a.id
                      ? <div style={{display:"flex",gap:6,alignItems:"center"}}>
                          <input type="number" value={feeInput} onChange={e=>setFeeInput(e.target.value)}
                            style={{width:70,padding:"4px 8px",borderRadius:6,border:"1px solid #2563eb",fontSize:12}}/>
                          <button onClick={()=>{setFees(f=>({...f,[a.id]:Number(feeInput)}));setEditingFee(null);}}
                            style={{background:"#2563eb",color:"#fff",border:"none",borderRadius:6,padding:"4px 8px",cursor:"pointer",fontSize:11}}>✓</button>
                          <button onClick={()=>setEditingFee(null)}
                            style={{background:"#f3f4f6",border:"none",borderRadius:6,padding:"4px 8px",cursor:"pointer",fontSize:11}}>✕</button>
                        </div>
                      : <div style={{display:"flex",alignItems:"center",gap:6}}>
                          <span style={{fontWeight:600,fontSize:14}}>{t.currency}{a.fee}</span>
                          <button onClick={()=>{setEditingFee(a.id);setFeeInput(String(a.fee));}}
                            style={{background:"transparent",border:"none",cursor:"pointer",color:"#9ca3af",fontSize:11,padding:"2px 4px",borderRadius:4}}
                            onMouseEnter={e=>e.currentTarget.style.color="#2563eb"}
                            onMouseLeave={e=>e.currentTarget.style.color="#9ca3af"}>
                            ✎
                          </button>
                        </div>
                    }
                  </td>
                  <td style={{padding:"14px 16px"}}>
                    <span style={{fontWeight:600,fontSize:14,color:a.paid>0?"#2563eb":"#9ca3af"}}>{t.currency}{a.paid}</span>
                  </td>
                  <td style={{padding:"14px 16px"}}>
                    <div style={{display:"flex",alignItems:"center",gap:8}}>
                      <span style={{padding:"3px 10px",borderRadius:20,background:`${sc}18`,color:sc,fontSize:11,fontWeight:700}}>
                        {statusLabel[a.status]?.[lang]||a.status}
                      </span>
                      {a.debt > 0 && <span style={{fontSize:12,color:"#ef4444",fontWeight:600}}>-{t.currency}{a.debt}</span>}
                    </div>
                  </td>
                  <td style={{padding:"14px 16px",fontSize:12,color:"#6b7280"}}>
                    {lastPay ? lastPay.date : "—"}
                  </td>
                  <td style={{padding:"14px 16px",fontSize:13}}>
                    {lastPay ? <span>{methodIcon(lastPay.method)} {lastPay.method}</span> : "—"}
                  </td>
                  <td style={{padding:"14px 16px"}}>
                    {a.status !== "paid" &&
                      <button onClick={onOpenModal}
                        style={{background:"#eff6ff",border:"1px solid #2563eb30",color:"#2563eb",borderRadius:8,padding:"5px 10px",fontSize:11,fontWeight:600,cursor:"pointer",whiteSpace:"nowrap"}}>
                        {t.markPaid}
                      </button>
                    }
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </Card>

      {/* Payment history */}
      <Card style={{padding:20}}>
        <div style={{fontWeight:600,fontSize:14,marginBottom:16}}>{t.paymentHistory}</div>
        {payments.length === 0
          ? <div style={{textAlign:"center",padding:32,color:"#9ca3af"}}>{t.noPayments}</div>
          : payments.slice(0,10).map((p,i)=>{
              const ath = athletes.find(a=>a.id===p.athleteId);
              return (
                <div key={p.id} style={{display:"flex",alignItems:"center",gap:12,padding:"10px 0",borderBottom:i<payments.slice(0,10).length-1?"1px solid #f3f4f6":"none"}}>
                  {ath&&<Avatar a={ath} size={30}/>}
                  <div style={{flex:1}}>
                    <div style={{fontWeight:600,fontSize:13}}>{ath?(lang==="he"?ath.name:ath.nameEn):"—"}</div>
                    <div style={{fontSize:11,color:"#9ca3af"}}>{p.date} · {lang==="he"?t.paymentMonths[p.monthIdx]:T.en.paymentMonths[p.monthIdx]} · {methodIcon(p.method)} {p.method}</div>
                  </div>
                  {p.notes&&<div style={{fontSize:11,color:"#9ca3af",maxWidth:160,textAlign:"right"}}>{p.notes}</div>}
                  <div style={{fontWeight:700,fontSize:16,color:"#2563eb",minWidth:60,textAlign:"right"}}>{t.currency}{p.amount}</div>
                </div>
              );
            })
        }
      </Card>
    </div>
  );
};

// ─── FAB ─────────────────────────────────────────────────────────────────────
const FAB = ({setPage,openModal}) => {
  const {t} = useLang();
  const isMobile = useIsMobile();
  const [open,setOpen]=useState(false);
  const actions=[
    {icon:"🏃",label:t.addAthlete,     action:()=>{openModal("athlete");setOpen(false);}},
    {icon:"📋",label:t.newProgram,     action:()=>{openModal("program");setOpen(false);}},
    {icon:"📅",label:t.scheduleSession,action:()=>{openModal("session");setOpen(false);}},
    {icon:"📊",label:t.recordTest,     action:()=>{openModal("test");   setOpen(false);}},
    {icon:"💳",label:t.addPayment,     action:()=>{openModal("payment");setOpen(false);}},
  ];
  const bottom = isMobile ? 72 : 28; // sit above bottom nav on mobile
  return (
    <div style={{position:"fixed",bottom:bottom,right:20,zIndex:50}}>
      {open&&(
        <div style={{position:"absolute",bottom:64,right:0,display:"flex",flexDirection:"column",gap:10,alignItems:"flex-end"}}>
          {actions.map((a,i)=>(
            <div key={a.label} onClick={a.action}
              style={{display:"flex",alignItems:"center",gap:8,cursor:"pointer",animation:`fabItem 0.2s ease ${i*0.05}s both`}}>
              <span style={{background:"#fff",borderRadius:8,padding:"6px 12px",fontSize:13,fontWeight:500,boxShadow:"0 2px 8px rgba(0,0,0,0.12)",whiteSpace:"nowrap"}}>{a.label}</span>
              <div style={{width:42,height:42,background:"#fff",borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 2px 8px rgba(0,0,0,0.12)",fontSize:18,flexShrink:0}}>{a.icon}</div>
            </div>
          ))}
        </div>
      )}
      <style>{`@keyframes fabItem{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}`}</style>
      <button onClick={()=>setOpen(!open)} style={{width:56,height:56,borderRadius:"50%",background:"linear-gradient(135deg,#2563eb,#1d4ed8)",border:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 6px 20px #2563eb50"}}>
        <Plus size={24} color="#fff" style={{transform:open?"rotate(45deg)":"none",transition:"transform 0.2s"}}/>
      </button>
    </div>
  );
};

// ─── INVITE ATHLETE MODAL ─────────────────────────────────────────────────────
const InviteAthleteModal = ({onClose}) => {
  const {t,lang} = useLang();
  const [email,setEmail]   = useState("");
  const [link,setLink]     = useState("");
  const [copied,setCopied] = useState(false);
  const [error,setError]   = useState("");

  // Simple UUID generator — no external dependencies
  const makeToken = () => "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,c=>{
    const r=Math.random()*16|0; return (c==="x"?r:(r&0x3|0x8)).toString(16);
  });

  const handleInvite = () => {
    if (!email.trim()||!email.includes("@")) { setError(lang==="he"?"הכנס אימייל תקין":"Enter a valid email"); return; }
    setError("");
    const token = makeToken();
    const base = (typeof window !== "undefined" ? window.location.href : "https://your-app.com").split("?")[0];
    setLink(`${base}?invite=${token}&email=${encodeURIComponent(email.toLowerCase())}`);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(link);
    setCopied(true); setTimeout(()=>setCopied(false),2500);
  };

  return (
    <div style={{position:"fixed",inset:0,zIndex:400,display:"flex",alignItems:"center",justifyContent:"center",background:"rgba(6,15,30,0.65)"}}>
      <div style={{background:"#fff",borderRadius:20,padding:30,width:460,boxShadow:"0 24px 60px rgba(0,0,0,0.25)"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:22}}>
          <h2 style={{margin:0,fontSize:18,fontWeight:700,color:"#1e3a8a"}}>{t.inviteTitle}</h2>
          <button onClick={onClose} style={{background:"#f3f4f6",border:"none",borderRadius:8,padding:8,cursor:"pointer"}}><X size={18}/></button>
        </div>
        {!link ? (
          <>
            <p style={{fontSize:13,color:"#6b7280",margin:"0 0 18px",lineHeight:1.6}}>
              {lang==="he"
                ?"הכנס את האימייל של הספורטאי. יווצר קישור הזמנה ייחודי לשיתוף."
                :"Enter the athlete's email. A unique invitation link will be generated for you to share."}
            </p>
            <label style={{fontSize:12,fontWeight:600,color:"#374151",display:"block",marginBottom:6}}>{t.inviteEmail}</label>
            <input type="email" value={email} onChange={e=>{setEmail(e.target.value);setError("");}}
              placeholder="athlete@example.com"
              style={{width:"100%",padding:"10px 14px",borderRadius:9,border:`1.5px solid ${error?"#ef4444":"#e5e7eb"}`,fontSize:13,outline:"none",boxSizing:"border-box",marginBottom:6}}/>
            {error&&<div style={{color:"#ef4444",fontSize:11,marginBottom:10}}>{error}</div>}
            <div style={{display:"flex",justifyContent:"flex-end",gap:10,marginTop:16}}>
              <button onClick={onClose} style={{padding:"9px 18px",borderRadius:8,border:"1px solid #e5e7eb",background:"#fff",cursor:"pointer",fontSize:13,fontWeight:500,color:"#6b7280"}}>{t.cancel}</button>
              <button onClick={handleInvite}
                style={{padding:"9px 22px",borderRadius:8,border:"none",background:"linear-gradient(135deg,#2563eb,#1d4ed8)",color:"#fff",fontSize:13,fontWeight:700,cursor:"pointer"}}>
                {t.inviteBtn}
              </button>
            </div>
          </>
        ) : (
          <>
            <div style={{background:"#f0fdf4",border:"1px solid #86efac",borderRadius:10,padding:14,marginBottom:18,display:"flex",alignItems:"center",gap:10}}>
              <span style={{fontSize:20}}>✅</span>
              <span style={{fontSize:13,color:"#166534",fontWeight:600}}>{t.inviteSent}</span>
            </div>
            <div style={{background:"#f8fbff",border:"1px solid #bfdbfe",borderRadius:9,padding:"10px 14px",fontSize:12,color:"#1e3a8a",wordBreak:"break-all",marginBottom:12,lineHeight:1.6}}>
              {link}
            </div>
            <div style={{display:"flex",gap:8}}>
              <button onClick={handleCopy} style={{flex:1,padding:"9px",borderRadius:8,border:"1px solid #bfdbfe",background:copied?"#f0fdf4":"#eff6ff",color:copied?"#16a34a":"#2563eb",fontSize:13,fontWeight:600,cursor:"pointer",transition:"all 0.2s"}}>
                {copied?t.copied:t.copyLink}
              </button>
              <button onClick={onClose} style={{padding:"9px 16px",borderRadius:8,border:"none",background:"#2563eb",color:"#fff",fontSize:13,fontWeight:600,cursor:"pointer"}}>
                {lang==="he"?"סגור":"Done"}
              </button>
            </div>
            <p style={{fontSize:11,color:"#9ca3af",marginTop:12,textAlign:"center"}}>
              {lang==="he"?"הקישור תקף ל-7 ימים":"Link expires in 7 days"}
            </p>
          </>
        )}
      </div>
    </div>
  );
};

// ─── MOCK DATABASE LAYER ──────────────────────────────────────────────────────
//
// Simulates a relational database using localStorage.
// Tables mirror the schema a real backend would have:
//   users           → all accounts (coaches & athletes)
//   players         → athlete ↔ coach relationship
//   workouts        → training sessions owned by a coach
//   playerWorkouts  → join table: player assigned to workout
//   inviteCodes     → PAI-XXXXXX codes for coach-athlete connection
//
// Every public function returns Promise<{ data, error }> — the same contract
// a real REST API returns. Migrating to a real backend means only replacing
// these function bodies; nothing else in the app changes.
// ─────────────────────────────────────────────────────────────────────────────

const _KEYS = {
  users:          "pai_db_users_v3",
  players:        "pai_db_players_v3",
  workouts:       "pai_db_workouts_v3",
  playerWorkouts: "pai_db_player_workouts_v3",
  session:        "pai_db_session_v3",
  inviteCodes:    "pai_db_invite_codes_v3",
};

const _hash = (s) => btoa(unescape(encodeURIComponent(s)));
const _uid  = (prefix="") => prefix + Math.random().toString(36).slice(2,10) + Date.now().toString(36);

/** Tiny localStorage ORM */
const _table = (key) => {
  const load = () => { try { return JSON.parse(localStorage.getItem(key)||"[]"); } catch { return []; } };
  const save = (rows) => { try { localStorage.setItem(key, JSON.stringify(rows)); } catch {} };
  return {
    findAll:   ()        => load(),
    findById:  (id)      => load().find(r=>r.id===id)||null,
    findWhere: (pred)    => load().filter(pred),
    findOne:   (pred)    => load().find(pred)||null,
    insert:    (obj)     => { const rows=load(); rows.push(obj); save(rows); return obj; },
    update:    (id,diff) => { const rows=load().map(r=>r.id===id?{...r,...diff}:r); save(rows); return rows.find(r=>r.id===id)||null; },
    remove:    (id)      => { save(load().filter(r=>r.id!==id)); },
  };
};

const Tables = {
  users:          _table(_KEYS.users),
  players:        _table(_KEYS.players),
  workouts:       _table(_KEYS.workouts),
  playerWorkouts: _table(_KEYS.playerWorkouts),
  inviteCodes:    _table(_KEYS.inviteCodes),
};

// ── Seed demo data (runs once per device) ────────────────────────────────────
function _seedDemo() {
  if(Tables.users.findAll().length > 0) return;

  const coachId   = _uid("u_");
  const athleteId = _uid("u_");

  Tables.users.insert({ id:coachId,   email:"coach@demo.com",   password:_hash("coach123"),   name:"Demo Coach",   role:"coach",   createdAt:new Date().toISOString() });
  Tables.users.insert({ id:athleteId, email:"athlete@demo.com", password:_hash("athlete123"), name:"Demo Athlete", role:"athlete", age:22, position:"Forward", dominantFoot:"right", club:"Demo FC", height:175, weight:70, createdAt:new Date().toISOString() });

  Tables.players.insert({ id:_uid("p_"), userId:athleteId, coachId:coachId });

  const wkId = _uid("w_");
  Tables.workouts.insert({
    id:wkId, coachId, name:"Speed & Agility",
    description:"Ladder drills and sprint intervals",
    tag:"Speed", tagColor:"#f59e0b", durationLabel:"45 min",
    exercises:[{name:"Ladder drills",sets:3,reps:"30s",notes:""},{name:"Sprint 40m",sets:5,reps:"1",notes:""}],
    createdAt:new Date().toISOString(),
  });

  Tables.playerWorkouts.insert({
    id:_uid("pw_"), workoutId:wkId, playerId:athleteId, coachId,
    status:"pending", scheduledDate:new Date().toISOString().slice(0,10),
    scheduledTime:"09:00", duration:45, selfAdded:false,
    createdAt:new Date().toISOString(),
  });
}
_seedDemo();

// ── Session helpers ───────────────────────────────────────────────────────────
const _getSession  = () => { try { return JSON.parse(localStorage.getItem(_KEYS.session)||"null"); } catch { return null; } };
const _setSession  = (u) => { try { localStorage.setItem(_KEYS.session, JSON.stringify(u)); } catch {} };
const _clearSession= () => { try { localStorage.removeItem(_KEYS.session); } catch {} };

// ── Invite code generator (PAI-XXXXXX) ───────────────────────────────────────
const _genCode = () => {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let code = "PAI-";
  for(let i=0;i<6;i++) code += chars[Math.floor(Math.random()*chars.length)];
  return code;
};

// ─────────────────────────────────────────────────────────────────────────────
// PUBLIC API  (mockApi)
// All methods return Promise<{ data, error }>.
// ─────────────────────────────────────────────────────────────────────────────
const mockApi = {

  // ── AUTH ──────────────────────────────────────────────────────────────────

  signup: async ({ email, password, name, role }) => {
    if(!email||!password||!name) return { data:null, error:{message:"All fields required."} };
    const exists = Tables.users.findOne(u=>u.email.toLowerCase()===email.toLowerCase().trim());
    if(exists) return { data:null, error:{message:"Email already registered."} };
    const user = Tables.users.insert({
      id:_uid("u_"), email:email.trim().toLowerCase(), password:_hash(password),
      name:name.trim(), role, createdAt:new Date().toISOString(),
    });
    const session = { id:user.id, email:user.email, name:user.name, role:user.role };
    _setSession(session);
    return { data:session, error:null };
  },

  login: async ({ email, password }) => {
    const user = Tables.users.findOne(u=>u.email.toLowerCase()===email.toLowerCase().trim());
    if(!user) return { data:null, error:{message:"No account found with that email."} };
    if(user.password !== _hash(password)) return { data:null, error:{message:"Incorrect password."} };
    const profile = Tables.players.findOne(p=>p.userId===user.id);
    const session = {
      id:user.id, email:user.email, name:user.name, role:user.role,
      age:user.age||null, position:user.position||null, dominantFoot:user.dominantFoot||null,
      club:user.club||null, height:user.height||null, weight:user.weight||null,
      coachId:profile?.coachId||null,
    };
    _setSession(session);
    return { data:session, error:null };
  },

  logout: async () => { _clearSession(); return { data:null, error:null }; },

  getSession: () => _getSession(),

  // ── USERS ─────────────────────────────────────────────────────────────────

  users: {
    updateProfile: async ({ userId, age, position, dominantFoot, club, height, weight }) => {
      const updated = Tables.users.update(userId, { age, position, dominantFoot, club, height, weight });
      if(!updated) return { data:null, error:{message:"User not found."} };
      const session = _getSession();
      if(session && session.id===userId) _setSession({ ...session, age, position, dominantFoot, club, height, weight });
      return { data:updated, error:null };
    },
    findById: (id) => Tables.users.findById(id),
  },

  // ── INVITE CODES ──────────────────────────────────────────────────────────

  invites: {
    generate: async (coachId) => {
      const code = _genCode();
      const expiry = new Date(Date.now() + 7*24*60*60*1000).toISOString();
      const inv = Tables.inviteCodes.insert({ id:_uid("inv_"), code, coachId, used:false, createdAt:new Date().toISOString(), expiresAt:expiry });
      return { data:inv, error:null };
    },
    list: async (coachId) => {
      const codes = Tables.inviteCodes.findWhere(c=>c.coachId===coachId && !c.used);
      return { data:codes, error:null };
    },
    join: async ({ code, athleteId }) => {
      const inv = Tables.inviteCodes.findOne(c=>c.code===code.trim().toUpperCase() && !c.used && new Date(c.expiresAt)>new Date());
      if(!inv) return { data:null, error:{message:"Invalid or expired invite code."} };
      const existing = Tables.players.findOne(p=>p.userId===athleteId);
      if(existing && existing.coachId===inv.coachId) return { data:null, error:{message:"Already connected to this coach."} };
      if(existing) { Tables.players.update(existing.id, { coachId:inv.coachId }); }
      else { Tables.players.insert({ id:_uid("p_"), userId:athleteId, coachId:inv.coachId }); }
      Tables.inviteCodes.update(inv.id, { used:true, usedBy:athleteId, usedAt:new Date().toISOString() });
      const session = _getSession();
      if(session && session.id===athleteId) _setSession({ ...session, coachId:inv.coachId });
      const coach = Tables.users.findById(inv.coachId);
      return { data:{ coach:{ id:coach?.id, name:coach?.name, email:coach?.email } }, error:null };
    },
  },

  // ── PLAYERS ───────────────────────────────────────────────────────────────

  players: {
    getByCoach: async (coachId) => {
      const links = Tables.players.findWhere(p=>p.coachId===coachId);
      const athletes = links.map(l=>Tables.users.findById(l.userId)).filter(Boolean);
      return { data:athletes, error:null };
    },
    assignManually: async ({ coachId, athleteEmail }) => {
      const athlete = Tables.users.findOne(u=>u.email.toLowerCase()===athleteEmail.toLowerCase().trim()&&u.role==="athlete");
      if(!athlete) return { data:null, error:{message:"No athlete found with that email."} };
      const existing = Tables.players.findOne(p=>p.userId===athlete.id);
      if(existing) { Tables.players.update(existing.id, { coachId }); }
      else { Tables.players.insert({ id:_uid("p_"), userId:athlete.id, coachId }); }
      return { data:athlete, error:null };
    },
    getByUserId: async (userId) => {
      const link = Tables.players.findOne(p=>p.userId===userId);
      return { data:link||null, error:null };
    },
    assignToCoach: async () => ({ data:null, error:null }),
  },

  // ── WORKOUTS ──────────────────────────────────────────────────────────────

  workouts: {
    create: async ({ coachId, name, description, tag, tagColor, durationLabel, exercises }) => {
      const w = Tables.workouts.insert({ id:_uid("w_"), coachId, name, description, tag, tagColor, durationLabel, exercises:exercises||[], createdAt:new Date().toISOString() });
      return { data:w, error:null };
    },
    getByCoach: async (coachId) => {
      const ws = Tables.workouts.findWhere(w=>w.coachId===coachId);
      return { data:ws, error:null };
    },
    update: async (id, args) => {
      const updated = Tables.workouts.update(id, args);
      return updated ? { data:updated, error:null } : { data:null, error:{message:"Workout not found."} };
    },
    delete: async (id) => { Tables.workouts.remove(id); return { data:null, error:null }; },
    findById: async (id) => {
      const w = Tables.workouts.findById(id);
      return { data:w||null, error:w?null:{message:"Not found."} };
    },
  },

  // ── WORKOUT ASSIGNMENTS ───────────────────────────────────────────────────

  playerWorkouts: {
    assign: async ({ workoutId, athleteIds, scheduledDate, scheduledTime, duration, coachId }) => {
      const rows = (athleteIds||[]).map(playerId => Tables.playerWorkouts.insert({
        id:_uid("pw_"), workoutId, playerId, coachId:coachId||"",
        status:"pending", scheduledDate:scheduledDate||null, scheduledTime:scheduledTime||"09:00",
        duration:duration||60, selfAdded:false, createdAt:new Date().toISOString(),
      }));
      return { data:rows, error:null };
    },
    markCompleted: async ({ id, notes, fatigue, difficulty }) => {
      const updated = Tables.playerWorkouts.update(id, { status:"completed", completedAt:new Date().toISOString(), notes:notes||"", fatigue:fatigue||null, difficulty:difficulty||null });
      return updated ? { data:updated, error:null } : { data:null, error:{message:"Assignment not found."} };
    },
    getByPlayer: async (playerId) => {
      const rows = Tables.playerWorkouts.findWhere(pw=>pw.playerId===playerId);
      const enriched = rows.map(pw=>({ ...pw, workout:Tables.workouts.findById(pw.workoutId)||null }));
      return { data:enriched, error:null };
    },
    getByCoach: async (coachId) => {
      const wsIds = Tables.workouts.findWhere(w=>w.coachId===coachId).map(w=>w.id);
      const rows = Tables.playerWorkouts.findWhere(pw=>wsIds.includes(pw.workoutId));
      return { data:rows, error:null };
    },
    getByWorkout: async (workoutId) => {
      const rows = Tables.playerWorkouts.findWhere(pw=>pw.workoutId===workoutId);
      return { data:rows, error:null };
    },
  },

  // ── TESTS (uses in-memory defaultTests via component props) ──────────────
  tests: {
    getByCoach:   async () => ({ data:[], error:null }),
    record:       async () => ({ data:null, error:null }),
    getByAthlete: async () => ({ data:[], error:null }),
  },

  // ── PAYMENTS (uses in-memory defaultPayments via component props) ─────────
  payments: {
    getByCoach: async () => ({ data:[], error:null }),
    add:        async () => ({ data:null, error:null }),
  },

  // ── LEGACY ALIASES ────────────────────────────────────────────────────────
  createWorkout: (args) => mockApi.workouts.create(args),
  assignWorkout: (args) => mockApi.playerWorkouts.assign(args),
  markCompleted: (args) => mockApi.playerWorkouts.markCompleted(args),
};

// ─── AUTH PAGE ────────────────────────────────────────────────────────────────

const AuthPage = ({onAuth}) => {
  const {t,lang} = useLang();
  const isMobile = useIsMobile();
  const [mode,setMode] = useState("login");
  const [form,setForm] = useState({email:"",password:"",name:"",role:"coach"});
  const [error,setError] = useState("");
  const [loading,setLoading] = useState(false);
  const F = (k,v) => setForm(f=>({...f,[k]:v}));

  // ── Forgot password state ────────────────────────────────────────────────
  const [forgotStep,setForgotStep]=useState(1); // 1=enter email, 2=set new password
  const [forgotEmail,setForgotEmail]=useState("");
  const [forgotNewPass,setForgotNewPass]=useState("");
  const [forgotConfirmPass,setForgotConfirmPass]=useState("");
  const [forgotSuccess,setForgotSuccess]=useState(false);

  const handleForgotSubmitEmail = () => {
    setError("");
    const email = forgotEmail.trim();
    if(!email){ setError(lang==="he"?"נא להזין אימייל":"Please enter your email"); return; }
    // Advance to password step; server validates email existence on submit
    setForgotStep(2);
  };

  const handleForgotResetPassword = async () => {
    setError(""); setLoading(true);
    try {
      if(!forgotNewPass){ setError(lang==="he"?"נא להזין סיסמה חדשה":"Please enter a new password"); return; }
      if(forgotNewPass.length<6){ setError(lang==="he"?"הסיסמה חייבת להכיל לפחות 6 תווים":"Password must be at least 6 characters"); return; }
      if(forgotNewPass!==forgotConfirmPass){ setError(lang==="he"?"הסיסמאות אינן תואמות":"Passwords don't match"); return; }
      // Find the user by email in localStorage and update their password
      const user = Tables.users.findOne(u=>u.email.toLowerCase()===forgotEmail.toLowerCase().trim());
      if(!user){ setError(lang==="he"?"לא נמצא חשבון עם האימייל הזה":"No account found with that email"); return; }
      Tables.users.update(user.id, { password: _hash(forgotNewPass) });
      setForgotSuccess(true);
    } finally { setLoading(false); }
  };

  const resetForgot=()=>{ setForgotStep(1); setForgotEmail(""); setForgotNewPass(""); setForgotConfirmPass(""); setForgotSuccess(false); setError(""); setMode("login"); };

  // ── Login via mockApi ────────────────────────────────────────────────────
  // When connecting to a real backend: swap mockApi.login() for
  //   fetch("/api/auth/login", { method:"POST", body: JSON.stringify({email,password}) })
  //   then read the returned JWT and call supabase.auth.setSession() or store the token.
  const handleLogin = async () => {
    setError(""); setLoading(true);
    try {
      const { data, error: err } = await mockApi.login({
        email:    form.email.trim(),
        password: form.password,
      });
      if (err) { setError(err.message); return; }
      onAuth(data); // data = { id, email, name, role }
    } catch(e) {
      setError(e.message||"Login failed");
    } finally {
      setLoading(false);
    }
  };

  // ── Signup via mockApi ───────────────────────────────────────────────────
  // When connecting to a real backend: swap mockApi.signup() for
  //   fetch("/api/auth/signup", { method:"POST", body: JSON.stringify({email,password,name,role}) })
  //   which on the server would: INSERT into auth.users, INSERT into profiles(id,name,role).
  const handleSignup = async () => {
    setError("");
    // Client-side validation — stays the same regardless of backend
    if(!form.name.trim()||!form.email.trim()||!form.password){
      setError(lang==="he"?"נא למלא את כל השדות":"Please fill in all fields");return;
    }
    if(form.password.length<6){
      setError(lang==="he"?"הסיסמה חייבת להכיל לפחות 6 תווים":"Password must be at least 6 characters");return;
    }
    setLoading(true);
    try {
      const { data, error: err } = await mockApi.signup({
        email:    form.email.trim(),
        password: form.password,
        name:     form.name.trim(),
        role:     form.role,   // "coach" | "athlete" — stored in profiles.role on real DB
      });
      if (err) { setError(err.message); return; }
      onAuth(data); // data = { id, email, name, role }
    } catch(e) {
      setError(e.message||"Sign up failed");
    } finally {
      setLoading(false);
    }
  };

  const quickLogin = (email,pass) => { setMode("login"); setForm(f=>({...f,email,password:pass})); };

  const inp = {width:"100%",padding:"13px 14px",background:"rgba(255,255,255,0.07)",border:"1px solid rgba(255,255,255,0.15)",borderRadius:9,color:"#fff",fontSize:16,outline:"none",boxSizing:"border-box",transition:"border-color 0.2s",minHeight:48};

  return (
    <div style={{minHeight:"100vh",background:"linear-gradient(135deg,#060f1e 0%,#0d1f42 50%,#0a1a35 100%)",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",position:"relative",padding:isMobile?"16px 12px":"24px 16px",overflowY:"auto"}}>
      <div style={{position:"absolute",top:12,right:12,zIndex:10}}><LangToggle/></div>
      <div style={{position:"absolute",inset:0,backgroundImage:"radial-gradient(#2563eb15 1px,transparent 1px)",backgroundSize:"28px 28px",pointerEvents:"none"}}/>

      {/* Logo */}
      <div style={{textAlign:"center",marginBottom:isMobile?16:28,position:"relative",zIndex:1}}>
        <div style={{display:"flex",justifyContent:"center",marginBottom:8}}><AppLogoSVG size={isMobile?52:72}/></div>
        <h1 style={{fontSize:isMobile?22:26,fontWeight:900,margin:"0 0 4px",color:"#fff",letterSpacing:1}}>{t.appName}</h1>
        <p style={{color:"#93c5fd",fontSize:12,margin:0}}>{t.appSub}</p>
      </div>

      {/* Card */}
      <div style={{background:"rgba(255,255,255,0.07)",backdropFilter:"blur(20px)",border:"1px solid rgba(255,255,255,0.12)",borderRadius:20,padding:isMobile?"20px 16px":"32px 36px",width:isMobile?"100%":400,maxWidth:isMobile?"100%":"92vw",position:"relative",zIndex:1,boxShadow:"0 24px 64px rgba(0,0,0,0.5)"}}>

        {/* ── Forgot Password flow ──────────────────────────────────────── */}
        {mode==="forgot" ? (
          <>
            <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:20}}>
              <button onClick={resetForgot} style={{background:"none",border:"none",color:"#60a5fa",cursor:"pointer",display:"flex",alignItems:"center",gap:4,fontSize:13,padding:0}}>
                <ChevronLeft size={16}/>{lang==="he"?"חזרה":"Back"}
              </button>
            </div>

            <h2 style={{color:"#fff",fontSize:19,fontWeight:700,margin:"0 0 4px"}}>
              {lang==="he"?"שחזור סיסמה":"Reset Password"}
            </h2>
            <p style={{color:"#6b7280",fontSize:12,margin:"0 0 22px"}}>
              {forgotStep===1
                ?(lang==="he"?"הזן את האימייל שלך ונאפס את הסיסמה":"Enter your email to reset your password")
                :(lang==="he"?"בחר סיסמה חדשה עבור החשבון שלך":"Choose a new password for your account")
              }
            </p>

            {forgotSuccess ? (
              <div style={{textAlign:"center",padding:"20px 0"}}>
                <div style={{fontSize:44,marginBottom:12}}>✅</div>
                <div style={{color:"#34d399",fontWeight:700,fontSize:16,marginBottom:8}}>
                  {lang==="he"?"הסיסמה עודכנה בהצלחה!":"Password updated successfully!"}
                </div>
                <div style={{color:"#9ca3af",fontSize:13,marginBottom:20}}>
                  {lang==="he"?"כעת תוכל להתחבר עם הסיסמה החדשה":"You can now sign in with your new password"}
                </div>
                <button onClick={resetForgot}
                  style={{padding:"12px 32px",background:"linear-gradient(135deg,#2563eb,#1d4ed8)",border:"none",borderRadius:10,color:"#fff",fontWeight:700,fontSize:14,cursor:"pointer"}}>
                  {lang==="he"?"חזרה להתחברות":"Back to Sign In"}
                </button>
              </div>
            ) : (
              <>
                {error&&(
                  <div style={{marginBottom:14,padding:"10px 14px",background:"rgba(239,68,68,0.12)",border:"1px solid rgba(239,68,68,0.35)",borderRadius:8,color:"#fca5a5",fontSize:13,display:"flex",alignItems:"center",gap:7}}>
                    <span style={{fontSize:16}}>⚠️</span>{error}
                  </div>
                )}
                <div style={{display:"flex",flexDirection:"column",gap:14}}>
                  {forgotStep===1 && (
                    <div>
                      <label style={{color:"#93c5fd",fontSize:11,fontWeight:700,display:"block",marginBottom:5,letterSpacing:0.5}}>{(lang==="he"?"כתובת אימייל":"EMAIL ADDRESS").toUpperCase()}</label>
                      <input type="email" value={forgotEmail} onChange={e=>setForgotEmail(e.target.value)}
                        placeholder="you@example.com" style={inp}
                        onKeyDown={e=>e.key==="Enter"&&handleForgotSubmitEmail()}/>
                    </div>
                  )}
                  {forgotStep===2 && (
                    <>
                      <div>
                        <label style={{color:"#93c5fd",fontSize:11,fontWeight:700,display:"block",marginBottom:5,letterSpacing:0.5}}>{(lang==="he"?"סיסמה חדשה":"NEW PASSWORD").toUpperCase()}</label>
                        <input type="password" value={forgotNewPass} onChange={e=>setForgotNewPass(e.target.value)}
                          placeholder="••••••••" style={inp}/>
                      </div>
                      <div>
                        <label style={{color:"#93c5fd",fontSize:11,fontWeight:700,display:"block",marginBottom:5,letterSpacing:0.5}}>{(lang==="he"?"אישור סיסמה":"CONFIRM PASSWORD").toUpperCase()}</label>
                        <input type="password" value={forgotConfirmPass} onChange={e=>setForgotConfirmPass(e.target.value)}
                          placeholder="••••••••" style={inp}
                          onKeyDown={e=>e.key==="Enter"&&handleForgotResetPassword()}/>
                      </div>
                    </>
                  )}
                </div>
                <button onClick={forgotStep===1?handleForgotSubmitEmail:handleForgotResetPassword}
                  style={{marginTop:22,width:"100%",padding:"13px 0",background:"linear-gradient(135deg,#2563eb,#1d4ed8)",border:"none",borderRadius:10,color:"#fff",fontWeight:700,fontSize:15,cursor:"pointer",boxShadow:"0 4px 16px rgba(37,99,235,0.4)"}}>
                  {forgotStep===1
                    ?(lang==="he"?"המשך":"Continue")
                    :(lang==="he"?"עדכון סיסמה":"Update Password")
                  }
                </button>
              </>
            )}
          </>
        ) : (
          <>
            {/* Tabs */}
            <div style={{display:"flex",background:"rgba(0,0,0,0.3)",borderRadius:10,padding:3,marginBottom:26,gap:3}}>
              {[["login",t.loginBtn||"Sign In"],["signup",t.signUpBtn||"Sign Up"]].map(([m,lbl])=>(
                <button key={m} onClick={()=>{setMode(m);setError("");setForm(f=>({...f,password:""}));}}
                  style={{flex:1,padding:"9px 0",borderRadius:8,border:"none",cursor:"pointer",fontWeight:700,fontSize:13,background:mode===m?"#2563eb":"transparent",color:mode===m?"#fff":"#93c5fd",transition:"all 0.2s"}}>
                  {lbl}
                </button>
              ))}
            </div>

            <h2 style={{color:"#fff",fontSize:19,fontWeight:700,margin:"0 0 4px"}}>
              {mode==="login"?(t.loginTitle||"Sign In"):(t.signUpTitle||"Create Account")}
            </h2>
            <p style={{color:"#6b7280",fontSize:12,margin:"0 0 22px"}}>
              {mode==="login"?(t.loginSubtitle||"Access your portal"):(lang==="he"?"הצטרף ל-Pro Athletes IL":"Join Pro Athletes IL")}
            </p>

            <div style={{display:"flex",flexDirection:"column",gap:14}}>
              {mode==="signup" && (
                <div>
                  <label style={{color:"#93c5fd",fontSize:11,fontWeight:700,display:"block",marginBottom:5,letterSpacing:0.5}}>{(t.yourName||"FULL NAME").toUpperCase()}</label>
                  <input value={form.name} onChange={e=>F("name",e.target.value)} placeholder={lang==="he"?"שם מלא":"Your full name"} style={inp}/>
                </div>
              )}
              <div>
                <label style={{color:"#93c5fd",fontSize:11,fontWeight:700,display:"block",marginBottom:5,letterSpacing:0.5}}>{(t.emailLabel||"EMAIL ADDRESS").toUpperCase()}</label>
                <input type="email" value={form.email} onChange={e=>F("email",e.target.value)} placeholder="you@example.com" style={inp} onKeyDown={e=>e.key==="Enter"&&(mode==="login"?handleLogin():handleSignup())}/>
              </div>
              <div>
                <label style={{color:"#93c5fd",fontSize:11,fontWeight:700,display:"block",marginBottom:5,letterSpacing:0.5}}>{(t.passwordLabel||"PASSWORD").toUpperCase()}</label>
                <input type="password" value={form.password} onChange={e=>F("password",e.target.value)} placeholder="••••••••" style={inp} onKeyDown={e=>e.key==="Enter"&&(mode==="login"?handleLogin():handleSignup())}/>
                {mode==="login" && (
                  <div style={{textAlign:"right",marginTop:6}}>
                    <span onClick={()=>{setMode("forgot");setError("");setForgotEmail(form.email);}} style={{color:"#60a5fa",fontSize:12,cursor:"pointer",fontWeight:600}}>
                      {lang==="he"?"שכחתי סיסמה":"Forgot password?"}
                    </span>
                  </div>
                )}
              </div>

              {mode==="signup" && (
                <div>
                  <label style={{color:"#93c5fd",fontSize:11,fontWeight:700,display:"block",marginBottom:8,letterSpacing:0.5}}>{(lang==="he"?"תפקיד":"SELECT YOUR ROLE")}</label>
                  <div style={{display:"flex",gap:10}}>
                    {[["coach",Users,t.coachPortal||"Coach","Manage athletes & programs"],["athlete",User,t.athletePortal||"Athlete","Train & track progress"]].map(([r,Icon,lbl,sub])=>(
                      <div key={r} onClick={()=>F("role",r)}
                        style={{flex:1,padding:"14px 10px",borderRadius:12,border:`2px solid ${form.role===r?"#2563eb":"rgba(255,255,255,0.1)"}`,background:form.role===r?"rgba(37,99,235,0.18)":"rgba(255,255,255,0.03)",cursor:"pointer",textAlign:"center",transition:"all 0.2s"}}>
                        <div style={{display:"flex",justifyContent:"center",marginBottom:7}}><Icon size={22} color={form.role===r?"#60a5fa":"#4b5563"}/></div>
                        <div style={{color:form.role===r?"#fff":"#9ca3af",fontWeight:700,fontSize:13,marginBottom:3}}>{lbl}</div>
                        <div style={{color:form.role===r?"#93c5fd":"#4b5563",fontSize:10,lineHeight:1.4}}>{sub}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {error&&(
              <div style={{marginTop:14,padding:"10px 14px",background:"rgba(239,68,68,0.12)",border:"1px solid rgba(239,68,68,0.35)",borderRadius:8,color:"#fca5a5",fontSize:13,display:"flex",alignItems:"center",gap:7}}>
                <span style={{fontSize:16}}>⚠️</span>{error}
              </div>
            )}

            <button onClick={mode==="login"?handleLogin:handleSignup} disabled={loading}
              style={{marginTop:22,width:"100%",padding:"13px 0",background:loading?"#1e3a8a":"linear-gradient(135deg,#2563eb,#1d4ed8)",border:"none",borderRadius:10,color:"#fff",fontWeight:700,fontSize:15,cursor:loading?"not-allowed":"pointer",letterSpacing:0.5,boxShadow:"0 4px 16px rgba(37,99,235,0.4)",transition:"all 0.2s",opacity:loading?0.75:1}}>
              {loading
                ? (mode==="login"?(t.loggingIn||"Signing in…"):(t.signingUp||"Creating account…"))
                : (mode==="login"?(t.loginBtn||"Sign In"):(t.signUpBtn||"Create Account"))
              }
            </button>

            <p style={{textAlign:"center",marginTop:16,color:"#6b7280",fontSize:13,margin:"16px 0 0"}}>
              {mode==="login"
                ?<span>{lang==="he"?"אין לך חשבון? ":"Don't have an account? "}<span onClick={()=>{setMode("signup");setError("");}} style={{color:"#60a5fa",cursor:"pointer",fontWeight:600}}>{lang==="he"?"הירשם":"Sign up"}</span></span>
                :<span>{lang==="he"?"כבר יש לך חשבון? ":"Already have an account? "}<span onClick={()=>{setMode("login");setError("");}} style={{color:"#60a5fa",cursor:"pointer",fontWeight:600}}>{lang==="he"?"התחבר":"Sign in"}</span></span>
              }
            </p>
          </>
        )}
      </div>

      {/* Demo hint */}
      <div style={{marginTop:16,padding:"11px 20px",background:"rgba(255,255,255,0.04)",border:"1px solid rgba(255,255,255,0.08)",borderRadius:12,textAlign:"center",position:"relative",zIndex:1}}>
        <p style={{color:"#6b7280",fontSize:12,margin:0}}>
          <span style={{color:"#fbbf24",marginRight:6}}>⚡</span>
          {lang==="he"?"כניסה מהירה לדמו: ":"Quick demo access: "}
          <span onClick={()=>quickLogin("coach@pro.il","demo123")} style={{color:"#60a5fa",cursor:"pointer",marginInlineEnd:12,fontWeight:600}}>Coach Demo</span>
          <span onClick={()=>quickLogin("player@pro.il","demo123")} style={{color:"#34d399",cursor:"pointer",fontWeight:600}}>Player Demo</span>
        </p>
      </div>
    </div>
  );
};

// ─── ONBOARDING MODAL ────────────────────────────────────────────────────────
// Shown once after an athlete signs up. Saves answers permanently to the
// users table via mockApi.users.updateProfile().
const OnboardingModal = ({currentUser, onComplete, onSkip}) => {
  const {t,lang} = useLang();
  const [form,setForm] = useState({
    age:"", position:"", dominantFoot:"right", club:"", height:"", weight:"",
  });
  const [saving,setSaving] = useState(false);
  const [inviteCode,setInviteCode] = useState("");
  const [inviteStatus,setInviteStatus] = useState(null); // null | "ok" | "error"
  const [inviteMsg,setInviteMsg] = useState("");
  const F = (k,v) => setForm(f=>({...f,[k]:v}));

  const handleJoinCoach = async () => {
    if(!inviteCode.trim()) return;
    const { data, error } = await mockApi.invites.join({ code: inviteCode.trim() });
    if(error){ setInviteStatus("error"); setInviteMsg(error.message); }
    else { setInviteStatus("ok"); setInviteMsg(lang==="he"?`✅ מחובר למאמן: ${data?.coach?.name||""}`:`✅ Connected to coach: ${data?.coach?.name||""}`); }
  };

  const handleSave = async () => {
    setSaving(true);
    const {data} = await mockApi.users.updateProfile({userId:currentUser.id, ...form});
    // Return the enriched user object to App so currentUser stays up-to-date
    onComplete(data ? {...currentUser,...data} : {...currentUser,...form});
  };

  const positions = t.positions||["Midfielder","Striker","Defender","Goalkeeper","Winger","Fullback"];
  const inp = {width:"100%",padding:"10px 12px",background:"rgba(255,255,255,0.07)",border:"1px solid rgba(255,255,255,0.15)",borderRadius:8,color:"#fff",fontSize:14,outline:"none",boxSizing:"border-box"};

  return (
    <div style={{position:"fixed",inset:0,background:"linear-gradient(135deg,#060f1e 0%,#0d1f42 50%,#0a1a35 100%)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:1000,padding:"24px 16px"}}>
      <div style={{position:"absolute",inset:0,backgroundImage:"radial-gradient(#2563eb15 1px,transparent 1px)",backgroundSize:"28px 28px",pointerEvents:"none"}}/>

      <div style={{background:"rgba(255,255,255,0.08)",backdropFilter:"blur(20px)",border:"1px solid rgba(255,255,255,0.12)",borderRadius:20,padding:"36px 40px",width:500,maxWidth:"92vw",position:"relative",boxShadow:"0 24px 64px rgba(0,0,0,0.5)"}}>

        {/* Header */}
        <div style={{textAlign:"center",marginBottom:24}}>
          <div style={{width:56,height:56,background:"rgba(37,99,235,0.18)",borderRadius:14,border:"1px solid rgba(37,99,235,0.3)",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 14px"}}>
            <User size={28} color="#60a5fa"/>
          </div>
          <div style={{display:"inline-block",background:"rgba(37,99,235,0.15)",border:"1px solid rgba(37,99,235,0.3)",borderRadius:20,padding:"3px 12px",fontSize:11,color:"#93c5fd",fontWeight:700,letterSpacing:0.5,marginBottom:10}}>
            {t.onboardingStep||"PLAYER PROFILE"}
          </div>
          <h2 style={{color:"#fff",fontSize:20,fontWeight:700,margin:"0 0 6px"}}>{t.onboardingTitle}</h2>
          <p style={{color:"#6b7280",fontSize:13,margin:0}}>{t.onboardingSubtitle}</p>
        </div>

        {/* Greeting */}
        <div style={{background:"rgba(37,99,235,0.1)",border:"1px solid rgba(37,99,235,0.2)",borderRadius:10,padding:"10px 14px",marginBottom:20,display:"flex",alignItems:"center",gap:10}}>
          <span style={{fontSize:18}}>👋</span>
          <span style={{color:"#93c5fd",fontSize:13}}>
            {lang==="he"?`ברוך הבא, ${currentUser.name}! ספר לנו קצת עליך`:`Welcome, ${currentUser.name}! Tell us a bit about yourself`}
          </span>
        </div>

        {/* Fields — 2-column grid */}
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14,marginBottom:6}}>

          {/* Age */}
          <div>
            <label style={{color:"#93c5fd",fontSize:11,fontWeight:700,display:"block",marginBottom:5,letterSpacing:0.5}}>{(t.onboardingAge||"AGE").toUpperCase()}</label>
            <input type="number" min="10" max="50" value={form.age} onChange={e=>F("age",e.target.value)} placeholder="22" style={inp}/>
          </div>

          {/* Position */}
          <div>
            <label style={{color:"#93c5fd",fontSize:11,fontWeight:700,display:"block",marginBottom:5,letterSpacing:0.5}}>{(t.onboardingPosition||"POSITION").toUpperCase()}</label>
            <select value={form.position} onChange={e=>F("position",e.target.value)}
              style={{...inp,background:"#0d1f42",color:form.position?"#fff":"#6b7280"}}>
              <option value="">{lang==="he"?"בחר עמדה":"Select position"}</option>
              {positions.map(p=><option key={p} value={p} style={{background:"#0d1f42",color:"#fff"}}>{p}</option>)}
            </select>
          </div>

          {/* Club */}
          <div>
            <label style={{color:"#93c5fd",fontSize:11,fontWeight:700,display:"block",marginBottom:5,letterSpacing:0.5}}>{(t.onboardingClub||"CLUB / TEAM").toUpperCase()}</label>
            <input type="text" value={form.club} onChange={e=>F("club",e.target.value)} placeholder={lang==="he"?"שם הקבוצה":"Team name"} style={inp}/>
          </div>

          {/* Dominant Foot */}
          <div>
            <label style={{color:"#93c5fd",fontSize:11,fontWeight:700,display:"block",marginBottom:8,letterSpacing:0.5}}>{(t.onboardingFoot||"DOMINANT FOOT").toUpperCase()}</label>
            <div style={{display:"flex",gap:6}}>
              {[["right",t.onboardingFootRight||"Right"],["left",t.onboardingFootLeft||"Left"],["both",t.onboardingFootBoth||"Both"]].map(([val,lbl])=>(
                <button key={val} onClick={()=>F("dominantFoot",val)}
                  style={{flex:1,padding:"9px 4px",borderRadius:7,border:`1.5px solid ${form.dominantFoot===val?"#2563eb":"rgba(255,255,255,0.12)"}`,background:form.dominantFoot===val?"rgba(37,99,235,0.22)":"rgba(255,255,255,0.04)",color:form.dominantFoot===val?"#fff":"#9ca3af",fontSize:12,fontWeight:600,cursor:"pointer",transition:"all 0.15s"}}>
                  {lbl}
                </button>
              ))}
            </div>
          </div>

          {/* Height */}
          <div>
            <label style={{color:"#93c5fd",fontSize:11,fontWeight:700,display:"block",marginBottom:5,letterSpacing:0.5}}>{`${(t.onboardingHeight||"HEIGHT").toUpperCase()} (${t.cmUnit||"CM"})`}</label>
            <input type="number" min="140" max="220" value={form.height} onChange={e=>F("height",e.target.value)} placeholder="175" style={inp}/>
          </div>

          {/* Weight */}
          <div>
            <label style={{color:"#93c5fd",fontSize:11,fontWeight:700,display:"block",marginBottom:5,letterSpacing:0.5}}>{`${(t.onboardingWeight||"WEIGHT").toUpperCase()} (${t.kgUnit||"KG"})`}</label>
            <input type="number" min="40" max="150" value={form.weight} onChange={e=>F("weight",e.target.value)} placeholder="70" style={inp}/>
          </div>
        </div>

        {/* ── Invite Code (connect to coach) ───────────────────────────── */}
        <div style={{marginTop:14,background:"rgba(124,58,237,0.08)",border:"1px solid rgba(124,58,237,0.25)",borderRadius:10,padding:"12px 14px"}}>
          <label style={{color:"#a78bfa",fontSize:11,fontWeight:700,display:"block",marginBottom:8,letterSpacing:0.5}}>
            🔗 {lang==="he"?"קוד הזמנה ממאמן (אופציונלי)":"COACH INVITE CODE (OPTIONAL)"}
          </label>
          <div style={{display:"flex",gap:8}}>
            <input value={inviteCode} onChange={e=>setInviteCode(e.target.value.toUpperCase())}
              placeholder={lang==="he"?"PAI-XXXXXX":"PAI-XXXXXX"}
              style={{...inp,flex:1,fontFamily:"monospace",letterSpacing:2}}/>
            <button onClick={handleJoinCoach}
              style={{padding:"10px 14px",background:"linear-gradient(135deg,#7c3aed,#6d28d9)",border:"none",borderRadius:8,color:"#fff",fontWeight:700,fontSize:12,cursor:"pointer",whiteSpace:"nowrap"}}>
              {lang==="he"?"חבר":"Join"}
            </button>
          </div>
          {inviteStatus && (
            <div style={{marginTop:8,fontSize:12,color:inviteStatus==="ok"?"#34d399":"#fca5a5",fontWeight:600}}>
              {inviteMsg}
            </div>
          )}
        </div>

        {/* Save */}
        <button onClick={handleSave} disabled={saving}
          style={{marginTop:20,width:"100%",padding:"13px 0",background:saving?"#1e3a8a":"linear-gradient(135deg,#2563eb,#1d4ed8)",border:"none",borderRadius:10,color:"#fff",fontWeight:700,fontSize:15,cursor:saving?"not-allowed":"pointer",opacity:saving?0.75:1,boxShadow:"0 4px 16px rgba(37,99,235,0.4)",transition:"all 0.2s"}}>
          {saving?(lang==="he"?"שומר...":"Saving..."):(t.onboardingSave||"Save My Profile")}
        </button>

        <p style={{textAlign:"center",marginTop:14,margin:"14px 0 0"}}>
          <span onClick={onSkip} style={{color:"#4b5563",fontSize:13,cursor:"pointer",borderBottom:"1px solid #374151",paddingBottom:1}}>
            {t.onboardingSkip||"Skip for now"}
          </span>
        </p>
      </div>
    </div>
  );
};

const Landing = ({setRole}) => {
  const {t} = useLang();
  return (
    <div style={{minHeight:"100vh",background:"linear-gradient(135deg,#060f1e 0%,#0d1f42 50%,#0a1a35 100%)",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",position:"relative"}}>
      <div style={{position:"absolute",top:20,right:20}}><LangToggle/></div>
      {/* subtle grid pattern */}
      <div style={{position:"absolute",inset:0,backgroundImage:"radial-gradient(#2563eb15 1px,transparent 1px)",backgroundSize:"28px 28px",pointerEvents:"none"}}/>
      <div style={{textAlign:"center",marginBottom:48,position:"relative"}}>
        <div style={{margin:"0 auto 18px",display:"flex",justifyContent:"center"}}>
          <AppLogoSVG size={90}/>
        </div>
        <h1 style={{fontSize:36,fontWeight:900,margin:"0 0 8px",color:"#fff",letterSpacing:1}}>{t.appName}</h1>
        <p style={{color:"#93c5fd",fontSize:15,margin:0,fontWeight:500}}>{t.appSub}</p>
      </div>
      <div style={{display:"flex",gap:20,position:"relative"}}>
        {[
          {role:"coach",  icon:Users,color:"#2563eb",title:t.coachPortal,  desc:t.coachDesc,  cta:t.enterCoach  },
          {role:"athlete",icon:User, color:"#3b82f6",title:t.athletePortal,desc:t.athleteDesc,cta:t.enterAthlete},
        ].map(({role,icon:Icon,color,title,desc,cta})=>(
          <div key={role} onClick={()=>setRole(role)}
            style={{width:290,background:"rgba(255,255,255,0.06)",backdropFilter:"blur(12px)",border:`1px solid ${color}40`,borderRadius:20,padding:30,cursor:"pointer",transition:"all 0.25s"}}
            onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-6px)";e.currentTarget.style.background="rgba(255,255,255,0.1)";e.currentTarget.style.boxShadow=`0 20px 48px ${color}40`;}}
            onMouseLeave={e=>{e.currentTarget.style.transform="none";e.currentTarget.style.background="rgba(255,255,255,0.06)";e.currentTarget.style.boxShadow="none";}}>
            <div style={{width:52,height:52,background:`${color}25`,borderRadius:14,display:"flex",alignItems:"center",justifyContent:"center",marginBottom:18,border:`1px solid ${color}40`}}>
              <Icon size={26} color={color}/>
            </div>
            <h2 style={{fontSize:19,fontWeight:700,margin:"0 0 10px",color:"#fff"}}>{title}</h2>
            <p style={{fontSize:13,color:"#93c5fd",margin:"0 0 22px",lineHeight:1.65}}>{desc}</p>
            <span style={{color,fontWeight:700,fontSize:13}}>{cta}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

// ─── ROOT ─────────────────────────────────────────────────────────────────────
export default function App() {
  const [lang,setLang]=useState("en");
  const [currentUser,setCurrentUser]=useState(null); // null | {id,email,name,role}
  const role = currentUser?.role||null;
  const [coachPage,setCoachPage]=useState("dashboard");
  const [athletePage,setAthletePage]=useState("my-programs");

  const [athletes,setAthletes]=useState(defaultAthletes);
  const [programs,setPrograms]=useState(defaultPrograms);
  const [tests,setTests]=useState(defaultTests);
  const [sessions,setSessions]=useState(defaultSessions);
  const [payments,setPayments]=useState(defaultPayments);
  const [fees,setFees]=useState(defaultFees);
  const [workoutLogs,setWorkoutLogs]=useState(workoutLog);

  const [modal,setModal]=useState(null);
  const [toast,setToast]=useState(null);
  const [showInvite,setShowInvite]=useState(false);
  const [showOnboarding,setShowOnboarding]=useState(false);

  const t=T[lang];
  const dir=t.dir;

  // ── Restore session on page load ──────────────────────────────────────────
  useEffect(()=>{
    const session = mockApi.getSession();
    if(!session) return;
    setCurrentUser(session);
  },[]); // runs once on mount

  // ── Auth callback — called by AuthPage after login or signup ──────────────
  const handleAuth = (userData) => {
    setCurrentUser(userData);
    // Show onboarding for new athletes who haven't filled their profile yet
    if(userData.role==="athlete" && !userData.age) setShowOnboarding(true);
  };

  // ── Onboarding complete ───────────────────────────────────────────────────
  const handleOnboardingComplete = (updatedUser) => {
    setCurrentUser(updatedUser);
    setShowOnboarding(false);
  };

  // ── Sign out ──────────────────────────────────────────────────────────────
  // On a real backend: call supabase.auth.signOut() or DELETE /auth/session
  const handleSignOut = async () => {
    await mockApi.logout();
    setCurrentUser(null);
    setShowOnboarding(false);
  };

  const showToast=(msg)=>{setToast(msg);setTimeout(()=>setToast(null),2500);};
  const openModal=(type)=>setModal(type);
  const closeModal=()=>setModal(null);

  const addAthlete=(a)=>{setAthletes(prev=>[...prev,a]);showToast(t.successAdded);};
  const addProgram=(p)=>{setPrograms(prev=>[...prev,p]);showToast(t.successAdded);};
  const editProgram=(u)=>{setPrograms(prev=>prev.map(p=>p.id===u.id?u:p));showToast(t.successAdded);};
  const deleteProgram=(id)=>{setPrograms(prev=>prev.filter(p=>p.id!==id));showToast(t.successAdded);};
  const addTest=(r)=>{setTests(prev=>[r,...prev]);showToast(t.successAdded);};
  const addSession=(s)=>{setSessions(prev=>[...prev,s]);showToast(t.successAdded);};
  const updateSession=(id,changes)=>{setSessions(prev=>prev.map(s=>s.id===id?{...s,...changes}:s));};
  const addPayment=(p)=>{setPayments(prev=>[p,...prev]);showToast(t.successAdded);};
  const addWorkoutLog=(e)=>{setWorkoutLogs(prev=>[e,...prev]);showToast(lang==="he"?"אימון נרשם! 💪":"Workout logged! 💪");};

  const athleteMe = athletes[0];
  const coachPages={
    dashboard: <Dashboard athletes={athletes} programs={programs} onOpenAthleteModal={()=>openModal("athlete")} onOpenProgramModal={()=>openModal("program")}/>,
    athletes:  <AthletesPage athletes={athletes} tests={tests} sessions={sessions} programs={programs} onOpenModal={()=>openModal("athlete")} onAddSession={addSession}/>,
    programs:  <ProgramsPage programs={programs} onOpenModal={()=>openModal("program")} onEditProgram={editProgram} onDeleteProgram={deleteProgram}/>,
    calendar:  <CalendarPage sessions={sessions} athletes={athletes} programs={programs} onOpenModal={()=>openModal("session")} onAddSession={addSession} onUpdateSession={updateSession}/>,
    testing:   <TestingPage tests={tests} athletes={athletes} onOpenModal={()=>openModal("test")}/>,
    payments:  <PaymentsPage athletes={athletes} payments={payments} fees={fees} setFees={setFees} onOpenModal={()=>openModal("payment")}/>,
  };
  const athletePages={
    "my-programs": <MyPrograms programs={programs}/>,
    "my-calendar": <MyCalendar sessions={sessions} programs={programs} athletes={athletes} athleteMe={athleteMe} onAddSession={addSession} onGoToLog={()=>setAthletePage("log-workout")} onUpdateSession={updateSession}/>,
    "log-workout": <LogWorkout programs={programs} sessions={sessions} athleteMe={athleteMe} onLogWorkout={addWorkoutLog} workoutLogs={workoutLogs} onGoToCalendar={()=>setAthletePage("my-calendar")}/>,
    "my-profile":  <MyProfile programs={programs} workoutLogs={workoutLogs} currentUser={currentUser} tests={tests} athletes={athletes}/>,
  };

  // ── Responsive layout values ─────────────────────────────────────────────
  const isMobile = useIsMobile();
  const sideOffset = isMobile ? 0 : 200;
  const contentPad = isMobile ? "12px 14px" : "32px 36px";
  const contentPadBottom = isMobile ? "calc(72px + env(safe-area-inset-bottom))" : "32px";

  return (
    <LangCtx.Provider value={{lang,t,setLang}}>
      <div dir={dir} style={{fontFamily:dir==="rtl"?"'Segoe UI','Arial Hebrew',sans-serif":"'Inter',-apple-system,sans-serif",background:"#f0f5ff",minHeight:"100vh"}}>
        {!role ? (
          <AuthPage onAuth={handleAuth}/>
        ) : (
          <>
            {role==="coach" ? (
              <>
                <CoachSidebar page={coachPage} setPage={setCoachPage}/>
                <div style={{marginLeft:dir==="rtl"?0:sideOffset,marginRight:dir==="rtl"?sideOffset:0,padding:contentPad,paddingBottom:contentPadBottom,minHeight:"100vh",boxSizing:"border-box"}}>
                  <div style={{maxWidth:isMobile?"100%":1100}}>{coachPages[coachPage]}</div>
                </div>
                <FAB setPage={setCoachPage} openModal={openModal}/>
              </>
            ) : (
              <>
                <AthleteSidebar page={athletePage} setPage={setAthletePage}/>
                <div style={{marginLeft:dir==="rtl"?0:sideOffset,marginRight:dir==="rtl"?sideOffset:0,padding:contentPad,paddingBottom:contentPadBottom,minHeight:"100vh",boxSizing:"border-box"}}>
                  <div style={{maxWidth:isMobile?"100%":900}}>{athletePages[athletePage]}</div>
                </div>
              </>
            )}
            {/* ── Top-right bar (user badge + lang + sign out) ── */}
            <div style={{position:"fixed",top:isMobile?8:16,right:dir==="rtl"?"auto":(isMobile?8:20),left:dir==="rtl"?(isMobile?8:20):"auto",zIndex:99,display:"flex",gap:6,alignItems:"center"}}>
              {!isMobile && <LangToggle/>}
              {/* User badge — show avatar only on mobile */}
              {currentUser && (
                <div style={{display:"flex",alignItems:"center",gap:6,background:"rgba(255,255,255,0.92)",border:"1px solid #dbeafe",borderRadius:8,padding:isMobile?"5px 8px":"5px 10px",boxShadow:"0 1px 6px rgba(0,0,0,0.08)"}}>
                  <div style={{width:22,height:22,borderRadius:"50%",background:role==="coach"?"#2563eb":"#10b981",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                    {role==="coach"?<Users size={11} color="#fff"/>:<User size={11} color="#fff"/>}
                  </div>
                  {!isMobile && <span style={{fontSize:12,fontWeight:600,color:"#1e3a5f",maxWidth:100,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{currentUser.name}</span>}
                </div>
              )}
              {role==="coach" && !isMobile && (
                <button onClick={()=>setShowInvite(true)}
                  style={{background:"linear-gradient(135deg,#2563eb,#1d4ed8)",border:"none",borderRadius:8,padding:"6px 14px",fontSize:12,cursor:"pointer",color:"#fff",fontWeight:600,display:"flex",alignItems:"center",gap:5}}>
                  <Plus size={12}/>{t.inviteAthletes||"Invite Athletes"}
                </button>
              )}
              <button onClick={handleSignOut}
                style={{background:"transparent",border:"1px solid #fca5a5",borderRadius:8,padding:isMobile?"5px 8px":"6px 12px",fontSize:12,cursor:"pointer",color:"#dc2626",fontWeight:600,display:"flex",alignItems:"center",gap:4,minHeight:32}}>
                {isMobile ? <X size={14}/> : (t.logoutBtn||"Sign Out")}
              </button>
            </div>
          </>
        )}

        {showOnboarding && currentUser?.role==="athlete" &&
          <OnboardingModal
            currentUser={currentUser}
            onComplete={handleOnboardingComplete}
            onSkip={()=>setShowOnboarding(false)}
          />
        }
        {modal==="athlete"         && <AddAthleteModal onClose={closeModal} onAdd={addAthlete}/>}
        {modal==="program"         && <AddProgramModal onClose={closeModal} onAdd={addProgram}/>}
        {modal==="test"            && <RecordResultModal onClose={closeModal} onAdd={addTest} athletes={athletes}/>}
        {modal==="session"         && <AddSessionModal onClose={closeModal} onAdd={addSession} athletes={athletes} programs={programs} athleteMode={false}/>}
        {modal==="session-athlete" && <AddSessionModal onClose={closeModal} onAdd={addSession} athletes={athletes} programs={programs} athleteMode={true} athleteName={athleteMe?.nameEn||""}/>}
        {modal==="payment"         && <AddPaymentModal onClose={closeModal} onAdd={addPayment} athletes={athletes}/>}
        {showInvite                && <InviteAthleteModal onClose={()=>setShowInvite(false)}/>}

        {toast&&<Toast msg={toast}/>}
      </div>
    </LangCtx.Provider>
  );
}
