export function FormError({ error }: { error?: string[] }) {
  if (!error) return null;

  return error.map((err, index) => (
    <div key={index} className="text-pink-500 text-xs italic mt-0 py-0">
      {err}
    </div>
  ));
}
