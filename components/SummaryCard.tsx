// components/SummaryCard.tsx
type Props = {
  title: string;
  summary: string;
  date: string;
};

export default function SummaryCard({ title, summary, date }: Props) {
  return (
    <div className="bg-white p-4 rounded shadow">
      <div className="text-sm text-gray-500">{date}</div>
      <div className="font-semibold">{title}</div>
      <p className="mt-2 whitespace-pre-line">{summary}</p>
    </div>
  );
}
