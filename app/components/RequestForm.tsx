// @ts-nocheck
"use client";
// app/components/RequestForm.tsx
//
// Formulaire « Demander un article » (12 langues : requestCopy.ts).
// Règle de Kizuna, affichée en haut et vérifiée avant l'envoi : il faut un lien vers le produit exact OU une photo, plus
// les détails (édition, taille, couleur, quantité). Un nom seul ne suffit pas ; les demandes incomplètes ou irréalistes
// ne reçoivent pas de réponse. Les photos sont réduites en JPEG dans le navigateur (1280 px, sans données EXIF/GPS).

import { useEffect, useRef, useState } from "react";
import { track } from "@vercel/analytics";
import { postRequest } from "../lib/sendRequest";
import { useAuth } from "../lib/auth";
import Maneki from "./pixel/Maneki";
import LinkPreviewCard from "./LinkPreview";
import { useLanguage } from "../lib/language";
import { requestCopy } from "./requestCopy";
import { MAX_PHOTOS, hasLinkOrPhoto } from "../lib/requestPhotos";

const FORMSPREE_ID = "https://formspree.io/f/mnjoypyk";
const PHOTO_TYPES = /^image\/(jpeg|png|webp|heic|heif|gif)$/i;

// Remplace {email} et {phone} par de vrais liens, le reste de la phrase restant traduisible.
function renderContactAlt(template) {
  return template.split(/(\{email\}|\{phone\})/g).map((part, i) => {
    if (part === "{email}") return <a key={i} href="mailto:kizunaproxy@gmail.com">kizunaproxy@gmail.com</a>;
    if (part === "{phone}") return <a key={i} href="https://wa.me/819044595568" target="_blank" rel="noopener noreferrer">+81 90 4459 5568</a>;
    return part;
  });
}

/** Réduit une photo (1280 px max) et la ré-encode en JPEG ≤ ~700 Ko. Le ré-encodage retire les métadonnées (EXIF, GPS). */
function shrinkPhoto(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, 1280 / Math.max(img.width, img.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(img.width * scale));
      canvas.height = Math.max(1, Math.round(img.height * scale));
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = "#fff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      let q = 0.85;
      let out = canvas.toDataURL("image/jpeg", q);
      while (out.length > 950_000 && q > 0.45) {
        q -= 0.1;
        out = canvas.toDataURL("image/jpeg", q);
      }
      resolve(out);
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error("unreadable")); };
    img.src = url;
  });
}

const emptyForm = {
  message: "",
  email: "",
  country: "",
  itemLink: "",
  // facultatif
  name: "",
  contact: "",
  budget: "",
  quantity: "",
  purchaseType: "",
  deadline: "",
  partialOk: false,
};

export default function RequestForm({ t }) {
  const { user, profile } = useAuth();
  const { lang } = useLanguage();
  const c = requestCopy(lang);
  const [form, setForm] = useState(emptyForm);
  const [photos, setPhotos] = useState([]); // data URL JPEG
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [showMore, setShowMore] = useState(false);
  const fileRef = useRef(null);

  // Un client connecté ne retape pas ce qu'on connaît déjà
  useEffect(() => {
    if (!user) return;
    setForm(p => ({ ...p, name: p.name || profile?.full_name || "", email: p.email || user.email || "" }));
  }, [user, profile]);

  // Pré-remplissage : depuis un article de la boutique, ou depuis la barre de recherche (?q=…&link=…).
  // Lu directement dans window.location pour garder la page statique.
  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const shopImage = params.get("shop_item");
    const shopPrice = params.get("shop_price");
    const shopName = params.get("shop_name");
    const q = (params.get("q") || "").trim().slice(0, 500);
    if (q && !shopImage && !shopPrice) {
      const isLink = /^https?:\/\//i.test(q);
      const link = (params.get("link") || "").trim().slice(0, 1000);
      setForm(p => ({ ...p, message: p.message || (isLink ? "" : q), itemLink: p.itemLink || (/^https?:\/\//i.test(link) ? link : isLink ? q : "") }));
      return;
    }
    if (!shopImage && !shopPrice) return;
    setForm(p => ({
      ...p,
      message: p.message || `I'd like to order this item from the shop${shopName ? `: ${shopName}` : ""}${shopPrice ? ` — total ${shopPrice}` : ""}.`,
      itemLink: p.itemLink || shopImage || "",
    }));
  }, []);

  function update(k, v) {
    setForm(p => ({ ...p, [k]: v }));
    if (errors[k] || (errors.linkOrPhoto && (k === "itemLink" || k === "message"))) setErrors(p => ({ ...p, [k]: "", linkOrPhoto: "" }));
  }

  async function addPhotos(fileList) {
    const files = [...(fileList || [])];
    if (!files.length) return;
    if (files.some(f => !PHOTO_TYPES.test(f.type))) { setErrors(p => ({ ...p, photos: c.err.photoType })); return; }
    const room = MAX_PHOTOS - photos.length;
    if (files.length > room) setErrors(p => ({ ...p, photos: c.err.photoMax }));
    const added = [];
    for (const f of files.slice(0, Math.max(room, 0))) {
      try { added.push(await shrinkPhoto(f)); } catch { setErrors(p => ({ ...p, photos: c.err.photoType })); }
    }
    if (added.length) {
      setPhotos(p => [...p, ...added].slice(0, MAX_PHOTOS));
      setErrors(p => ({ ...p, linkOrPhoto: "", ...(files.length <= room ? { photos: "" } : {}) }));
    }
    if (fileRef.current) fileRef.current.value = "";
  }

  function validate() {
    const e = {};
    if (form.message.trim().length < 8) e.message = c.err.details;
    if (!hasLinkOrPhoto(form.itemLink, form.message, photos.length)) e.linkOrPhoto = c.err.linkOrPhoto;
    if (!form.email.trim()) e.email = c.err.email;
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) e.email = c.err.emailInvalid;
    if (!form.country.trim()) e.country = c.err.country;
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSubmit() {
    if (!validate()) return;
    setStatus("sending");

    const items = [
      form.message,
      form.itemLink && !form.message.includes(form.itemLink) ? `\n\nLink: ${form.itemLink}` : "",
    ].join("");

    const outcome = await postRequest({
      name: form.name || form.email.split("@")[0],
      email: form.email,
      country: form.country,
      items,
      budget: form.budget || null,
      notes: form.contact ? `Prefers: ${form.contact}` : null,
      status: "new",
      quantity: form.quantity || null,
      purchase_type: form.purchaseType || null,
      deadline: form.deadline || null,
      partial_ok: form.partialOk,
    }, { photos });

    if (outcome === "ok") {
      track("request_submitted", { country: form.country, photos: photos.length });
      setStatus("success");
      setForm(emptyForm);
      setPhotos([]);
      return;
    }
    if (outcome === "rejected") { setStatus("error"); return; }

    // Serveur injoignable : envoi par email pour ne rien perdre (sans les photos, trop lourdes pour ce plan B).
    console.error("Request endpoint failed, using Formspree");
    try {
      const res = await fetch(FORMSPREE_ID, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...form, photos: photos.length ? `${photos.length} photo(s) — ask the customer to email them` : "" }),
      });
      if (res.ok) {
        track("request_submitted", { country: form.country, fallback: true });
        setStatus("success");
        setForm(emptyForm);
        setPhotos([]);
      } else setStatus("error");
    } catch { setStatus("error"); }
  }

  if (status === "success") {
    return (
      <div className="req-form req-success">
        <Maneki state="success" size={90} float />
        <p className="req-success-title">{c.success.title}</p>
        <p className="req-success-desc">{c.success.desc}</p>
        <p className="req-note">{renderContactAlt(c.success.alt)}</p>
        {user ? (
          <a href="/account" className="btn btn-gold">{c.success.account}</a>
        ) : (
          <a href="/account/login" className="btn btn-gold">{c.success.create}</a>
        )}
        <button className="btn btn-outline" onClick={() => setStatus("idle")}>{c.success.another}</button>
      </div>
    );
  }

  return (
    <div className="req-form">
      {/* La règle, avant tout le reste */}
      <div className="req-rules">
        <p className="req-rules-title">{c.rules.title}</p>
        <ul>
          {c.rules.need.map((n) => <li key={n} className="ok">{n}</li>)}
          <li className="no">{c.rules.no}</li>
        </ul>
        <p className="req-rules-warn">{c.rules.warn}</p>
      </div>

      <div className="f-field">
        <label htmlFor="req-link">{c.link.label}</label>
        <input id="req-link" type="url" inputMode="url" placeholder={c.link.placeholder} value={form.itemLink} onChange={e => update("itemLink", e.target.value)} />
        <span className="f-hint">{c.link.hint}</span>
        {/* l'article collé : photo, titre, prix, pour vérifier tout de suite que c'est le bon */}
        <LinkPreviewCard raw={form.itemLink || form.message} lang={lang} variant="form" showButton={false} />
      </div>

      <div className="f-field">
        <span className="f-label">{c.photos.label}</span>
        <div className="req-photos">
          {photos.map((src, i) => (
            <figure key={i} className="req-photo">
              <img src={src} alt="" />
              <button type="button" onClick={() => setPhotos(p => p.filter((_, j) => j !== i))} aria-label={c.photos.remove}>×</button>
            </figure>
          ))}
          {photos.length < MAX_PHOTOS ? (
            <label className="req-photo-add">
              <input ref={fileRef} type="file" accept="image/*" multiple onChange={e => addPhotos(e.target.files)} />
              <span aria-hidden="true">＋</span>
              {c.photos.add}
            </label>
          ) : null}
        </div>
        <span className="f-hint">{c.photos.hint}</span>
        {errors.photos && <span className="f-err">{errors.photos}</span>}
      </div>
      {errors.linkOrPhoto && <p className="f-err req-err-block" role="alert">{errors.linkOrPhoto}</p>}

      <div className="f-field">
        <label htmlFor="req-what">{c.details.label}</label>
        <textarea id="req-what" rows={4} placeholder={c.details.placeholder} value={form.message} onChange={e => update("message", e.target.value)} />
        {errors.message && <span className="f-err">{errors.message}</span>}
      </div>

      <div className="f-row">
        <div className="f-field">
          <label htmlFor="req-email">{c.email.label}</label>
          <input id="req-email" type="email" placeholder={c.email.placeholder} value={form.email} onChange={e => update("email", e.target.value)} autoComplete="email" />
          {errors.email && <span className="f-err">{errors.email}</span>}
        </div>
        <div className="f-field">
          <label htmlFor="req-country">{c.country.label}</label>
          <input id="req-country" type="text" placeholder={c.country.placeholder} value={form.country} onChange={e => update("country", e.target.value)} autoComplete="country-name" />
          {errors.country && <span className="f-err">{errors.country}</span>}
        </div>
      </div>

      <button type="button" className="req-more-toggle" onClick={() => setShowMore(v => !v)} aria-expanded={showMore}>
        {showMore ? c.more.hide : c.more.show}
      </button>

      {showMore && (
        <div className="req-more">
          <div className="f-row">
            <div className="f-field">
              <label htmlFor="req-name">{c.opt.name}</label>
              <input id="req-name" type="text" placeholder={c.opt.nameP} value={form.name} onChange={e => update("name", e.target.value)} autoComplete="name" />
            </div>
            <div className="f-field">
              <label htmlFor="req-budget">{c.opt.budget}</label>
              <input id="req-budget" type="text" placeholder={c.opt.budgetP} value={form.budget} onChange={e => update("budget", e.target.value)} />
            </div>
          </div>
          <div className="f-row">
            <div className="f-field">
              <label htmlFor="req-quantity">{c.opt.quantity}</label>
              <input id="req-quantity" type="text" placeholder="1" value={form.quantity} onChange={e => update("quantity", e.target.value)} />
            </div>
            <div className="f-field">
              <label htmlFor="req-type">{c.opt.type}</label>
              <select id="req-type" value={form.purchaseType} onChange={e => update("purchaseType", e.target.value)}>
                <option value="">{c.opt.typeUnsure}</option>
                <option value="online">{c.opt.typeOnline}</option>
                <option value="visit">{c.opt.typeVisit}</option>
              </select>
            </div>
          </div>
          <div className="f-field">
            <label htmlFor="req-deadline">{c.opt.deadline}</label>
            <input id="req-deadline" type="date" value={form.deadline} onChange={e => update("deadline", e.target.value)} />
          </div>
          <label className="f-checkbox">
            <input type="checkbox" checked={form.partialOk} onChange={e => update("partialOk", e.target.checked)} />
            {c.opt.partial}
          </label>
          <div className="f-field">
            <label htmlFor="req-contact">{c.opt.contact}</label>
            <input id="req-contact" type="text" placeholder={c.opt.contactP} value={form.contact} onChange={e => update("contact", e.target.value)} />
          </div>
        </div>
      )}

      <p className="req-note">{c.notePaypal}</p>

      {status === "error" && <p className="f-err req-error">{c.err.send}</p>}

      <button className="btn btn-gold req-submit" onClick={handleSubmit} disabled={status === "sending"}>
        {status === "sending" ? c.sending : c.submit}
      </button>

      <p className="req-note">{c.foot}</p>
    </div>
  );
}
