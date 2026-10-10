"use client"

interface globalErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

const GlobalError = ({ error, reset }: globalErrorProps) => {
  return (
    <html>
      <body>
        <div>{error.message}</div>
        <button onClick={() => reset()}>refresh</button>
      </body>
    </html>
  );
};

export default GlobalError;
