import axios from "axios";
import { useQuery } from "@tanstack/react-query";
import DeveloperCard from "./DeveloperCard";
import Navbar from "../Navbar";
import DeveloperFilters from "../Filters/DeveloperFilters";
//The trending API is offline, so this reads made-up sample data
const fetchDevelopers = async () => {
  const { data } = await axios.get("/sample-data/developers.json");
  //A card needs these fields; without the check a wrong answer blanks the page
  const isComplete = (developer) =>
    developer?.username && developer.name && developer.url;
  if (!Array.isArray(data) || !data.every(isComplete)) {
    throw new Error("The answer is not a complete list of developers");
  }
  return data;
};

function DeveloperList() {
  const { isLoading, data, isError, error } = useQuery({
    queryKey: ["developers"],
    queryFn: fetchDevelopers,
  });

  //Render list of trending developers
  return (
    <>
      <nav className="flex flex-col md:flex-row sm:flex-row justify-between items-center p-4 mt-10 bg-gh-gray-900 rounded-t-lg border border-gh-border">
        <Navbar />
        <DeveloperFilters />
      </nav>
      <div className="rounded-b-lg border border-gh-border border-t-0">
        {/* Loading message and error handling through react query */}
        {isError && <h2 className="m-2 text-white">{error.message}</h2>}
        {isLoading && (
          <p className="m-2 text-white">Fetching trending items...</p>
        )}
        {data &&
          data.map((developer) => (
            <DeveloperCard key={developer.rank} developer={developer} />
          ))}
      </div>
    </>
  );
}

export default DeveloperList;
