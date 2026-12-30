import { forwardRef } from "react";
import { Link, type LinkProps } from "react-router-dom";

// Navigate between real static documents. Each destination gets its own metadata
// and can also be opened, copied or indexed without running JavaScript.
export const SiteLink = forwardRef<HTMLAnchorElement, LinkProps>(function SiteLink({ to, ...props }, ref) {
  const canonical = typeof to === "string" && to.startsWith("/") && !to.includes("?") && !to.includes("#") && !to.endsWith("/")
    ? to + "/"
    : to;
  return <Link {...props} to={canonical} reloadDocument ref={ref} />;
});
