import axios from "axios"
import React, { useState } from "react"

import "./globals.css"

function Popup() {
  const [email, setEmail] = useState("")
  const [arr, setArr] = useState([])

  const handleValidation = async () => {
    const emails = email
      .split("\n")
      .map((e) => e.trim())
      .filter((e) => e.length > 0)

    try {
      const response = await axios.post("http://localhost:3000/validate-bulk", {
        emails
      })

      setArr(response.data.results)
    } catch (e) {
      console.log("Validation error", e)
    }
  }

  return (
    <section className="container">
      <h1 className="title">Email Validator</h1>

      <div className="input-section">
        <textarea
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter emails here (one per line)..."
          className="email-box"></textarea>

        <button onClick={handleValidation} className="validate-btn">
          Check
        </button>
      </div>

      {arr.length > 0 && (
        <div className="results">
          <table className="results-table">
            <thead>
              <tr>
                <th>Email</th>
                <th>Status</th>
                <th>Message</th>
              </tr>
            </thead>

            <tbody>
              {arr.map((e, index) => (
                <tr key={index}>
                  <td>{e.email}</td>
                  <td>
                    {e.valid ? (
                      <span className="success">Valid</span>
                    ) : (
                      <span className="error">Invalid</span>
                    )}
                  </td>
                  <td>{e.message}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}

export default Popup
