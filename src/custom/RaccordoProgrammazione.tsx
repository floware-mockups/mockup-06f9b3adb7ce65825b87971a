// @ts-nocheck
import { customTicker, customTimers } from "../customGuard.ts";
const __mk = customTicker("RaccordoProgrammazione");
const { setTimeout, setInterval, clearTimeout, clearInterval } = customTimers("RaccordoProgrammazione");
import { Button, Card, usePrototype, useTable } from "../floware";
export default function RaccordoProgrammazione() {__mk();
 const { navigate, openDetail } = usePrototype();
 const table = useTable("percorso-programmazione");
 if (!table) return null;
 const iFase = table.column("Fase");
 if (iFase < 0) return null;
 return <Card title="Dal DUP al PIAO"><div className="grid gap-3"><p>Apri una fase per aggiornare i riferimenti, preparare la bozza e inserire una data verificata in questo scadenzario. L’inserimento non attiva una sincronizzazione automatica.</p><Button onClick={() => (__mk(), navigate("percorso-programmazione"))}>Apri il percorso</Button><div className="flex flex-wrap gap-2">{table.rows.map((r, i) => (__mk(), <Button key={i} variant="link" onClick={() => (__mk(), openDetail("percorso-programmazione", i))}>{r[iFase]}</Button>))}</div></div></Card>;
}
