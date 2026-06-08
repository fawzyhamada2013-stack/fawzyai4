async function send(){
  let input = document.getElementById("input");
  let text = input.value;
  if(!text) return;

  add(text,"user");
  input.value="";

  let loading = document.createElement("div");
  loading.className = "msg bot";
  loading.innerText = "جاري التفكير... 🤔";
  document.getElementById("chat").appendChild(loading);

  try {
    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + API_KEY
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content: "أنت مساعد ذكي اسمه البشمهندس فوزي. تجاوب على أي سؤال بدقة وببساطة."
          },
          {
            role: "user",
            content: text
          }
        ]
      })
    });

    const data = await res.json();

    // 🚨 لو فيه خطأ من API
    if(!data.choices){
      loading.innerText = "⚠️ خطأ في API: " + JSON.stringify(data);
      return;
    }

    let reply = data.choices[0].message.content;

    loading.innerText = reply;

  } catch (err) {
    loading.innerText = "❌ حصل خطأ في الاتصال: " + err.message;
  }
}