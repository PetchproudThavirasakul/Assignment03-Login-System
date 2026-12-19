
// 1. กำหนด Username และ Password

let correctUsername = "admin";
let correctPassword = "1234";


// 2. ตรวจจับ Event เมื่อกด Login

document.getElementById("loginForm")
    .addEventListener("submit", function(event) {

        // ป้องกันหน้าเว็บรีโหลด
        event.preventDefault();


        // 3. รับข้อมูลจากช่องกรอก

        let username =
            document.getElementById("username").value;

        let password =
            document.getElementById("password").value;


        // 4. ตรวจสอบว่ากรอกข้อมูลครบหรือไม่

        if (username.trim() === "" || password === "") {

            document.getElementById("result").innerText =
                "Please enter username and password";

            document.getElementById("result").style.color =
                "orange";

            return;
        }


        // 5. ตรวจสอบ Username และ Password

        if (
            username === correctUsername &&
            password === correctPassword
        ) {

            document.getElementById("result").innerText =
                "Login Success! Welcome " + username;

            document.getElementById("result").style.color =
                "green";

        } else {

            document.getElementById("result").innerText =
                "Login Failed! Invalid username or password";

            document.getElementById("result").style.color =
                "red";

        }

    });
