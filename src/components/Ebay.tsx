"use client";

import Image from "next/image";
import { useState } from "react";
import { accounts } from "@/content/profile";
import { Claim } from "./Claim";
import { RegisterHeading } from "./RegisterHeading";

export function Ebay() {
  const [index, setIndex] = useState(0);
  const account = accounts[index];
  const { ring } = account.image;
  const rates = account.totals.map((t) => ({ ...t, rate: t.amount / t.days }));
  const top = Math.max(...rates.map((r) => r.rate));
  const money = (value: number, digits = 0) =>
    account.symbol + value.toLocaleString("en-GB", { minimumFractionDigits: digits, maximumFractionDigits: digits });

  return (
    <section id="ebay" className="ebay" aria-labelledby="ebay-title">
      <div className="ebay-top">
        <RegisterHeading id="ebay-title" className="heading heading-small">I also run an eBay business</RegisterHeading>
        <div className="ebay-pick" role="group" aria-label="Account">
          {accounts.map((a, i) => (
            <button key={a.id} type="button" aria-pressed={i === index} onClick={() => setIndex(i)}>
              {a.name}
            </button>
          ))}
        </div>
      </div>

      <RegisterHeading key={account.id} as="p" className="ebay-headline">{account.headline}</RegisterHeading>

      <div className="ebay-stage">
        <div className="ebay-numbers" aria-live="polite">
          <p className="ebay-when">
            <strong>of sales {account.headlineNote}, on one account.</strong>{" "}
            <Claim source="eBay sales screen">{account.change}</Claim>
          </p>
          <table className="rates">
            <caption>Average sales per day, worked out from the totals on the screen</caption>
            <thead className="visually-hidden">
              <tr><th scope="col">Period</th><th scope="col">Average per day</th><th scope="col">Total</th></tr>
            </thead>
            <tbody>
              {rates.map((r) => (
                <tr key={r.days} data-latest={r.days === 7}>
                  <th scope="row">Last {r.days} days</th>
                  <td className="rates-bar">
                    <i style={{ "--w": r.rate / top } as React.CSSProperties} />
                    <b>{money(r.rate)}</b>
                  </td>
                  <td className="rates-total">{money(r.amount, 2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <figure className="ebay-screen">
          <div>
            <Image key={account.id} src={account.image.src} alt={account.image.alt} width={936} height={604} />
            <svg
              key={`${account.id}-ring`}
              className="ebay-ring"
              viewBox="0 0 200 80"
              style={{ left: `${ring.x}%`, top: `${ring.y}%`, width: `${ring.w}%`, "--tilt": `${ring.tilt}deg` } as React.CSSProperties}
              aria-hidden="true"
            >
              <path pathLength={1} d="M30 22C70 2 150 2 184 26C206 46 160 74 96 74C36 74 2 56 10 36C18 16 78 4 132 8" />
            </svg>
          </div>
          <figcaption>
            The same total, circled on the eBay sales screen, photographed {account.taken}. Totals include postage and tax.
          </figcaption>
        </figure>
      </div>

      <div className="ebay-how">
        <p>
          <Claim source="CV and LinkedIn">
            I co-founded ImrisEcom, which manages eBay accounts for clients in the UK, USA, Australia and Germany.
          </Claim>{" "}
          <Claim source="LinkedIn">
            We buy in bulk from Alibaba, check the quality, and dispatch quickly from stock we actually hold.
          </Claim>{" "}
          <Claim source="LinkedIn">I’ve worked in eBay selling since 2022, and started ImrisEcom in January 2024.</Claim>
        </p>
        <p className="ebay-defects">
          <strong>0.00%</strong>{" "}
          <Claim source="LinkedIn">defect rate on one UK account, in a month with sales every day</Claim>
        </p>
      </div>
    </section>
  );
}
