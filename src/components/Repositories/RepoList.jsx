import { useState } from "react";
import axios from "axios";
import { useQuery } from "@tanstack/react-query";
import RepoCard from "./RepoCard";
import Navbar from "../Navbar";
import RepoFilters from "../Filters/RepoFilters";

//The trending API is offline, so this reads made-up sample data
const fetchRepos = async () => {
  const { data } = await axios.get("/sample-data/repositories.json");
  //A card needs these fields; without the check a wrong answer blanks the page
  const isComplete = (repo) =>
    repo?.username &&
    repo.repositoryName &&
    repo.url &&
    Number.isFinite(repo.totalStars) &&
    (repo.builtBy ?? []).every(Boolean);
  if (!Array.isArray(data) || !data.every(isComplete)) {
    throw new Error("The answer is not a complete list of repositories");
  }
  return data;
};

function Repo() {
  const { isLoading, data, isError, error } = useQuery({
    queryKey: ["repos"],
    queryFn: fetchRepos,
  });
  const [language, setLanguage] = useState("");
  const repos = data ?? [];
  const languages = [...new Set(repos.map((repo) => repo.language))]
    .filter(Boolean)
    .sort();
  //Render list of trending repos
  return (
    <>
      <nav className="flex flex-col md:flex-row sm:flex-row justify-between items-center p-4 mt-10 bg-gh-gray-900 rounded-t-lg border border-gh-border">
        <Navbar />
        <RepoFilters languages={languages} onLanguageChange={setLanguage} />
      </nav>
      <div className="rounded-b-lg border border-gh-border border-t-0">
        {isError && <h2 className="m-2 text-white">{error.message}</h2>}
        {isLoading && (
          <p className="m-2 text-white">Fetching trending items...</p>
        )}
        {repos
          .filter((repo) => !language || repo.language === language)
          .map((repo) => (
            <RepoCard key={repo.rank} repo={repo} />
          ))}
      </div>
    </>
  );
}

export default Repo;
