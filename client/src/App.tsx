import { Wallet } from "lucide-react";

function App() {
  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-6">
      <div className="bg-white rounded-2xl shadow-lg p-10 text-center max-w-lg">

        <Wallet className="w-14 h-14 text-emerald-600 mx-auto mb-5" />

        <h1 className="text-3xl font-bold text-slate-900">
          Smart Expense Intelligence
        </h1>

        <p className="text-slate-500 mt-4">
          AI-powered personal finance management system
        </p>

        <span className="inline-block mt-6 bg-emerald-100 text-emerald-700 px-5 py-3 rounded-lg font-medium">
          Frontend Setup Successful
        </span>

      </div>
    </div>
  );
}

export default App;