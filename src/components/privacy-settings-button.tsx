"use client";

export function PrivacySettingsButton() {
  return (
    <button
      className="privacy-settings-button"
      type="button"
      onClick={() => window.dispatchEvent(new Event("srii:open-privacy-settings"))}
    >
      Cookie Settings
    </button>
  );
}
