import dns from "dns/promises";
import disposableDomains from "disposable-email-domains/index.json" with { type: "json" };


export function getdomain(email) {
  return email.split("@")[1];
}

export async function CheckMX(domain) {
  try {
    const MXrecords = await dns.resolveMx(domain); //in this place if domain are match the matched domain saved as an array.
    return MXrecords.length > 0; //see above line .that why we use .length method. so if length have more than 0 it is return true.
  } catch (error) {
    console.log("this email is fake");
    return false;
  }
}

//Disposable domains check
export async function isDisposable(email) {
    const domain = email.split("@")[1]
    return disposableDomains.includes(domain)
    
}

const EmailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
export default async function emailValidation(email) {
    if (!EmailRegex.test(email)) {
        console.log("Invalid email format");
        
      return {valid:false , message :"Invalid email format"}
    }
    if (await isDisposable(email)) {
     console.log("Disposable mails is not allowed");

        return {valid:false , message:"Disposable mails is not allowed"}
    }
    const domain = getdomain(email)
    const MX =await CheckMX(domain)

    if (!MX) {
       console.log("Domain has no MX records");
        return {valid:false , message:"Domain has no MX records"}
    }

    return { valid: true, message: "Valid Email" }
}
