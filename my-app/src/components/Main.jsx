import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { FaRegHeart, FaWindows } from 'react-icons/fa';

// Images
import one from '../assets/image 48.svg';
import iki from '../assets/Group 19.svg';
import dota from '../assets/dota.webp';
import cs2 from '../assets/cs2.jpg';
import eldenRing from '../assets/image 48.svg';
import rating from '../assets/Group 19.svg';
import dota2 from '../assets/dota.webp';

import theLastOfUs from '../assets/7.png';
import iratus from '../assets/8.png';
import beyondTwoSouls from '../assets/9.png';
import action from '../assets/10.png';
import rpg from '../assets/11.png';
import freeToPlay from '../assets/12.png';
import anime from '../assets/13.png';
import coOp from '../assets/14.png';
import destiny2 from '../assets/image 49.svg';
import halo from '../assets/halo.svg';
import fortnite from '../assets/fort.svg';
import cyberpunk from '../assets/cybe.svg';
import starfield from '../assets/stal.svg';
import elderScrolls from '../assets/Elder.svg';
import citiesSkylines from '../assets/24.png';
import wildmender from '../assets/25.png';
import wildmender2 from '../assets/26.png';
import baldur from '../assets/27.png';


const Slider = () => {
  const sliderSettings = {
    modules: [Navigation, Pagination, Autoplay],
    spaceBetween: 20,
    slidesPerView: 3,
    loop: true,
    autoplay: { delay: 5000, disableOnInteraction: false },
    pagination: { clickable: true },
    navigation: true,
    breakpoints: {
      320: { slidesPerView: 1 },
      640: { slidesPerView: 1 },
      768: { slidesPerView: 2 },
      1024: { slidesPerView: 3 },
    },
  };

  // Banner games
  const mainBannerGames = [
    {
      title: 'Elden Ring',
      image: eldenRing,
      description:
        'THE NEW FANTASY ACTION RPG. Rise, Tarnished, and be guided by grace to brandish the power of the Elden Ring and become an Elden Lord in the Lands Between.',
    },
    {
      title: 'DOTA 2',
      image: dota2,
      description:
        'Gather your allies and step onto the Ancient battlefield, where skill, strategy, and courage decide the fate of the realm.',
    },
    {
      title: 'Counter-Strike 2',
      image: cs2,
      description:
        'Feel the intensity of lifelike gunfights, master your arsenal. Welcome to Counter-Strike 2 — where legends take aim.',
    },
  ];

  const specialOffers = [
    { title: 'The Last of Us Part I', image: theLastOfUs, originalPrice: 59.99, discount: 20, finalPrice: 47.99 },
    { title: 'Iratus: Lord of the Dead', image: iratus, originalPrice: 29.99, discount: 87, finalPrice: 3.89 },
    { title: 'Beyond: Two Souls', image: beyondTwoSouls, originalPrice: 19.99, discount: 60, finalPrice: 7.99 },
  ];

  const browseCategories = [
    { title: 'Action', image: action },
    { title: 'RPG', image: rpg },
    { title: 'Free-to-Play', image: freeToPlay },
    { title: 'Anime', image: anime },
    { title: 'Co-Op', image: coOp },
  ];

  const freeToPlayGames = [
    { title: 'Destiny 2', image: destiny2 },
    { title: 'Halo Infinite', image: halo },
    { title: 'Fortnite', image: fortnite },
    { title: 'Counter-Strike 2', image: cs2 },
    { title: 'Dota 2', image: dota2 },
  ];

  const recentlyUpdated = [
    {
      title: 'Cyberpunk 2077',
      image: cyberpunk,
      description: 'The free Update 2.0 brings brand new ways to play Cyberpunk 2077...',
    },
    {
      title: 'Starfield',
      image: starfield,
      description: 'A new update has been released for Starfield on all platforms...',
    },
    {
      title: 'The Elder Scrolls Online',
      image: elderScrolls,
      description: 'Conquer Tamriel\'s Fears and Earn Special Rewards during the Witches Festival Event...',
    },
  ];

  const newAndTrending = [
    { title: 'Cities Skylines II', image: citiesSkylines, price: 49.99 },
    { title: 'Wildmender', image: wildmender, price: 58.58 },
    { title: 'Wildmender (alt)', image: wildmender2, price: 78.55 },
    { title: 'Counter-Strike 2', image: cs2, price: 100 },
    { title: 'Dota 2', image: dota2, price: 110 },
  ];

  const topSellers = [
    { title: 'Baldur\'s Gate 3', image: "https://substackcdn.com/image/fetch/$s_!kfzv!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F164d2f62-6e5e-4e46-905e-4ee8f392c057_3840x2160.jpeg", price: 59.99 },
    { title: 'Call of Duty', image: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1938090/bd6df37607b6ed47068980e0b0b383e913ee29ef/header.jpg?t=1754584813', price: 69.99 },
    { title: 'Metal Gear & Metal Gear 2', image: 'https://assets.altarofgaming.com/wp-content/uploads/2023/03/metal-gear-2-solid-snake-game-cover-altar-of-gaming-1024x576.jpg', price: 19.99 },
    { title: 'Rust', image: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/252490/header.jpg?t=1747389753', price: 39.99 },
    { title: 'Fallout 76', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcj2N2Rev9d2pE4sQolLstmuU8nHJo2XFeIA&s', originalPrice: 39.99, discount: 80, finalPrice: 7.99 },
    { title: 'Red Dead Redemption 2', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR37ZpX19YISFEH3Uc40X--F4MVmBI-SPXCGQ&s', originalPrice: 59.99, discount: 60, finalPrice: 23.99 },
  ];

  return (
    <main className="w-full">

{/* Main Banner Section */}
      <div className=" max-w-4xl mx-auto py-8">
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          loop={true}
          pagination={{ clickable: true }}
          navigation
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          className="mySwiper"
        >
          <SwiperSlide>
            <div className="bg-[#0E141B] flex items-center p-4">
              <div className="flex items-center w-full">
                <div className="w-1/2">
                  <img src={one} alt="Elden Ring" className="w-full h-auto object-cover" />
                </div>
                <div className="text-white pl-4 w-1/2">
                  <h3 className="text-xl font-bold">Elden Ring</h3>
                  <p className="text-sm my-2">
                    THE NEW FANTASY ACTION RPG. Rise, Tarnished, and be guided by grace to brandish the power of the Elden Ring and become an Elden Lord in the Lands Between.
                  </p>
                  <img src={iki} alt="Rating" className="my-2" />
                  <div className="flex gap-4 pt-3">
                    <button className="hover:bg-[#4B619B] transition duration-300 p-3 rounded-lg flex items-center gap-2">
                      Wishlist <FaRegHeart />
                    </button>
                    <button className="hover:bg-[#4B619B] transition duration-300 p-3 rounded-lg">
                      Buy Now
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="bg-[#0E141B] flex items-center p-4">
              <div className="flex items-center w-full">
                <div className="w-1/2">
                  <img src={dota} alt="Dota 2" className="w-full h-auto object-cover" />
                </div>
                <div className="text-white pl-4 w-1/2">
                  <h3 className="text-xl font-bold">DOTA 2</h3>
                  <p className="text-sm my-2">
                    Gather your allies and step onto the Ancient battlefield, where skill, strategy, and courage decide the fate of the realm.
                  </p>
                  <img src={iki} alt="Rating" className="my-2" />
                  <div className="flex gap-4 pt-3">
                    <button className="hover:bg-[#4B619B] transition duration-300 p-3 rounded-lg flex items-center gap-2">
                      Wishlist <FaRegHeart />
                    </button>
                    <button className="hover:bg-[#4B619B] transition duration-300 p-3 rounded-lg">
                      Buy Now
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="bg-[#0E141B] flex items-center p-4">
              <div className="flex items-center w-full">
                <div className="w-1/2">
                  <img src={cs2} alt="Counter-Strike 2" className="w-full h-auto object-cover" />
                </div>
                <div className="text-white pl-4 w-1/2">
                  <h3 className="text-xl font-bold">Counter-Strike 2</h3>
                  <p className="text-sm my-2">
                    Feel the intensity of lifelike gunfights, master your arsenal. Welcome to Counter-Strike 2 — where legends take aim.
                  </p>
                  <img src={iki} alt="Rating" className="my-2" />
                  <div className="flex gap-4 pt-3">
                    <button className="hover:bg-[#4B619B] transition duration-300 p-3 rounded-lg flex items-center gap-2">
                      Wishlist <FaRegHeart />
                    </button>
                    <button className="hover:bg-[#4B619B] transition duration-300 p-3 rounded-lg">
                      Buy Now
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        </Swiper>
      </div>

      {/* Special Offers */}
      <section className="px-6 py-4">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg uppercase font-bold text-white">Special Offers</h2>
          <a href="#" className="text-sm text-gray-400 hover:text-gray-200">See more</a>
        </div>
        <Swiper {...sliderSettings}>
          {specialOffers.map((offer, index) => (
            <SwiperSlide key={index}>
              <div className="bg-[#2a475e] rounded overflow-hidden">
                <div className="h-48 bg-cover bg-center" style={{ backgroundImage: `url(${offer.image})` }}></div>
                <div className="p-4 text-white">
                  <p className="text-sm font-medium">{offer.title}</p>
                  <div className="flex items-center mt-2">
                    <span className="bg-green-600 text-xs px-2 py-1 mr-2 rounded">-{offer.discount}%</span>
                    <span className="line-through text-gray-400 mr-2">${offer.originalPrice.toFixed(2)}</span>
                    <span>${offer.finalPrice.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      {/* Browse Steam */}
      <section className="px-6 py-4">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg uppercase font-bold text-white">Browse Steam</h2>
          <a href="#" className="text-sm text-gray-400 hover:text-gray-200">See more</a>
        </div>
        <Swiper {...sliderSettings}>
          {browseCategories.map((category, index) => (
            <SwiperSlide key={index}>
              <div className="h-32 bg-cover bg-center rounded text-center pt-10 text-[40px] text-white"
                style={{ backgroundImage: `url(${category.image})` }}>
                <h1>{category.title}</h1>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      {/* Free-to-Play Games */}
      <section className="px-6 py-4">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg uppercase font-bold text-white">Free-to-Play Games</h2>
          <a href="#" className="text-sm text-gray-400 hover:text-gray-200">See more</a>
        </div>
        <Swiper {...sliderSettings}>
          {freeToPlayGames.map((game, index) => (
            <SwiperSlide key={index}>
              <div className="w-full max-w-xs text-white p-3 bg-[#0E141B]">
                <img src={game.image} alt={game.title} className="w-full h-auto" loading="lazy" />
                <h3 className="text-[25px] pl-2">{game.title}</h3>
                <div className="flex justify-between items-center pt-4">
                  <FaWindows size={25} className="text-[#76808C]" />
                  <div className="flex items-center gap-4">
                    <h2 className="text-[#76808C]">Free</h2>
                    <button className="hover:bg-[#A1CD44] duration-300 bg-[#1E2329] p-1 rounded-lg">
                      Play Now
                    </button>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      {/* Recently Updated */}
      <section className="px-6 py-4">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg uppercase font-bold text-white">Recently Updated</h2>
          <a href="#" className="text-sm text-gray-400 hover:text-gray-200">See more</a>
        </div>
        <div className="flex bg-[#0E141B33] justify-evenly flex-wrap gap-4">
          {recentlyUpdated.map((game, index) => (
            <div key={index} className="w-72 text-start text-white bg-[#0E141B] p-4">
              <img src={game.image} alt={game.title} className="w-full h-auto" loading="lazy" />
              <h3 className="text-[20px]">{game.title}</h3>
              <p>{game.description}</p>
              <div className="flex gap-4 mt-2">
                <button className="border border-[#0E141B]/20 hover:bg-[#0E141B] text-white px-3 py-1 rounded">
                  In Wishlist
                </button>
                <button className="border border-[#0E141B]/20 hover:bg-[#0E141B] text-white px-3 py-1 rounded">
                  View Updates
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* New & Trending */}
      <section className="px-6 py-4 ml-20">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg uppercase font-bold text-white">New & Trending</h2>
          <a href="#" className="text-sm text-gray-400 hover:text-gray-200">See more</a>
        </div>
        <Swiper {...sliderSettings}>
          {newAndTrending.map((game, index) => (
            <SwiperSlide key={index}>
              <div className="w-80 text-white pl-2 pt-1 bg-[#0E141B]">
                <img src={game.image} alt={game.title} className="w-[300px] h-42 mx-auto" />
                <h3 className="pl-2 text-[25px]">{game.title}</h3>
                <div className="flex justify-evenly gap-20 pt-4 items-center">
                  <FaWindows size={25} className="text-[#76808C]" />
                  <div className="gap-4 flex justify-between items-center">
                    <h2 className="text-[#76808C]">${game.price}</h2>
                    <button className="hover:bg-[#A1CD44] duration-300 bg-[#1E2329] p-1 rounded-lg">
                      <FaRegHeart size={25} />
                    </button>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      {/* Top Sellers */}
      <div className="bg-[#0E141B] text-neutral-100 p-6 rounded-2xl max-w-5xl mx-auto">
        <h2 className="text-xl font-bold mb-4">Top Sellers</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {topSellers.map((game, index) => (
            <div key={index} className="grid grid-cols-[88px_1fr_auto] items-center gap-4 rounded-2xl bg-neutral-900 p-3">
              <div className="aspect-[16/9] w-[88px] overflow-hidden rounded-xl bg-neutral-800">
                <img src={game.image} alt={game.title} className="h-full w-full object-cover" loading="lazy" />
              </div>
              <div className="flex flex-col min-w-0">
                <h4 className="truncate font-semibold">{game.title}</h4>
                <span className="text-xs opacity-70">Windows</span>
              </div>
              <div className="text-sm font-semibold">
                {game.discount ? (
                  <div className="flex flex-col items-end">
                    <span className="text-emerald-400">-{game.discount}%</span>
                    <span className="line-through text-xs opacity-60">${game.originalPrice.toFixed(2)}</span>
                    <span>${game.finalPrice.toFixed(2)}</span>
                  </div>
                ) : (
                  <span>${game.price.toFixed(2)}</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
};

export default Slider;
