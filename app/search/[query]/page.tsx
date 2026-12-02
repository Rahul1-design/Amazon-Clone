"use client";

import useSupabase from "@/app/lib/supabase/hooks/useSupabase";
import SearchResult from "@/components/SearchResult";
import { SearchResultSkeleton } from "@/components/SearchResultSkeleton";
import { useParams } from "next/navigation";
import React, { useEffect } from "react";

const Page = () => {
  const { query } = useParams<{ query: string }>();
  const { filter, getFilteredData, loading } = useSupabase();
  useEffect(() => {
    getFilteredData(query);
  }, []);

  return (
    <div className="w-[80%] mx-auto">
      {!loading && (
        <div className="mt-4 ml-4">
          <h1 className="font-bold text-[20px]">Results {filter.length}</h1>
          {filter.length === 0 ? (
            <p>No items found</p>
          ) : (
            <p className=" text-md">
              Check each product page for other buying options. Price and other
              details may vary based on product size and color.
            </p>
          )}
        </div>
      )}
      {loading ? (
        <div className=" flex flex-col ">
          <SearchResultSkeleton />
          <SearchResultSkeleton />
          <SearchResultSkeleton />
        </div>
      ) : (
        <div>
          {filter.map((product) => (
            <SearchResult key={product.id} filter={product} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Page;
