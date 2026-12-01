import { BrowserRouter, Route, Routes } from "react-router-dom";
import './App.css';
import Movie from './Movie';
import Moviedetail from "./Moviedetail";
import WatchMovie from "./WatchMovie";

function App() {
  return (
    <BrowserRouter>

      <Routes>
        <Route path="/" element={<Movie />} />
        <Route path="/movie/:id" element={<Moviedetail />} />
        <Route path="/WatchMovie/:id" element={<WatchMovie />} />
      </Routes>


    </BrowserRouter>
  );
}

export default App;
