import React, { useEffect, useState } from "react";
const UseEffectExample = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetUsers = async () => {
    try {
      const reponse = await fetch("https://api.github.com/users");
      const result = await reponse.json();
      setUsers(result);
      setLoading(false);
    } catch (error) {
      setLoading(false);
    }
  };

  useEffect(() => {
    setTimeout(() => fetUsers(), 1000);
  });

  return (
    <div>
      <h1 className="text-center text-3xl text-white pt-10 mb-10 font-semibold">
        Github Users
      </h1>
      <div className="border-4 border-white rounded-2xl h-[80%] w-[80%] flex justify-center items-center mx-auto">
        {loading ? (
          <>
          <h1 className="text-3xl text-white text-center p-5">Loading.....</h1>
          <div className="h-15 w-15 relative rounded-full bg-gradient-to-r border-2 border-white from-indigo-500 from-10% via-sky-500 via-30% to-emerald-500 to-90% animate-spin">
            <div className="h-10 w-10 ml-2.5 mt-2.5 border-2 border-white bg-gray-800 rounded-full"></div>
          </div>
          </>
        ) : (
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 m-5 gap-x-10 gap-y-5">
            {users.map((user) => {
              const { id, html_url, login, avatar_url } = user;
              return (
                <li
                  key={id}
                  className="h-60 w-60 border-4 rounded-2xl border-white flex justify-center items-center flex-col"
                >
                  <img
                    src={avatar_url}
                    alt={login}
                    className="h-30 w-30 border-4 border-white rounded-full"
                  />
                  <p className="text-white font-semibold p-2">{login}</p>
                  <a
                    href={html_url}
                    target="_blank"
                    className="bg-white font-semibold py-1 px-4 rounded-xl"
                  >
                    Profile
                  </a>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
};

export default UseEffectExample;
