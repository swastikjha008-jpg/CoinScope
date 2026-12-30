import { CircleAlert } from "lucide-react";
import { LoaderGlitchText } from "@/components/ui/loader-glitch-text";

export function DataError({ message, retry }: { message: string; retry: () => void }) {
  return <div className="data-error" role="status"><CircleAlert size={19}/><p>{message}</p><button type="button" className="button secondary compact" onClick={retry}>Try again</button></div>;
}

export function DataLoading({ label = "Loading market data" }: { label?: string }) {
  return <div className="data-loading"><LoaderGlitchText text={label} intensity="subtle"/><i aria-hidden="true"/><i aria-hidden="true"/><i aria-hidden="true"/></div>;
}
