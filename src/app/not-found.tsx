import { More } from "@/components/sections";

export default function NotFound() {
  return (
    <section className="frame missing">
      <h1>404</h1>
      <div>
        <h2>Page not found</h2>
        <More href="/">Back home</More>
      </div>
    </section>
  );
}
