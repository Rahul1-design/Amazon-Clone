"use client";

import useSupabase from "@/app/lib/supabase/hooks/useSupabase";
import { Product } from "@/app/types/Product";
import SingleProduct from "@/components/SingleProduct";
import { useParams } from "next/navigation";
import React, { useEffect, useState } from "react";

const Page = () => {
  const [loading, setLoading] = useState(false);
  const { id } = useParams();
  const { singleProduct, getSingleProduct } = useSupabase();
  console.log(id);
  useEffect(() => {
    getSingleProduct(Number(id));
  }, [id]);
  if (loading) {
    return <div>Loading product .......</div>;
  }

  if (!singleProduct) {
    return <div>Product not found!</div>;
  }
  return (
    <div>
      <SingleProduct singleProduct={singleProduct} />
    </div>
  );
};

export default Page;
