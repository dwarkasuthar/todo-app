export const LoaderComponent=()=> {
  return (
    <>
    <div className="flex insert-0 fixed items-center justify-center bg-white">
        <div className="flex flex-col items-center gap-6">
            <div className="relative h-1 w-56 overflow-hidden rounded-full bg-gray-200">
                <div className="absolute left-0 top-0 h-full w-1/3 animate-[slide_1.2s_ease-in-out_infinite] bg-indigo-600"></div>
            </div>
            {/* <span className="text-lg font-medium text-gray-700">Loading...</span> */}
            </div>
        <style>
            {`
                @keyframes slide{
                    0%{
                        transform:translateX(-100%);}
                        100%{
                transform:translateX(300%);}
                }
                `}
        </style>
                </div>
    </>
  )
}
