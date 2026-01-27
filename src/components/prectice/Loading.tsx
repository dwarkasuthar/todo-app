type Props = {};
const texts = ["LOADING", "PLEASE WAIT", "JUST A MOMENT","FETCHING DATA","GETTING THINGS READY","HANG ON TIGHT","LOADING DATA"];

export default function Loader({}: Props) {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-white">
      <div className="flex flex-col items-center gap-6">
        <div className="relative h-1 w-56 overflow-hidden rounded-full bg-gray-200">
          <div className="absolute left-0 top-0 h-full w-1/3 animate-[slide_1.2s_ease-in-out_infinite] bg-indigo-600"></div>
        </div>

        {/* <p className="text-xs tracking-widest text-gray-500">
          GETTING THINGS READY
        </p> */}
        <p className="text-xs tracking-widest text-gray-500">
          {texts[Math.floor(Math.random() * texts.length)]}
        </p>
      </div>

      <style>
        {`
          @keyframes slide {
            0% { transform: translateX(-100%); }
            100% { transform: translateX(300%); }
          }
        `}
      </style>
    </div>
  );
}
