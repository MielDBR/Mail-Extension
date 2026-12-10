
const toggle = document.getElementById("emailToggle");
const status = document.getElementById("status");

// Load saved setting
chrome.storage.local.get(
  { emailButtonEnabled: true },
  (result) => {
    toggle.checked = result.emailButtonEnabled;
    updateStatus(toggle.checked);
  }
);

// Save setting when changed
toggle.addEventListener("change", () => {
  const enabled = toggle.checked;

  chrome.storage.local.set({
    emailButtonEnabled: enabled
  });

  updateStatus(enabled);
});

function updateStatus(enabled) {
  status.innerHTML = enabled
    ? 'Status: <span>ACTIVE</span>'
    : 'Status: <span style="color:#999">DISABLED</span>';
}
