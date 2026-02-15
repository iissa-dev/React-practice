import { useRef, useState } from "react";
import "./App.css";
// name, html_url

async function getRepos(userName) {
  try {
    const res = await fetch(`https://api.github.com/users/${userName}/repos`);
    if (!res.ok) throw new Error("Failed to fetch");
    const json = await res.json();
    return json;
  } catch (error) {
    console.log(error);
    return null;
  }
}

function App() {
  const inputRef = useRef();
  const [repo, setRepo] = useState([]);

  const handleGetRepo = async () => {
    const repoName = inputRef.current.value;
    const repoList = await getRepos(repoName);
    setRepo([...repoList]);
  };

  return (
    <main>
      <div className="search">
        <input ref={inputRef} type="text" />
        <button onClick={handleGetRepo}>Get Repo</button>
      </div>
      <ul className="repo-list">
        {repo.map((value, index) => {
          return (
            <li key={index}>
              {value.name}
              <button
                onClick={() => window.open(value.html_url, "_blank")}
                className="visit"
              >
                visit
              </button>
            </li>
          );
        })}
      </ul>
    </main>
  );
}

export default App;
