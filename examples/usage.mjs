import https from "https";
import dotenv from "dotenv";

dotenv.config();

const postData = JSON.stringify({
  from: "SENDERID",
  to: "22901XXXXXXXX",
  text: "Hello world! Your code is : " + 12345,
});

const apiKey = process.env.FASTERMESSAGE_API_KEY;
if (!apiKey) throw new Error("FASTMESSAGE_API_KEY manquante (env)");

const init = {
  hostname: "api.fastermessage.com",
  path: "/v1/sms/send",
  method: "POST",
  headers: {
    "x-api-key": apiKey,
    "Content-Type": "application/json",
    "Content-Length": Buffer.byteLength(postData),
  },
};

const req = https.request(init, (resp) => {
  let result = "";
  resp.on("data", (chunk) => (result += chunk));
  resp.on("end", () => {
    console.log("Status:", resp.statusCode);
    console.log("Body:", result);
  });
});

req.on("error", (error) => console.error("Erreur:", error));

req.write(postData);
req.end();
