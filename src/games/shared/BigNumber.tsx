/** A text with its {n} written large, wherever the language puts it: "in {n} flicks". */
export function BigNumber({ text, value, className }: { text: string; value: string; className: string }) {
  const [before, after] = text.split('{n}');
  return (
    <>
      {before}
      <span className={className}>{value}</span>
      {after}
    </>
  );
}
