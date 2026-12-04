// @ts-nocheck
import { customTicker, customTimers } from "../customGuard.ts";
const __mk = customTicker("VerificaGuidataAtti");
const { setTimeout, setInterval, clearTimeout, clearInterval } = customTimers("VerificaGuidataAtti");
import { useState } from "react";
import { Drawer, Button, Field, Select, TextArea, Checkbox, Badge, useTable, usePrototype } from "../floware";
export default function VerificaGuidataAtti({ pageId, rowIndex, close }) {__mk();
 const table = useTable(pageId);
 const audit = useTable("audit-superamenti");
 const { notify } = usePrototype();
 const [risposte, setRisposte] = useState({});
 const [note, setNote] = useState({});
 const [decisioni, setDecisioni] = useState({});
 const [motivi, setMotivi] = useState({});
 const [conferme, setConferme] = useState({});
 const [salvati, setSalvati] = useState({});
 if (!table) return null;
 const nomi = ["Atto", "Tipologia atto", "Contesto verifica", "Seduta / riferimento albo"];
 const indici = nomi.map(n => (__mk(), table.column(n)));
 const r = table.rows[rowIndex];
 if (!r || indici.some(i => (__mk(), i < 0))) return <Drawer title="Controlli guidati" onClose={close}><p>Dati dell’atto non disponibili.</p></Drawer>;
 const dati = indici.map(i => (__mk(), r[i] || ""));
 const atto = dati[0];
 const tipo = dati[1];
 const contesto = dati[2];
 const riferimento = dati[3];
 const firma = String(rowIndex) + "¦" + r.join("¦");
 const determina = tipo === "Determina";
 const delibera = tipo === "Delibera di Giunta" || tipo === "Delibera di Consiglio";
 const coerente = (determina && contesto === "Pubblicata all’albo") || (delibera && contesto === "Iscritta all’ordine del giorno");
 const valido = coerente && Boolean(riferimento.trim()) && riferimento.trim() !== "—";
 const controlli = [
 "Competenza: verificare " + (determina ? "attribuzioni del responsabile e poteri di adozione" : tipo === "Delibera di Giunta" ? "attribuzioni della Giunta rispetto a Consiglio e gestione" : "attribuzioni del Consiglio e procedimento applicabile"),
 determina ? "Albo: confrontare atto adottato e versione pubblicata; verificare numero, date, durata e allegati rispetto al riferimento indicato" : "Ordine del giorno: confrontare oggetto e versione della proposta con la seduta indicata; verificare convocazione e disponibilità degli allegati",
 "Pareri e profili contabili: verificare necessità, presenza e coerenza dei pareri, copertura e impegni ove applicabili",
 "Istruttoria: verificare motivazione, presupposti, allegati, riferimenti normativi vigenti e disciplina applicabile",
 determina ? "Pubblicazione: verificare completezza, dati da oscurare ed eventuali distinti obblighi di trasparenza" : "Procedimento: verificare passaggi richiesti, eventuale immediata eseguibilità e adempimenti successivi, se previsti"
 ];
 const chiave = n => (__mk(), firma + "¦" + String(n));
 const scrivi = (setter, oggetto, k, v) => {__mk(); const nuovi = { ...oggetto }; nuovi[k] = v; setter(nuovi); const c = { ...conferme }; c[firma] = false; setConferme(c); const s = { ...salvati }; s[firma] = false; setSalvati(s); };
 const esiti = controlli.map((c, n) => {__mk(); const k = chiave(n); return risposte[k] || "Da verificare"; });
 const completa = esiti.every(e => (__mk(), e !== "Da verificare"));
 const problemi = esiti.filter(e => (__mk(), e === "Segnalazione")).length;
 const evidenze = controlli.every((c, n) => {__mk(); const k = chiave(n); return Boolean((note[k] || "").trim()); });
 const decisione = decisioni[firma] || "Richiedere integrazioni";
 const motivo = motivi[firma] || "";
 const auditPronto = audit && ["Riferimento","Tipo evento","Esito","Motivazione","Data"].every(n => (__mk(), audit.column(n) >= 0));
 const registra = () => {__mk();
 if (!valido || !completa || !evidenze || !motivo.trim() || !conferme[firma] || !auditPronto || salvati[firma]) return;
 if (audit.rows.length >= 30) { notify("Registro pieno: nessuna registrazione aggiunta."); return; }
 const riepilogo = controlli.map((c, n) => {__mk(); const k = chiave(n); return c + ": " + esiti[n] + ". Evidenza: " + note[k]; }).join("\n");
 audit.addRow({ Riferimento: atto, "Tipo evento": "Pre-verifica umana guidata", Esito: decisione, Motivazione: tipo + " — " + contesto + " — " + riferimento + "\n" + riepilogo + "\nDecisione motivata: " + motivo, Data: new Date().toLocaleDateString("it-IT") });
 const s = { ...salvati }; s[firma] = true; setSalvati(s);
 notify("Valutazione umana registrata nell’audit in memoria. Esito dell’atto invariato.");
 };
 return <Drawer title="Pre-verifica guidata" onClose={close} footer={<Button onClick={close}>Chiudi</Button>}><div className="grid gap-4"><p>Supporto alla valutazione umana, non attestazione di legittimità. Nessuna lettura automatica dei documenti o verifica delle fonti: ogni risposta richiede un riscontro dell’ufficio.</p><Field label="Atto">{atto}</Field><Field label="Tipologia atto">{tipo}</Field><Field label="Contesto verifica">{contesto}</Field><Field label="Seduta / riferimento albo">{riferimento || "Mancante"}</Field>{!valido ? <p className="text-(--mk-danger)">Contesto non coerente, tipologia non supportata o riferimento mancante. Correggere i dati dell’atto nella tabella prima di procedere. Per le determine già pubblicate il controllo riguarda la pubblicazione esistente, non è una verifica preventiva dell’adozione.</p> : <><p>{determina ? "Controllo della determina già pubblicata all’albo: non sostituisce i controlli precedenti all’adozione." : "Controllo della proposta iscritta all’ordine del giorno, prima della valutazione dell’organo."}</p>{controlli.map((c, n) => {__mk(); const k = chiave(n); return <div key={k} className="grid gap-2 border-t border-(--mk-divider) pt-3"><p className="font-medium">{n + 1}. {c}</p><Select label="Riscontro umano" value={risposte[k] || "Da verificare"} options={["Da verificare","Riscontro favorevole","Segnalazione","Non applicabile"]} onChange={v => (__mk(), scrivi(setRisposte,risposte,k,v))} /><TextArea label="Evidenza, riferimento documentale o motivo di non applicabilità" value={note[k] || ""} onChange={v => (__mk(), scrivi(setNote,note,k,v))} /></div>; })}<Badge tone={problemi ? "danger" : "neutral"}>{problemi} segnalazioni indicate dall’ufficio</Badge><p>Un riscontro favorevole non certifica l’atto. Le verifiche non completate restano da valutare.</p><Select label="Decisione umana proposta" value={decisione} options={["Richiedere integrazioni","Rimettere alla valutazione competente","Proseguire con segnalazioni motivate"]} onChange={v => (__mk(), scrivi(setDecisioni,decisioni,firma,v))} /><TextArea label="Motivazione della decisione, compreso ogni eventuale superamento delle segnalazioni" value={motivo} onChange={v => (__mk(), scrivi(setMotivi,motivi,firma,v))} /><Checkbox label="Dichiaro di avere svolto i riscontri e motivato la valutazione, senza attestazioni automatiche" checked={Boolean(conferme[firma])} onChange={v => {__mk(); const c = { ...conferme }; c[firma] = v; setConferme(c); }} /><Button disabled={!completa || !evidenze || !motivo.trim() || !conferme[firma] || !auditPronto || Boolean(salvati[firma])} onClick={registra}>Registra valutazione nell’audit</Button>{salvati[firma] && <p>Valutazione registrata. L’esito nella tabella non è stato modificato.</p>}</>}<p className="text-sm text-(--mk-muted)">Dati solo in memoria. Le risposte sono associate ai dati attuali dell’atto: se cambiano occorre ripetere i riscontri. Nessun audit permanente.</p></div></Drawer>;
}
