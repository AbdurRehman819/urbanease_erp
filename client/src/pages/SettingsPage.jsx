import React, { useState } from 'react';
import { api } from '../api/client';
import { PageHeader } from '../components/UI';

export default function SettingsPage({ data, onRefresh, onError }) {
  const { settings, settingsList, articles, colors } = data;
  const [form, setForm] = useState(() => ({ ...settings }));
  const [newArticle, setNewArticle] = useState({ code: '', is_single_size_packed: false });
  const [newColor, setNewColor] = useState({ name: '', is_primary_column: false });
  const [saving, setSaving] = useState(false);

  async function handleSaveSettings(e) {
    e.preventDefault();
    setSaving(true);
    try {
      await api.put('/settings', { settings: form });
      await onRefresh();
    } catch (err) {
      onError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleAddArticle(e) {
    e.preventDefault();
    try {
      await api.post('/settings/articles', newArticle);
      setNewArticle({ code: '', is_single_size_packed: false });
      await onRefresh();
    } catch (err) {
      onError(err.message);
    }
  }

  async function handleAddColor(e) {
    e.preventDefault();
    try {
      await api.post('/settings/colors', newColor);
      setNewColor({ name: '', is_primary_column: false });
      await onRefresh();
    } catch (err) {
      onError(err.message);
    }
  }

  return (
    <div>
      <PageHeader
        title="Factory Settings"
        subtitle="Configure carton/packet conversion factors, Articles, Colours & single-size packing rules"
      />

      <div className="card">
        <div className="card-title">Conversion Constants (changing these recalculates Dashboard & Pipeline automatically)</div>
        <form onSubmit={handleSaveSettings} className="form-grid">
          {settingsList.map((s) => (
            <div className="field" key={s.key}>
              <label>{s.description || s.key}</label>
              <input
                value={form[s.key] ?? s.value}
                onChange={(e) => setForm({ ...form, [s.key]: e.target.value })}
              />
            </div>
          ))}
          <button className="btn btn-primary" disabled={saving}>Save Settings</button>
        </form>
      </div>

      <div className="grid-2" style={{ marginTop: 18 }}>
        <div className="card" style={{ marginTop: 0 }}>
          <div className="card-title">Articles Master List ({articles.length})</div>
          <form onSubmit={handleAddArticle} className="form-grid" style={{ marginBottom: 14 }}>
            <div className="field">
              <label>Article Code</label>
              <input required placeholder="e.g. UE705" value={newArticle.code} onChange={(e) => setNewArticle({ ...newArticle, code: e.target.value })} />
            </div>
            <div className="field">
              <label>Single-Size Packed?</label>
              <select
                value={newArticle.is_single_size_packed ? 'yes' : 'no'}
                onChange={(e) => setNewArticle({ ...newArticle, is_single_size_packed: e.target.value === 'yes' })}
              >
                <option value="no">No (Assorted / Regular)</option>
                <option value="yes">Yes (Single size 12/ctn)</option>
              </select>
            </div>
            <button className="btn btn-primary">Add Article</button>
          </form>

          <div className="table-wrap">
            <table className="erp-table">
              <thead>
                <tr>
                  <th>Code</th>
                  <th>Packing Mode</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {articles.map((a) => (
                  <tr key={a.code}>
                    <td><strong>{a.code}</strong></td>
                    <td>{a.is_single_size_packed ? <span className="badge info">Single-size</span> : 'Standard'}</td>
                    <td className="num">
                      <button
                        className="btn btn-danger-ghost"
                        onClick={() => api.del(`/settings/articles/${encodeURIComponent(a.code)}`).then(onRefresh).catch((e) => onError(e.message))}
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card" style={{ marginTop: 0 }}>
          <div className="card-title">Colours Master List ({colors.length})</div>
          <form onSubmit={handleAddColor} className="form-grid" style={{ marginBottom: 14 }}>
            <div className="field">
              <label>Colour Name</label>
              <input required placeholder="e.g. Beige" value={newColor.name} onChange={(e) => setNewColor({ ...newColor, name: e.target.value })} />
            </div>
            <div className="field">
              <label>Primary Matrix Column?</label>
              <select
                value={newColor.is_primary_column ? 'yes' : 'no'}
                onChange={(e) => setNewColor({ ...newColor, is_primary_column: e.target.value === 'yes' })}
              >
                <option value="no">No (Other)</option>
                <option value="yes">Yes (Primary Column)</option>
              </select>
            </div>
            <button className="btn btn-primary">Add Colour</button>
          </form>

          <div className="table-wrap">
            <table className="erp-table">
              <thead>
                <tr>
                  <th>Colour</th>
                  <th>Matrix Column</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {colors.map((c) => (
                  <tr key={c.name}>
                    <td><strong>{c.name}</strong></td>
                    <td>{c.is_primary_column ? <span className="badge ok">Primary</span> : 'Other'}</td>
                    <td className="num">
                      <button
                        className="btn btn-danger-ghost"
                        onClick={() => api.del(`/settings/colors/${encodeURIComponent(c.name)}`).then(onRefresh).catch((e) => onError(e.message))}
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
