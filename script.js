const userForm = document.getElementById("userForm");

userForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const form = event.target;
  const formData = new FormData(form);
  const messageDiv = document.getElementById("messageDiv");
  const submitButton = form.querySelector('input[type="submit"]');

  submitButton.disabled = true;
  submitButton.style.opacity = "0.5";
  submitButton.value = "در حال ارسال اطلاعات...";

  setTimeout(() => {
    fetch("submit.php", {
      method: "POST",
      body: formData,
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Server responded with an error.");
        }

        return response.json();
      })
      .then((data) => {
        if (data.success) {
          displayMessage(
            `${data.message} شناسه منحصر به فرد: ${data.id}`,
            "success"
          );
          form.reset();
        } else {
          displayMessage(data.message, "error");
        }
      })
      .catch((error) => {
        console.error("Fetch Error:", error);
        displayMessage("خطا در برقراری ارتباط با سرور.", "error");
      })
      .finally(() => {
        submitButton.disabled = false;
        submitButton.style.opacity = "1";
        submitButton.value = "ثبت اطلاعات";
      });
  }, 2000);

  function displayMessage(text, type) {
    messageDiv.textContent = text;
    messageDiv.classList.add(type);
    messageDiv.style.display = "block";

    setTimeout(() => {
      messageDiv.style.display = "none";
    }, 4000);
  }
});
