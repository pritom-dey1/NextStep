export default function ExtractCVResultModal({ result, onClose }) {
  return (
    <div className="fixed inset-0 flex justify-center items-center bg-black/60 p-5 z-50">
      <div className="bg-white p-6 rounded-xl w-full max-w-2xl shadow-lg relative overflow-y-auto max-h-[90vh]">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 font-bold hover:text-gray-800"
        >
          X
        </button>
        <h2 className="text-xl font-bold mb-4 text-center">CV Analysis Result</h2>
        <pre className="whitespace-pre-wrap text-sm">{result}</pre>
      </div>
    </div>
  );
}
