// const fs = require('fs');

// function readFileInChunks(path) {
//   const stream = fs.createReadStream(path, { encoding: 'utf8' });

//   stream.on('data', (chunk) => {
//     console.log('CHUNK:', chunk);
//   });

//   stream.on('end', () => {
//     console.log('Finished Reading');
//   });

//   stream.on('error', (err) => {
//     console.error('Error:', err);
//   });
// }

// readFileInChunks('./big.txt');
//! ///////////////////////////////////////////////////////////////

// const fs = require('fs');

// function copyFileUsingPipe(src, dest) {
//   const readStream = fs.createReadStream(src);
//   const writeStream = fs.createWriteStream(dest);

//   readStream.pipe(writeStream);

//   writeStream.on('finish', () => {
//     console.log('File copied using streams');
//   });

//   readStream.on('error', console.error);
//   writeStream.on('error', console.error);
// }

// copyFileUsingPipe('./source.txt', './dest.txt');

//! ///////////////////////////////////////////////////////////////
// const fs = require('fs');
// const zlib = require('zlib');

// function compressFileManual(src, dest) {
//   const readStream = fs.createReadStream(src);
//   const gzip = zlib.createGzip();
//   const writeStream = fs.createWriteStream(dest);

//   readStream
//     .pipe(gzip)
//     .pipe(writeStream)
//     .on('finish', () => {
//       console.log('File compressed successfully');
//     })
//     .on('error', console.error);
// }

// compressFileManual('./data.txt', './data.txt.gz');

//! ///////////////////////////////////////////////////////////////
// const express = require("express");
// const fs = require("fs");

// const app = express();
// app.use(express.json());

// app.post("/user", (req, res) => {
//   const { name, username, age, email } = req.body;

//   fs.readFile("./users.json", "utf8", (err, data) => {
//     if (err) return res.status(500).json({ msg: "Error reading file" });

//     const users = JSON.parse(data);

//     // check email
//     const exists = users.find(u => u.email === email);
//     if (exists) return res.status(400).json({ msg: "Email already exists" });

//     // add new user
//     const newUser = { name, username, age, email };
//     users.push(newUser);

//     fs.writeFile("./users.json", JSON.stringify(users, null, 2), (err) => {
//       if (err) return res.status(500).json({ msg: "Error writing file" });

//       res.json({
//         msg: "User added successfully",
//         inputMessage: `Welcome ${name} (${username})! Age: ${age}, Email: ${email}`,
//         user: newUser
//       });
//     });
//   });
// });

// app.listen(3000, () => console.log("Server running on port 3000"));

//! ///////////////////////////////////////////////////////////////
// const express = require("express");
// const fs = require("fs");

// const app = express();
// app.use(express.json());

// app.patch("/user/:id", (req, res) => {
//   const userId = req.params.id;
//   const { name, age, email } = req.body;

//   fs.readFile("./users.json", "utf8", (err, data) => {
//     if (err) return res.status(500).json({ msg: "Error reading file" });

//     let users = JSON.parse(data);

//     // ابحث عن المستخدم
//     const user = users.find(u => u.id == userId);
//     if (!user) return res.status(404).json({ msg: "User not found" });

//     // تحديث الحقول لو موجودة
//     if (name) user.name = name;
//     if (age) user.age = age;
//     if (email) user.email = email;

//     fs.writeFile("./users.json", JSON.stringify(users, null, 2), (err) => {
//       if (err) return res.status(500).json({ msg: "Error writing file" });

//       res.json({
//         msg: "User updated successfully",
//         updatedUser: user
//       });
//     });
//   });
// });

// app.listen(3000, () => console.log("Server running on port 3000"));

//! ///////////////////////////////////////////////////////////////
// const express = require("express");
// const fs = require("fs");

// const app = express();
// app.use(express.json());

// app.delete("/user/:id", (req, res) => {
//   const userId = req.params.id;

//   fs.readFile("./users.json", "utf8", (err, data) => {
//     if (err) return res.status(500).json({ msg: "Error reading file" });

//     let users = JSON.parse(data);

//     // هل المستخدم موجود؟
//     const userExists = users.some(u => u.id == userId);
//     if (!userExists) return res.status(404).json({ msg: "User not found" });

//     // احذف المستخدم
//     const updatedUsers = users.filter(u => u.id != userId);

//     fs.writeFile("./users.json", JSON.stringify(updatedUsers, null, 2), (err) => {
//       if (err) return res.status(500).json({ msg: "Error writing file" });

//       res.json({
//         msg: "User deleted successfully",
//         deletedUserId: userId
//       });
//     });
//   });
// });

// app.listen(3000, () => console.log("Server running on port 3000"));

//! ///////////////////////////////////////////////////////////////

// const http = require("http");
// const fs = require("fs");

// const server = http.createServer((req, res) => {
//   if (req.url === "/user" && req.method === "GET") {
//     fs.readFile("./users.json", "utf8", (err, data) => {
//       if (err) {
//         res.writeHead(500, { "Content-Type": "application/json" });
//         return res.end(JSON.stringify({ msg: "Error reading file" }));
//       }

//       const users = JSON.parse(data);

//       res.writeHead(200, { "Content-Type": "application/json" });
//       res.end(JSON.stringify({
//         msg: "All users retrieved successfully",
//         count: users.length,
//         users
//       }));
//     });
//   }
//   else {
//     res.writeHead(404, { "Content-Type": "application/json" });
//     res.end(JSON.stringify({ msg: "Not found" }));
//   }
// });

// server.listen(3000, () => console.log("Server running on port 3000"));

//! ///////////////////////////////////////////////////////////////
// const http = require("http");
// const fs = require("fs");

// const server = http.createServer((req, res) => {
//   // مثال: /user/3
//   const parts = req.url.split("/"); // ["", "user", "3"]

//   // لو هو GET /user/:id
//   if (req.method === "GET" && parts[1] === "user" && parts[2]) {
//     const userId = parts[2];

//     fs.readFile("./users.json", "utf8", (err, data) => {
//       if (err) {
//         res.writeHead(500, { "Content-Type": "application/json" });
//         return res.end(JSON.stringify({ msg: "Error reading file" }));
//       }

//       const users = JSON.parse(data);
//       const user = users.find(u => String(u.id) === userId);

//       if (!user) {
//         res.writeHead(404, { "Content-Type": "application/json" });
//         return res.end(JSON.stringify({ msg: "User not found" }));
//       }

//       res.writeHead(200, { "Content-Type": "application/json" });
//       res.end(JSON.stringify({
//         msg: "User retrieved successfully",
//         user
//       }));
//     });

//     return;
//   }

//   // Not found
//   res.writeHead(404, { "Content-Type": "application/json" });
//   res.end(JSON.stringify({ msg: "Not found" }));
// });

// server.listen(3000, () => console.log("Server running on port 3000"));
//! ///////////////////////////////////////////////////////////////


















//! ///////////////////////////////////////////////////////////////
//! ///////////////////////////////////////////////////////////////
//! ///////////////////////////////////////////////////////////////
//! ///////////////////////////////////////////////////////////////
//! ///////////////////////////////////////////////////////////////
//! ///////////////////////////////////////////////////////////////
//! ///////////////////////////////////////////////////////////////

// 1) Node.js Event Loop:
// ده زي “الحلقه اللي بتلف” على كل الحاجات اللي مستنيه تتعمل، وبس الاستاك فاضي، بتشوف أي callback جاهز وتنفذه. يعني الكود اللي عايز يشتغل بعد شوية، الحلقة دي هي اللي تشغله.

// 2) Libuv:
// دي مكتبة جوة Node.js شغالة في الخلفية، مسؤولة عن تشغيل أي حاجة كبيرة أو تأخيرها، زي الملفات أو الشبكة، وتدير حلقة الأحداث والـ thread pool.

// 3) Handling Asynchronous Operations:
// لما تبعت حاجة async، Node.js ما يقفش، هو يبعته لـ libuv أو النظام، بعدين يرجع يكمّل كود تاني. ولما الحاجة دي تخلص، الـ callback بتاعها يتحط في الطابور، والحلقة تشغله.

// 4) Call Stack vs Event Queue vs Event Loop:

// Call Stack: المكان اللي الكود العادي بيتنفذ فيه.

// Event Queue: الطابور اللي فيه كل الـ callbacks المستنيه تتنفذ.

// Event Loop: الراجل اللي واقف بين الاتنين، يشوف الاستاك فاضي؟ ياخد حاجة من الطابور ويشغله.

// 5) Thread Pool & Size:
// دي مجموعة عمال (threads) جوة Node.js شغالين على الحاجات الثقيلة زي الملفات والتشفير. افتراضياً ٤ عمال. تقدر تزودهم كده:

// process.env.UV_THREADPOOL_SIZE = 8;


// 6) Blocking vs Non-Blocking:

// Blocking: الكود يوقف الدنيا لحد ما يخلص.

// Non-Blocking: الكود يمشي، واللي محتاج وقت يخلص بعدين ينادي الـ callback، وانت كمل شغلك من غير ما توقف.

//! ///////////////////////////////////////////////////////////////
//! ///////////////////////////////////////////////////////////////
//! ///////////////////////////////////////////////////////////////
//! ///////////////////////////////////////////////////////////////
//! ///////////////////////////////////////////////////////////////
//! ///////////////////////////////////////////////////////////////
//! ///////////////////////////////////////////////////////////////










//! ///////////////////////////////////////////////////////////////
//! ///////////////////////////////////////////////////////////////

function majorityElement(nums) {
  const count = {}; // هنسجل كل رقم اتكرر كام مرة
  const n = nums.length;

  for (let num of nums) {
    count[num] = (count[num] || 0) + 1; // لو الرقم موجود زد 1، لو لا خلي 1
    if (count[num] > n / 2) { // لو الرقم وصل أكتر من نص الطول
      return num; // رجعه فوراً
    }
  }
}

console.log(majorityElement([3, 3, 4])); // 3
console.log(majorityElement([2,2,1,1,1,2,2])); // 2
//! ///////////////////////////////////////////////////////////////