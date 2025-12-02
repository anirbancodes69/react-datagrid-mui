📊 Dynamic DataGrid Demo (React + Vite + TypeScript + MUI)
A fully dynamic, auto-configuring DataGrid built with MUI, powered by random REST APIs, with the ability to:
✔ Generate dynamic columns
✔ Support ANY JSON API structure
✔ Cycle through multiple APIs on each page reload
✔ Auto-generate avatar images per row
✔ Paginate large datasets
✔ Print current page or all data
✔ Render nested objects safely
✔ Full TypeScript support
✔ Built on Vite for ultra-fast dev builds

------------------------------------------

🚀 Features
🔄 1. Dynamic API Switching
On each browser reload, the grid automatically switches between 3 public APIs:
/users
/posts
/todos
This makes testing extremely easy.

🧠 2. Dynamic Column Generation
Columns are generated directly from the response keys:
No need to define columns manually
Works with any API structure
Nested objects are stringified safely

🖼 3. Auto-Generated Avatar Images
Since the placeholder APIs don’t provide images, avatars are generated using:
https://robohash.org/{id}.png
Each row gets a unique, consistent image.

🖨 4. Print Support
Two print modes:
Mode	Description
Print Current Page	Prints only the currently visible rows
Print All Data	Prints the entire dataset as a clean HTML table
Images are fully supported in both print modes.

📄 5. Pagination & UX Features
Client-side pagination (5 / 10 / 20)
Checkbox selection
Clean MUI styling
Responsive layout
Fast rendering even with many columns

------------------------------------------

🛠 Tech Stack
⚛️ React 18
🟦 TypeScript
⚡ Vite
🎨 Material UI (MUI)
📦 Axios
🖼 RoboHash (auto-generated images)

------------------------------------------

📥 Installation
git clone <your-repo-url>
cd <your-project-folder>
npm install
npm run dev
Your app will run at:
http://localhost:5173

------------------------------------------

📁 Project Structure
src/
 ├── components/
 │    └── DataGrid.tsx      # Dynamic grid logic
 ├── App.tsx
 ├── main.tsx
 └── index.css

------------------------------------------

📌 How It Works
1️⃣ API Rotator
Each reload picks the next API in sequence using localStorage.

2️⃣ Row Builder
Ensures every row has an id
Adds a generated avatar field
Converts nested objects to strings

3️⃣ Dynamic Columns
For every key in a row:
If the key is avatar → render <img>
Else → normal text column

4️⃣ Printing
Opens a clean popup window using:
window.open("", "", "height=700,width=900")
Renders table styles + rows + images → then prints.

🖨 Print Examples
✔ Print All
Exports a full table like this:
Avatar	ID	Name	Email	...
🖼	1	Leanne	Sincere@…	...
✔ Print Current Page
Shows only the visible 5/10/20 rows.

------------------------------------------

🧪 Adding More APIs
Open:
src/components/DataGrid.tsx
Modify:
const API_CONFIGS = [
  { label: "Users", url: "https://.../users" },
  { label: "Posts", url: "https://.../posts" },
  { label: "Todos", url: "https://.../todos" },
];
Add as many as you want ✔

------------------------------------------

📌 Future Enhancements (optional)
You can extend the grid with:
Column filtering
Sorting
CSV / Excel export
Dark mode
Manual API selector
Row-click modals with details
Editable rows
If you want me to generate code for any of these, just ask ❤️
📜 License
MIT — free to use & modify.