// إنشاء حساب

const registerForm = document.querySelector(".log-in form");

if (registerForm) {

    registerForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const name = document.getElementById("الاسم").value;
        const email = document.getElementById("البريد2").value;
        const password = document.getElementById("المرور2").value;

        localStorage.setItem("name", name);
        localStorage.setItem("email", email);
        localStorage.setItem("password", password);

        alert("تم إنشاء الحساب بنجاح");

    });

}



// تسجيل الدخول

const loginForm = document.querySelector(".sign-in form");

if (loginForm) {

    loginForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const email = document.getElementById("البريد").value;
        const password = document.getElementById("المرور").value;

        const savedEmail = localStorage.getItem("email");
        const savedPassword = localStorage.getItem("password");

        if (email === savedEmail && password === savedPassword) {

            localStorage.setItem("loggedIn", "true");

            alert("تم تسجيل الدخول");

            window.location.href = "courses.html";

        } else {

            alert("البريد الإلكتروني أو كلمة المرور غير صحيحة");

        }

    });

}



// حماية صفحة الكورسات

if (window.location.pathname.includes("courses.html")) {

    const loggedIn = localStorage.getItem("loggedIn");

    if (loggedIn !== "true") {

        alert("يجب تسجيل الدخول أولاً");

        window.location.href = "login.html";

    }

}

function logout() {

    localStorage.removeItem("loggedIn");

    window.location.href = "login.html";

}