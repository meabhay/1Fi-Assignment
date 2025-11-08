import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import Header from "./Header";

const ProductPage = () => {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [selectedPlan, setSelectedPlan] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get(
          `${process.env.REACT_APP_API_URL}/api/products/${slug}`
        );
        setProduct(res.data);
        // Set the first variant as selected by default
        if (res.data.variants && res.data.variants.length > 0) {
          setSelectedVariant(res.data.variants[0]);
        }
      } catch (error) {
        console.error("Error fetching product", error);
      }
    };

    fetchProduct();
  }, [slug]);

  if (!product || !selectedVariant) {
    return <div className="text-center mt-20">Loading Product Details...</div>;
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      <Header />
      <main className="container mx-auto p-4 md:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 bg-white rounded-lg shadow-lg overflow-hidden p-4 md:p-8">
          {/* Image Column */}
          <div className="flex justify-center items-center bg-gray-100 rounded-lg p-4">
            <img
              src={selectedVariant.image_url}
              alt={`${product.name} ${selectedVariant.name}`}
              className="w-full h-auto max-h-[500px] object-contain"
            />
          </div>

          {/* Details Column */}
          <div className="flex flex-col space-y-6">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
                {product.name}
              </h1>
              <p className="text-lg text-gray-600 mt-2">
                {selectedVariant.name}
              </p>
            </div>

            <div className="flex items-baseline space-x-3">
              <span className="text-4xl font-bold text-gray-900">
                ${selectedVariant.price.toFixed(2)}
              </span>
              <span className="text-xl line-through text-gray-500">
                ${selectedVariant.mrp.toFixed(2)}
              </span>
            </div>

            <div className="border-t pt-6">
              <h3 className="text-md font-semibold text-gray-700 uppercase tracking-wide">
                Variants
              </h3>
              <div className="flex flex-wrap gap-3 mt-3">
                {product.variants.map((variant) => (
                  <button
                    key={variant.name}
                    onClick={() => {
                      setSelectedVariant(variant);
                      setSelectedPlan(null);
                    }}
                    className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                      selectedVariant.name === variant.name
                        ? "bg-blue-600 text-white shadow-md"
                        : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                    }`}
                  >
                    {variant.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t pt-6">
              <h3 className="text-md font-semibold text-gray-700 uppercase tracking-wide">
                Choose your EMI plan
              </h3>
              {selectedVariant.emi_plans.length > 0 ? (
                <div className="space-y-3 mt-3">
                  {selectedVariant.emi_plans.map((plan) => (
                    <div
                      key={plan.tenure_months}
                      onClick={() => setSelectedPlan(plan)}
                      className={`border rounded-lg p-4 cursor-pointer transition-all duration-200 ${
                        selectedPlan?.tenure_months === plan.tenure_months
                          ? "border-blue-500 bg-blue-50 ring-2 ring-blue-500"
                          : "border-gray-300 hover:border-blue-400 hover:bg-gray-50"
                      }`}
                    >
                      <p className="font-bold text-gray-800">
                        ${plan.monthly_payment.toFixed(2)}/month for{" "}
                        {plan.tenure_months} months
                      </p>
                      <p className="text-sm text-gray-600">
                        Total Interest: {plan.interest_rate}%
                      </p>
                      {plan.cashback > 0 && (
                        <p className="text-sm text-green-600 font-semibold">
                          Includes ${plan.cashback.toFixed(2)} Cashback
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="mt-3 text-gray-500">
                  No EMI plans available for this variant.
                </p>
              )}
            </div>

            <button
              className="w-full bg-blue-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
              disabled={!selectedPlan}
            >
              Buy with EMI
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ProductPage;
