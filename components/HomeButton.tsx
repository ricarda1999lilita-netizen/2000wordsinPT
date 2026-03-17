import Link from "next/link";

export default function HomeButton() {
  return (
    <Link href="/" className="home-btn" aria-label="Voltar ao início">
      🏠 Home
    </Link>
  );
}
