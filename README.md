<h1 align="center">🎓 Intern Portal Backend</h1>
<p align="center"><i>A clean Node.js + Express API connected to MongoDB Atlas, built for backend practice and cloud experience.</i></p>

<hr>

<h2>🚀 Tech Stack</h2>

<blockquote>
  <ul>
    <li><b>Backend Framework:</b> Node.js + Express</li>
    <li><b>Database:</b> MongoDB Atlas (Cloud)</li>
    <li><b>Security:</b> dotenv for secrets</li>
    <li><b>Platform:</b> Localhost (Planned: Render/Railway)</li>
  </ul>
</blockquote>

---

<h2>📁 Project Structure</h2>

<pre>
intern-portal/
├── backend/
│   ├── index.js          # Express server logic
│   ├── .env              # Environment variables (not committed)
│   └── package.json      # Scripts and dependencies
├── .gitignore
└── README.md
</pre>

---

<h2>🛠️ Setup Guide: Run This Project Locally</h2>

<blockquote>

<h3>1️⃣ Clone the Repository</h3>

<pre><code>git clone https://github.com/your-username/intern-portal-backend.git
cd intern-portal-backend</code></pre>

<h3>2️⃣ Install Dependencies</h3>

<pre><code>npm install</code></pre>

<h3>3️⃣ Create MongoDB Atlas Account (Free Tier)</h3>

Visit: <a href="https://www.mongodb.com/cloud/atlas/register" target="_blank">https://www.mongodb.com/cloud/atlas/register</a>

<ol>
  <li>Create a <b>Free Cluster</b> (Shared Tier)</li>
  <li>Under <b>Database Access</b>, create a new user:</li>
  <pre><code>Username: admin
Password: your-password</code></pre>
  <li>Under <b>Network Access</b>, allow IP: <code>0.0.0.0/0</code></li>
  <li>Click <b>Connect > Connect your application</b></li>
  <li>Copy the MongoDB URI:</li>
  <pre><code>mongodb+srv://admin:your-password@cluster0.mongodb.net/?retryWrites=true&w=majority</code></pre>
</ol>

<h3>4️⃣ Create <code>.env</code> File in <code>backend/</code></h3>

<pre><code>PORT=5000
MONGO_URI=your-mongodb-connection-string</code></pre>

<p><b>✅ Already added to <code>.gitignore</code></b></p>

<h3>5️⃣ Start the Server</h3>

<pre><code>npm run dev</code></pre>

Your server runs at:

<pre><code>http://localhost:5000</code></pre>

</blockquote>

---

<h2>💡 What I Learned</h2>

<blockquote>
  <ul>
    <li>🔗 Connecting MongoDB Atlas with Express</li>
    <li>🔒 Using <code>dotenv</code> for managing secrets</li>
    <li>🧠 Debugging connection and Express issues</li>
    <li>📁 Structuring backend projects professionally</li>
    <li>🔄 Full dev lifecycle: clone → code → run → test</li>
  </ul>
</blockquote>

---

<h2>🔐 Security Best Practices</h2>

<blockquote>
  <ul>
    <li>✅ Used <code>.env</code> for storing secrets</li>
    <li>✅ <code>.gitignore</code> protects sensitive files</li>
    <li>✅ Used Free MongoDB Atlas tier (no billing)</li>
    <li>❌ No credentials hardcoded or exposed</li>
  </ul>
</blockquote>

---

<h2>📌 Future Plans</h2>

<blockquote>
  <ul>
    <li>🚀 Deploy backend to Render or Railway</li>
    <li>🔐 Add auth (JWT, Bcrypt)</li>
    <li>📦 Expand with CRUD APIs</li>
    <li>🌐 Connect to a React frontend</li>
  </ul>
</blockquote>

---

<h2>👨‍💻 Author</h2>

<blockquote>
  <p><b>Manjunath Dharappanavar</b><br>
  Aspiring Full Stack Developer | MongoDB Atlas Explorer</p>

  <ul>
    <li>📧 <a href="mailto:manjunathgd85@gmail.com">manjunathgd85@gmail.com</a></li>
    <li>🌐 <a href="https://github.com/ManjunathDharappanavar" target="_blank">GitHub</a></li>
    <li>🏆 <a href="https://www.freecodecamp.org/manjunath_dharappanavar" target="_blank">FreeCodeCamp Profile</a></li>
  </ul>
</blockquote>

---

<p align="center"><i>🛠️ Built with curiosity, caffeine, and cloud ☁️</i></p>
