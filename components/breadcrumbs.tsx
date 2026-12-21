import { Fragment } from "react";
import Link from "next/link";

export type BreadcrumbParent = {
  label: string;
  href: string;
};

type BreadcrumbProps = {
  currentPage: string;
  parents?: readonly BreadcrumbParent[];
};

/** Renders an accessible ordered-list breadcrumb trail for subpages. */
export function Breadcrumbs({ currentPage, parents = [] }: BreadcrumbProps) {
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <ol>
        <li>
          <Link href="/">Home</Link>
        </li>
        {parents.map((parent) => (
          <Fragment key={parent.href}>
            <li aria-hidden="true">/</li>
            <li>
              <Link href={parent.href}>{parent.label}</Link>
            </li>
          </Fragment>
        ))}
        <li aria-hidden="true">/</li>
        <li aria-current="page">{currentPage}</li>
      </ol>
    </nav>
  );
}
