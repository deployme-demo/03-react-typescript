import { useState, type FormEvent } from 'react';

export interface WorkspaceSettings {
  storeName: string;
  supportEmail: string;
  autoArchiveDays: number;
  maintenanceBanner: boolean;
}

interface SettingsPanelProps {
  settings: WorkspaceSettings;
  onSave: (next: WorkspaceSettings) => void;
}

export function SettingsPanel({ settings, onSave }: SettingsPanelProps) {
  const [draft, setDraft] = useState<WorkspaceSettings>(settings);
  const [savedNotice, setSavedNotice] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSave(draft);
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2500);
  }

  return (
    <section className="panel settings-panel">
      <h3>Workspace Settings</h3>
      <p className="muted">Saved locally in browser storage for demonstration purposes.</p>

      <form className="settings-form" onSubmit={handleSubmit}>
        <label>
          Storefront Name
          <input
            type="text"
            value={draft.storeName}
            onChange={(e) => setDraft({ ...draft, storeName: e.target.value })}
            required
          />
        </label>

        <label>
          Operations Contact Email
          <input
            type="email"
            value={draft.supportEmail}
            onChange={(e) => setDraft({ ...draft, supportEmail: e.target.value })}
            required
          />
        </label>

        <label>
          Auto-archive Fulfilled Orders (Days)
          <input
            type="number"
            min={7}
            max={365}
            value={draft.autoArchiveDays}
            onChange={(e) => setDraft({ ...draft, autoArchiveDays: Number(e.target.value) || 30 })}
          />
        </label>

        <label className="checkbox-row">
          <input
            type="checkbox"
            checked={draft.maintenanceBanner}
            onChange={(e) => setDraft({ ...draft, maintenanceBanner: e.target.checked })}
          />
          <span>Display scheduled maintenance notice on storefront</span>
        </label>

        <div className="settings-actions">
          <button type="submit" className="btn-primary">
            Save Preferences
          </button>
          {savedNotice && <span className="save-badge">Saved to localStorage</span>}
        </div>
      </form>
    </section>
  );
}
