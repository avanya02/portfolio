document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (event) => {
    const target = document.querySelector(anchor.getAttribute("href"));

    if (!target) {
      return;
    }

    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

document.getElementById("send-message").addEventListener("click", () => {
  const message = document.getElementById("message").value.trim();
  const email = "avanyagupta8@gmail.com";
  const subject = encodeURIComponent("Portfolio Contact");
  const body = encodeURIComponent(message || "Hi Avanya, I found your portfolio and would like to connect.");

  window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
});
