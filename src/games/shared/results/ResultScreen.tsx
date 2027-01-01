import { Message } from '../board/BoardParts';
import { Confetti } from './Confetti';
import { ResultButtons } from './ResultButtons';
import { ResultList, type ResultRow } from './ResultList';

interface ResultScreenProps {
  title: string;
  note: React.ReactNode;
  rows: ResultRow[];
  names: string[];
  onAgain: () => void;
  onHome: () => void;
}

/** The end of a game that has no board to look back at. */
export function ResultScreen({ title, note, rows, names, onAgain, onHome }: ResultScreenProps) {
  return (
    <div className="mx-auto grid min-h-(--screen) max-w-md content-center gap-4 p-4 sideways:gap-2 sideways:p-2">
      <Confetti />
      <Message title={title}>{note}</Message>
      <ResultList names={names} rows={rows} />
      <ResultButtons onAgain={onAgain} onHome={onHome} />
    </div>
  );
}
