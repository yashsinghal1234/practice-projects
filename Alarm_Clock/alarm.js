const form = document.querySelector("#alarmForm");
    const output = document.querySelector("#message");
    const nameInput = document.querySelector("#name");
    const delayInput = document.querySelector("#delay");

    function alarm(person, time) {
      return new Promise(function (resolve, reject) {
        if (time < 0) {
          reject(new Error("Alarm delay must not be negative"));
          return;
        }
        setTimeout(function () {
          resolve(`⏰ Wake up, ${person}!`);
        }, time);
      });
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const name = nameInput.value.trim();
      const delay = Number(delayInput.value);

      if (!name) {
        output.innerText = "Please enter a name.";
        return;
      }

      output.innerText = `✅ Alarm set for ${delay / 1000} seconds...`;

      alarm(name, delay)
        .then(function (message) {
          output.innerText = message;
          clearField()
        })
        .catch(function (error) {
          output.innerText = `❌ Couldn't set alarm: ${error.message}`;
          clearField()
        });
    });

    function clearField(){
        nameInput.value = ""
        delayInput.value = ""
    }