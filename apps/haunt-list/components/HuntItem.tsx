interface HuntItemProps {
  id: string;
  name: string;
  hint: string;
  found: boolean;
  onToggle: (id: string) => void;
}

export default function HuntItem({ id, name, hint, found, onToggle }: HuntItemProps) {
  return (
    <div className="flex items-start gap-3 p-4 border border-gray-300 rounded-lg bg-white hover:border-orange-400 transition-colors">
      <input
        type="checkbox"
        id={id}
        checked={found}
        onChange={() => onToggle(id)}
        className="mt-1 w-6 h-6 rounded border-gray-300 cursor-pointer accent-orange-600"
        aria-label={`Mark ${name} as found`}
      />
      <div className="flex-1">
        <label htmlFor={id} className="block font-semibold text-lg cursor-pointer">
          {name}
        </label>
        <p className="mt-1 text-sm text-gray-600">{hint}</p>
      </div>
    </div>
  );
}
