"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { ArrowDownLeft, Search, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useSearch, useMarket } from "@/hooks/use-market";
import { coinHref } from "@/lib/utils/format";
import { CoinIcon } from "@/components/market/coin-ui";

export function SearchDialog() {
  const [open, setOpen] = useState(false);
  const [term, setTerm] = useState("");
  const [debounced, setDebounced] = useState("");
  const [selection, setSelection] = useState(0);
  const router = useRouter();
  const market = useMarket();
  const query = term.trim().toLowerCase();
  const results = useSearch(debounced, open);
  const local = (market.data?.coins ?? []).filter((coin) => coin.name.toLowerCase().includes(query) || coin.symbol.toLowerCase().includes(query)).slice(0, 7);
  const coins = query === debounced && results.data && query.length >= 2 ? results.data.data : local;
  const selected = Math.min(selection, coins.length - 1);
  const pending = query.length >= 2 && (query !== debounced || results.isFetching);

  useEffect(() => {
    const keydown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((value) => !value);
      }
    };
    window.addEventListener("keydown", keydown);
    return () => window.removeEventListener("keydown", keydown);
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => setDebounced(query), 280);
    return () => window.clearTimeout(timer);
  }, [query]);

  function choose(id: string) {
    setOpen(false);
    setTerm("");
    setSelection(0);
    router.push(coinHref(id));
  }

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger className="search-trigger" aria-keyshortcuts="Control+K Meta+K">
        <Search size={16}/><span>Search coins</span><kbd>Ctrl K</kbd>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="dialog-overlay"/>
        <Dialog.Content className="search-dialog">
          <Dialog.Title className="sr-only">Search coins</Dialog.Title>
          <Dialog.Description className="sr-only">Find a cryptocurrency by name or symbol</Dialog.Description>
          <div className="search-dialog-input">
            <Search size={19}/>
            <input aria-label="Coin name or symbol" role="combobox" aria-autocomplete="list" aria-expanded={true}
              aria-controls="coin-search-results" aria-activedescendant={selected >= 0 ? "search-option-" + selected : undefined}
              placeholder="Search by name or symbol…" value={term}
              onChange={(event) => { setTerm(event.target.value); setSelection(0); }}
              onKeyDown={(event) => {
                if (event.key === "ArrowDown" || event.key === "ArrowUp") {
                  event.preventDefault();
                  if (coins.length) setSelection((Math.max(0, selected) + (event.key === "ArrowDown" ? 1 : coins.length - 1)) % coins.length);
                }
                if (event.key === "Enter" && selected >= 0) choose(coins[selected].id);
              }}/>
            <Dialog.Close className="icon-button" aria-label="Close coin search"><X size={18}/></Dialog.Close>
          </div>
          <div className="search-results" role="listbox" id="coin-search-results" aria-label="Cryptocurrencies">
            {coins.map((coin, index) => (
              <button role="option" aria-selected={index === selected} id={"search-option-" + index} key={coin.id}
                tabIndex={-1} onMouseEnter={() => setSelection(index)} onClick={() => choose(coin.id)}>
                <CoinIcon coin={coin} size={28}/><strong>{coin.name}</strong><span>{coin.symbol}</span><ArrowDownLeft size={15}/>
              </button>
            ))}
          </div>
          {!coins.length ? <p className="search-empty" role="status">{pending ? "Searching…" : results.isError ? "Search is unavailable. Try again shortly." : query ? "No matching coins." : "Search for a coin to see its market data."}</p> : null}
          <div className="search-footer"><span><kbd>↑</kbd> <kbd>↓</kbd> to navigate</span><span><kbd>Enter</kbd> to open</span></div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
