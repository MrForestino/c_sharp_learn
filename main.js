// ===============================
//    MAIN JS — CHECKER + HINTS
// ===============================

document.addEventListener("DOMContentLoaded", () => {
  const tasks = document.querySelectorAll(".practice-task");

  tasks.forEach(task => {
    const taskId = task.dataset.taskId;
    const editor = task.querySelector(".practice-task__editor");
    const runBtn = task.querySelector(".practice-task__btn--run");
    const hintBtn = task.querySelector(".practice-task__btn--hint");
    const resultBox = task.querySelector(".practice-task__result");

    if (runBtn) {
      runBtn.addEventListener("click", () => {
        const code = editor.value.trim();
        const result = checkTask(taskId, code);
        displayResult(resultBox, result);
      });
    }

    if (hintBtn) {
      hintBtn.addEventListener("click", () => {
        const code = editor.value.trim();
        const result = checkTask(taskId, code);
        displayHint(resultBox, result);
      });
    }
  });
});

// ===============================
//     DISPATCHER
// ===============================
function checkTask(id, code) {
  switch (id) {
    case "block-01":
      return checkEvenNumbers(code);
    case "types-01":
      return checkVariables(code);
    default:
      return {
        ok: false,
        percent: 0,
        message: "Nieznane zadanie.",
        hints: ["Sprawdź, czy poprawnie ustawiono atrybut data-task-id w HTML."]
      };
  }
}

// ===============================
//  TASK 1 — Wypisz liczby parzyste
// ===============================
function checkEvenNumbers(code) {
  const hints = [];

  // pusty kod
  if (!code) {
    hints.push(
      "Zacznij od zdefiniowania zmiennej <code>int n = 10;</code> lub wczytania jej z klawiatury.",
      "Użyj pętli <code>for</code> albo <code>while</code>, która będzie liczyć od 1 do n.",
      "W środku pętli dodaj <code>if (i % 2 == 0)</code>, aby wybrać tylko liczby parzyste.",
      "Wewnątrz <code>if</code> wypisz liczbę przez <code>Console.WriteLine(i);</code>."
    );
    return {
      ok: false,
      percent: 0,
      message: "Na razie nie ma żadnego kodu. Skorzystaj z podpowiedzi poniżej.",
      hints
    };
  }

  let points = 0;
  let checks = 6;

  // pętla
  if (/for\s*\(|while\s*\(/.test(code)) {
    points++;
  } else {
    hints.push("Dodaj pętlę <code>for</code> lub <code>while</code>, która przejdzie od 1 do n.");
  }

  // if
  if (/if\s*\(/.test(code)) {
    points++;
  } else {
    hints.push("W środku pętli dodaj instrukcję <code>if</code>, aby sprawdzić, czy liczba jest parzysta.");
  }

  // operator %
  if (/%\s*2/.test(code)) {
    points++;
  } else {
    hints.push("Do sprawdzenia parzystości użyj operatora modulo: <code>i % 2</code>.");
  }

  // warunek == 0
  if (/%\s*2\s*==\s*0/.test(code)) {
    points++;
  } else if (/%\s*2/.test(code)) {
    hints.push("Pamiętaj, że liczba jest parzysta, gdy <code>i % 2 == 0</code>.");
  }

  // zmienna n
  if (/int\s+n\b/.test(code) || /\bn\s*=\s*\d+/.test(code)) {
    points++;
  } else {
    hints.push("Zdefiniuj zmienną <code>n</code> (górna granica), np. <code>int n = 20;</code>.");
  }

  // wypisywanie
  if (/Console\.Write(Line|)\s*\(/.test(code)) {
    points++;
  } else {
    hints.push("Nie zapomnij wypisać wyniku: <code>Console.WriteLine(i);</code> w bloku <code>if</code>.");
  }

  const percent = Math.round((points / checks) * 100);
  const ok = percent >= 70;

  let message;
  if (ok) {
    message =
      "Kod wygląda poprawnie – używasz pętli, warunku i sprawdzasz parzystość.";
  } else if (percent > 0) {
    message =
      "Jesteś na dobrej drodze, ale brakuje kilku elementów. Zobacz podpowiedzi poniżej.";
  } else {
    message =
      "Kod jeszcze nie spełnia założeń zadania. Skorzystaj z dokładnych podpowiedzi poniżej.";
  }

  return { ok, percent, message, hints };
}

// ===============================
//  TASK 2 — Zmienne opisujące Ciebie
// ===============================
function checkVariables(code) {
  const hints = [];

  if (!code) {
    hints.push(
      "Stwórz zmienną tekstową, np. <code>string imie = \"Name\";</code>.",
      "Dodaj zmienną liczbową, np. <code>int wiek = 24;</code>.",
      "Możesz dodać więcej zmiennych, np. kierunek studiów albo miasto.",
      "Na końcu wypisz wszystko w jednej linii przez <code>Console.WriteLine(...)</code>."
    );
    return {
      ok: false,
      percent: 0,
      message: "Na razie nie ma żadnego kodu. Sprawdź przykładowy schemat poniżej.",
      hints
    };
  }

  let points = 0;
  let checks = 5;

  // string
  if (/string\s+\w+\s*=/.test(code)) {
    points++;
  } else {
    hints.push("Dodaj przynajmniej jedną zmienną tekstową, np. <code>string imie = \"Name\";</code>.");
  }

  // int
  if (/int\s+\w+\s*=/.test(code)) {
    points++;
  } else {
    hints.push("Dodaj zmienną liczbową, np. <code>int wiek = 24;</code>.");
  }

  // bool albo coś dodatkowego
  if (/bool\s+\w+\s*=/.test(code)) {
    points++;
  } else {
    hints.push("Możesz dodać zmienną logiczną, np. <code>bool czyStudent = true;</code> (nieobowiązkowe, ale pomaga).");
  }

  // WriteLine
  if (/Console\.Write(Line|)\s*\(/.test(code)) {
    points++;
  } else {
    hints.push("Na końcu użyj <code>Console.WriteLine(...)</code>, aby wypisać wszystkie informacje.");
  }

  // jedna linia – interpolacja lub konkatenacja
  if (/\$"\s*.*"/.test(code) || /"\s*\+\s*\w+/.test(code)) {
    points++;
  } else {
    hints.push(
      "Połącz wszystkie zmienne w jednym tekście. Najwygodniej przez interpolację: <code>$\"Mam {wiek} lat i nazywam się {imie}\"</code>."
    );
  }

  const percent = Math.round((points / checks) * 100);
  const ok = percent >= 70;

  let message;
  if (ok) {
    message =
      "Świetnie! Masz poprawne zmienne i wypisujesz je w jednej linii.";
  } else if (percent > 0) {
    message =
      "Część kodu jest dobra, ale brakuje kilku elementów. Sprawdź podpowiedzi.";
  } else {
    message =
      "Kod jeszcze nie spełnia założeń zadania. Wykorzystaj podpowiedzi krok po kroku.";
  }

  return { ok, percent, message, hints };
}

// ===============================
//   WYNIK — karta sukces / błąd
// ===============================
function displayResult(box, { ok, percent, message, hints }) {
  const bg = ok ? "rgba(79,208,144,0.15)" : "rgba(255,92,122,0.15)";
  const color = ok ? "#4fd090" : "#ff5c7a";
  const icon = ok ? "✔ Sukces!" : "✖ Błąd!";

  let hintInfo = "";
  if (!ok && hints && hints.length > 0) {
    hintInfo = `
      <div style="margin-top: 8px; font-size: 12px; color: #c5bfd8;">
        Spróbuj poprawić kod, korzystając z podpowiedzi (przycisk „Podpowiedź”).
      </div>
    `;
  }

  box.innerHTML = `
    <div style="
      padding: 10px 14px;
      border-radius: 12px;
      border: 1px solid rgba(255,255,255,0.1);
      background: ${bg};
      color: ${color};
      font-weight: 500;
      box-shadow: 0 8px 18px rgba(0,0,0,0.35);
    ">
      <div style="font-size: 15px; margin-bottom: 4px;">
        ${icon}
      </div>

      <div style="font-size: 13px; color: #c5bfd8;">
        ${message}
      </div>

      <div style="margin-top: 6px; font-size: 12px; color: #9289b6;">
        Wynik: <strong>${percent}%</strong>
      </div>

      ${hintInfo}
    </div>
  `;
}

// ===============================
//     HINT — karta z poradami
// ===============================
function displayHint(box, { ok, hints }) {
  // jeśli kod jest już OK i nie ma dodatkowych wskazówek
  if (ok && (!hints || hints.length === 0)) {
    box.innerHTML = `
      <div style="
        padding: 10px 14px;
        border-radius: 12px;
        border: 1px solid rgba(255,255,255,0.1);
        background: rgba(92,163,255,0.15);
        color: #5ca3ff;
        font-weight: 500;
        box-shadow: 0 8px 18px rgba(0,0,0,0.35);
        font-size: 13px;
      ">
        <div style="font-size: 15px; margin-bottom: 6px;">💡 Podpowiedź</div>
        <div style="color: #c5bfd8;">
          Twój kod wygląda poprawnie. Spróbuj samodzielnie dodać kolejne ulepszenia,
          np. wczytywanie danych z konsoli.
        </div>
      </div>
    `;
    return;
  }

  const list =
    hints && hints.length
      ? `<ul style="margin: 0; padding-left: 18px; font-size: 13px; color: #c5bfd8;">
           ${hints.map(h => `<li style="margin-top:4px;">${h}</li>`).join("")}
         </ul>`
      : `<div style="color:#c5bfd8;">Brak konkretnych podpowiedzi — spróbuj uruchomić kod i zobaczyć wynik.</div>`;

  box.innerHTML = `
    <div style="
      padding: 10px 14px;
      border-radius: 12px;
      border: 1px solid rgba(255,255,255,0.1);
      background: rgba(92,163,255,0.15);
      color: #5ca3ff;
      font-weight: 500;
      box-shadow: 0 8px 18px rgba(0,0,0,0.35);
      font-size: 13px;
    ">
      <div style="font-size: 15px; margin-bottom: 6px;">💡 Podpowiedź</div>
      ${list}
    </div>
  `;
}
