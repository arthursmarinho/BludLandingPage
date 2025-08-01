import { Button } from "@/components/shadcnui/button";
import { DownloadIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Header() {
  return (
    <div className="flex flex-row justify-between items-center fixed top-0 left-0 right-0 pr-12">
      <div>
        <Image src="/Logo.png" alt="Blud Logo" height={200} width={200} />
      </div>
      <div className="space-x-4 text-xl font-light">
        <Link href="#our-job">
          <Button className="bg-pink-400 hover:bg-pink-500">Nosso Papel</Button>
        </Link>
        <Button className="bg-pink-500 hover:bg-pink-600">Tracker</Button>
        <Button className="bg-pink-600 hover:bg-pink-700">Planos</Button>
      </div>
      <div>
        <Button className="bg-pink-700 hover:bg-pink-800">
          <DownloadIcon />
          Instalar o App
        </Button>
      </div>
    </div>
  );
}
