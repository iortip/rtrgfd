import { Admin, TeamStats } from "./types";
import { formatDateTime, getStatusLabel } from "./utils";

export function generateIntermediateStats(
  senior: Admin,
  subordinates: Admin[],
  stats: TeamStats
): string {
  let text = `Промежуточная статистика — ${senior.realName}\n`;
  text += `Отдел: ${senior.department}\n`;
  text += `Статус старшего: ${getStatusLabel(senior.status)}\n`;
  text += `Подопечных: ${stats.total}\n`;
  text += `Активны: ${stats.active}\n`;
  text += `В отпуске: ${stats.vacation}\n`;
  text += `В морозе: ${stats.frost}\n`;
  text += `Суммарно 7 дней: ${stats.sum7d}\n`;
  text += `Суммарно 30 дней: ${stats.sum30d}\n`;
  text += `Предупреждений: ${stats.totalWarnings}\n`;
  text += `Последнее обновление: ${formatDateTime(stats.latestUpdate)}\n`;
  text += `\nСостав:\n`;

  subordinates.forEach((sub, i) => {
    text += `${i + 1}. ${sub.realName} — ${sub.rang} — 7д: ${sub.tickets7d} | 30д: ${sub.tickets30d} | минимум: ${sub.required} | статус: ${getStatusLabel(sub.status)} | варны: ${sub.warning}\n`;
  });

  return text;
}

export function generateWeeklyStats(
  senior: Admin,
  subordinates: Admin[],
  stats: TeamStats
): string {
  let text = `Еженедельная статистика — ${senior.realName}\n`;
  text += `Период: последние 7 дней\n`;
  text += `Подопечных: ${stats.total}\n`;
  text += `Итого за 7 дней: ${stats.sum7d}\n`;
  text += `Среднее за 7 дней: ${stats.avg7d}\n`;

  if (stats.best7d) {
    text += `Лучший за неделю: ${stats.best7d.realName} — ${stats.best7d.tickets7d}\n`;
  }

  if (stats.belowRequired.length > 0) {
    text += `Ниже минимума / проблемные:\n`;
    stats.belowRequired.forEach((a) => {
      text += `- ${a.realName}\n`;
    });
  }

  text += `\nПодробно:\n`;
  subordinates.forEach((sub, i) => {
    text += `${i + 1}. ${sub.realName} — ${sub.tickets7d} за 7 дней | статус: ${getStatusLabel(sub.status)} | варны: ${sub.warning}\n`;
  });

  return text;
}

export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Fallback
    try {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.left = "-9999px";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      return true;
    } catch {
      return false;
    }
  }
}
