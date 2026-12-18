import { useId, type ReactNode } from "react";
import { Button } from "@ui-sdk/react/button";
import { Toggle } from "@ui-sdk/react/toggle";
import {
  ArrowLeftRight,
  Eye,
  FileCheck2,
  FilePenLine,
  FileText,
  FileX2,
  MessageSquareText,
  PenLine,
  Search,
  SquareCheck,
  type LucideIcon,
} from "lucide-react";
import { projects, type Project, type Demo } from "@/content/portfolio";
import { Mark } from "./mark";

export type DemoProps = { demo?: Demo; onDemo: (value: Demo) => void };

function Diagram({
  project,
  title,
  description,
  children,
  status,
  control,
}: {
  project: Project;
  title: string;
  description: string;
  children: ReactNode;
  status: ReactNode;
  control: ReactNode;
}) {
  const number = projects.findIndex(({ id }) => id === project) + 1;
  return (
    <figure id={project + "-demo"} className="demo">
      <figcaption className="micro">
        <Mark />
        {title}
        <span>Fig. {String(number).padStart(2, "0")}</span>
      </figcaption>
      <svg className="blueprint" viewBox="0 0 480 280" role="img" aria-label={description}>
        <path
          className="registration"
          d="M-5 0H5 M0 -5V5 M475 0H485 M480 -5V5 M-5 280H5 M0 275V285 M475 280H485 M480 275V285"
        />
        {children}
      </svg>
      <div className="diagram-controls">
        <span aria-live="polite">{status}</span>
        {control}
      </div>
    </figure>
  );
}

function Change({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <Button className="demo-action" onClick={onClick}>
      {label}
      <ArrowLeftRight aria-hidden="true" />
    </Button>
  );
}

function Wire({ d, active = true }: { d: string; active?: boolean }) {
  return (
    <>
      <path d={d} className="trace" />
      {active && <path d={d} pathLength="100" className="packet" />}
    </>
  );
}

function Node({ x, y, icon: Icon, label }: { x: number; y: number; icon: LucideIcon; label: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect className="node" width="154" height="50" />
      <Icon x="15" y="13" size={24} strokeWidth={1.6} />
      <text x="50" y="32">
        {label}
      </text>
    </g>
  );
}

function Writer({ demo, onDemo }: DemoProps) {
  const review = demo === "review";
  return (
    <Diagram
      project="writer"
      title="Editorial team"
      description="The writer carries a brief through to the final edit. It can ask a researcher for sources or a reviewer for feedback."
      status={review ? "Reviewing the draft" : "Finding sources"}
      control={
        <Change
          label={review ? "Ask for research" : "Ask for review"}
          onClick={() => onDemo(review ? "research" : "review")}
        />
      }
    >
      <path className="guide" d="M30 0V280 M184 0V280 M296 40V242 M450 40V242" />
      <path className="measure" d="M296 36H316M430 36H450M296 31V41 M450 31V41" />
      <text className="notation" x="373" y="41" textAnchor="middle">
        ON DEMAND
      </text>
      <path className="trace" d="M107 74V115 M107 165V206" />
      <path className="arrow" d="M102 103L107 110L112 103 M102 193L107 200L112 193" />
      <Node x={30} y={24} icon={FileText} label="Brief" />
      <Node x={30} y={206} icon={FileCheck2} label="Final edit" />
      <circle cx="107" cy="74" r="3.5" />
      <circle cx="107" cy="165" r="3.5" />
      <g className="author">
        <path className="brackets" d="M24 121V109H36 M178 109H190V121 M190 159V171H178 M36 171H24V159" />
        <Node x={30} y={115} icon={PenLine} label="Writer" />
      </g>
      <g className={review ? "standby" : "signal"}>
        <Wire d="M184 122H211L253 80H296" active={!review} />
        <Wire d="M296 96H264L228 132H184" active={!review} />
        <Node x={296} y={63} icon={Search} label="Research" />
        <circle cx="184" cy="122" r="3" />
        <circle cx="296" cy="80" r="3.5" />
        <path className="arrow" d="M284 75L291 80L284 85 M201 127L194 132L201 137" />
      </g>
      <g className={review ? "signal" : "standby"}>
        <Wire d="M184 158H211L253 200H296" active={review} />
        <Wire d="M296 184H264L228 148H184" active={review} />
        <Node x={296} y={167} icon={SquareCheck} label="Review" />
        <circle cx="184" cy="158" r="3" />
        <circle cx="296" cy="200" r="3.5" />
        <path className="arrow" d="M284 195L291 200L284 205 M201 143L194 148L201 153" />
      </g>
    </Diagram>
  );
}

const questions = [
  ["A", "Which grinder", "for espresso?"],
  ["B", "Why does my", "grinder clog?"],
  ["C", "How can I stop", "grounds sticking?"],
] as const;

function Article({ y, number, title }: { y: number; number: string; title: string }) {
  return (
    <g transform={`translate(302 ${y})`}>
      <rect width="158" height="72" y="-36" className="node" />
      <FileText x={13} y={-25} size={19} strokeWidth={1.6} />
      <text className="notation" x={40} y={-10}>
        ARTICLE {number}
      </text>
      <text x={13} y={18}>
        {title}
      </text>
      <circle r="4" />
    </g>
  );
}

function Planner({ demo, onDemo }: DemoProps) {
  const split = demo === "intent";
  return (
    <Diagram
      project="planner"
      title="Fictional example"
      description={
        split
          ? "In this fictional example, the buyer gets a buying guide. Two people with clogged grinders share one repair guide."
          : "Three fictional questions about choosing and fixing coffee grinders go into a single article."
      }
      status={split ? "2 articles" : "1 article"}
      control={
        <Change
          label={split ? "Group by topic" : "Group by reader intent"}
          onClick={() => onDemo(split ? "topic" : "intent")}
        />
      }
    >
      <path className="guide" d="M235 0V280 M302 0V280" />
      {questions.map(([id, first, second], i) => (
        <g key={id} transform={`translate(0 ${52 + i * 88})`} className={split && !i ? undefined : "signal"}>
          <rect x={20} y={-17} width={34} height={34} />
          <text x={37} y={7} textAnchor="middle" className="letter">
            {id}
          </text>
          <text x={67} y={-3}>
            {first}
            <tspan x={67} dy={23}>
              {second}
            </tspan>
          </text>
          <circle cx={235} r={3.5} />
        </g>
      ))}
      <g className="result" key={split ? "intent" : "topic"}>
        {split ? (
          <>
            <Wire d="M235 52H302" />
            <Article y={52} number="01" title="Buying guide" />
            <g className="signal">
              <Wire d="M235 140H243L277 174V184H302" />
              <Wire d="M235 228H243L277 194V184H302" />
              <circle cx={277} cy={184} r={4} />
              <Article y={184} number="02" title="Repair guide" />
            </g>
          </>
        ) : (
          <g className="signal">
            <Wire d="M235 52H242L275 85V140H302" />
            <Wire d="M235 228H242L275 195V140H302" />
            <Wire d="M235 140H302" />
            <circle cx={275} cy={140} r={4} />
            <Article y={140} number="01" title="Grinder guide" />
          </g>
        )}
      </g>
    </Diagram>
  );
}

function Tracking({ demo, onDemo }: DemoProps) {
  const skip = demo === "skip";
  return (
    <Diagram
      project="track"
      title="Fictional queue"
      description="In this fictional coffee grinder example, monitoring stays on even when the writing job is skipped."
      status={
        <>
          {skip ? "Draft skipped" : "Draft queued"}
          <span className="sr-only">
            {skip ? "Keep monitoring. Skip the queued draft." : "Keep monitoring. Write the queued draft."}
          </span>
        </>
      }
      control={
        <Toggle
          aria-label="Track only example"
          className="demo-action"
          pressed={skip}
          onPressedChange={(checked) => onDemo(checked ? "skip" : "draft")}
        >
          Track only <span className="switch" aria-hidden="true" />
        </Toggle>
      }
    >
      <path className="guide" d="M120 0V280 M360 0V280" />
      <rect x={24} y={27} width={432} height={56} className="node" />
      <MessageSquareText x={39} y={43} size={24} strokeWidth={1.6} />
      <text x={74} y={62}>
        Which grinder should I buy for espresso?
      </text>
      <path className="trace" d="M240 83V113" />
      <circle cx="240" cy="83" r="4" />
      <Wire d="M240 113H150L120 143V165" />
      <Node x={43} y={165} icon={Eye} label="Monitor" />
      <circle cx="120" cy="165" r="4" />
      <text x={120} y={246} className="notation" textAnchor="middle">
        ALWAYS ON
      </text>
      <g className={skip ? "standby" : "signal"}>
        <Wire d="M240 113H330L360 143V165" active={!skip} />
        <Node x={283} y={165} icon={skip ? FileX2 : FilePenLine} label="Draft" />
        <circle cx="360" cy="165" r="4" />
        <text x={360} y={246} className="notation" textAnchor="middle">
          {skip ? "SKIPPED" : "QUEUED"}
        </text>
      </g>
      <circle cx="240" cy="113" r="4" />
      {skip && <path className="blocked" d="M294 106L308 120 M308 106L294 120" />}
    </Diagram>
  );
}

const monthlySales = [
  ["Jan", 42, 4],
  ["Feb", 63, 8],
  ["Mar", 54, 6],
  ["Apr", 46, 9],
  ["May", 60, 6],
  ["Jun", 75, 12],
  ["Jul", 58, 7],
  ["Aug", 68, 8],
  ["Sep", 87, 11],
  ["Oct", 72, 9],
  ["Nov", 81, 5],
  ["Dec", 100, 28],
] as const;

function Analytics({ demo, onDemo }: DemoProps) {
  const net = demo === "net";
  const hatch = useId();
  const summary = net
    ? "Sales after returns. December fell behind November."
    : "Sales before returns. December led the year.";
  return (
    <Diagram
      project="datachat"
      title="Data Assistant Dictionary"
      description={"How did sales change each month? Example sales index. " + summary}
      status={
        <>
          {net ? "Net sales" : "Gross sales"}
          <span className="sr-only">{summary}</span>
        </>
      }
      control={
        <Change
          label={net ? "Show gross sales" : "Show net sales"}
          onClick={() => onDemo(net ? "gross" : "net")}
        />
      }
    >
      <defs>
        <pattern id={hatch} width={6} height={6} patternUnits="userSpaceOnUse">
          <path d="M-1 1L1 -1M0 6L6 0M5 7L7 5" className="measure" />
        </pattern>
      </defs>
      <text x="24" y="38">
        How did sales change each month?
      </text>
      <path d="M24 55H456 M24 226H456" className="measure" />
      <path d="M24 96H456 M24 161H456" className="guide" />
      <text x="26" y="81" className="notation">
        SALES INDEX
      </text>
      {net && (
        <g>
          <rect x={160} y={68} width={16} height={14} fill={`url(#${hatch})`} />
          <text x={184} y={81} className="notation">
            RETURNS
          </text>
        </g>
      )}
      {monthlySales.map(([month, sales, returns], index) => {
        const value = net ? sales - returns : sales;
        const x = 26 + index * 36;
        const y = 226 - value * 1.3;
        return (
          <g key={month} className={month === "Dec" ? "signal" : undefined}>
            {net && (
              <rect x={x} y={226 - sales * 1.3} width={28} height={returns * 1.3} fill={`url(#${hatch})`} />
            )}
            <rect className="volume" x={x} y={y} width={28} height={value * 1.3} />
            {(month === "Nov" || month === "Dec") && (
              <text className="value" x={x + 14} y={226 - sales * 1.3 - 9} textAnchor="middle">
                {value}
              </text>
            )}
            {(index % 3 === 0 || index >= 10) && (
              <text x={x + 14} y={251} className="notation" textAnchor="middle">
                {month.toUpperCase()}
              </text>
            )}
          </g>
        );
      })}
    </Diagram>
  );
}

const diagrams = { planner: Planner, writer: Writer, track: Tracking, datachat: Analytics };

export function Example({ project, ...props }: { project: Project } & DemoProps) {
  const Graphic = diagrams[project];
  return <Graphic {...props} />;
}
