// When no note is selected, this component displays an empty state message.
// This component is used to show a message when no note is selected.
// This is the default view when no note is selected.

export default function EmptyState() {
  return (
    <div className="flex h-full min-h-48 flex-col items-center justify-center text-center">
      <p className="text-lg text-gray-500 dark:text-gray-400">
        Select a note or create a new one
      </p>
    </div>
  );
}