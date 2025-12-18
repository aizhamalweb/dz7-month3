const operators = {
  "O!": [
    "500", 
    "501",
    "502",
    "503",
    "504",
    "505",
    "506",
    "507",
    "508",
    "509",
    "700",
    "701",
    "702",
    "703",
    "704",
    "705",
    "706",
    "707",
    "708",
    "709",
  ],
  Beeline: [
    "770", 
    "771",
    "772",
    "773",
    "774",
    "775",
    "776",
    "777",
    "778",
    "779",
  ],
  MegaCom: [
    "550", 
    "551",
    "552",
    "553",
    "554",
    "555",
    "556",
    "557",
    "558",
    "559",
    "755", 
    "756",
    "757",
    "758",
    "759",
  ],
};

const phoneInput = document.getElementById("phoneInput"); 
const detectBtn = document.getElementById("detectBtn"); 
const operatorLogo = document.getElementById("operatorLogo");
const result = document.getElementById("result"); 

detectBtn.addEventListener("click", detectOperator);

phoneInput.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    detectOperator(); 
  }
});

function detectOperator() {
  const phoneNumber = phoneInput.value.trim();

  if (phoneNumber.length !== 10) {
    showError("Введите номер в формате 0XXXXXXXXX (10 цифр)");
    return; 
  }

  if (!phoneNumber.startsWith("0")) {
    showError("Номер должен начинаться с 0");
    return; 
  }

  const operatorCode = phoneNumber.slice(1, 4);

  let foundOperator = null;

  for (let operator in operators) {
    if (operators[operator].includes(operatorCode)) {
      foundOperator = operator; 
      break; 
    }
  }

  if (foundOperator) {
    showOperatorLogo(foundOperator);
  } else {
    showError("Оператор не найден. Проверьте номер.");
  }
}

function showOperatorLogo(operator) {
  result.innerHTML = ""; 

  operatorLogo.src = `images/${operator}.jpg`;

  operatorLogo.alt = operator; 

  operatorLogo.style.display = "block"; 

  result.appendChild(operatorLogo); 
}

function showError(message) {
  result.innerHTML = `<p class="error">${message}</p>`;
}
