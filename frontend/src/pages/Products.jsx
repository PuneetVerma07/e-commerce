import React, { lazy, Suspense } from "react";

import InfiniteScroll from "react-infinite-scroll-component";
import useInfiniteProduct from "../utils/useInfiniteProduct";

const ProductTemplate = lazy(() => import("../components/ProductTemplate"));

const Products = () => {
  const {products, hasMore, fetchProducts } = useInfiniteProduct();
  
  return products.length > 0 ? (
    <InfiniteScroll
      dataLength={products.length}
      next={fetchProducts}
      hasMore={hasMore}
      loader={<h4>Loading...</h4>}
      endMessage={
        <p className="text-center">
          <b>Yey! You have seen it all</b>
        </p>
      }
    >
      <div className="flex flex-wrap">
        {products.map((product) => (
          <Suspense
            key={product.id}
            fallback={
              <h1 className="text-center text-5xl text-amber-500">
                LOADING...
              </h1>
            }
          >
            <ProductTemplate key={product.id} product={product} />
          </Suspense>
        ))}
      </div>
    </InfiniteScroll>
  ) : (
    "Loading..."
  );
};

export default Products;
