import { useState } from "react";
import axios from "axios";

function App() {
  const [email, setemail] = useState("");
  const [arr, setArr] = useState([]);

  const handleValidation = async () => {
    const emails = email
      .split("\n") // FIXED
      .map((e) => e.trim())
      .filter((e) => e.length > 0);

    try {
      const response = await axios.post("http://localhost:3000/validate-bulk", {
        emails,
      });

      setArr(response.data.results);
    } catch (e) {
      console.log("Validation error", e);
    }
  };

  return (
    <section className="max-w-4xl mx-auto p-6 ">
      {/* Title */}
      <h1 className="text-8xl font-bold text-center mb-6 bg-black text-blue-600">
        Email Validator
      </h1>

      {/* Input area */}
      <div className="flex flex-col gap-4">
        <textarea
          value={email}
          onChange={(e) => setemail(e.target.value)}
          placeholder="Enter emails here (one per line)..."
          className="
            w-full h-40 p-4 text-[20px] border border-gray-300 rounded-lg 
            outline-none focus:ring-2 focus:ring-blue-500
          "
        ></textarea>

        <button
          onClick={handleValidation}
          className="
            w-fit px-6 py-2 bg-blue-600 text-white text-lg rounded-lg 
            hover:bg-blue-700 transition
          "
          
        >
          Check
        </button>
      </div>

      {/* Results Table */}
      {arr.length > 0 && (
        <div className="mt-8 overflow-x-auto">
          <table className="w-full border-collapse bg-white shadow rounded-lg">
            <thead>
              <tr className="bg-gray-100 text-left">
                <th className="px-4 py-3 border-b">Email</th>
                <th className="px-4 py-3 border-b">Status</th>
                <th className="px-4 py-3 border-b">Message</th>
              </tr>
            </thead>

            <tbody>
              {arr.map((e, index) => (
                <tr
                  key={index}
                  className="border-b hover:bg-gray-50 transition"
                >
                  {/* Email */}
                  <td className="px-4 py-3 text-white">{e.email}</td>

                  {/* Status */}
                  <td className="px-4 py-3">
                    {e.valid ? (
                      <span className="px-3 py-1 bg-green-600 text-white rounded-full text-sm">
                        Valid
                      </span>
                    ) : (
                      <span className="px-3 py-1 bg-red-600 text-white rounded-full text-sm">
                        Invalid
                      </span>
                    )}
                  </td>

                  {/* Message */}
                  <td className="px-4 py-3 text-white">{e.message}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default App;
