import { Children, cloneElement, isValidElement } from 'react';

// Wraps every word in <span class="word"><span style="transition-delay:…">…</span></span>,
// walking into nested elements like <em> — the React version of the original KM.splitWords.
export default function splitWords(children, step = 0.04) {
  let i = 0;
  let key = 0;

  const wrap = (nodes) => Children.toArray(nodes).flatMap((child) => {
    if (typeof child === 'string' || typeof child === 'number') {
      return String(child).split(/(\s+)/).filter(Boolean).map((part) => {
        if (/^\s+$/.test(part)) return ' ';
        const delay = `${(i++ * step).toFixed(2)}s`;
        return (
          <span className="word" key={`w${key++}`}>
            <span style={{ transitionDelay: delay }}>{part}</span>
          </span>
        );
      });
    }
    if (isValidElement(child)) {
      return [cloneElement(child, { key: `e${key++}` }, ...wrap(child.props.children))];
    }
    return [child];
  });

  return wrap(children);
}
