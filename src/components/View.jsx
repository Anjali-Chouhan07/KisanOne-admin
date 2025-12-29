import React from "react";
import { useParams } from "react-router-dom";

export default function View() {
  const { id } = useParams();

  const companies = [
    {
      id: 1,
      name: "Nestle Pvt Ltd",
      logo: "https://upload.wikimedia.org/wikipedia/commons/5/5a/Nestle_textlogo_blue.png",
      details: "Nestle is a global FMCG brand providing food & beverage products.",
      totalProducts: 4,
      products: [
        {
          id: 1,
          name: "Maggi Noodles 70g",
          desc: "Instant noodles pack.",
          img: "https://m.media-amazon.com/images/I/71O0PjYz7-L._SL1500_.jpg",
        },
        {
          id: 2,
          name: "KitKat Chocolate",
          desc: "Crispy wafer chocolate bar.",
          img: "https://m.media-amazon.com/images/I/71v0SgYkHUL._SL1500_.jpg",
        },
        {
          id: 3,
          name: "Nescafe Coffee",
          desc: "Instant coffee jar.",
          img: "https://m.media-amazon.com/images/I/61vF1b5+pVL._SL1500_.jpg",
        },
        {
          id: 4,
          name: "Everyday Milk Powder",
          desc: "Milk powder for tea.",
          img: "https://m.media-amazon.com/images/I/71FmSPrbrNL._SL1500_.jpg",
        },
      ],
    },
  ];

  const company = companies.find((c) => c.id === parseInt(id));

  if (!company) return <h2 className="text-red-500 text-xl">Company Not Found</h2>;

  return (
    <div className="p-5">
      <div className="flex justify-between items-center bg-white shadow-md p-5 rounded-xl border">
        <div>
          <h1 className="text-3xl font-bold">{company.name}</h1>
          <p className="text-gray-600 mt-1">{company.details}</p>
          <p className="mt-2 font-semibold text-blue-600">
            Total Products: {company.totalProducts}
          </p>
        </div>

        <img
          src={company.logo}
          alt="Company Logo"
          className="w-32 h-20 object-contain"
        />
      </div>

      <h2 className="text-2xl font-bold mt-6 mb-3">Products</h2>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
        {company.products.map((p) => (
          <div
            key={p.id}
            className="bg-white shadow-md p-4 rounded-xl border hover:shadow-lg transition"
          >
            <img
              src={p.img}
              alt={p.name}
              className="w-full h-32 object-contain rounded-md"
            />
            <h3 className="font-bold text-lg mt-2">{p.name}</h3>
            <p className="text-gray-600 text-sm">{p.desc}</p>

            <div className="flex gap-3 mt-3">
              <button className="bg-white text-green-600 border border-green-600 px-4 py-2 rounded-lg w-full hover:bg-green-100">
                Accept
              </button>
              <button className="bg-white text-red-600 border border-red-600 px-4 py-2 rounded-lg w-full hover:bg-red-100">
                Reject
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
