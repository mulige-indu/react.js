const Testimonial = () => {
  return (
    <div className="bg-slate-100 flex justify-center mb-4 h-300">
      <section className="h-[600px] w-[1400px] border-none my-12 rounded-xl grid p-6">
        <main className="grid grid-rows-2 grid-flow-col gap-6">
          

          <div className="row-span-1 col-span-2 border-2 rounded-2xl p-4 bg-white-200">
            <article className="flex space-x-[20px] p-6">
              <aside className="border-2 h-[25px] w-[25px] rounded-full ">😊</aside>
              <div>
                <p className="">Daniel Clifford</p>
                <p className="text-gray-300">Verified Graduate</p>
              </div>
            </article>
            <p className="px-6 py-4 text-2xl">
              I received a job offer mid-course, and the subjects I learned were current, if not more so, in the company I joined.
            </p>
            <p className="px-6 py-2 text-gray-300">
              "I was an EMT for many years before I joined the bootcamp. I've been looking to make a transition and heard people had amazing experiences here. I signed up for the free intro course and found it incredibly fun! I’ve successfully switched careers and now work as a Software Engineer at a VR startup."
            </p>
          </div>

      
          <div className="row-span-1 col-span-1 border-2 rounded-2xl p-6">
            <article className="flex space-x-[20px] p-6">
              <aside className="border-2 h-[25px] w-[25px] rounded-full">😉</aside>
              <div>
                <p className="text-black">Jeanette Harmon</p>
                <p className="text-gray-500">Verified Graduate</p>
              </div>
            </article>
            <p className="px-6 py-4 text-2xl">An overall wonderful and rewarding experience</p>
            <p className="px-6 py-2 text-gray-500">
              "Thank you for the wonderful experience! I now have a job I really enjoy and make a good living doing something I love."
            </p>
          </div>

        
          <div className="row-span-1 col-span-2 border-2 rounded-2xl p-6 bg-slate-800">
            <article className="flex space-x-[20px] p-6">
              <aside className="border-2 h-[25px] w-[25px] rounded-full">😌</aside>
              <div>
                <p className="text-white">Patrick Abrams</p>
                <p className="text-gray-400">Verified Graduate</p>
              </div>
            </article>
            <p className="px-6 py-4 text-2xl text-white">
              Awesome teaching support from TAs who did the bootcamp themselves.
            </p>
            <p className="px-6 py-2 text-gray-400">
              "I started as a total newbie with virtually no coding skills. The free intro course was fun, and I enrolled soon after. I now work as a full-time developer."
            </p>
          </div>

          
          <div className="row-span-1 col-span-1 border-2 rounded-2xl p-6 bg-slate-500">
            <article className="flex space-x-[20px] p-6">
              <aside className="border-2 h-[25px] w-[25px] rounded-full">😂</aside>
              <div>
                <p className="text-white">Jonathan Walters</p>
                <p className="text-gray-300">Verified Graduate</p>
              </div>
            </article>
            <p className="px-6 py-4 text-2xl text-white">
              The team was very supportive and kept me motivated
            </p>
            <p className="px-6 py-2 text-gray-300">
              "I started as a total newbie with virtually no coding skills. I now work as a mobile engineer at a big company. Best investment I made in myself."
            </p>
          </div>

          
          <div className="row-span-2 col-span border-2 rounded-2xl p-4">
            <article className="flex space-x-[20px] p-6">
              <aside className="border-2 h-[25px] w-[25px] rounded-full">😁</aside>
              <div>
                <p className="text-black">Kira Whittle</p>
                <p className="text-gray-500">Verified Graduate</p>
              </div>
            </article>
            <p className="px-6 py-4 text-2xl">
              Such a life-changing experience. Highly recommended!
            </p>
            <p className="px-6 py-2 text-gray-500">
              "The staff seemed genuinely concerned about my progress. I now have a job I enjoy and a great living. The program gave me the confidence and skills to go out into the world as a capable junior developer. Highly recommend!"
            </p>
          </div>
        </main>
      </section>
    </div>
  );
}

export default Testimonial