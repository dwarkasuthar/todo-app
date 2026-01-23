
type Props = {}

 export default function Loader({}: Props) {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/80 z-50">
      <h1 className="text-4xl text-white animate-pulse font-bold">
        <img src="icons8-to-do-list.gif" alt="to do list" className="w-24 h-24 animate-bounce rounded-3xl"/>
      </h1>
    </div>
  );
}