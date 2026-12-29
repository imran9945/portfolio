import { Mark } from "@/components/Mark";

export default function NotFound() {
  return (
    <main className="missing">
      <Mark size={72} />
      <h1>There’s nothing at this address</h1>
      <p>I checked.</p>
      <a className="button" href="/">Go to the start</a>
    </main>
  );
}
