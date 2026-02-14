const display = document.getElementById("display");
const buttons = document.querySelectorAll(".hesapMakinesi button");
let sayi1 = "";
let sayi2 = "";
let operator = "";
let sonuc = "";

buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const deger = btn.innerText;

    if (btn.id === "clear") {
      hepsinisıfırla();
    } else if (btn.id === "equals") {
      hesapla();
    } else if (isNaN(deger)) {
      operator = deger;
      display.value = "";
    } else {
      if (operator === "") {
        sayi1 += deger;
        display.value = sayi1;
      } else {
        sayi2 += deger;
        display.value = sayi2;
      }
    }
  });
});

function hesapla() {
  const num1 = parseFloat(sayi1);
  const num2 = parseFloat(sayi2);
  if (operator === "+") {
    sonuc = num1 + num2;
  } else if (operator === "-") {
    sonuc = num1 - num2;
  } else if (operator === "*") {
    sonuc = num1 * num2;
  } else if (operator === "/") {
    if (num2 === 0) {
      sonuc = "Hata!";
    } else {
      sonuc = num1 / num2;
    }
  }
  display.value = sonuc;
  sayi1 = sonuc.toString();
  sayi2 = "";
  operator = "";
}

function hepsinisıfırla() {
  if (display.value === "") {
    alert("Zaten sıfırlandı!");
  } else {
    sayi1 = "";
    sayi2 = "";
    operator = "";
    sonuc = "";
    display.value = "";
  }
}
