import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router";
import { QueryClientProvider, QueryClient } from "@tanstack/react-query";
import Header from "./components/Header";
import Footer from "./components/Footer";
import RepoList from "./components/Repositories/RepoList";
import DeveloperList from "./components/Developers/DeveloperList";
import Wrapper from "./components/UI/Wrapper";

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <div className="bg-gh-gray-800">
        <Header />
        <Wrapper className="container sm:container mx-auto pdng-responsive">
          <Router>
            <Routes>
              <Route path="/trending/*" element={<RepoList />} />
              <Route path="/developers/*" element={<DeveloperList />} />
              <Route path="*" element={<Navigate to="/trending" replace />} />
            </Routes>
          </Router>
          <Footer />
        </Wrapper>
      </div>
    </QueryClientProvider>
  );
}

export default App;
