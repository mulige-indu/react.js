import { IoMdColorPalette } from "react-icons/io";
import Routing from "./Routing/Routing";
const App = () => {
  return (
    <>
      <main className="w-[130px] h-12 flex top-1/3 right-0 z-50 shadow-md rounded-l-[2px] bg-white items-center font-medium justify-around fixed p-2">
        <IoMdColorPalette className=" w-7 h-5" />
        <h1 className="text-[16px]">Customize</h1>
      </main>
      <Routing/>
    </>
  );
};

export default App;
