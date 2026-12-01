"use client";

import { useCallback, useEffect, useState } from "react";

import styles from "../cms-tools.module.css";

type ImpactRow = {
  id: string;
  title: string;
  type?: string;
  date_label?: string;
  time_label?: string;
  location?: string;
  price_label?: string;
  is_free?: boolean;
  description?: string;
  spots_label?: string;
  image_url?: string;
  register_url?: string;
  published?: boolean;
  featured?: boolean;
  sort_order?: number;
};

const fetchOpts: RequestInit = { credentials: "include" };

async function uploadFile(file: File, folder: string): Promise<string> {
  const fd = new FormData();
  fd.append("file", file);
  fd.append("folder", folder);
  const res = await fetch("/api/admin/upload", { method: "POST", body: fd, credentials: "include" });
  const data = (await res.json()) as { ok?: boolean; url?: string; message?: string };
  if (!res.ok || !data.ok || !data.url) {
    throw new Error(data.message || "Upload failed.");
  }
  return data.url;
}

export default function CrmImpactsAdminPage() {
  const [items, setItems] = useState<ImpactRow[]>([]);
  const [message, setMessage] = useState("");
  const [uploading, setUploading] = useState(false);

  const [title, setTitle] = useState("");
  const [type, setType] = useState("event");
  const [dateLabel, setDateLabel] = useState("");
  const [timeLabel, setTimeLabel] = useState("");
  const [location, setLocation] = useState("");
  const [priceLabel, setPriceLabel] = useState("Free");
  const [isFree, setIsFree] = useState(true);
  const [description, setDescription] = useState("");
  const [spotsLabel, setSpotsLabel] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [registerUrl, setRegisterUrl] = useState("");
  const [published, setPublished] = useState(true);
  const [featured, setFeatured] = useState(false);
  const [sortOrder, setSortOrder] = useState(0);

  const [editingId, setEditingId] = useState<string | null>(null);

  const load = useCallback(async () => {
    setMessage("");
    const res = await fetch("/api/admin/impacts", fetchOpts);
    if (res.status === 401) {
      window.location.assign("/crm/login");
      return;
    }
    const data = (await res.json()) as { ok?: boolean; items?: ImpactRow[]; message?: string };
    if (!data.ok) {
      setMessage(data.message || "Failed to load impacts.");
      return;
    }
    setItems(data.items || []);
  }, []);

  useEffect(() => {
    const t = window.setTimeout(() => {
      void load();
    }, 0);
    return () => window.clearTimeout(t);
  }, [load]);

  function resetNewForm() {
    setTitle("");
    setType("event");
    setDateLabel("");
    setTimeLabel("");
    setLocation("");
    setPriceLabel("Free");
    setIsFree(true);
    setDescription("");
    setSpotsLabel("");
    setImageUrl("");
    setRegisterUrl("");
    setPublished(true);
    setFeatured(false);
    setSortOrder(0);
  }

  function startEdit(row: ImpactRow) {
    setEditingId(row.id);
    setTitle(row.title || "");
    setType(row.type || "event");
    setDateLabel(row.date_label || "");
    setTimeLabel(row.time_label || "");
    setLocation(row.location || "");
    setPriceLabel(row.price_label || "Free");
    setIsFree(row.is_free !== false);
    setDescription(row.description || "");
    setSpotsLabel(row.spots_label || "");
    setImageUrl(row.image_url || "");
    setRegisterUrl(row.register_url || "");
    setPublished(row.published !== false);
    setFeatured(Boolean(row.featured));
    setSortOrder(typeof row.sort_order === "number" ? row.sort_order : 0);
    setMessage("");
  }

  function cancelEdit() {
    setEditingId(null);
    resetNewForm();
  }

  function buildPayload(): Record<string, unknown> {
    return {
      title: title.trim() || "Untitled",
      type: type.trim() || "event",
      date_label: dateLabel.trim(),
      time_label: timeLabel.trim(),
      location: location.trim(),
      price_label: priceLabel.trim() || "Free",
      is_free: isFree,
      description: description.trim(),
      spots_label: spotsLabel.trim(),
      image_url: imageUrl.trim(),
      register_url: registerUrl.trim(),
      published,
      featured,
      sort_order: Number.isFinite(sortOrder) ? sortOrder : 0,
    };
  }

  async function createImpact() {
    if (!title.trim()) {
      setMessage("Add a title before publishing.");
      return;
    }
    const res = await fetch("/api/admin/impacts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(buildPayload()),
    });
    if (res.status === 401) {
      window.location.assign("/crm/login");
      return;
    }
    const data = (await res.json()) as { ok?: boolean; message?: string };
    if (!data.ok) {
      setMessage(data.message || "Create failed.");
      return;
    }
    resetNewForm();
    await load();
  }

  async function saveEdit() {
    if (!editingId) return;
    const res = await fetch(`/api/admin/impacts/${editingId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(buildPayload()),
    });
    if (res.status === 401) {
      window.location.assign("/crm/login");
      return;
    }
    const data = (await res.json()) as { ok?: boolean; message?: string };
    if (!data.ok) {
      setMessage(data.message || "Save failed.");
      return;
    }
    cancelEdit();
    await load();
  }

  async function removeImpact(id: string) {
    if (!window.confirm("Delete this impact? This cannot be undone.")) return;
    const res = await fetch(`/api/admin/impacts/${id}`, { method: "DELETE", credentials: "include" });
    if (res.status === 401) {
      window.location.assign("/crm/login");
      return;
    }
    if (editingId === id) cancelEdit();
    await load();
  }

  async function onPickImage(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setMessage("");
    try {
      const url = await uploadFile(file, "impacts");
      setImageUrl(url);
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Upload failed.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }

  return (
    <main className={styles.page}>
      <h1 className={styles.title}>Impacts &amp; events</h1>
      <p className={styles.lead}>
        Publish what shows on the Impacts page (Supabase). Add a title, story, image, and register link—no code
        required. Images upload to your site storage and fill the image URL for you.
      </p>

      <div className={styles.cardPanel}>
        <p className={styles.sectionTitle}>{editingId ? "Edit entry" : "New entry"}</p>
        <p className={styles.muted}>
          Match the public page: short title, when/where, description, optional registration URL, hero image.
        </p>
        <div className={styles.formStack}>
          <div>
            <label className={styles.label} htmlFor="imp-title">
              Title *
            </label>
            <input
              id="imp-title"
              className={styles.input}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Side Hustle Workshop — West Philly"
            />
          </div>
          <div className={styles.row2}>
            <div>
              <label className={styles.label} htmlFor="imp-type">
                Type
              </label>
              <input
                id="imp-type"
                className={styles.input}
                value={type}
                onChange={(e) => setType(e.target.value)}
                placeholder="event"
              />
            </div>
            <div>
              <label className={styles.label} htmlFor="imp-sort">
                Sort order
              </label>
              <input
                id="imp-sort"
                type="number"
                className={styles.input}
                value={sortOrder}
                onChange={(e) => setSortOrder(Number(e.target.value))}
              />
            </div>
          </div>
          <div className={styles.row2}>
            <div>
              <label className={styles.label} htmlFor="imp-date">
                Date label
              </label>
              <input
                id="imp-date"
                className={styles.input}
                value={dateLabel}
                onChange={(e) => setDateLabel(e.target.value)}
                placeholder="Sat, May 10 · 9:00 AM"
              />
            </div>
            <div>
              <label className={styles.label} htmlFor="imp-time">
                Time label (optional)
              </label>
              <input
                id="imp-time"
                className={styles.input}
                value={timeLabel}
                onChange={(e) => setTimeLabel(e.target.value)}
                placeholder="Extra time detail"
              />
            </div>
          </div>
          <div>
            <label className={styles.label} htmlFor="imp-loc">
              Location
            </label>
            <input
              id="imp-loc"
              className={styles.input}
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Virtual · Zoom / Philadelphia, PA"
            />
          </div>
          <div className={styles.row2}>
            <div>
              <label className={styles.label} htmlFor="imp-price">
                Price label
              </label>
              <input
                id="imp-price"
                className={styles.input}
                value={priceLabel}
                onChange={(e) => setPriceLabel(e.target.value)}
                placeholder="Free / $25"
              />
            </div>
            <div>
              <label className={styles.label} htmlFor="imp-spots">
                Spots / seats label
              </label>
              <input
                id="imp-spots"
                className={styles.input}
                value={spotsLabel}
                onChange={(e) => setSpotsLabel(e.target.value)}
                placeholder="Limited to 25 seats"
              />
            </div>
          </div>
          <div>
            <label className={styles.label} htmlFor="imp-desc">
              Description
            </label>
            <textarea
              id="imp-desc"
              className={styles.textarea}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="What attendees get, who it is for, and what success looks like."
              rows={5}
            />
          </div>
          <div>
            <label className={styles.label} htmlFor="imp-img">
              Image URL
            </label>
            <input
              id="imp-img"
              className={styles.input}
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="https://… or upload below"
            />
            <div className={styles.uploadRow}>
              <label className={styles.btnGhost}>
                {uploading ? "Uploading…" : "Upload image"}
                <input type="file" accept="image/*,application/pdf" hidden onChange={(e) => void onPickImage(e)} />
              </label>
              {imageUrl ? (
                <img
                  src={imageUrl}
                  alt="Uploaded preview"
                  width={72}
                  height={72}
                  style={{ objectFit: "cover", borderRadius: 8 }}
                />
              ) : null}
            </div>
          </div>
          <div>
            <label className={styles.label} htmlFor="imp-reg">
              Register / info link
            </label>
            <input
              id="imp-reg"
              className={styles.input}
              value={registerUrl}
              onChange={(e) => setRegisterUrl(e.target.value)}
              placeholder="https://…"
            />
          </div>
          <label className={styles.checkRow}>
            <input type="checkbox" checked={isFree} onChange={(e) => setIsFree(e.target.checked)} />
            Mark as free
          </label>
          <label className={styles.checkRow}>
            <input type="checkbox" checked={featured} onChange={(e) => setFeatured(e.target.checked)} />
            Featured (surfaces higher in lists)
          </label>
          <label className={styles.checkRow}>
            <input type="checkbox" checked={published} onChange={(e) => setPublished(e.target.checked)} />
            Published on site
          </label>
          {editingId ? (
            <div className={styles.uploadRow}>
              <button type="button" className={styles.btnPrimary} onClick={() => void saveEdit()}>
                Save changes
              </button>
              <button type="button" className={styles.btnGhost} onClick={() => cancelEdit()}>
                Cancel
              </button>
            </div>
          ) : (
            <button type="button" className={styles.btnPrimary} onClick={() => void createImpact()}>
              Publish impact
            </button>
          )}
        </div>
      </div>

      {message ? <p className={styles.err}>{message}</p> : null}

      <p className={styles.sectionTitle}>Existing entries</p>
      <div className={styles.list}>
        {items.map((item) => (
          <div key={item.id} className={styles.row}>
            <div>
              <div className={styles.rowTitle}>{item.title}</div>
              <div className={styles.rowMeta}>
                {item.date_label || "—"} · {item.location || "—"} · {item.published === false ? "draft" : "live"}
              </div>
            </div>
            <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
              <button type="button" className={styles.btnGhost} onClick={() => startEdit(item)}>
                Edit
              </button>
              <button type="button" className={styles.btnDanger} onClick={() => void removeImpact(item.id)}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
