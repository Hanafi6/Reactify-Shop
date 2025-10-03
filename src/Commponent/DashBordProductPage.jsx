import React, { useState } from 'react'
import useProductStore from '../Store/useProduct'

function DashBordProductPage() {
    const { products, addProduct } = useProductStore();
    const [newProduct, setNewProduct] = useState({
        name: "",
        price: "",
        category: "",
        inStock: 1,
        comments: [],
        favorites: []
    });

    const stylsinbuts = 'border p-2 rounded w-1/3 border-none bg-[#0b073b] placeholder:font-bold placeholder:text-[#57c1ff] outline-none';

    const handleAddProduct = () => {
        if (!newProduct.name || !newProduct.price) return;
        addProduct({
            ...newProduct,
        });
        setNewProduct({ name: "", price: "", category: "" });
        console.log(newProduct)
        console.log(products)
    };

    return (
        <div className="p-4">
            <h2 className="text-xl font-bold mb-4">Dashboard Products</h2>

            {/* جدول عرض المنتجات */}
            <table className="w-full border border-gray-300">
                <thead className="bg-[#0b073b]">
                    <tr>
                        {products.length > 0 &&
                            Object.keys(products[0]).map((key) => (
                                key != 'inStock' && key != 'comments' && key != 'favorites' && <th key={key} className="p-2 border">{key}</th>
                            ))
                        }
                    </tr>
                </thead>
                <tbody>
                    {products.length > 0 ? (
                        products.map((p) => (
                            <tr key={p.id} className="text-center">
                                <td className="p-2 border">{p.id}</td>
                                <td className="p-2 border">{p.name}</td>
                                <td className="p-2 border">${p.price}</td>
                                <td className="p-2 border">{p.category}</td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="4" className="p-4 text-gray-500">
                                No products found
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>

            {/* إضافة منتج جديد */}
            <div className="mt-6">
                <h3 className="font-semibold mb-2">Add Product</h3>
                <div className="flex gap-2 mb-2">
                    <input
                        type="text"
                        placeholder="Name"
                        value={newProduct.name}
                        onChange={(e) =>
                            setNewProduct((prev) => ({ ...prev, name: e.target.value }))
                        }
                        className={stylsinbuts}
                    />
                    <input
                        type="number"
                        placeholder="Price"
                        value={newProduct.price}
                        onChange={(e) =>
                            setNewProduct((prev) => ({ ...prev, price: e.target.value }))
                        }
                        className={stylsinbuts}
                    />
                    <input
                        type="text"
                        placeholder="Category"
                        value={newProduct.category}
                        onChange={(e) =>
                            setNewProduct((prev) => ({ ...prev, category: e.target.value }))
                        }
                        className={stylsinbuts}
                    />
                </div>
                <button
                    onClick={handleAddProduct}
                    className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                >
                    Add Product
                </button>
            </div>
        </div>
    );
}

export default DashBordProductPage;

