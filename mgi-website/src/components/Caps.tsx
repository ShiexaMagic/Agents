import { Fragment } from 'react';

// Display type is set in capitals. Georgian must not be uppercased (that would turn it into
// Mtavruli), so on Georgian pages only the Latin runs inside a title are wrapped and capitalised.
const georgian = /([Ⴀ-ჿᲐ-Ჿⴀ-⴯]+(?:[\s,.!?:;—–-]+[Ⴀ-ჿᲐ-Ჿⴀ-⴯]+)*)/;

export function Caps({ children }: { children: string }) {
  // Keep a dash with the words before it, so no line starts with "—".
  const text = children.replace(/ ([—–])/g, '\u00a0$1');
  const parts = text.split(georgian);
  if (parts.length === 1) return <span className="latn">{text}</span>;
  return (
    <>
      {parts.map((part, i) =>
        part === '' ? null : i % 2 === 1 ? (
          <Fragment key={i}>{part}</Fragment>
        ) : (
          <span key={i} className="latn">
            {part}
          </span>
        ),
      )}
    </>
  );
}
