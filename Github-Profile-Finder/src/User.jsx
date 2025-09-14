import React, { useState, useEffect } from 'react';
import './User.css';

function User ({userData}){
    const [errorRepos, setErrorRepos] = useState(null);
    const [repos, setRepos] = useState([]);
    const {avatar_url, created_at, followers, login, public_repos, repos_url} = userData;

    const userRepos = async () => {
        try {
            const response = await fetch(repos_url);
            if (!response.ok) {
                throw new Error('Failed to fetch user repositories');
            }
            const data = await response.json();
            setRepos(data);
            
        }
        catch (error) {
            setErrorRepos(error.message);
        }

    }

     useEffect(() => {userRepos()}, [repos_url]);


    return(
        <div className="github-profile">
            <div className='profile-head'>
                <img src={avatar_url} alt={`${login}'s avatar`} />
                <div className='profile-head-info'>
                    <h2>{login}</h2>
                    <p>Followers: {followers}</p>

                </div>
            </div>

            <p>Account Created: {new Date(created_at).toLocaleDateString('de-DE', {
                day: '2-digit',    
                month: '2-digit',  
                year: 'numeric'
            })}</p>
            <p>Public Repos: {public_repos}</p>
            <ul className='repos-list'>
                {repos.map((repo, index) => (
                    <li>
                        <div className='repo-item' style={{backgroundColor: '#dde3f7ff'}}>
                            <h3>{repo.name}</h3>
                            <p>{repo.description}</p>
                            <div className='repo-infos'>
                                {repo.created_at && <p>Created: {new Date(repo.created_at).toLocaleDateString('de-DE', {
                                    day: '2-digit',
                                    month: '2-digit',
                                    year: 'numeric'
                                })}</p>}
                                {repo.language && <p>Language: {repo.language}</p>}
                            </div>

                        </div>

                    </li>))}
            </ul>



        </div>
    )

}

export default User;