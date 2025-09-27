const accounts = [];

function generateAccounts() {
  const names = ["kura", "milo", "susu", "kopi", "nasi", "ayam", "ikan", "roti", "keju", "teh"];
  const domains = ["gmail.com", "gmail.com", "gmail.com"];
  for (let i = 0; i < 250; i++) {
    const name = names[Math.floor(Math.random() * names.length)];
    const number = Math.floor(Math.random() * 10000);
    const email = `${name}${number}@${domains[Math.floor(Math.random() * domains.length)]}`;
    const pass = `${name}${Math.floor(Math.random() * 9999)}`;
    accounts.push({ email, pass });
  }
}

function goToStep2() {
  document.getElementById("step1").style.display = "none";
  document.getElementById("step2").style.display = "block";
}

function goToStep3() {
  document.getElementById("step2").style.display = "none";
  document.getElementById("step3").style.display = "block";
  generateAccounts();
}

function showTables() {
  const count = parseInt(document.getElementById("tableSelect").value);
  const container = document.getElementById("tableContainer");
  container.innerHTML = "";

  const shuffled = accounts.sort(() => 0.5 - Math.random());
  const selected = shuffled.slice(0, count);

  const table = document.createElement("table");
  selected.forEach(acc => {
    const row = document.createElement("tr");
    const cell1 = document.createElement("td");
    const cell2 = document.createElement("td");
    cell1.textContent = `Email: ${acc.email}`;
    cell2.textContent = `Sandi: ${acc.pass}`;
    row.appendChild(cell1);
    row.appendChild(cell2);
    table.appendChild(row);
  });

  container.appendChild(table);
}

function goToStep2() {
  const password = document.getElementById("passwordInput").value;
  const errorMsg = document.getElementById("errorMsg");

  if (password === "jasteb123") {
    errorMsg.style.display = "none";
    document.getElementById("step1").style.display = "none";
    document.getElementById("step2").style.display = "block";
  } else {
    errorMsg.style.display = "block";
  }
}

function showTables() {
  const count = parseInt(document.getElementById("tableSelect").value);
  const container = document.getElementById("tableContainer");
  container.innerHTML = "";

  const shuffled = accounts.sort(() => 0.5 - Math.random());
  const selected = shuffled.slice(0, count);

  const table = document.createElement("table");

  // Header
  const header = document.createElement("tr");
  ["No.", "Email", "Sandi"].forEach(text => {
    const th = document.createElement("td");
    th.style.fontWeight = "bold";
    th.textContent = text;
    header.appendChild(th);
  });
  table.appendChild(header);

  // Isi tabel
  selected.forEach((acc, index) => {
    const row = document.createElement("tr");

    const cellNo = document.createElement("td");
    cellNo.textContent = index + 1;

    const cellEmail = document.createElement("td");
    cellEmail.textContent = acc.email;

    const cellPass = document.createElement("td");
    cellPass.textContent = acc.pass;

    row.appendChild(cellNo);
    row.appendChild(cellEmail);
    row.appendChild(cellPass);
    table.appendChild(row);
  });

  container.appendChild(table);
}

function goToStep3() {
  const email = document.getElementById("emailInput").value;
  const emailError = document.getElementById("emailError");

  if (email.endsWith("@gmail.com")) {
    emailError.style.display = "none";
    document.getElementById("step2").style.display = "none";
    document.getElementById("step3").style.display = "block";
    generateAccounts();
  } else {
    emailError.style.display = "block";
  }
}

// Enter di input sandi
document.getElementById("passwordInput").addEventListener("keypress", function(e) {
  if (e.key === "Enter") {
    goToStep2();
  }
});

// Enter di input email
document.getElementById("emailInput").addEventListener("keypress", function(e) {
  if (e.key === "Enter") {
    goToStep3();
  }
});

function fadeOut(el, callback) {
  el.style.opacity = 1;
  el.style.transition = "opacity 0.5s ease";
  el.style.opacity = 0;
  setTimeout(() => {
    el.style.display = "none";
    if (callback) callback();
  }, 500);
}

function fadeIn(el) {
  el.style.display = "block";
  el.style.opacity = 0;
  el.style.transition = "opacity 0.5s ease";
  setTimeout(() => {
    el.style.opacity = 1;
  }, 10);
}

function goToStep2() {
  const password = document.getElementById("passwordInput").value;
  const errorMsg = document.getElementById("errorMsg");

  if (password === "jasteb123") {
    errorMsg.style.display = "none";
    fadeOut(document.getElementById("step1"), () => {
      fadeIn(document.getElementById("step2"));
    });
  } else {
    errorMsg.style.display = "block";
  }
}

function goToStep3() {
  const email = document.getElementById("emailInput").value;
  const emailError = document.getElementById("emailError");

  if (email.endsWith("@gmail.com")) {
    emailError.style.display = "none";
    fadeOut(document.getElementById("step2"), () => {
      fadeIn(document.getElementById("step3"));
      generateAccounts();
    });
  } else {
    emailError.style.display = "block";
  }
}

const passwordList = ["jasteb123", "yull88", "unchek123"];
let currentPassword = passwordList[Math.floor(Math.random() * passwordList.length)];

function goToStep2() {
  const password = document.getElementById("passwordInput").value;
  const errorMsg = document.getElementById("errorMsg");

  if (password === currentPassword) {
    errorMsg.style.display = "none";
    fadeOut(document.getElementById("step1"), () => {
      fadeIn(document.getElementById("step2"));
      // Ganti sandi setelah dipakai
      currentPassword = passwordList[Math.floor(Math.random() * passwordList.length)];
    });
  } else {
    errorMsg.style.display = "block";
  }
}

function showTables() {
  const count = parseInt(document.getElementById("tableSelect").value);
  const container = document.getElementById("tableContainer");
  const backBtn = document.getElementById("backHomeBtn");
  container.innerHTML = "";

  if (!count) {
    backBtn.style.display = "none";
    return;
  }

  const shuffled = accounts.sort(() => 0.5 - Math.random());
  const selected = shuffled.slice(0, count);

  const table = document.createElement("table");

  const header = document.createElement("tr");
  ["No.", "Email", "Sandi"].forEach(text => {
    const th = document.createElement("td");
    th.style.fontWeight = "bold";
    th.textContent = text;
    header.appendChild(th);
  });
  table.appendChild(header);

  selected.forEach((acc, index) => {
    const row = document.createElement("tr");

    const cellNo = document.createElement("td");
    cellNo.textContent = index + 1;

    const cellEmail = document.createElement("td");
    cellEmail.textContent = acc.email;

    const cellPass = document.createElement("td");
    cellPass.textContent = acc.pass;

    row.appendChild(cellNo);
    row.appendChild(cellEmail);
    row.appendChild(cellPass);
    table.appendChild(row);
  });

  container.appendChild(table);
  backBtn.style.display = "inline-block"; // Munculkan tombol setelah tabel ditampilkan
}