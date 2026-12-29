import { Fragment, type ReactNode } from "react";
import { links } from "@/content/profile";

const documents: Record<string, string> = { CV: links.cv, LinkedIn: links.linkedin };

/** A checkable statement. Its source prints beside it, as a link, when sources are on. */
export function Claim({ source, children }: { source: string; children: ReactNode }) {
  const parts = source.split(" and ");
  return (
    <span className="claim">
      {children}
      <span className="claim-source">
        {" ["}
        {parts.map((part, i) => (
          <Fragment key={part}>
            {i > 0 && " and "}
            {documents[part] ? (
              <a href={documents[part]} target="_blank" rel="noopener noreferrer">{part}</a>
            ) : (
              part
            )}
          </Fragment>
        ))}
        {"]"}
      </span>
    </span>
  );
}
