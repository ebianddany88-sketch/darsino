
// اتصال به عناصر صفحه
const searchInput = document.getElementById("searchInput");
const emptyMessage = document.getElementById("emptyMessage");
const filters = document.querySelectorAll(".filter");
const notes = document.querySelectorAll(".note-card");

// سیستم جستجوی جزوه‌ها
let selectedCategory = "all";

function filterNotes() {
    const searchText = searchInput.value.trim().toLowerCase();
    let visibleCount = 0;

    notes.forEach(note => {
        const title = note.querySelector("h3").textContent.toLowerCase();
        const description = note.querySelector("p").textContent.toLowerCase();
        const category = note.dataset.category;

        const matchesSearch =
            title.includes(searchText) ||
            description.includes(searchText);

        const matchesCategory =
            selectedCategory === "all" ||
            category === selectedCategory;

        if (matchesSearch && matchesCategory) {
            note.style.display = "block";
            visibleCount++;
        } else {
            note.style.display = "none";
        }
    });

    emptyMessage.hidden = visibleCount !== 0;
}

searchInput.addEventListener("input", filterNotes);

filters.forEach(button => {
    button.addEventListener("click", () => {
        filters.forEach(item => item.classList.remove("active"));
        button.classList.add("active");

        selectedCategory = button.dataset.filter;
        filterNotes();
    });
});

filterNotes();

// سیستم حساب کاربری DARSINO
const supabase = window.darsinoSupabase;

const authForm = document.getElementById("authForm");
const authEmail = document.getElementById("authEmail");
const authPassword = document.getElementById("authPassword");
const signupBtn = document.getElementById("signupBtn");
const authMessage = document.getElementById("authMessage");
const userPanel = document.getElementById("userPanel");
const userInfo = document.getElementById("userInfo");
const logoutBtn = document.getElementById("logoutBtn");

function showMessage(message) {
    authMessage.textContent = message;
}

async function showUser(user) {
    if (!user) {
        authForm.hidden = false;
        userPanel.hidden = true;
        return;
    }

    authForm.hidden = true;
    userPanel.hidden = false;

    const { data: profile } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", user.id)
        .maybeSingle();

    const role = profile?.role || "user";

    userInfo.textContent =
        "حساب شما: " + user.email +
        (role === "admin" ? " | مدیر درسینو" : " | کاربر درسینو");
}

// ورود
authForm.addEventListener("submit", async event => {
    event.preventDefault();

    const email = authEmail.value.trim();
    const password = authPassword.value;

    showMessage("در حال ورود...");

    const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password
    });

    if (error) {
        showMessage("ورود انجام نشد. ایمیل و رمز عبور را بررسی کن.");
        return;
    }

    showMessage("ورود موفقیت‌آمیز بود.");
    await showUser(data.user);
});

// ثبت‌نام
signupBtn.addEventListener("click", async () => {
    const email = authEmail.value.trim();
    const password = authPassword.value;

    if (!email || password.length < 6) {
        showMessage("ایمیل را وارد کن و رمز عبور حداقل ۶ کاراکتر باشد.");
        return;
    }

    showMessage("در حال ثبت‌نام...");

    const { data, error } = await supabase.auth.signUp({
        email,
        password
    });

    if (error) {
        showMessage("ثبت‌نام انجام نشد: " + error.message);
        return;
    }

    if (data.session) {
        showMessage("ثبت‌نام موفق بود.");
        await showUser(data.user);
    } else {
        showMessage("ثبت‌نام انجام شد. ایمیلت را برای تأیید حساب بررسی کن.");
    }
});

// خروج
logoutBtn.addEventListener("click", async () => {
    const { error } = await supabase.auth.signOut();

    if (error) {
        showMessage("خروج انجام نشد.");
        return;
    }

    showMessage("از حساب خارج شدی.");
    await showUser(null);
});

// بررسی وضعیت ورود هنگام باز شدن سایت
supabase.auth.getSession().then(({ data }) => {
    showUser(data.session?.user || null);
});

// هماهنگی وضعیت حساب در تغییرات ورود و خروج
supabase.auth.onAuthStateChange((event, session) => {
    showUser(session?.user || null);
});
