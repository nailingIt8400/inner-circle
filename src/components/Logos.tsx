export function GoogleWordmark({ size = 100 }: { size?: number }) {
  const h = (size * 30) / 115;
  return (
    <svg
      viewBox="0 0 115 30"
      width={size}
      height={h}
      role="img"
      aria-label="Google"
      xmlns="http://www.w3.org/2000/svg"
    >
      <text
        x="2"
        y="23"
        fontFamily="Arial, Helvetica, sans-serif"
        fontSize="25"
        fontWeight="700"
        letterSpacing="-1"
      >
        <tspan fill="#4285F4">G</tspan>
        <tspan fill="#EA4335">o</tspan>
        <tspan fill="#FBBC05">o</tspan>
        <tspan fill="#4285F4">g</tspan>
        <tspan fill="#34A853">l</tspan>
        <tspan fill="#EA4335">e</tspan>
      </text>
    </svg>
  );
}

export function GithubWordmark({ size = 100 }: { size?: number }) {
  const h = (size * 30) / 110;
  return (
    <svg
      viewBox="0 0 110 30"
      width={size}
      height={h}
      role="img"
      aria-label="GitHub"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g fill="#ffffff">
        <path
          transform="translate(2,3)"
          d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.26.82-.577 0-.285-.01-1.04-.015-2.04-3.338.726-4.043-1.61-4.043-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.73.083-.73 1.205.085 1.838 1.237 1.838 1.237 1.07 1.834 2.807 1.304 3.492.997.108-.775.418-1.305.762-1.605-2.665-.303-5.467-1.332-5.467-5.93 0-1.31.467-2.38 1.235-3.22-.124-.303-.535-1.524.117-3.176 0 0 1.008-.323 3.3 1.23A11.5 11.5 0 0 1 12 5.803c1.02.005 2.045.138 3.003.404 2.29-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.233 1.91 1.233 3.22 0 4.61-2.807 5.624-5.48 5.92.43.372.823 1.103.823 2.222 0 1.606-.014 2.9-.014 3.293 0 .32.217.694.825.576C20.565 21.795 24 17.298 24 12c0-6.63-5.37-12-12-12z"
        />
        <text
          x="30"
          y="21"
          fontFamily="Arial, Helvetica, sans-serif"
          fontSize="20"
          fontWeight="700"
        >
          GitHub
        </text>
      </g>
    </svg>
  );
}
