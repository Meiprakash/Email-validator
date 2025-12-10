// import dns from "dns/promises";
// import disposableDomains from "disposable-email-domains/index.json" with { type: "json" };


// export function getdomain(email) {
//   return email.split("@")[1];
// }

// export async function CheckMX(domain) {
//   try {
//     const MXrecords = await dns.resolveMx(domain); //in this place if domain are match the matched domain saved as an array.
//     return MXrecords.length > 0; //see above line .that why we use .length method. so if length have more than 0 it is return true.
//   } catch (error) {
//     console.log("this email is fake");
//     return false;
//   }
// }

// //Disposable domains check
// export async function isDisposable(email) {
//     const domain = email.split("@")[1]
//     return disposableDomains.includes(domain)
    
// }

// const EmailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
// export default async function emailValidation(email) {
//     if (!EmailRegex.test(email)) {
//         console.log("Invalid email format");
        
//       return {valid:false , message :"Invalid email format"}
//     }
//     if (await isDisposable(email)) {
//      console.log("Disposable mails is not allowed");

//         return {valid:false , message:"Disposable mails is not allowed"}
//     }
//     const domain = getdomain(email)
//     const MX =await CheckMX(domain)

//     if (!MX) {
//        console.log("Domain has no MX records");
//         return {valid:false , message:"Domain has no MX records"}
//     }

//     return { valid: true, message: "Valid Email" }
// }
import dns from "dns/promises"
import disposableDomains from "disposable-email-domains/index.json" with { type: "json" }
import { SMTPClient } from "smtp-client"

export function getdomain(email) {
  return email.split("@")[1]
}

export async function CheckMX(domain) {
  try {
    const MXrecords = await dns.resolveMx(domain)
    return MXrecords.length > 0
  } catch (error) {
    console.log("this email is fake")
    return false
  }
}

export function isDisposable(email) {
  const domain = email.split("@")[1]
  return disposableDomains.includes(domain)
}

const EmailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/

// ------------------------------------
// SMTP Mailbox Check
// ------------------------------------
async function smtpCheck(email) {
  const domain = getdomain(email)

  let mxRecords
  try {
    mxRecords = await dns.resolveMx(domain)
  } catch (e) {
    return { exists: false, acceptAll: false }
  }

  if (!mxRecords.length) {
    return { exists: false, acceptAll: false }
  }

  const mxHost = mxRecords.sort((a, b) => a.priority - b.priority)[0].exchange

  const client = new SMTPClient({
    host: mxHost,
    port: 25,
    timeout: 3000
  })

  try {
    await client.connect()
    await client.greet({ hostname: "localhost" })
    await client.mail({ from: "validator@example.com" })

    try {
      await client.rcpt({ to: email })
      await client.quit()
      return { exists: true, acceptAll: false }
    } catch (err) {
      const msg = err.toString()

      if (msg.includes("accept") || msg.includes("all")) {
        return { exists: false, acceptAll: true }
      }

      if (msg.includes("550") || msg.includes("No such user") || msg.includes("user unknown")) {
        return { exists: false, acceptAll: false }
      }

      return { exists: false, acceptAll: true }
    }

  } catch (err) {
    return { exists: false, acceptAll: true }
  }
}

// ------------------------------------
// FINAL EMAIL VALIDATION FUNCTION
// ------------------------------------
export default async function emailValidation(email) {
  if (!EmailRegex.test(email)) {
    return { valid: false, message: "Invalid email format" }
  }

  if (isDisposable(email)) {
    return { valid: false, message: "Disposable mails is not allowed" }
  }

  const domain = getdomain(email)
  const MX = await CheckMX(domain)

  if (!MX) {
    return { valid: false, message: "Domain has no MX records" }
  }

  // Run SMTP check
  const smtp = await smtpCheck(email)

  if (smtp.exists) {
    return { valid: true, message: "Email exists and is active" }
  }

  if (smtp.acceptAll) {
    return { valid: true, message: "Catch-all domain (email may or may not exist)" }
  }

  return { valid: false, message: "Email does not exist" }
}
