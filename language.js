
/* =====================================
   BISUNESS HUB MULTI LANGUAGE SYSTEM
   English | Tamil | Sinhala
===================================== */

const translations = {

    en: {
        dashboard: "Dashboard",
        products: "Products",
        orders: "Orders",
        customers: "Customers",
        inventory: "Inventory",
        billing: "Billing",
        expenses: "Expenses",
        analytics: "Analytics",
        reports: "Reports",
        staff: "Staff Management",
        notifications: "Notifications",
        whatsapp: "WhatsApp Manager",
        assistant: "AI Assistant",
        settings: "Settings",
        logout: "Logout",
        welcome: "Welcome to Bisuness Hub",
        search: "Search...",
        save: "Save",
        cancel: "Cancel",
        delete: "Delete",
        edit: "Edit",
        add: "Add New",
        update: "Update",
        name: "Name",
        email: "Email",
        phone: "Phone Number",
        amount: "Amount",
        date: "Date",
        category: "Category",
        payment: "Payment Method",
        language: "Language"
    },

    ta: {
        dashboard: "முகப்பு",
        products: "பொருட்கள்",
        orders: "ஆர்டர்கள்",
        customers: "வாடிக்கையாளர்கள்",
        inventory: "சரக்கு மேலாண்மை",
        billing: "பில்லிங்",
        expenses: "செலவுகள்",
        analytics: "பகுப்பாய்வு",
        reports: "அறிக்கைகள்",
        staff: "பணியாளர் மேலாண்மை",
        notifications: "அறிவிப்புகள்",
        whatsapp: "வாட்ஸ்அப் மேலாளர்",
        assistant: "AI உதவியாளர்",
        settings: "அமைப்புகள்",
        logout: "வெளியேறு",
        welcome: "Bisuness Hub-க்கு வரவேற்கிறோம்",
        search: "தேடுங்கள்...",
        save: "சேமி",
        cancel: "ரத்து செய்",
        delete: "நீக்கு",
        edit: "திருத்து",
        add: "புதிதாக சேர்",
        update: "புதுப்பி",
        name: "பெயர்",
        email: "மின்னஞ்சல்",
        phone: "தொலைபேசி எண்",
        amount: "தொகை",
        date: "தேதி",
        category: "வகை",
        payment: "கட்டண முறை",
        language: "மொழி"
    },

    si: {
        dashboard: "උපකරණ පුවරුව",
        products: "භාණ්ඩ",
        orders: "ඇණවුම්",
        customers: "පාරිභෝගිකයින්",
        inventory: "තොග කළමනාකරණය",
        billing: "බිල්පත්",
        expenses: "වියදම්",
        analytics: "විශ්ලේෂණ",
        reports: "වාර්තා",
        staff: "සේවක කළමනාකරණය",
        notifications: "දැනුම්දීම්",
        whatsapp: "WhatsApp කළමනාකරු",
        assistant: "AI සහායක",
        settings: "සැකසුම්",
        logout: "පිටවීම",
        welcome: "Bisuness Hub වෙත සාදරයෙන් පිළිගනිමු",
        search: "සොයන්න...",
        save: "සුරකින්න",
        cancel: "අවලංගු කරන්න",
        delete: "මකන්න",
        edit: "සංස්කරණය",
        add: "අලුතින් එක් කරන්න",
        update: "යාවත්කාලීන කරන්න",
        name: "නම",
        email: "විද්‍යුත් තැපෑල",
        phone: "දුරකථන අංකය",
        amount: "මුදල",
        date: "දිනය",
        category: "වර්ගය",
        payment: "ගෙවීමේ ක්‍රමය",
        language: "භාෂාව"
    }

};


// GET SAVED LANGUAGE
let currentLanguage =
    localStorage.getItem("bisuness_hub_language") || "en";


// CHANGE LANGUAGE
function changeLanguage(language) {

    if (!translations[language]) {
        return;
    }

    currentLanguage = language;

    localStorage.setItem(
        "bisuness_hub_language",
        language
    );

    applyLanguage();

}


// TRANSLATE PAGE ELEMENTS
function applyLanguage() {

    const dictionary = translations[currentLanguage];

    // Translate text
    document.querySelectorAll("[data-i18n]").forEach(element => {

        const key = element.getAttribute("data-i18n");

        if (dictionary[key]) {
            element.textContent = dictionary[key];
        }

    });

    // Translate placeholders
    document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {

        const key = element.getAttribute("data-i18n-placeholder");

        if (dictionary[key]) {
            element.placeholder = dictionary[key];
        }

    });

    // Update language selectors
    document.querySelectorAll(".language-select").forEach(select => {
        select.value = currentLanguage;
    });

    document.documentElement.lang = currentLanguage;

}


// CREATE LANGUAGE SELECTOR
function createLanguageSelector() {

    if (document.getElementById("bh-language-box")) {
        return;
    }

    const style = document.createElement("style");

    style.textContent = `
        #bh-language-box {
            position:fixed;
            right:18px;
            bottom:18px;
            z-index:99999;
            background:#111b2e;
            border:1px solid #22d3ee;
            padding:10px;
            border-radius:12px;
            box-shadow:0 5px 25px #0008;
        }

        #bh-language-box select {
            background:#080d18;
            color:white;
            border:1px solid #22d3ee;
            border-radius:8px;
            padding:10px;
            outline:none;
            font-size:13px;
        }
    `;

    document.head.appendChild(style);

    const box = document.createElement("div");

    box.id = "bh-language-box";

    box.innerHTML = `
        <select class="language-select"
                aria-label="Select language"
                onchange="changeLanguage(this.value)">

            <option value="en">🇬🇧 English</option>
            <option value="ta">🇱🇰 தமிழ்</option>
            <option value="si">🇱🇰 සිංහල</option>

        </select>
    `;

    document.body.appendChild(box);

}


// INITIALIZE
document.addEventListener("DOMContentLoaded", function() {

    createLanguageSelector();

    applyLanguage();

});


// SUPPORT FOR DYNAMIC CONTENT
const languageObserver = new MutationObserver(() => {

    applyLanguage();

});

document.addEventListener("DOMContentLoaded", function() {

    languageObserver.observe(document.body, {
        childList: true,
        subtree: true
    });

});
