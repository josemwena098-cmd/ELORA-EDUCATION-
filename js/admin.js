const auth = firebase.auth(), say = t => $("status").textContent = t;
$("login").onsubmit = e => { e.preventDefault(); auth.signInWithEmailAndPassword($("email").value, $("pass").value).catch(x => alert(x.message)); };
auth.onAuthStateChanged(async u => {
  if (!u) return;
  if (!(await db.ref("admins/" + u.uid).get()).val()) return alert("Wewe si admin");
  $("login").hidden = true; $("panel").hidden = false;
  db.ref("papers").on("value", s => {
    $("list").textContent = "";
    s.forEach(x => {
      const p = x.val(), c = el("div", "", "card"), t = el("button", p.published ? "Ficha" : "Chapisha"), d = el("button", "Futa");
      t.onclick = () => x.ref.update({ published: !p.published });
      d.onclick = () => confirm("Ufute?") && x.ref.remove();
      c.append(el("strong", p.title), t, d); $("list").append(c);
    });
  });
});
$("add").onsubmit = async e => {
  e.preventDefault();
  const p = { published: true, created: Date.now() };
  ["title", "form", "subject", "type", "year", "url", "description"].forEach(k => p[k] = $(k).value.trim());
  try {
    await db.ref("papers").push(p); e.target.reset(); say("Imehifadhiwa. Inatuma notification...");
    const r = await fetch("/api/notify", { method: "POST", headers: { "Content-Type": "application/json", Authorization: "Bearer " + await auth.currentUser.getIdToken() }, body: JSON.stringify({ title: p.title, body: p.description || p.subject }) });
    say(r.ok ? "Imewekwa na notification imetumwa." : "Imewekwa, lakini notification imeshindikana.");
  } catch (x) { say("Hitilafu: " + x.message); }
};
