import { FaFacebook, FaGithub, FaXTwitter } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="bg-navy px-4 py-8 text-center text-white">
      <h2 className="font-heading text-xl font-bold">BookNook</h2>
      <p>Add a book. Borrow a book. Return a book.</p>
      <p className="mt-2 text-sm">Contact: hello@booknook.com</p>
      <div className="my-4 flex justify-center gap-5 text-xl">
        <a href="https://facebook.com" aria-label="Facebook"><FaFacebook /></a>
        <a href="https://x.com" aria-label="X"><FaXTwitter /></a>
        <a href="https://github.com/Ashik756" aria-label="GitHub"><FaGithub /></a>
      </div>
      <p className="text-sm">© {new Date().getFullYear()} BookNook. All rights reserved.</p>
    </footer>
  );
}