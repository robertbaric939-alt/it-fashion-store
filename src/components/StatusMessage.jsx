export function Loading({ text = "Loading..." }) {
  return <p className="status-message">{text}</p>;
}

export function ErrorMessage({ text = "Something went wrong." }) {
  return <p className="status-message status-error">{text}</p>;
}
