const studioDialog = document.querySelector("#studio-contact");
const studioForm = document.querySelector("#studio-contact-form");
const studioStatus = document.querySelector("#studio-contact-status");
const studioDraft = document.querySelector("#studio-contact-draft");

document.querySelector("#open-studio-contact").addEventListener("click", (event) => {
  if (!studioDialog.showModal) return;
  event.preventDefault();
  studioDialog.showModal();
});

studioForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const button = studioForm.querySelector("button[type=submit]");
  const values = Object.fromEntries(new FormData(studioForm));
  button.disabled = true;
  studioDraft.hidden = true;
  studioStatus.textContent = "Sending…";
  try {
    const result = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });
    if (!result.ok) throw new Error("Delivery unavailable");
    studioForm.reset();
    studioStatus.textContent = "Thank you. Your message was accepted for delivery.";
  } catch {
    const body = `Name: ${values.name}\nEmail: ${values.email}\nPhone: ${values.phone || "Not provided"}\n\n${values.message}`;
    studioDraft.href = `mailto:hello@stillhousepictures.com?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(body)}`;
    studioDraft.hidden = false;
    studioStatus.textContent = "The website couldn’t send your message. You can open it as an email draft.";
  } finally {
    button.disabled = false;
  }
});
