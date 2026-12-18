
import img1 from "../assets/women category 1.jpg";
import img2 from "../assets/women category 2.jpg";
import img3 from "../assets/women category 3.jpg";
import img4 from "../assets/women category 4.jpg";
import img5 from "../assets/women category 5.jpg";
import img6 from "../assets/women category 6.jpg";
import img7 from "../assets/women category 7.jpg";
import img8 from "../assets/women category 8.jpg";
import img9 from "../assets/women category 9.jpg";
import img10 from "../assets/women category 10.jpg";
import img11 from "../assets/women category 11.jpg";

function WomenShopByCategory() {

  const categories = [
    { image: img1, name: "Kurtas & Suits" },
    { image: img2, name: "Sarees" },
    { image: img3, name: "Dresses" },
    { image: img4, name: "Tops" },
    { image: img5, name: "Jeans" },
    { image: img6, name: "Ethnic Wear" },
    { image: img7, name: "Footwear" },
    { image: img8, name: "Handbags" },
    { image: img9, name: "Beauty" },
    { image: img10, name: "Jewellery" },
    { image: img11, name: "Western Wear" },
  ];

  return (
    <section className="w-full px-5 md:px-12 py-10">

      <h2 className="text-3xl md:text-4xl font-extrabold text-purple-700 mb-8">
        SHOP BY CATEGORY
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">

        {categories.map((item, index) => (

          <div
            key={index}
            className="overflow-hidden text-center border border-purple-200 rounded-lg shadow-sm hover:shadow-lg transition duration-300"
          >

            <img
              src={item.image}
              alt={item.name}
              className="w-full h-auto object-cover hover:scale-105 transition duration-500"
            />

            <h3 className="font-bold text-gray-800 py-3">
              {item.name}
            </h3>

          </div>

        ))}

      </div>

    </section>
  );
}

export default WomenShopByCategory;
