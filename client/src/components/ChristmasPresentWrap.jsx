// Decorative wrapping stays inside the member link, including the overhanging bow.
export default function ChristmasPresentWrap() {
  return (
    <span className="present-wrap" aria-hidden="true">
      <span className="present-ribbon-vertical" />
      <span className="present-ribbon-horizontal" />
      <span className="present-lid" />
      <svg className="present-bow" viewBox="0 0 200 120" focusable="false">
        <g stroke="var(--gift-ribbon-edge)" strokeWidth="2.5" strokeLinejoin="round">
          <path className="present-bow-tail" d="M88 69 56 111 77 106 85 119 104 77Z" />
          <path className="present-bow-tail" d="m111 68 34 42-22-5-7 14-20-43Z" />
          <path className="present-bow-loop" d="M99 72C80 31 38 5 21 20 1 39 22 72 88 80Z" />
          <path className="present-bow-fold" d="M87 70C61 38 30 25 26 34 23 44 44 62 87 70Z" />
          <path className="present-bow-loop" d="M101 72c19-41 61-67 78-52 20 19-1 52-67 60Z" />
          <path className="present-bow-fold" d="M113 70c26-32 57-45 61-36 3 10-18 28-61 36Z" />
          <path className="present-bow-crease" d="M36 21c19 3 41 22 56 43m72-43c-19 3-41 22-56 43" />
          <rect className="present-bow-knot" x="85" y="59" width="30" height="26" rx="7" transform="rotate(-4 100 72)" />
          <path className="present-bow-crease" d="m94 64-1 15" />
        </g>
      </svg>
    </span>
  );
}
