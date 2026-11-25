"use client";

interface errorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

const Error = ({ error, reset }: errorProps) => {
  return (
    <div className="grid gap-4 p-20 text-center">
      <div>something went wrong</div>
      <button onClick={() => reset()}>refresh</button>
    </div>
  );
};

export default Error;
