import { useEffect, useState } from "react";
import ProductCard from "../components/product/ProductCard";
import axios from "axios";

const Shop = () => {
  // static dummy products
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [skip, setSkip] = useState(0)
  useEffect(() => {
    axios('https://dummyjson.com/products')
      .then(res => setProducts(res.data.products))
      .catch(error => {
        console.log(error.message)
      })
      .finally(() => {

      })
  }, [])
  useEffect(() => {
    axios('https://dummyjson.com/products/categories')
      .then(res => setCategories(res.data))
  }, [])
  // console.log(categories)
  const handleCategory = async (event) => {
    const category = event.target.value;
    try {
      const productsByCategory = await axios(category ? `https://dummyjson.com/products/category/${category}` : 'https://dummyjson.com/products')
      setProducts(productsByCategory.data.products)
      setSkip(0)
    } catch (error) {

    } finally {

    }
  }
  const handleSort = async (e) => {
    const sort = e.target.value;
    const sortProducts = [...products].sort((a, b) => sort === 'dsc' && a.price - b.price || sort === 'asc' && b.price - a.price)
    setProducts(sortProducts)
  }
  // paginaton
  const limit = 8;
  const pages = [...Array(Math.ceil(products?.length / limit))]
  const handlePagination = (i) => {
    // console.log(i)
    setSkip(limit * i)
  }
  return (
    <div className="bg-gray-950 text-gray-100">
      <div className="container py-12">

        {/* ================= HEADER ================= */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Shop</h1>
          <p className="text-gray-400">
            Browse and choose your favorite products
          </p>
        </div>

        {/* ================= SEARCH + FILTER BAR ================= */}
        <div className="flex flex-col lg:flex-row gap-4 lg:items-center justify-between mb-8">

          {/* Search */}
          <div className="flex-1 max-w-md">
            <input
              type="text"
              placeholder="Search products..."
              className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />
          </div>

          {/* Filters */}
          <div className="flex gap-3">
            <select onChange={handleCategory} className="bg-gray-900 border border-gray-700 rounded-lg px-3 py-2 text-sm focus:outline-none">
              <option value={''}>All Categories</option>
              {categories?.map(category => (<option key={category.slug} value={category.slug}>{category.name}</option>))}
            </select>

            <select onChange={handleSort} className="bg-gray-900 border border-gray-700 rounded-lg px-3 py-2 text-sm focus:outline-none">
              <option value={''}>Sort by</option>
              <option value={'dsc'}>Price: Low to High</option>
              <option value={'asc'}>Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* ================= PRODUCT GRID ================= */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products?.slice(skip, skip + limit).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* ================= PAGINATION ================= */}
        <div className="mt-12 flex justify-center">
          <div className="flex items-center gap-2">

            {skip >= limit && <button onClick={() => setSkip((prv) => prv - limit)} className="px-3 py-2 text-sm rounded-lg border border-gray-700 text-gray-400 hover:bg-gray-800">Prev</button>}
            {products.length > limit && pages?.map((_, i) => <button key={i} onClick={() => handlePagination(i)} className={`${i === (skip / limit) && 'bg-indigo-600 text-white'} px-3 py-2 text-sm rounded-lg border border-gray-700 text-gray-400 hover:bg-gray-800`}>{i + 1}</button>)}
            {skip + limit < products.length && <button onClick={() => setSkip((prv) => prv + limit)} className="px-3 py-2 text-sm rounded-lg border border-gray-700 text-gray-400 hover:bg-gray-800">Next</button>}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Shop;
