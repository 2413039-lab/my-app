export default function learnpage() {
  return(
    <section classname="h-screen p-3 bg-gray-200 text-black flex justify-center items-center">
      <div classname="bg-white h-150 w-110 rounded-3xl ">
        <div classname="p-8 flex justify-between">
          <p classname="font-bold text-4xl">client details</p>
          <img src="/x.svg" alt="design"/>
          </div>
          
          <div classname="flex gap-3 p-6">
          <img src="/1.png" classname="rounded-full h-16 w-16 "/>
          <div classname="flex flex=col gap-1 justify-center">
            <p classname="font-blod text-2xl">Samuel Georgiou</p>
            <div classname="flex gap-1 bg-green-200 w-25 h-8 rounded-full">
              <img src="/medal.svg" classname="rounded-full h-8 w-8 "/>
              <p classname="flex justify-center items-center"Verified</p>
            </div>
          </div>
          </div>
        <div classname="flex justify-center">
          <div classname="bg-red-100 p-4 w-98 h-30 rounded-3xl flex flex -col justify-between">
            <div classname="flex flex-col">
              <p classname=font-blod">project</p>
              </div>
              <div classname="flex justify-between">

                <div classname="flex flex-col">
                <div classname="flex gap-2">
                  <img src="hourglass.svg" alt="design"/>
                  <p>ongoing</p>
                </div>
                <div>
                  <p>2 ($5.0K)</p>
                </div>
                </div>

            
            </div>
          </div>
              
              </div>
              <div classname="flex flex-col" gap-y-9">
              <div classname="flex p-8 justify-between">
                <p>location</p>
                <p>Australia, New York</p>
            </div>    
            <div classname="flex p-8 justify-between">
              <p>with Us</p>
              <p>4 jul 2024</p>
            </div>
            </div>


            <div classname="flex gap-2 justify-center">
            <div>
              <img src="/dots-vertical.svg" classname="rounded-full bg-gray-300 w-12 h-12"/>
            </div>
            <div classname="flex bg-red-600 w-80 h-12 rounded-2xl items-center justify-center">
              <img src="/mail.svg"/>
              < classname="flex justify-center items-center">massage</p>
              </div> 
            </div>
      </div>
    </section>
  )
}
