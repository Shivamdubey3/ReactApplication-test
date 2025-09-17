import React, {useState } from 'react'
import { useEffect } from 'react';

const UseEffectGithubUsers = () => {
    useEffect(() => { loadUserData();})
    var[results,setResults]=useState([]);
    var loadUserData = async () => {
        var response = await fetch('https://api.github.com/users');
        var data = await response.json();
        setResults(data);
    }
  return (
    <div>
      <table border='1' cellPadding={10} cellSpacing={0} align='center'>
        <thead>
            <tr>
                <th>User ID</th>
                <th>User Name</th>
                <th>User Image</th>
                <th>User Profile</th>
            </tr>
        </thead>
        <tbody>
            {results.map((user) => {
                var {id, login, avatar_url, html_url} = user;
                return (
                    <tr>
                        <td>{id}</td>
                        <td>{login}</td>
                        <td>
                            <img src={avatar_url} alt={login} width="70" height="70" />
                        </td>
                        <td>
                            <a href={html_url} target="_blank" rel="noopener noreferrer">
                                View Profile
                            </a>
                        </td>
                    </tr>
                );
            })}
        </tbody>
      </table>
    </div>
  )
}

export default UseEffectGithubUsers
