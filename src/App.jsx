import { useState } from 'react';

function App() {
  const [username, setUsername] = useState('');
  const [userData, setUserData] = useState(null);
  const [error, setError] = useState(null); // Error handle panna extra state

  const fetchUser = async () => {
    setError(null); // Paya error-ah clear panna
    try {
      const response = await fetch(`https://api.github.com/users/${username}`);
      if (!response.ok) {
        throw new Error('User not found'); // User illana error kaatunm
      }
      const data = await response.json();
      setUserData(data);
    } catch (err) {
      setUserData(null);
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-10">
      <h1 className="text-4xl font-bold mb-8 text-gray-800">GitHub Finder</h1>
      
      <div className="flex gap-2 mb-10">
        <input 
          className="border border-gray-300 p-3 rounded-lg w-64 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Enter GitHub Username..."
          value={username}
          onChange={(e) => setUsername(e.target.value)} // Fix panna line ithu thaan!
        />
        <button 
          onClick={fetchUser} 
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold p-3 px-6 rounded-lg transition-all shadow-md"
        >
          Search
        </button>
      </div>

      {error && <p className="text-red-500 font-medium">{error}</p>}

      {userData && (
        <div className="bg-white p-8 rounded-2xl shadow-xl flex flex-col items-center max-w-sm w-full border border-gray-200">
          <img 
            src={userData.avatar_url} 
            alt="Profile" 
            className="w-32 h-32 rounded-full border-4 border-blue-500 p-1 mb-4 shadow-sm" 
          />
          <h2 className="text-2xl font-bold text-gray-800">{userData.name || userData.login}</h2>
          <p className="text-gray-500 text-center mt-2 italic">{userData.bio || "No bio available"}</p>
          
          <div className="flex gap-6 mt-6 w-full justify-around border-t pt-6">
            <div className="text-center">
              <p className="text-xl font-bold text-blue-600">{userData.followers}</p>
              <p className="text-gray-500 text-sm">Followers</p>
            </div>
            <div className="text-center">
              <p className="text-xl font-bold text-blue-600">{userData.public_repos}</p>
              <p className="text-gray-500 text-sm">Repos</p>
            </div>
          </div>
          
          <a 
            href={userData.html_url} 
            target="_blank" 
            rel="noreferrer"
            className="mt-6 text-blue-500 font-medium hover:underline"
          >
            View Profile on GitHub →
          </a>
        </div>
      )}
    </div>
  );
}

export default App;