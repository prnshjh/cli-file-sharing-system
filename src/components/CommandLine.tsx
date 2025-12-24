interface CommandLineProps {
  command?: string;
  output?: string;
  status?: 'success' | 'error' | 'info';
}

export function CommandLine({ command, output, status = 'info' }: CommandLineProps) {
  const statusColors = {
    success: 'text-green-400',
    error: 'text-red-400',
    info: 'text-blue-400',
  };

  return (
    <div className="mb-2">
      {command && (
        <div className="flex items-center gap-2">
          <span className="text-green-400">$</span>
          <span className="text-gray-300">{command}</span>
        </div>
      )}
      {output && (
        <div className={`ml-4 ${statusColors[status]}`}>
          {output}
        </div>
      )}
    </div>
  );
}
