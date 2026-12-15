"use client";
import { useId, useRef, useState } from "react";
import { art, designs, type Design } from "../lib/designs";

export function Artwork({ design, phone = false }: { design: Design; phone?: boolean }) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const svg = art(design, phone).replace(/id="([^"]+)"/g, (_, name) => 'id="' + id + '-' + name + '"').replace(/url\(#([^)]+)\)/g, (_, name) => 'url(#' + id + '-' + name + ')');
  return <div className={"tile" + (phone ? " phone" : "")} dangerouslySetInnerHTML={{ __html: svg }} />;
}

const order: [number, boolean][] = [[3,false],[0,true],[1,false],[5,true],[0,false],[3,true],[2,false],[4,true]];

export function DesignStrip() {
  return <div className="strip" aria-label="Sample website designs"><div className="track" id="track">
    {[...order, ...order].map(([i, phone], k) => <StripTile key={k} design={designs[i]} phone={phone} duplicate={k >= order.length} />)}
  </div></div>;
}
function StripTile({ design, phone, duplicate }: { design: Design; phone: boolean; duplicate: boolean }) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const svg = art(design, phone).replace(/id="([^"]+)"/g, (_, name) => 'id="' + id + '-' + name + '"').replace(/url\(#([^)]+)\)/g, (_, name) => 'url(#' + id + '-' + name + ')');
  return <div className={"tile" + (phone ? " phone" : "")} aria-hidden={duplicate || undefined} dangerouslySetInnerHTML={{ __html: svg }} />;
}

const categories = ["All", ...new Set(designs.map(d => d.category))];

export default function Portfolio({ onChoose }: { onChoose: (name: string) => void }) {
  const [all, setAll] = useState(false);
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const list = (all ? designs : designs.slice(0, 3)).map(d => ({ d, i: designs.indexOf(d) })).filter(({ d }) => filter === "All" || d.category === filter);
  const current = designs[selected];
  return <>
    <section className="section" id="designs"><div className="wrap split design-intro"><p className="label">02 · The designs</p><h2 className="big">Start with a design you love.<br />We’ll make it your business’s own.</h2></div>
      <div className="wrap"><div className="portfolio">
        <div className="filters" id="filters" hidden={!all}>{categories.map(c => <button key={c} type="button" className="filter" aria-pressed={c === filter} onClick={() => setFilter(c)}>{c}</button>)}</div>
        <div className="grid" id="grid">{list.map(({d,i}) => <button className="design" key={d.name} type="button" onClick={() => {setSelected(i); dialog.current?.showModal();}}>
          <Artwork design={d} /><div className="meta"><span>00{i+1} · Website</span><span>● Concept</span></div><h3>{d.name}</h3><p>{d.desc}</p><p className="category">{d.category}</p>
          <div className="spec"><div><span>THE DETAIL</span><b>{d.detail}</b></div><div><span>LAYOUT</span><b>RESPONSIVE</b></div><div><span>DESIGN</span><b>CUSTOMIZED TO YOU</b></div><div><span>ACCENT</span><b><span style={{color:d.accent}}>■</span> {d.accent}</b></div></div>
        </button>)}</div>
        <button className="btn more" id="more" type="button" onClick={() => {setAll(!all); setFilter("All");}}>{all ? "Show featured designs" : "See all designs"} <span>{all ? "↑" : "➜"}</span></button>
      </div></div>
    </section>
    <dialog ref={dialog} id="dialog"><div className="dialog-head"><h2>{current.name}</h2><button type="button" aria-label="Close preview" onClick={() => dialog.current?.close()}>×</button></div>
      <div className="dialog-img"><Artwork design={current} /></div><p className="dialog-info">{current.desc}. Illustrative design concept, customized to your business.</p>
      <a className="btn" href="#start" onClick={() => {onChoose(current.name); dialog.current?.close();}}>Use this design direction <span>➜</span></a>
    </dialog>
  </>;
}
