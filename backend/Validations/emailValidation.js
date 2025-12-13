// import dns from "dns/promises"
// import disposableDomains from "disposable-email-domains/index.json" with { type: "json" }
// import { SMTPClient } from "smtp-client"

// export function getdomain(email) {
//   return email.split("@")[1]
// }

// export async function CheckMX(domain) {
//   try {
//     const MXrecords = await dns.resolveMx(domain)
//     return MXrecords.length > 0
//   } catch (error) {
//     console.log("this email is fake")
//     return false
//   }
// }

// export function isDisposable(email) {
//   const domain = email.split("@")[1]
//   return disposableDomains.includes(domain)
// }

// const EmailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/

// // ------------------------------------
// // SMTP Mailbox Check
// // ------------------------------------
// async function smtpCheck(email) {
//   const domain = getdomain(email)

//   let mxRecords
//   try {
//     mxRecords = await dns.resolveMx(domain)
//   } catch (e) {
//     return { exists: false, acceptAll: false }
//   }

//   if (!mxRecords.length) {
//     return { exists: false, acceptAll: false }
//   }

//   const mxHost = mxRecords.sort((a, b) => a.priority - b.priority)[0].exchange

//   const client = new SMTPClient({
//     host: mxHost,
//     port: 25,
//     timeout: 3000
//   })

//   try {
//     await client.connect()
//     await client.greet({ hostname: "localhost" })
//     await client.mail({ from: "validator@example.com" })

//     try {
//       await client.rcpt({ to: email })
//       await client.quit()
//       return { exists: true, acceptAll: false }
//     } catch (err) {
//       const msg = err.toString()

//       if (msg.includes("accept") || msg.includes("all")) {
//         return { exists: false, acceptAll: true }
//       }

//       if (msg.includes("550") || msg.includes("No such user") || msg.includes("user unknown")) {
//         return { exists: false, acceptAll: false }
//       }

//       return { exists: false, acceptAll: true }
//     }

//   } catch (err) {
//     return { exists: false, acceptAll: true }
//   }
// }

// // ------------------------------------
// // FINAL EMAIL VALIDATION FUNCTION
// // ------------------------------------
// export default async function emailValidation(email) {
//   if (!EmailRegex.test(email)) {
//     return { valid: false, message: "Invalid email format" }
//   }

//   if (isDisposable(email)) {
//     return { valid: false, message: "Disposable mails is not allowed" }
//   }

//   const domain = getdomain(email)
//   const MX = await CheckMX(domain)

//   if (!MX) {
//     return { valid: false, message: "Domain has no MX records" }
//   }

//   // Run SMTP check
//   const smtp = await smtpCheck(email)

//   if (smtp.exists) {
//     return { valid: true, message: "Email exists and is active" }
//   }

//   if (smtp.acceptAll) {
//     return { valid: true, message: "Catch-all domain (email may or may not exist)" }
//   }

//   return { valid: false, message: "Email does not exist" }
// }




//==================================================================
//The above code are old code which are used separate methods like smtp MX like. but now we use "Reacher.email" it is performed via API.
//===================================================================


import axios from "axios";
import "dotenv/config";

const REACHER_API = process.env.REACHER_API || "https://localhost:8080"
export default async function emailValidation(email){
  try {
    const response = await axios.post(`${REACHER_API}/v1/check_email`, {
      to_email : email,
    });

    const data = response.data

    return {
      email,
      valid: data.is_reachable === "safe",
      message: data.is_reachable,
      reason: data.reason || null,
      smtp: data.smtp || null,
      details:data
    }
  } catch (error) {
    console.log("Error while fetching the reach email", error.message);
    return {
      email,
      valid: false,
      message: "Reacher API error",
      error:error.message,
    }
    
  }
 }