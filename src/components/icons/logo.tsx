import type { SVGProps } from 'react';

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 200 50"
      width="140"
      height="40"
      {...props}
    >
      <g>
        <path
          d="M25,5 C35,5 40,15 40,25 C40,35 35,45 25,45 C15,45 10,35 10,25 C10,15 15,5 25,5 Z M25,10 C17.5,10 15,17.5 15,25 C15,32.5 17.5,40 25,40 C32.5,40 35,32.5 35,25 C35,17.5 32.5,10 25,10 Z"
          fill="hsl(var(--accent-foreground))"
        />
        <path
          d="M25,10 C20,15 18,25 25,25 C32,25 30,15 25,10 Z"
          fill="hsl(var(--primary))"
        />
        <path
          d="M25,30 C20,30 18,35 25,40 C32,35 30,30 25,30 Z"
          fill="hsl(var(--primary))"
        />
      </g>
      <text
        x="50"
        y="33"
        fontFamily="'PT Sans', sans-serif"
        fontSize="28"
        fontWeight="bold"
        fill="hsl(var(--foreground))"
        className="font-headline"
      >
        VerdantVest
      </text>
    </svg>
  );
}
