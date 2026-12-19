import Link from "next/link";
import Icon from "@/components/Icon";

export default function NotFound() {
  return (
    <section className="px-2 sm:px-4">
      <div className="panel-dark mx-auto flex max-w-(--container-panel) flex-col items-center rounded-[2rem] bg-[url(/images/bg-2.png)] bg-right-top px-6 py-20 text-center lg:py-28">
        <p className="display mb-0 text-[clamp(7rem,4rem+14vw,16rem)] leading-[0.8] tracking-[-0.07em]">
          4<span className="text-primary">0</span>4
        </p>
        <h1 className="heading mt-10 mb-0 text-[clamp(2rem,1.4rem+2vw,3.5rem)] text-white">
          This page went off the curve
        </h1>
        <p className="mt-5 mb-0 max-w-[32rem] text-lg text-white/70">
          The page you are looking for doesn&apos;t exist or has been moved. Let&apos;s get you back on track.
        </p>
        <Link href="/" className="btn btn-light mt-10 w-[14.5625rem] justify-between px-[1.375rem]">
          Back to home <Icon name="arrow-right" size={24} />
        </Link>
      </div>
      <div className="h-4" />
    </section>
  );
}
