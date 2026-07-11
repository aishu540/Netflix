import React, { useRef, useState } from "react";
import MovieCard from "../../Components/MovieCard/MovieCard";
import { movies } from "../../utils/movies";
import "./ContentSection.scss";
import Buttons from "../../Components/ui/Button/Button";
import "../../styles/global.scss";
const ContentSection = () => {
  const scrollRef = useRef(null);
  const [showNext, setShowNext] = useState(true);
  const [showPrev, setShowPrev] = useState(false);

  function handleScroll(e){
    const {scrollLeft,scrollWidth,clientWidth}=e.target;
    setShowPrev(scrollLeft>5);
    setShowNext(scrollLeft+clientWidth<scrollWidth-5);

  }
  function scrollNext() {
    scrollRef.current.scrollBy({ left: 600, behavior: "smooth" });
  }
  function scrollPrev() {
    scrollRef.current.scrollBy({ left: -600, behavior: "smooth" });
  }
  return (
    <div className="movie">
      <img src=" src/assets/icons/curve.svg" className="curve" alt="curve" />

      <div className="page-container">
        <h1 className="sub-title" id="trend">
          Trending Now
        </h1>
        <div className="movie-wrapper">
          <div
            className="movie-container"
            ref={scrollRef}
            onScroll={handleScroll}
          >
            {movies.map((movie, index) => {
              return (
                <MovieCard
                  key={movie.id}
                  src={movie.image}
                  rank={index + 1}
                  alt={movie.title}
                />
              );
            })}
            {showPrev && (
              <Buttons className="arrow prev" onClick={scrollPrev}>
                <span className="material-symbols-outlined ">arrow_back_ios</span>
              </Buttons>
            )}
            
            { showNext && (
            <Buttons className="arrow next" onClick={scrollNext}>
              <span className="material-symbols-outlined ">arrow_forward_ios</span>
            </Buttons>)
            }
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContentSection;
