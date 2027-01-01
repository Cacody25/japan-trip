export default function ReservedBanner({ items }) {
  if (!items?.length) return null;

  return (
    <div className="mt-3 space-y-1">
      {items.map((item) => (
        <p key={item} className="text-[14px] font-bold leading-snug text-red-500">
          {item}
        </p>
      ))}
    </div>
  );
}
