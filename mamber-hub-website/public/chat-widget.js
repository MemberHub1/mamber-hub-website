// AI customer chat button for mamberdigitalsolutions.com. Talks to /api/chat (functions/api/chat.js).
(function () {
  if (window.__mdsChat) return;
  window.__mdsChat = 1;

  var NAVY = "#031b28", GREEN = "#16df9a", history = [], busy = false;
  var WA = "https://wa.me/923187630194";

  var st = document.createElement("style");
  st.textContent =
    "#mds-chat-btn{position:fixed;bottom:20px;right:20px;width:58px;height:58px;border-radius:50%;background:" + NAVY + ";color:" + GREEN + ";border:2px solid " + GREEN + ";cursor:pointer;box-shadow:0 6px 18px rgba(0,0,0,.3);z-index:99999;display:flex;align-items:center;justify-content:center}" +
    "#mds-chat-btn svg{width:28px;height:28px}" +
    "#mds-chat-box{position:fixed;bottom:90px;right:20px;width:340px;max-width:calc(100vw - 40px);height:460px;max-height:calc(100vh - 120px);background:#fff;border-radius:16px;box-shadow:0 10px 30px rgba(0,0,0,.3);display:none;flex-direction:column;overflow:hidden;z-index:99999;font-family:system-ui,-apple-system,Segoe UI,sans-serif}" +
    "#mds-chat-head{background:" + NAVY + ";color:#fff;padding:12px 14px;display:flex;align-items:center;gap:10px}" +
    "#mds-chat-head b{display:block;font-size:15px}#mds-chat-head small{color:" + GREEN + ";font-size:12px}" +
    "#mds-chat-head img{width:34px;height:34px;border-radius:8px;background:#fff}" +
    "#mds-chat-x{margin-left:auto;background:none;border:none;color:#fff;font-size:22px;cursor:pointer;line-height:1}" +
    "#mds-chat-msgs{flex:1;overflow-y:auto;padding:12px;font-size:14px;background:#f5f8fa}" +
    ".mds-m{margin:6px 0;padding:9px 11px;border-radius:12px;max-width:85%;white-space:pre-wrap;line-height:1.55;color:#102333;word-wrap:break-word}" +
    ".mds-u{background:" + GREEN + ";margin-left:auto;border-bottom-right-radius:4px}" +
    ".mds-a{background:#fff;border:1px solid #e3e9ee;border-bottom-left-radius:4px}" +
    ".mds-a a{color:#0b7f5a}" +
    "#mds-chat-form{display:flex;border-top:1px solid #e3e9ee;background:#fff}" +
    "#mds-chat-in{flex:1;border:none;padding:12px;font-size:14px;outline:none;min-width:0}" +
    "#mds-chat-send{background:" + NAVY + ";color:" + GREEN + ";border:none;padding:0 16px;font-weight:600;cursor:pointer}" +
    "#mds-chat-wa{display:block;text-align:center;font-size:12px;padding:6px;background:#fff;color:#647585;text-decoration:none;border-top:1px solid #eef2f5}";
  document.head.appendChild(st);

  var btn = document.createElement("button");
  btn.id = "mds-chat-btn";
  btn.setAttribute("aria-label", "Chat with us");
  btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>';

  var box = document.createElement("div");
  box.id = "mds-chat-box";
  box.innerHTML =
    '<div id="mds-chat-head"><img src="/assets/brand/mds-social-512.png" alt=""><div><b>Mamber Digital Solutions</b><small>● AI Assistant</small></div><button id="mds-chat-x" aria-label="Close">×</button></div>' +
    '<div id="mds-chat-msgs"></div>' +
    '<form id="mds-chat-form"><input id="mds-chat-in" placeholder="Apna sawal likhein..." autocomplete="off" maxlength="800"><button id="mds-chat-send" type="submit">Send</button></form>' +
    '<a id="mds-chat-wa" href="' + WA + '" target="_blank" rel="noopener">Insaan se baat karni hai? WhatsApp 0318-7630194</a>';

  document.body.appendChild(btn);
  document.body.appendChild(box);

  var msgs = box.querySelector("#mds-chat-msgs"),
    form = box.querySelector("#mds-chat-form"),
    input = box.querySelector("#mds-chat-in");

  // Plain text, with web links made clickable.
  function add(text, cls) {
    var d = document.createElement("div");
    d.className = "mds-m " + cls;
    d.dir = "auto";
    setText(d, text);
    msgs.appendChild(d);
    msgs.scrollTop = msgs.scrollHeight;
    return d;
  }
  function setText(el, text) {
    el.textContent = "";
    String(text).split(/(https?:\/\/[^\s)]+)/g).forEach(function (part, i) {
      if (i % 2) {
        var a = document.createElement("a");
        a.href = part; a.target = "_blank"; a.rel = "noopener"; a.textContent = part;
        el.appendChild(a);
      } else if (part) el.appendChild(document.createTextNode(part));
    });
  }

  function toggle(open) {
    box.style.display = open ? "flex" : "none";
    if (open) {
      if (!msgs.children.length)
        add("Assalam o Alaikum! 👋 Mamber Digital Solutions mein khush aamdeed.\nMamber Hub, School Management, Diagnostic Lab, Burger Point, GORENTO, VANLY ya custom app/website ke baare mein poochein.", "mds-a");
      setTimeout(function () { input.focus(); }, 50);
    }
  }
  btn.onclick = function () { toggle(box.style.display !== "flex"); };
  box.querySelector("#mds-chat-x").onclick = function () { toggle(false); };

  form.onsubmit = function (e) {
    e.preventDefault();
    var t = input.value.trim();
    if (!t || busy) return;
    busy = true;
    input.value = "";
    add(t, "mds-u");
    history.push({ role: "user", content: t });
    var w = add("...", "mds-a");
    fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: history.slice(-12) }),
    })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        var reply = d.reply || "Maazrat, dobara koshish karein ya WhatsApp karein: 0318-7630194";
        setText(w, reply);
        history.push({ role: "assistant", content: reply });
      })
      .catch(function () { setText(w, "Internet ka masla hai. WhatsApp karein: 0318-7630194 " + WA); })
      .then(function () { busy = false; msgs.scrollTop = msgs.scrollHeight; });
  };
})();
