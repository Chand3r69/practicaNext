//import Image from "next/image";
import Link from "next/link";

export default function Banner() {
  return (
    <section className="bg-linear-to-r from-red-950 to-blue-800 text-white opca">
      <div className="max-w-6xl mx-auto px-6 py-20 flex fle-row gap-10 items-center">
        <div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
            Encuentra las mejores series
          </h1>
          <p className="text-lg text-blue-100 mb-8">
            Descubre nuestra colección de Series con los mejores precios y la
            mejor claidad
          </p>
          <Link
            href="/series"
            className="bg-white text-blue-600 hover:bg-gray-200 font-bold py-3 px-6 rounded-lg transition"
          >
            Ver Series
          </Link>
        </div>
        <div>
          <img
            src="https://tse2.mm.bing.net/th/id/OIP.Dvbv8FFe1seKwzf2-MWsbwAAAA?w=440&h=660&rs=1&pid=ImgDetMain&o=7&rm=3"
            alt="Series"
            className="w-[300px] h-[400px] object-cover rounded-lg shadow-lg"
          />
        </div>
      </div>
    </section>
  );
}
