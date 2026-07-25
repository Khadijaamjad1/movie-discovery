interface Props {
  message: string;
}

function ErrorMessage({ message }: Props) {
  return (
    <div className="error-message">
      <h2>{message}</h2>
    </div>
  );
}

export default ErrorMessage;