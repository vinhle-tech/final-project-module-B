async function signUp() {
  const signupForm = document.getElementById("signup-form");

  signupForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const fullName = document.getElementById("fullname").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const confirmPass = document.getElementById("confirm-password").value;

    if (!fullName || !email) {
      alert("Vui lòng nhập đầy đủ thông tin");
      return;
    }

    if (password !== confirmPass) {
      alert("Mật khẩu xác nhận không khớp!");
      return;
    }

    try {
      const res = await fetch("http://localhost:3000/users");
      const users = await res.json();

      const isDuplicateName = users.some((user) => user.fullName === fullName);

      if (isDuplicateName) {
        alert("Tên người dùng đã tồn tại!");
        return;
      }

      const isDuplicateEmail = users.some((user) => user.email === email);

      if (isDuplicateEmail) {
        alert("Email đã được sử dụng!");
        return;
      }

      const newUser = {
        fullName,
        email,
        password,
      };

      await fetch("http://localhost:3000/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newUser),
      });

      alert("Đăng ký thành công!");
    } catch (error) {
      console.error(error);
      alert("Có lỗi xảy ra!");
    }
  });
}

signUp();
