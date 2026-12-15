"use client";
import { useState } from "react";
import { plans } from "../lib/plans";

export default function Pricing({ onChoose }: { onChoose: (plan: string) => void }) {
  const [active,setActive] = useState(0);
  const p = plans[active];
  return <section className="section pricing" id="price"><div className="wrap"><p className="label">03 · The price</p>
    <div className="price-tabs" id="tabs" aria-label="Select a pricing plan">{plans.map((a,i) => <button key={a.name} type="button" aria-pressed={i === active} onClick={() => setActive(i)}>{a.name} · ${a.price}/mo</button>)}</div>
    <div className="price-grid"><div><div className="price-num" id="price-num"><sup>$</sup>{p.price}</div></div>
      <div className="price-copy"><h3 id="price-head">{p.head}</h3><p className="deposit" id="deposit">${p.price/2} to get started. ${p.price/2} when ready to launch. Then ${p.price}/month.</p>
      <ol className="price-list" id="price-list">{p.items.map((x,i) => <li key={x}><span>0{i+1}</span>{x}</li>)}</ol>
      <a href="#start" className="btn" onClick={() => onChoose(p.name + " — $" + p.price + "/mo")}>Get started <span>➜</span></a><p className="fine">No separate development fee. Project scope, subscription terms and any third-party charges are agreed before work begins.</p></div>
    </div></div></section>;
}
