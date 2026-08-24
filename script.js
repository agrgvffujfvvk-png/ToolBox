/* =================================
   ToolBox - JavaScript
================================= */


/* =================================
   البحث والتصنيفات
================================= */

const searchInput =
    document.getElementById("toolSearch");

const categoryButtons =
    document.querySelectorAll(".category-button");

const toolCards =
    document.querySelectorAll(".tool-card");

const noResults =
    document.getElementById("noResults");

let currentCategory = "all";


function filterTools() {

    if (!searchInput) return;

    const search =
        searchInput.value
            .trim()
            .toLowerCase();

    let visible = 0;

    toolCards.forEach(card => {

        const name =
            card.dataset.name || "";

        const category =
            card.dataset.category || "";

        const matchesSearch =
            name.toLowerCase().includes(search);

        const matchesCategory =
            currentCategory === "all" ||
            category === currentCategory;

        if (
            matchesSearch &&
            matchesCategory
        ) {

            card.classList.remove("hidden");

            visible++;

        } else {

            card.classList.add("hidden");

        }

    });


    if (noResults) {

        noResults.style.display =
            visible === 0
                ? "block"
                : "none";

    }
}


if (searchInput) {

    searchInput.addEventListener(
        "input",
        filterTools
    );

}


categoryButtons.forEach(button => {

    button.addEventListener(
        "click",
        () => {

            categoryButtons.forEach(btn => {

                btn.classList.remove("active");

            });

            button.classList.add("active");

            currentCategory =
                button.dataset.category;

            filterTools();

        }
    );

});


/* =================================
   الحاسبة
================================= */

function calculate() {

    const input =
        document.getElementById(
            "calculatorInput"
        );

    const result =
        document.getElementById(
            "calculatorResult"
        );

    if (!input || !result) return;

    const value =
        input.value.trim();

    if (!value) {

        result.textContent =
            "اكتب عملية حسابية أولًا.";

        return;
    }

    /*
       العمليات المسموح بها:
       أرقام + - * / % ( )
    */

    if (!/^[0-9+\-*/%.()\s]+$/.test(value)) {

        result.textContent =
            "استخدم الأرقام والعمليات الحسابية فقط.";

        return;
    }

    try {

        const answer =
            Function(
                '"use strict"; return (' +
                value +
                ')'
            )();

        if (!Number.isFinite(answer)) {

            throw new Error();

        }

        result.textContent =
            "النتيجة: " + answer;

    } catch {

        result.textContent =
            "العملية غير صحيحة.";

    }
}


/* =================================
   النسبة المئوية
================================= */

function calculatePercentage() {

    const number =
        Number(
            document.getElementById(
                "percentageNumber"
            ).value
        );

    const total =
        Number(
            document.getElementById(
                "percentageTotal"
            ).value
        );

    const result =
        document.getElementById(
            "percentageResult"
        );

    if (
        !Number.isFinite(number) ||
        !Number.isFinite(total) ||
        total === 0
    ) {

        result.textContent =
            "أدخل قيمًا صحيحة.";

        return;
    }

    const percentage =
        (number / total) * 100;

    result.textContent =
        "النسبة: " +
        percentage.toFixed(2) +
        "%";
}


/* =================================
   عداد النص
================================= */

function countText() {

    const text =
        document.getElementById(
            "textInput"
        ).value;

    const result =
        document.getElementById(
            "textResult"
        );

    const characters =
        text.length;

    const words =
        text.trim() === ""
            ? 0
            : text.trim().split(/\s+/).length;

    result.innerHTML =
        "الحروف: " +
        characters +
        "<br>" +
        "الكلمات: " +
        words;
}


/* =================================
   حاسبة العمر
================================= */

function calculateAge() {

    const value =
        document.getElementById(
            "birthDate"
        ).value;

    const result =
        document.getElementById(
            "ageResult"
        );

    if (!value) {

        result.textContent =
            "اختر تاريخ الميلاد أولًا.";

        return;
    }

    const birth =
        new Date(value + "T00:00:00");

    const today =
        new Date();

    if (
        Number.isNaN(
            birth.getTime()
        ) ||
        birth > today
    ) {

        result.textContent =
            "تاريخ الميلاد غير صحيح.";

        return;
    }

    let age =
        today.getFullYear() -
        birth.getFullYear();

    const month =
        today.getMonth() -
        birth.getMonth();

    if (
        month < 0 ||
        (
            month === 0 &&
            today.getDate() <
            birth.getDate()
        )
    ) {

        age--;

    }

    result.textContent =
        "عمرك: " +
        age +
        " سنة";
}


/* =================================
   محول الوحدات
================================= */

function updateConversionLabels() {

    const type =
        document.getElementById(
            "conversionType"
        );

    const direction =
        document.getElementById(
            "conversionDirection"
        );

    if (!type || !direction) return;


    if (type.value === "length") {

        direction.innerHTML = `

            <option value="meter-km">
                متر → كيلومتر
            </option>

            <option value="meter-cm">
                متر → سنتيمتر
            </option>

            <option value="km-meter">
                كيلومتر → متر
            </option>

            <option value="cm-meter">
                سنتيمتر → متر
            </option>

        `;

    }


    else if (type.value === "weight") {

        direction.innerHTML = `

            <option value="kg-g">
                كيلوجرام → جرام
            </option>

            <option value="g-kg">
                جرام → كيلوجرام
            </option>

        `;

    }


    else {

        direction.innerHTML = `

            <option value="c-f">
                مئوية → فهرنهايت
            </option>

            <option value="f-c">
                فهرنهايت → مئوية
            </option>

        `;

    }
}


function convertUnits() {

    const value =
        Number(
            document.getElementById(
                "conversionInput"
            ).value
        );

    const direction =
        document.getElementById(
            "conversionDirection"
        ).value;

    const result =
        document.getElementById(
            "converterResult"
        );

    if (!Number.isFinite(value)) {

        result.textContent =
            "أدخل قيمة صحيحة.";

        return;
    }

    let answer;
    let text;


    switch (direction) {

        case "meter-km":

            answer = value / 1000;

            text =
                `${value} متر = ${answer} كيلومتر`;

            break;


        case "meter-cm":

            answer = value * 100;

            text =
                `${value} متر = ${answer} سنتيمتر`;

            break;


        case "km-meter":

            answer = value * 1000;

            text =
                `${value} كيلومتر = ${answer} متر`;

            break;


        case "cm-meter":

            answer = value / 100;

            text =
                `${value} سنتيمتر = ${answer} متر`;

            break;


        case "kg-g":

            answer = value * 1000;

            text =
                `${value} كيلوجرام = ${answer} جرام`;

            break;


        case "g-kg":

            answer = value / 1000;

            text =
                `${value} جرام = ${answer} كيلوجرام`;

            break;


        case "c-f":

            answer =
                (value * 9 / 5) + 32;

            text =
                `${value}°C = ${answer.toFixed(2)}°F`;

            break;


        case "f-c":

            answer =
                (value - 32) * 5 / 9;

            text =
                `${value}°F = ${answer.toFixed(2)}°C`;

            break;


        default:

            text =
                "اختر نوع التحويل.";

    }

    result.textContent = text;
}


/* =================================
   المؤقت
================================= */

let timerInterval = null;


function startTimer() {

    clearInterval(timerInterval);

    const input =
        document.getElementById(
            "timerInput"
        );

    const result =
        document.getElementById(
            "timerResult"
        );

    const minutes =
        Number(input.value);

    if (
        !Number.isFinite(minutes) ||
        minutes <= 0
    ) {

        result.textContent =
            "أدخل عدد الدقائق.";

        return;
    }

    let seconds =
        Math.floor(minutes * 60);


    function update() {

        const min =
            Math.floor(
                seconds / 60
            );

        const sec =
            seconds % 60;

        result.textContent =
            String(min).padStart(2, "0") +
            ":" +
            String(sec).padStart(2, "0");


        if (seconds <= 0) {

            clearInterval(timerInterval);

            result.textContent =
                "انتهى الوقت!";

            return;
        }

        seconds--;

    }


    update();

    timerInterval =
        setInterval(update, 1000);
}


/* =================================
   المترجم
================================= */

const translations = {

    "hello": {
        ar: "مرحبا",
        en: "Hello",
        fr: "Bonjour",
        es: "Hola"
    },

    "مرحبا": {
        ar: "مرحبا",
        en: "Hello",
        fr: "Bonjour",
        es: "Hola"
    },

    "thanks": {
        ar: "شكرا",
        en: "Thank you",
        fr: "Merci",
        es: "Gracias"
    },

    "شكرا": {
        ar: "شكرا",
        en: "Thank you",
        fr: "Merci",
        es: "Gracias"
    },

    "welcome": {
        ar: "أهلا وسهلا",
        en: "Welcome",
        fr: "Bienvenue",
        es: "Bienvenido"
    },

    "good morning": {
        ar: "صباح الخير",
        en: "Good morning",
        fr: "Bonjour",
        es: "Buenos días"
    },

    "good night": {
        ar: "تصبح على خير",
        en: "Good night",
        fr: "Bonne nuit",
        es: "Buenas noches"
    },

    "how are you": {
        ar: "كيف حالك",
        en: "How are you?",
        fr: "Comment allez-vous ?",
        es: "¿Cómo estás?"
    },

    "كيف حالك": {
        ar: "كيف حالك",
        en: "How are you?",
        fr: "Comment allez-vous ?",
        es: "¿Cómo estás?"
    },

    "i love football": {
        ar: "أحب كرة القدم",
        en: "I love football",
        fr: "J'aime le football",
        es: "Me gusta el fútbol"
    },

    "أحب كرة القدم": {
        ar: "أحب كرة القدم",
        en: "I love football",
        fr: "J'aime le football",
        es: "Me gusta el fútbol"
    }

};


function translateText() {

    const input =
        document.getElementById(
            "translatorInput"
        ).value.trim();

    const source =
        document.getElementById(
            "sourceLanguage"
        ).value;

    const target =
        document.getElementById(
            "targetLanguage"
        ).value;

    const result =
        document.getElementById(
            "translatorResult"
        );


    if (!input) {

        result.textContent =
            "اكتب النص الذي تريد ترجمته.";

        return;
    }


    if (source === target) {

        result.textContent =
            "الترجمة: " + input;

        return;
    }


    const translation =
        translations[
            input.toLowerCase()
        ];


    if (
        translation &&
        translation[target]
    ) {

        result.textContent =
            "الترجمة: " +
            translation[target];

    } else {

        result.textContent =
            "هذه العبارة غير موجودة في المترجم الحالي.";

    }
}


/* =================================
   حاسبة الخصم
================================= */

function calculateDiscount() {

    const price =
        Number(
            document.getElementById(
                "priceInput"
            ).value
        );

    const discount =
        Number(
            document.getElementById(
                "discountInput"
            ).value
        );

    const result =
        document.getElementById(
            "discountResult"
        );


    if (
        !Number.isFinite(price) ||
        !Number.isFinite(discount) ||
        price < 0 ||
        discount < 0 ||
        discount > 100
    ) {

        result.textContent =
            "أدخل السعر والخصم بشكل صحيح.";

        return;
    }


    const discountValue =
        price * discount / 100;

    const finalPrice =
        price - discountValue;


    result.innerHTML =
        "قيمة الخصم: " +
        discountValue.toFixed(2) +
        "<br>" +
        "السعر النهائي: " +
        finalPrice.toFixed(2);
}


/* =================================
   مولد كلمات المرور
================================= */

function generatePassword() {

    const length =
        Number(
            document.getElementById(
                "passwordLength"
            ).value
        );

    const result =
        document.getElementById(
            "passwordResult"
        );


    if (
        !Number.isFinite(length) ||
        length < 4 ||
        length > 40
    ) {

        result.textContent =
            "اختر طولًا بين 4 و40.";

        return;
    }


    const characters =
        "ABCDEFGHIJKLMNOPQRSTUVWXYZ" +
        "abcdefghijklmnopqrstuvwxyz" +
        "0123456789" +
        "!@#$%^&*";


    let password = "";


    for (
        let i = 0;
        i < length;
        i++
    ) {

        password +=
            characters[
                Math.floor(
                    Math.random() *
                    characters.length
                )
            ];

    }


    result.textContent =
        password;
}


/* =================================
   مولد الألوان
================================= */

function generateColor() {

    const preview =
        document.getElementById(
            "colorPreview"
        );

    const result =
        document.getElementById(
            "colorResult"
        );


    const letters =
        "0123456789ABCDEF";

    let color = "#";


    for (
        let i = 0;
        i < 6;
        i++
    ) {

        color +=
            letters[
                Math.floor(
                    Math.random() * 16
                )
            ];

    }


    preview.style.background =
        color;

    result.textContent =
        "كود اللون: " +
        color;
}


/* =================================
   مولد الأرقام
================================= */

function generateRandomNumber() {

    const min =
        Number(
            document.getElementById(
                "randomMin"
            ).value
        );

    const max =
        Number(
            document.getElementById(
                "randomMax"
            ).value
        );

    const result =
        document.getElementById(
            "randomResult"
        );


    if (
        !Number.isFinite(min) ||
        !Number.isFinite(max) ||
        min > max
    ) {

        result.textContent =
            "أدخل رقمين صحيحين.";

        return;
    }


    const random =
        Math.floor(
            Math.random() *
            (max - min + 1)
        ) + min;


    result.textContent =
        "الرقم الناتج: " +
        random;
}


/* =================================
   زر العودة للأعلى
================================= */

const backTop =
    document.getElementById(
        "backTop"
    );


if (backTop) {

    window.addEventListener(
        "scroll",
        () => {

            if (window.scrollY > 300) {

                backTop.classList.add("show");

            } else {

                backTop.classList.remove("show");

            }

        }
    );


    backTop.addEventListener(
        "click",
        () => {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        }
    );

}