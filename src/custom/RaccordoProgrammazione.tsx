// @ts-nocheck
import { customTicker, customTimers } from "../customGuard.ts";
const __mk = customTicker("RaccordoProgrammazione");
const { setTimeout, setInterval, clearTimeout, clearInterval } = customTimers("RaccordoProgrammazione");
import { Button, Card, usePrototype, useTable } from "../floware";
const ABBINAMENTI = [["1. Presentazione DUP", "Presentazione del DUP"], ["2. Nota di aggiornamento DUP", "Nota di aggiornamento del DUP, se necessaria"], ["3. Bilancio di previsione", "Approvazione del bilancio di previsione"], ["4. PEG e raccordo gestionale", "Predisposizione del PEG e raccordo gestionale"], ["5. Adozione e pubblicazione PIAO", "Adozione e pubblicazione del PIAO"]];
export default function RaccordoProgrammazione() {__mk();
 const percorso = useTable("percorso-programmazione");
 const calendario = useTable("scadenze-programmazione");
 const { navigate, openDetail } = usePrototype();
 if (!percorso || !calendario) return null;
 const iFase = percorso.column("Fase");
 const iDescrizione = calendario.column("Descrizione");
 if (iFase < 0 || iDescrizione < 0) return <p>Colonne di collegamento non disponibili.</p>;
 const apri = indice => {__mk(); navigate("percorso-programmazione"); openDetail("percorso-programmazione", indice); };
 return <Card title="Dal DUP al PIAO: fasi e scadenze"><div className="grid gap-3"><p>Il raccordo usa la descrizione della scadenza e il nome della fase. Non sincronizza date o riferimenti e non certifica termini, proroghe o applicabilità normativa.</p><Button onClick={() => (__mk(), navigate("percorso-programmazione"))}>Apri il percorso</Button>{percorso.rows.map((fase, indice) => {__mk();
 const nome = fase[iFase];
 const coppia = ABBINAMENTI.find(c => (__mk(), c[0] === nome));
 const collegate = calendario.rows.filter(r => (__mk(), r[iDescrizione] === "Percorso: " + nome || Boolean(coppia && r[iDescrizione] === coppia[1])));
 return <div key={indice} className="border-t border-(--mk-divider) pt-3"><p className="font-medium">{nome}</p>{collegate.map((r, n) => (__mk(), <p key={n} className="text-sm text-(--mk-muted)">Scadenza collegata: {r[iDescrizione]}</p>))}{!collegate.length && <p className="text-sm text-(--mk-muted)">Nessuna scadenza collegata. Puoi crearla dal Dettaglio della fase.</p>}<Button variant="link" onClick={() => (__mk(), apri(indice))}>Apri la fase collegata</Button></div>;
 })}<p className="text-sm text-(--mk-muted)">Le descrizioni rinominate possono richiedere un nuovo raccordo. Dati solo in memoria.</p></div></Card>;
}
