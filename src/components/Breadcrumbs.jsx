import React from 'react';
import { Link } from 'react-router-dom';
import { normalizeRouteKey } from '../config/siteConfig';
import { ROUTE_META } from '../data/siteRoutes';

export default function Breadcrumbs({ pathname = '/', items }) {
  const meta = ROUTE_META[normalizeRouteKey(pathname)];
  const crumbs = Array.isArray(items) && items.length > 0 ? items : meta?.breadcrumbs || [];
  if (crumbs.length <= 1) return null;

  return (
    <nav className="ve-breadcrumbs" aria-label="Breadcrumb">
      <div className="ve-container">
        <ol className="ve-breadcrumbs__list">
          {crumbs.map((crumb, idx) => {
            const isLast = idx === crumbs.length - 1;
            return (
              <li key={crumb.path || crumb.label} className="ve-breadcrumbs__item">
                {idx > 0 && (
                  <span className="ve-breadcrumbs__sep" aria-hidden="true">
                    /
                  </span>
                )}
                {isLast ? (
                  <span className="ve-breadcrumbs__current" aria-current="page">
                    {crumb.label}
                  </span>
                ) : (
                  <Link to={crumb.path} className="ve-breadcrumbs__link">
                    {crumb.label}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}
