
var themeBtn = document.getElementById("themeBtn");
var langBtn = document.getElementById("langBtn");

// تغيير المظهر
themeBtn.onclick = function() {
    document.body.classList.toggle("light");

    if (document.body.classList.contains("light")) {
        themeBtn.innerText = "☾";
    } else {
        themeBtn.innerText = "☀";
    }
};

// نصوص اللغتين
var english = false;

var texts = {
    navHome: ["الرئيسية", "Home"],
    navAbout: ["من أنا", "About"],
    navSkills: ["مهاراتي", "Skills"],
    navProjects: ["مشاريعي", "Projects"],
    navContact: ["التواصل", "Contact"],

    welcome: ["مرحباً، أنا", "Hello, I am"],
    job: [
        "طالب تقنية معلومات | مهتم بتطوير الويب",
        "IT Student | Web Development Enthusiast"
    ],
    intro: [
        "أسعى إلى تطوير مهاراتي في عالم التكنولوجيا والبرمجة، وصناعة مواقع ويب مميزة.",
        "I aim to develop my technology and programming skills and create unique websites."
    ],
    moreBtn: ["تعرف عليّ", "About Me"],

    aboutTitle: ["من أنا؟", "About Me"],
    aboutText: [
        "أنا عبدالرحمن خالد بن مهناء، طالب في جامعة العرب، تخصص تقنية المعلومات، المستوى الثالث. لدي اهتمام كبير بالتكنولوجيا وتطوير الويب وبرمجة الأنظمة وقواعد البيانات. أحب تعلم التقنيات الجديدة والعمل على تطوير قدراتي ومهاراتي باستمرار.",
        "I am Abdulrahman Khaled, an Information Technology student at Arab University, Level Three. I am interested in technology, web development, programming and databases."
    ],

    universityTitle: ["الجامعة", "University"],
    university: ["جامعة العرب", "Arab University"],
    majorTitle: ["التخصص", "Major"],
    major: ["تقنية المعلومات IT", "Information Technology"],
    levelTitle: ["المستوى", "Level"],
    level: ["الثالث", "Third"],
    degreeTitle: ["المؤهل", "Degree"],
    degree: ["بكالوريوس", "Bachelor's Degree"],

    skillsTitle: ["مهاراتي ومجالات التعلم", "Skills and Learning Areas"],
    htmlText: ["بناء هيكل صفحات الويب", "Building web page structure"],
    cssText: ["تنسيق وتصميم صفحات الويب", "Styling web pages"],
    jsText: ["إضافة التفاعل إلى المواقع", "Adding interactivity to websites"],
    csharpText: ["تعلم برمجة التطبيقات", "Learning application programming"],
    sqlText: ["التعامل مع قواعد البيانات", "Working with databases"],

    projectsTitle: ["مشاريعي وتجربتي", "My Projects and Experience"],
    projectOne: ["موقع شخصي", "Personal Website"],
    projectOneText: [
        "تصميم صفحة ويب للتعريف بنفسي باستخدام HTML وCSS.",
        "A personal website built with HTML and CSS."
    ],
    projectTwo: ["تطبيقات C#", "C# Applications"],
    projectTwoText: [
        "تجارب تعليمية في تصميم التطبيقات وبرمجتها.",
        "Learning experiences in application design and programming."
    ],
    projectThree: ["قواعد البيانات", "Databases"],
    projectThreeText: [
        "التدريب على ربط التطبيقات بقواعد البيانات.",
        "Practice connecting applications to databases."
    ],

    goalsTitle: ["أهدافي المستقبلية", "Future Goals"],
    goalsList: [
        "<li>تطوير مهاراتي في تصميم وتطوير المواقع.</li><li>التعمق في لغات البرمجة.</li><li>إنشاء مشاريع تقنية مميزة.</li><li>اكتساب الخبرة في مجال تقنية المعلومات.</li><li>أن أصبح مطور ويب محترفاً.</li>",
        "<li>Improve my web development skills.</li><li>Learn more programming languages.</li><li>Create unique technology projects.</li><li>Gain experience in IT.</li><li>Become a professional web developer.</li>"
    ],

    contactTitle: ["تواصل معي", "Contact Me"],
    contactText: [
        "يسعدني التواصل وتبادل الأفكار والخبرات.",
        "I welcome communication and sharing ideas and experiences."
    ],

    footerText: [
        "© 2026 عبدالرحمن خالد | جميع الحقوق محفوظة",
        "© 2026 Abdulrahman Khaled | All Rights Reserved"
    ]
};

// تغيير اللغة
langBtn.onclick = function() {

    english = !english;

    for (var id in texts) {
        if (id != "goalsList") {
            document.getElementById(id).innerText =
                texts[id][english ? 1 : 0];
        }
    }

    document.getElementById("goalsList").innerHTML =
        texts.goalsList[english ? 1 : 0];

    document.body.dir = english ? "ltr" : "rtl";
    document.documentElement.lang = english ? "en" : "ar";

    langBtn.innerText = english ? "AR" : "EN";
};
