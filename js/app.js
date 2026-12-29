let papers = [], history = [];
function preview(u) { const m = u.match(/drive\.google\.com\/(?:file\/d\/|open\?id=)([\w-]+)/); return m ? `https://drive.google.com/file/d/${m[1]}/preview` : u; }
function render() {
  const q = $("q").value.toLowerCase(), list = $("list"); list.textContent = "";
  papers.filter(p => [p.title, p.form, p.subject, p.type, p.year].join(" ").toLowerCase().includes(q)).forEach(p => {
    const c = el("div", "", "card"), b = el("button", "Read Paper");
    b.onclick = () => { $("frame").src = preview(p.url); $("orig").href = p.url; $("viewer").hidden = false; scrollTo(0, 0); };
    c.append(el("strong", p.title), el("div", [p.form, p.subject, p.type, p.year].join(" · ")), el("div", p.description), b); list.append(c);
  });
  if (!list.children.length) list.textContent = "Hakuna mtihani bado.";
}
db.ref("papers").orderByChild("published").equalTo(true).on("value",
  s => { papers = Object.values(s.val() || {}).sort((a, b) => b.created - a.created); render(); },
  () => $("list").textContent = "Imeshindikana kupakia.");
$("q").oninput = render;
$("close").onclick = () => { $("viewer").hidden = true; $("frame").src = "about:blank"; };
$("clear").onclick = () => { history = []; $("chat").textContent = ""; };
$("send").onclick = async () => {
  const text = $("msg").value.trim(); if (!text) return;
  $("send").disabled = true; $("send").textContent = "Inaandika...";
  history.push({ role: "user", content: text }); $("chat").append(el("p", "Wewe: " + text));
  try {
    const r = await fetch("/api/ai", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ messages: history.slice(-10) }) });
    const d = await r.json(); if (!r.ok) throw new Error(d.error);
    history.push({ role: "assistant", content: d.reply }); $("chat").append(el("p", "ELORA: " + d.reply)); $("msg").value = "";
  } catch (e) { history.pop(); $("chat").append(el("p", "Hitilafu: " + e.message)); }
  $("send").disabled = false; $("send").textContent = "Tuma";
};
