// ==========================================
// SARA AI WEBSITE CONFIG (EDIT ONLY HERE)
// ==========================================
const SARA_SITE_CONFIG = {
  payeeName: "getsara.ai",
  amountInr: 299,
  whatsappNumber: "9012046818",    // <-- Apna WhatsApp number (91 ke sath, bina + ke)
};

document.addEventListener("DOMContentLoaded", () => {
  const warningAck = document.getElementById("warningAck");
  const stepPayment = document.getElementById("stepPayment");
  const paidConfirmBtn = document.getElementById("paidConfirmBtn");
  const stepUpload = document.getElementById("stepUpload");
  const screenshotInput = document.getElementById("screenshotInput");
  const previewBox = document.getElementById("previewBox");
  const screenshotPreview = document.getElementById("screenshotPreview");
  const checkStatus = document.getElementById("checkStatus");
  const verifyForm = document.getElementById("verifyForm");
  const supportWhatsappLink = document.getElementById("supportWhatsappLink");

  // WhatsApp support link
  if (supportWhatsappLink) {
    supportWhatsappLink.href =
      `https://wa.me/${SARA_SITE_CONFIG.whatsappNumber}?text=` +
      encodeURIComponent("Hi, mujhe Sara AI ke baare mein help chahiye.");
  }

  // Step 1 -> Unlock Payment only after Warning checkbox is ticked
  warningAck.addEventListener("change", () => {
    if (warningAck.checked) {
      stepPayment.classList.remove("disabled-step");
    } else {
      stepPayment.classList.add("disabled-step");
      stepUpload.classList.add("hidden-step");
    }
  });

  // Copy UPI ID
  copyUpiBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(SARA_SITE_CONFIG.upiId);
      copyUpiBtn.textContent = "Copied!";
      setTimeout(() => (copyUpiBtn.textContent = "Copy UPI ID"), 1800);
    } catch {
      alert("UPI ID: " + SARA_SITE_CONFIG.upiId);
    }
  });

  // Step 2 -> Unlock Screenshot Upload only after user confirms payment
  paidConfirmBtn.addEventListener("click", () => {
    stepUpload.classList.remove("hidden-step");
    stepUpload.scrollIntoView({ behavior: "smooth", block: "center" });
  });

  // Basic client-side screenshot sanity check
  let screenshotValid = false;
  screenshotInput.addEventListener("change", () => {
    const file = screenshotInput.files && screenshotInput.files[0];
    if (!file) {
      previewBox.classList.add("hidden-step");
      screenshotValid = false;
      return;
    }

    if (!file.type.startsWith("image/")) {
      alert("Sirf valid image (JPG/PNG) upload karein.");
      screenshotInput.value = "";
      screenshotValid = false;
      return;
    }

    if (file.size < 15 * 1024) {
      alert("Yeh image bahut chhoti ya invalid lag rahi hai. Real payment screenshot upload karein.");
      screenshotInput.value = "";
      screenshotValid = false;
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      screenshotPreview.src = e.target.result;
      previewBox.classList.remove("hidden-step");
      screenshotValid = true;
      checkStatus.textContent = `✔ Screenshot ready (${Math.round(file.size / 1024)} KB). Ab WhatsApp par bhej kar verify karwayein.`;
    };
    reader.readAsDataURL(file);
  });

  // Step 3 -> Open WhatsApp with pre-filled verification details
  verifyForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!screenshotValid) {
      alert("Pehle apna valid payment screenshot select karein.");
      return;
    }

    const name = document.getElementById("buyerName").value.trim();
    const utr = document.getElementById("utrNumber").value.trim();
    const deviceCode = (document.getElementById("deviceCodeInput")?.value || "").trim().toUpperCase();
    const orderId = "SARA-" + Math.floor(100000 + Math.random() * 900000);

    let msg =
      `Hello! Maine *Sara AI (₹${SARA_SITE_CONFIG.amountInr})* ki payment kar di hai.\n\n` +
      `• Order ID: ${orderId}\n` +
      `• Name: ${name}\n` +
      `• UTR / Transaction ID: ${utr}\n`;

    if (deviceCode) {
      msg += `• Mera Device Code: ${deviceCode}\n`;
    }

    msg += `\nMain apna payment screenshot attach kar raha/rahi hoon. Please verify karke meri License Key bhej dijiye!`;

    const waUrl = `https://wa.me/${SARA_SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`;
    window.open(waUrl, "_blank", "noopener");
  });
});
