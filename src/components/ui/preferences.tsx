"use client";

import { ChevronDown } from "lucide-react";
import { setCurrency, useCurrency } from "@/hooks/use-market";
import { currencies, type Currency } from "@/types/market";

export function CurrencyControl() {
  const currency = useCurrency();
  return (
    <label className="select-control currency-control">
      <span aria-hidden="true">{currency.toUpperCase()}</span><ChevronDown size={13} aria-hidden="true"/>
      <select aria-label="Currency" value={currency} onChange={(event) => setCurrency(event.target.value as Currency)}>
        {currencies.map((value) => <option key={value} value={value}>{value.toUpperCase()}</option>)}
      </select>
    </label>
  );
}
