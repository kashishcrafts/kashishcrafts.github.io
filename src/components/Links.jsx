import { profile } from "../data";

const resume = __RESUME__;

export function ResumeLink({ className, children = "Download resume (PDF)" }) {
  if (!resume) return null;
  return <a className={className} href={resume} download>{children}</a>;
}

export function EmailLink({ className, children }) {
  return <a className={className} href={`mailto:${profile.email}`}>{children}</a>;
}
