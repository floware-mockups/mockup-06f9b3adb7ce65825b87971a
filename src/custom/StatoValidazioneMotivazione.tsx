// @ts-nocheck
import { customTicker, customTimers } from "../customGuard.ts";
const __mk = customTicker("StatoValidazioneMotivazione");
const { setTimeout, setInterval, clearTimeout, clearInterval } = customTimers("StatoValidazioneMotivazione");
import { Badge, useTable } from "../floware";
export default function StatoValidazioneMotivazione({ pageId, rowIndex, value }) {__mk();
 const t = useTable(pageId);
 const a = useTable("audit-superamenti");
 if (!t || !a) return <span>{value} — Validazione non disponibile</span>;
 const r = t.rows[rowIndex];
 if (!r || ["Atto","Responsabile"].some(n => (__mk(), t.column(n) < 0)) || ["Riferimento","Tipo evento","Esito","Motivazione","Responsabile","Data","Dati atto validati"].some(n => (__mk(), a.column(n) < 0))) return <span>{value} — Non validato</span>;
 const firma = r.map(v => (__mk(), String(v.length) + ":" + v)).join("|");
 const atto = t.value(r,"Atto");
 const eventi = a.rows.filter(v => (__mk(), a.value(v,"Riferimento") === atto && a.value(v,"Tipo evento") === "Validazione motivazione"));
 const ultimo = eventi.length ? eventi[eventi.length - 1] : null;
 const valida = ultimo && a.value(ultimo,"Esito") === "Approvata" && a.value(ultimo,"Dati atto validati") === firma && a.value(ultimo,"Responsabile") === t.value(r,"Responsabile") && Boolean(a.value(ultimo,"Responsabile").trim()) && Boolean(a.value(ultimo,"Motivazione").trim()) && Boolean(a.value(ultimo,"Data").trim());
 return <div className="grid gap-1"><span>{value}</span><Badge tone={valida ? "primary" : "danger"}>{valida ? "Motivazione validata" : "Non validato"}</Badge></div>;
}
