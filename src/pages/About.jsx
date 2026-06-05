import React from "react";
import { useLanguage } from "../context/LanguageContext";
import {
  FaHamburger,
  FaLeaf,
  FaHeart,
  FaUsers,
  FaAward,
  FaUtensils,
  FaStore,
} from "react-icons/fa";
import { MdDeliveryDining } from "react-icons/md";
import { GiChefToque, GiHotMeal } from "react-icons/gi";
import { useNavigate } from "react-router-dom";

const About = () => {
  const { translate } = useLanguage();
  const navigate = useNavigate();

  const features = [
    {
      icon: FaHamburger,
      title: translate("freshIngredients"),
      description: translate("freshIngredientsDesc"),
      color: "text-orange-500",
    },
    {
      icon: MdDeliveryDining,
      title: translate("fastDelivery"),
      description: translate("fastDeliveryDesc"),
      color: "text-green-500",
    },
    {
      icon: FaLeaf,
      title: translate("qualityGuarantee"),
      description: translate("qualityGuaranteeDesc"),
      color: "text-blue-500",
    },
    {
      icon: FaHeart,
      title: translate("madeWithLove"),
      description: translate("madeWithLoveDesc"),
      color: "text-red-500",
    },
  ];

  const stats = [
    { number: "5+", label: translate("yearsOfExcellence"), icon: FaAward },
    { number: "50k+", label: translate("happyCustomers"), icon: FaUsers },
    { number: "30+", label: translate("menuItems"), icon: FaUtensils },
    { number: "2", label: translate("locations"), icon: FaStore },
  ];

  const team = [
    {
      name: "Yonas Alemu",
      role: translate("headChef"),
      image:
        "https://images.unsplash.com/photo-1583394293214-28ded15ee548?w=600&h=600&fit=crop",
      description: translate("headChefDesc"),
    },
    {
      name: "Meron Tsegaye",
      role: translate("restaurantManager"),
      image:
        "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=600&h=600&fit=crop",
      description: translate("managerDesc"),
    },
    {
      name: "Dawit Bekele",
      role: translate("masterGriller"),
      image:
        "https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=600&h=600&fit=crop",
      description: translate("grillerDesc"),
    },
  ];

  const coreValues = [
    {
      icon: GiChefToque,
      title: translate("qualityFirst"),
      description: translate("qualityFirstDesc"),
    },
    {
      icon: FaUsers,
      title: translate("customerFocus"),
      description: translate("customerFocusDesc"),
    },
    {
      icon: GiHotMeal,
      title: translate("innovation"),
      description: translate("innovationDesc"),
    },
  ];

  const handleOrderNow = () => {
    const phoneNumber = "251920291497";
    const message = "Hello, I would like to place an order from your menu.";
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
      message
    )}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <main className="bg-gray-50 min-h-screen overflow-x-hidden">
      {/* Hero */}
      <section className="py-16 text-center px-4">
        <h1 className="text-4xl md:text-6xl font-bold text-gray-800">
          {translate("aboutUs")}
        </h1>
        <div className="w-24 h-1 bg-orange-500 mx-auto mt-3 rounded-full"></div>
        <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
          {translate("servingSince")}
        </p>
      </section>

      {/* Story */}
      <section className="container mx-auto px-4 py-12 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800">
            {translate("ourStory")}
          </h2>
          <div className="w-20 h-1 bg-orange-500 mb-6 rounded-full"></div>
          <p className="text-gray-600 mb-4 leading-relaxed">
            {translate("story1")}
          </p>
          <p className="text-gray-600 mb-4 leading-relaxed">
            {translate("story2")}
          </p>
          <p className="text-gray-600 leading-relaxed">
            {translate("story3")}
          </p>
        </div>

        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=800"
            className="rounded-2xl shadow-xl w-full object-cover"
            alt="story"
          />
          <div className="absolute -bottom-5 -right-5 bg-orange-500 text-white p-4 rounded-xl shadow-lg">
            <FaHamburger className="text-4xl" />
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-4 container mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            {translate("whyChooseUs")}
          </h2>
          <div className="w-20 h-1 bg-orange-500 mx-auto mt-3 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <div
              key={i}
              className="bg-white p-6 rounded-xl shadow-md text-center"
            >
              <f.icon className={`text-4xl mx-auto mb-3 ${f.color}`} />
              <h3 className="font-bold text-lg mb-2">{f.title}</h3>
              <p className="text-gray-600 text-sm">{f.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white py-16 px-4">
        <div className="container mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((s, i) => (
            <div key={i} className="text-center">
              <s.icon className="text-4xl text-orange-500 mx-auto mb-2" />
              <h3 className="text-3xl font-bold">{s.number}</h3>
              <p className="text-gray-600 text-sm">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Core Values */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold">
            {translate("ourCoreValues")}
          </h2>
          <div className="w-20 h-1 bg-orange-500 mx-auto mt-3 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {coreValues.map((v, i) => (
            <div
              key={i}
              className="bg-white p-6 rounded-xl shadow text-center"
            >
              <v.icon className="text-5xl text-orange-500 mx-auto mb-3" />
              <h3 className="font-bold mb-2">{v.title}</h3>
              <p className="text-gray-600 text-sm">{v.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="bg-white py-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold">{translate("meetOurTeam")}</h2>
            <div className="w-20 h-1 bg-orange-500 mx-auto mt-3 rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {team.map((t, i) => (
              <div key={i} className="bg-gray-50 rounded-xl shadow overflow-hidden">
                <img
                  src={t.image}
                  className="w-full h-72 object-cover"
                  alt={t.name}
                />
                <div className="p-5 text-center">
                  <h3 className="font-bold">{t.name}</h3>
                  <p className="text-orange-500 text-sm">{t.role}</p>
                  <p className="text-gray-600 text-sm mt-2">
                    {t.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4 py-16 text-center">
        <div className="bg-white p-8 rounded-2xl shadow-lg border border-orange-200">
          <h2 className="text-3xl font-bold mb-4">
            {translate("readyToTaste")}
          </h2>
          <p className="text-gray-600 mb-6 max-w-xl mx-auto">
            {translate("visitUsOrOrder")}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={handleOrderNow}
              className="bg-orange-500 text-white px-8 py-3 rounded-lg font-bold hover:bg-orange-600 transition"
            >
              {translate("orderNow")}
            </button>

            <button
              onClick={() => navigate("/contact")}
              className="border-2 border-orange-500 text-orange-500 px-8 py-3 rounded-lg font-bold hover:bg-orange-500 hover:text-white transition"
            >
              {translate("findLocation")}
            </button>
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;