import { byId } from "./common";

const WORDS = ["оцінка", "оцінки", "оцінки", "оцінки", "оцінок"];

function line(text: string, kind: string): string {
  return '<div class="da-calc-line da-calc-line--' + kind + '">' + text + "</div>";
}

// Підбирає k оцінок із 10, 11, 12 так, щоб сума була не меншою за потрібну.
// Повертає null, якщо навіть усі дванадцятки не допоможуть.
export function pickGrades(k: number, needTotal: number): number[] | null {
  let total = Math.ceil(needTotal - 0.000001);
  if (total < 10 * k) total = 10 * k;
  if (total > 12 * k) return null;
  const extra = total - 10 * k;
  const each = Math.floor(extra / k);
  const rest = extra % k;
  const grades: number[] = [];
  for (let i = 0; i < k; i++) {
    let g = 10 + each;
    if (i < rest) g++;
    grades.push(g);
  }
  grades.sort(function (a, b) {
    return b - a;
  });
  return grades;
}

export function runCalc(): void {
  const select = byId("da-calc-subject") as HTMLSelectElement | null;
  const goalInput = byId("da-calc-goal") as HTMLInputElement | null;
  const whatInput = byId("da-calc-what") as HTMLInputElement | null;
  const result = byId("da-calc-result");
  if (!select || !goalInput || !whatInput || !result) return;

  const option = select.options[select.selectedIndex];
  const sum = Number(option.dataset.sum);
  const count = Number(option.dataset.count);
  const avg = sum / count;

  if (goalInput.dataset.subject !== select.value) {
    let goal = Math.floor(avg) + 1;
    if (goal > 12) goal = 12;
    goalInput.value = String(goal);
    goalInput.dataset.subject = select.value;
  }

  let html = line("Зараз середній бал: " + avg.toFixed(1) + " (оцінок: " + count + ")", "info");

  const goal = Number(goalInput.value);
  if (goal >= 1 && goal <= 12) {
    if (avg >= goal) {
      html += line("Цей бал уже досягнуто", "ok");
    } else {
      for (let k = 1; k <= 5; k++) {
        const text = "Ще " + k + " " + WORDS[k - 1] + ": ";
        const grades = pickGrades(k, goal * (count + k) - sum);
        if (!grades) {
          html += line(text + "не вийде", "no");
        } else {
          let added = 0;
          for (let i = 0; i < grades.length; i++) added += grades[i];
          const result = (sum + added) / (count + k);
          html += line(text + "треба отримати " + grades.join(", ") + " (середній буде " + result.toFixed(1) + ")", "ok");
        }
      }
    }
  }

  const what = Number(whatInput.value);
  if (whatInput.value !== "" && what >= 1 && what <= 12) {
    const next = (sum + what) / (count + 1);
    const diff = next - avg;
    let sign = "";
    if (diff >= 0) sign = "+";
    html += line("Якщо отримати " + what + ", середній буде " + next.toFixed(1) + " (" + sign + diff.toFixed(1) + ")", "info");
  }

  result.innerHTML = html;
}

export function startCalc(): void {
  document.addEventListener("input", runCalc);
  document.addEventListener("change", runCalc);
  runCalc();
}
