
  
    let display = document.getElementById("display");

    function appendValue(val) {
      display.value += val;
    }

    function clearDisplay() {
      display.value = "";
    }

    function deleteLast() {
      display.value = display.value.slice(0, -1);
    }

    function toggleSign() {
  if (display.value) {
    // Agar number pehle se negative hai to positive banao, warna negative banao
    if (display.value.startsWith("-")) {
      display.value = display.value.substring(1);
    } else {
      display.value = "-" + display.value;
    }
  }
}


    function calculateResult() {
      try {
        // % ko divide by 100 ke tarah treat karenge
        display.value = eval(display.value.replace(/%/g, "/100"));
      } catch (e) {
        display.value = "Error";
      }
    }

    

  // KEYBOARD CONTROL

  document.addEventListener("keydown", function (event) {
    const key = event.key;

    // Number ya operator
    if (!isNaN(key) || "+-*/.".includes(key)) {
      appendValue(key);
    }

    // Enter = equals
    if (key === "Enter") {
      calculateResult();
    }

    // Backspace = delete
    if (key === "Backspace") {
      deleteLast();
    }

    // Escape = clear
    if (key === "Escape") {
      clearDisplay();
    }

    // Percentage
    if (key === "%") {
      appendValue("%");
    }
  });
  