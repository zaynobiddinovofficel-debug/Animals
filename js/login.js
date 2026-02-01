  const elForm = document.getElementById("form");

      elForm.addEventListener("submit", (evt) => {
        evt.preventDefault();
        const formData = new FormData(elForm);
        
        
        const data = {
          username: formData.get("username"),
          password: formData.get("password"),
        };

        console.log(data);

        fetch("https://json-api.uz/api/project/game-over/auth/login", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(data),
        })
          .then((res) => {
            return res.text();
          })
          .then((res) => {
            if(res!="User not found (check username and password)")
            {
            localStorage.setItem("token", JSON.parse(res).access_token);
            location.href = "/index.html";} else {
              alert("Username xato");
            };
          })
      });