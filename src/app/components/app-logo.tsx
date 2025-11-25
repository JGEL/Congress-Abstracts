import * as React from 'react';

export const AppLogo = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M14.5 2.5a2.5 2.5 0 0 0-5 0v1a2.5 2.5 0 0 0 5 0v-1Z" />
    <path d="M12 13V6" />
    <path d="M10 13H4.5a2.5 2.5 0 0 0 0 5H10" />
    <path d="M14 13h5.5a2.5 2.5 0 0 1 0 5H14" />
    <path d="M12 21v-8" />
  </svg>
);
