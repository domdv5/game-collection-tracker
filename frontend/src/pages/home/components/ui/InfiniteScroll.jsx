import InfiniteScrollLib from "react-infinite-scroll-component";
import { GameCards } from "../index.js";
import { useEffect, useState } from "react";
import styles from "../../css/GameSearch.module.css";

const InfiniteScroll = ({
  allGames,
  data,
  loadMore,
  fieldName,
  loadingMore,
}) => {
  const [counter, setCounter] = useState();
  const [hasMoreData, setHasMoreData] = useState(false);

  useEffect(() => {
    if (data) {
      setCounter(data[fieldName].count);
    }
  }, [data]);

  useEffect(() => {
    setHasMoreData(!!data?.[fieldName]?.next);
  }, [data, fieldName]);

  return (
    <>
      {allGames.length > 0 && (
        <InfiniteScrollLib
          dataLength={allGames.length}
          next={loadMore}
          hasMore={hasMoreData}
          loader={loadingMore && <p>Cargando más juegos...</p>}
        >
          <GameCards data={allGames} counter={counter} />
        </InfiniteScrollLib>
      )}
    </>
  );
};

export default InfiniteScroll;
