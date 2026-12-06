import { useState } from "react";
import { supabase } from "../client";

export default function useSupabase() {
  type Product = {
    id: number;
    title: string;
    price: number;
    description: string;
    category: string;
    image: string;
    rating_rate: number;
    rating_count: number;
  };
  const [products, setProducts] = useState<Product[]>([]);
  const [filter, setFilter] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [singleProduct, setsingleProduct] = useState<Product>();

  const getDataFromSupabase = async () => {
    const { data, error } = await supabase.from("products").select("*");
    if (error) {
      console.log(error);
      return;
    }
    if (data) {
      setProducts(data);
    }
  };

  const getFilteredData = async (query: string) => {
    setLoading(true);
    try {
      const searchQuery = query.trim();
      if (!searchQuery) {
        setFilter([]);
        return;
      }
      const term = `%${searchQuery}%`;
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .or(
          `title.ilike.${term},description.ilike.${term},category.ilike.${term}`,
        );
      if (error || !data) {
        console.log(error);
        setFilter([]);
        return;
      }
      setFilter(data);
      console.log(data);
    } finally {
      setLoading(false);
    }
  };
  const getSingleProduct = async (id: number) => {
    setLoading(true);
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .eq("id", id)
      .single();
    if (error) {
      console.log("Error fetching prodct", error);
    }
    if (data) {
      setsingleProduct(data);
    }
    setLoading(false);
  };
  return {
    products,
    getDataFromSupabase,
    filter,
    getFilteredData,
    loading,
    singleProduct,
    getSingleProduct,
  };
}
