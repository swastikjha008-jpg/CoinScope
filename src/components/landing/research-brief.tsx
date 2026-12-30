import Link from "next/link";
import { ArrowUpRight, Building2, ChartNoAxesCombined, FileText, Sparkles } from "lucide-react";

export function ResearchBrief() {
  return (
    <section className="landing-research" aria-labelledby="landing-research-title">
      <div className="landing-research-copy">
        <h2 id="landing-research-title">Go beyond the price chart.</h2>
        <p>Use AI Research to explore how a company makes money, understand an earnings report, or dig into the risks behind a crypto asset.</p>
        <Link href="/research" className="button primary">Open AI Research <ArrowUpRight size={17} aria-hidden="true"/></Link>
      </div>
      <div className="landing-research-preview">
        <div className="landing-research-prompt">
          <Sparkles size={16} aria-hidden="true"/>
          <div><span>Example question</span><p>What changed in Microsoft’s latest earnings, and what is management expecting next?</p></div>
        </div>
        <ul>
          <li><Building2 size={16} aria-hidden="true"/> Company and business overview</li>
          <li><ChartNoAxesCombined size={16} aria-hidden="true"/> Key figures and reporting dates</li>
          <li><FileText size={16} aria-hidden="true"/> Sources to verify the details</li>
        </ul>
      </div>
    </section>
  );
}
