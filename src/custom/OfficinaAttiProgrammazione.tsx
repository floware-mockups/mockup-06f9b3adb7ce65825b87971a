// @ts-nocheck
import { customTicker, customTimers } from "../customGuard.ts";
const __mk = customTicker("OfficinaAttiProgrammazione");
const { setTimeout, setInterval, clearTimeout, clearInterval } = customTimers("OfficinaAttiProgrammazione");
import { useState } from "react";
import { Button, Drawer, Field, TextInput, TextArea, Checkbox, useTable, usePrototype } from "../floware";
export default function OfficinaAttiProgrammazione({ pageId, rowIndex, close }) {__mk();
 const table = useTable(pageId);
 const calendario = useTable("scadenze-programmazione");
 const { notify } = usePrototype();
 const [oggetto, setOggetto] = useState("");
 const [organo, setOrgano] = useState("");
 const [esercizio, setEsercizio] = useState("");
 const [data, setData] = useState("");
 const [testo, setTesto] = useState("");
 const [revisionata, setRevisionata] = useState(false);
 if (!table) return null;
 const r = table.rows[rowIndex];
 const iFase = table.column("Fase");
 const iUfficio = table.column("Ufficio");
 const iTermine = table.column("Termine da verificare");
 const iRif = table.column("Riferimenti");
 const iVer = table.column("Verifica normativa");
 const iCont = table.column("Contenuti istruttori");
 const iBozza = table.column("Bozza");
 const iStato = table.column("Stato");
 if (!r || [iFase,iUfficio,iTermine,iRif,iVer,iCont,iBozza,iStato].some(i => (__mk(), i < 0))) return <Drawer title="Fase non disponibile" onClose={close}><p>Controllare le colonne del percorso.</p></Drawer>;
 const mancanti = [["Oggetto",oggetto],["Organo competente",organo],["Esercizio",esercizio],["Ufficio",r[iUfficio]],["Riferimenti",r[iRif]],["Verifica normativa",r[iVer]],["Contenuti istruttori",r[iCont]]].filter(c => (__mk(), !c[1].trim())).map(c => (__mk(), c[0]));
 const modifica = (indice, valore) => {__mk(); table.setCell(rowIndex, indice, valore); table.setCell(rowIndex, iBozza, ""); table.setCell(rowIndex, iStato, "In istruttoria"); setTesto(""); setRevisionata(false); };
 const genera = () => {__mk();
 const bozza = "BOZZA ISTRUTTORIA — NON COSTITUISCE ATTO ADOTTATO\nFase: " + r[iFase] + "\nOggetto: " + oggetto + "\nEsercizio: " + esercizio + "\nOrgano proposto, da confermare: " + organo + "\nUfficio: " + r[iUfficio] + "\nPremesse e riferimenti: " + r[iRif] + "\nVerifica umana delle fonti: " + r[iVer] + "\nTermine da verificare: " + r[iTermine] + "\nIstruttoria, raccordo con le fasi precedenti, obiettivi, risorse, proposta di dispositivo e allegati:\n" + r[iCont] + "\nPrima dell’uso: controllare competenza, coerenza DUP-bilancio-PIAO, pareri dovuti, allegati, copertura e adempimenti di pubblicazione. Nessuna adozione o pubblicazione automatica.";
 setTesto(bozza); setRevisionata(false); table.setCell(rowIndex,iBozza,bozza); table.setCell(rowIndex,iStato,"Bozza da revisionare");
 };
 const collega = () => {__mk();
 if (!calendario || !data || !r[iVer].trim()) return;
 const nomi = ["Descrizione","Data","Ufficio","Responsabile","Riferimento normativo","Ricorrenza","Completata"];
 if (nomi.some(n => (__mk(), calendario.column(n) < 0))) { notify("Colonne dello scadenzario non disponibili."); return; }
 const descrizione = "Percorso: " + r[iFase];
 if (calendario.findRows("Descrizione",descrizione).length) { notify("Fase già collegata: aggiorna la voce nello scadenzario."); return; }
 if (calendario.rows.length >= 30) { notify("Scadenzario pieno: aggiorna una voce esistente."); return; }
 calendario.addRow({ Descrizione: descrizione, Data: data, Ufficio: r[iUfficio], Responsabile: "Ufficio referente", "Riferimento normativo": r[iRif], Ricorrenza: "nessuna", Completata: "—" });
 notify("Scadenza inserita. Le modifiche successive vanno riportate anche nello scadenzario.");
 };
 return <Drawer title={r[iFase]} onClose={close} footer={<Button onClick={close}>Chiudi</Button>}><div className="grid gap-4"><p>Modello istruttorio della fase selezionata, non atto definitivo. Verificare fonti ufficiali, proroghe, dimensione dell’ente e linee guida applicabili. Nessuna verifica online automatica.</p><Field label="Termine indicativo">{r[iTermine]}</Field><TextArea label="Riferimenti aggiornabili" value={r[iRif]} onChange={v => (__mk(), modifica(iRif,v))} /><TextArea label="Verifica umana: data, fonte ufficiale consultata, versione ed esito" value={r[iVer]} onChange={v => (__mk(), modifica(iVer,v))} /><TextInput label="Esercizio o triennio" value={esercizio} onChange={v => {__mk();setEsercizio(v);setRevisionata(false);setTesto("");}} /><TextInput label="Oggetto" value={oggetto} onChange={v => {__mk();setOggetto(v);setRevisionata(false);setTesto("");}} /><TextInput label="Organo competente proposto" value={organo} onChange={v => {__mk();setOrgano(v);setRevisionata(false);setTesto("");}} /><TextArea label="Contenuti: raccordi, obiettivi, risorse, dispositivo, pareri e allegati pertinenti" value={r[iCont]} onChange={v => (__mk(), modifica(iCont,v))} rows={6} /><p>{mancanti.length ? "Da completare: " + mancanti.join(", ") : "Campi minimi compilati; il controllo non certifica correttezza giuridica."}</p><Button disabled={mancanti.length > 0} onClick={genera}>Genera bozza della fase</Button>{(testo || r[iBozza]) && <><TextArea label="Bozza da rivedere integralmente" rows={12} value={testo || r[iBozza]} onChange={v => {__mk();setTesto(v);table.setCell(rowIndex,iBozza,v);table.setCell(rowIndex,iStato,"Bozza da revisionare");setRevisionata(false);}} /><Checkbox label="Dichiaro la revisione umana di contenuto, fonti, competenza, pareri e allegati" checked={revisionata} onChange={setRevisionata} /><Button disabled={!revisionata} onClick={() => {__mk();table.setCell(rowIndex,iStato,"Bozza revisionata");notify("Revisione dichiarata. Non equivale ad adozione dell’atto.");}}>Registra revisione della bozza</Button></>}<TextInput label="Data effettiva verificata per lo scadenzario" type="date" value={data} onChange={setData} /><Button disabled={!data || !r[iVer].trim() || !calendario} onClick={collega}>Collega la scadenza</Button><p>Le bozze salvate sono incluse nell’esportazione della riga in PDF o Word disponibile nella pagina. Dati solo in memoria.</p></div></Drawer>;
}
