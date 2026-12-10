
(() => {
  const BUTTON_ID = "email-bookmarklet";

  const OUTLOOK_URL = "https://outlook.cloud.microsoft/mail/?realm=leerling.molenland.be&login_hint=miel.pante@leerling.molenland.be";

  function removeButton() {
    document.getElementById(BUTTON_ID)?.remove();
  }

  function createButton() {
    if (document.getElementById(BUTTON_ID)) return;

    const b = document.createElement("button");
    b.id = BUTTON_ID;
    b.type = "button";
    b.textContent = "e-mail";

    Object.assign(b.style, {
      position: "fixed",
      left: "465px",
      top: "60px",
      width: "100px",
      height: "31px",
      zIndex: "2147483647",
      cursor: "pointer",
      background: "transparent",
      border: "none",
      color: "#292929",
      fontFamily: "Arial, sans-serif",
      fontSize: "22px",
      fontWeight: "bold",
      whiteSpace: "nowrap",
      padding: "0",
      textAlign: "center",
      borderRadius: "0",
      transition: "background 0.15s, color 0.15s",
      boxShadow: "0 0 0 6px transparent"
    });

    b.addEventListener("mouseenter", () => {
      b.style.background = "#A5C85B";
      b.style.color = "white";
      b.style.boxShadow = "0 0 0 6px #A5C85B";
    });

    b.addEventListener("mouseleave", () => {
      b.style.background = "transparent";
      b.style.color = "#292929";
      b.style.boxShadow = "0 0 0 6px transparent";
    });

    b.addEventListener("click", () => {
      window.location.href = OUTLOOK_URL;
    });

    document.body.appendChild(b);
  }

  function applySetting(enabled) {
    if (enabled) {
      createButton();
    } else {
      removeButton();
    }
  }

  // Load saved setting
  chrome.storage.local.get(
    { emailButtonEnabled: true },
    (result) => applySetting(result.emailButtonEnabled)
  );

  // React to popup changes immediately
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area === "local" && changes.emailButtonEnabled) {
      applySetting(changes.emailButtonEnabled.newValue);
    }
  });
})();
