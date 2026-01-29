import Link from "next/link";
import { IoSparklesOutline } from "react-icons/io5";

const Header = () => {
  return (
    <header className="fixed top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-primary-foreground">
      <div className="container mx-auto flex h-16 items-center px-6">
        <Link href="/" className="flex items-center gap-2">
          <IoSparklesOutline className="text-blue-600 text-2xl" />
          <span className="text-xl font-black tracking-tighter">
            ましろ㌠ツール
          </span>
        </Link>
      </div>
    </header>
  );
};

export default Header;
