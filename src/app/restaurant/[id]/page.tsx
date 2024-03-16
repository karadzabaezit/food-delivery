export default function Home() {
  return (
    <main className="mx-auto box-content h-[200vh] max-w-[1440px] ">
      <div className="flex justify-between">
        <div className="flex flex-1 space-x-8">
          <aside className="basis-[20%] bg-primary">menyu</aside>
          <div className="mr-8 basis-[80%] bg-text-1">items</div>
        </div>
        <aside className="sticky right-16 top-48 h-[calc(100vh)] w-96 bg-accent ml-8">
          Lorem ips quisquam velit in dolorem obcaecati sed, nostrum, atque
          officiis explicabo. z
        </aside>
      </div>
    </main>
  );
}
