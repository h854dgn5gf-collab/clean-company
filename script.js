const form = document.getElementById("leadForm");
const note = document.getElementById("formNote");

form.addEventListener("submit", async function(event) {
  event.preventDefault();

  const data = Object.fromEntries(new FormData(form).entries());

  const text = `
Нова заявка з сайту Мʼякий Дім:

Імʼя: ${data.name}
Телефон: ${data.phone}
Послуга: ${data.service}
Коментар: ${data.message || "—"}
  `;

  console.log(text);

  /*
const TELEGRAM_BOT_TOKEN = "8756842363:AAFDLnqZHlHjdQytzQ2vu9tSFbLi9lZa-fo";
const TELEGRAM_CHAT_ID = "7177973275";

  await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      chat_id: chatId,
      text: text
    })
  });
  */

  note.textContent = "Дякуємо! Заявку прийнято. Ми скоро звʼяжемося з вами.";
  form.reset();
});
