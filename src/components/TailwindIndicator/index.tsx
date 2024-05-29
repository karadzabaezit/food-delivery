export default function Index() {
  if (process.env.NODE_ENV === "production") return null;

  return (
    <div className="bg-gray-800 fixed bottom-1 left-1 z-50 flex h-6 w-6 items-center justify-center rounded-full p-3 font-mono text-xs text-white">
      <div className="block sm:hidden">xs</div>
      <div className="hidden md:hidden sm:block">sm</div>
      <div className="hidden lg:hidden md:block">md</div>
      <div className="hidden xl:hidden lg:block">lg</div>
      <div className="hidden 2xl:hidden xl:block">xl</div>
      <div className="hidden 2xl:block">2xl</div>
    </div>
  );
}
