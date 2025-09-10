import { useQuery } from "@apollo/client";
import { useEffect } from "react";
import { useState } from "react";

const useFetchData = (
  operationName,
  searchQuery = null,
  fieldName,
  skipOption = true
) => {
  const [allGames, setAllGames] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [loadingMore, setLoadingMore] = useState(false);

  const { loading, error, data, fetchMore } = useQuery(operationName, {
    variables: {
      input: {
        query: searchQuery,
        page: 1,
        pageSize: 12,
      },
    },
    skip: skipOption ? !searchQuery : false,
  });

  const loadMore = async () => {
    if (!data[fieldName]?.next) return;
    setLoadingMore(true);

    try {
      const nextPage = currentPage + 1;
      const result = await fetchMore({
        variables: {
          input: { query: searchQuery, page: nextPage, pageSize: 12 },
        },
      });

      if (result.data[fieldName]?.games) {
        setAllGames((prev) => [...prev, ...result.data[fieldName].games]);
        setCurrentPage(nextPage);
      }
    } finally {
      setLoadingMore(false);
    }
  };

  return {
    allGames,
    setAllGames,
    data,
    loadMore,
    loading,
    error,
    currentPage,
    setCurrentPage,
    loadingMore,
  };
};

export default useFetchData;
